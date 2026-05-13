/**
 * Match `app/data/all_products_new.json` rows to Amazon.ca crawler prices (CAD)
 * and rewrite `price` / `price_from` for storefront cards + sync tooling.
 *
 * Usage:
 *   node scripts/catalog/apply-amazon-cad-prices.mjs --dry-run
 *   node scripts/catalog/apply-amazon-cad-prices.mjs --write
 *
 * Options:
 *   --from-json path   Override Amazon dataset (default: docs/data/amazon-cad-crawler-2026-04-27.json)
 */
import {readFileSync, writeFileSync, copyFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '../..');

const args = process.argv.slice(2);
const DRY = !args.includes('--write');
const fromIdx = args.indexOf('--from-json');
const amazonPath =
  fromIdx >= 0 && args[fromIdx + 1]
    ? join(process.cwd(), args[fromIdx + 1])
    : join(ROOT, 'docs/data/amazon-cad-crawler-2026-04-27.json');

const CATALOG_APP = join(ROOT, 'app/data/all_products_new.json');
const CATALOG_PUBLIC = join(ROOT, 'public/data/all_products_new.json');

/** Slug -> fixed CAD sale price from dataset (when fuzzy match is ambiguous or ASIN not in crawl). */
const SLUG_CAD_OVERRIDES = {
  // Jar vs tube Nailactan: catalog `nailactan-1` = 15 ml jar (Amazon.ca)
  'nailactan-1': 40.99,
  'mavala-scientifique-k': 33.49,
  'mavala-scientifique-1': 34.99,
  'hoofstick': 13.99,
  'mavala-stop': 29.99,
  'mavala-stop-pen': 29.99,
  'mava-flex-1': 30.99,
  // "Correcteur" nail polish corrector (Amazon title does not always include "pen")
  'correcteur-pen': 47.44,
};

/** Never treat as universal mini colour (even if categories overlap). */
const UNIVERSAL_SHADE_EXCLUDE_SLUGS = new Set([
  '10ml-bottles', // larger bottle — no single Amazon sample in dataset; match separately if added
  'blue-nail-polish-remover',
  'pink-nail-polish-remover',
  'crystal-nail-polish-remover',
  'make-up-remover-cotton-pads',
  'nail-polish-remover-pads',
  'thinner-for-nail-polish',
  'correcteur-pen',
]);

/** Slugs that are clearly not colour pages — never universal shade price. */
const NON_COLOUR_SLUG_SUBSTR = [
  'remover',
  'thinner',
  'mavadry',
  'colorfix',
  'base-coat',
  'top-coat',
  'hydra-base',
  'barrier',
  'emery',
  'scissors',
  'nippers',
  'clippers',
  'kit',
  'buffer',
  'bowl',
  'pad',
  'crayon',
  'sticks',
  'hoofstick',
  'manicure-',
  'pedi-',
  'french-manicure',
];

/**
 * @param {any} row
 * @returns {boolean}
 */
function isAmazonMiniColor5mlSample(row) {
  const t = String(row?.title ?? '');
  if (row?.price == null || row.price.value == null) return false;
  if (
    /remover|thinner|mavadry|top coat|base coat|barrier|gel effect|creme gel|correcteur|antifungal|2 pack|pack \(|pads|kit\b|barrier-base/i.test(
      t,
    )
  ) {
    return false;
  }
  if (
    /mini color nail polish|mavala mini color nail polish|mavala nail lacquer nail polish|minute quick-finish mavala nail polish|mavala mini color, cream finish/i.test(
      t,
    )
  ) {
    return true;
  }
  return false;
}

/**
 * @param {number[]} values
 */
function median(values) {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * @param {string} s
 */
function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9+]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * @param {string} slug
 */
function slugKeyWords(slug) {
  const withoutMavala = String(slug || '')
    .replace(/^mavala-/, '')
    .split('-')
    .filter((w) => w.length > 0);
  const words = [];
  for (const w of withoutMavala) {
    if (w.length === 1 && words.length) {
      const prev = words[words.length - 1];
      // e.g. scientifique-k -> "scientifique k" (matches "Scientifique K+")
      words[words.length - 1] = /^[a-z0-9]$/i.test(w) ? `${prev} ${w}` : `${prev}${w}`;
    } else {
      words.push(w);
    }
  }
  return words.filter((w) => w.length > 1);
}

/**
 * @param {string} slug
 * @param {string} amazonTitle
 */
function matchScore(slug, amazonTitle) {
  const hay = norm(amazonTitle);
  const words = slugKeyWords(slug);
  if (!words.length) return 0;
  let score = 0;
  for (const w of words) {
    const n = norm(w.replace(/\+/g, ''));
    if (n.length < 2) continue;
    if (hay.includes(n)) score += n.length;
  }
  return score;
}

/**
 * Second-best score to reject ambiguous short-slug false positives (e.g. "cream" in unrelated titles).
 * @param {string} slug
 * @param {{title: string; price: {value: number}}}[] rows
 * @param {{title: string; asin: string; price: {value: number}} | null} best
 * @param {number} bestScore
 */
function marginToSecondBest(slug, rows, best, bestScore) {
  if (!best) return 0;
  let second = 0;
  for (const row of rows) {
    if (row === best) continue;
    const s = matchScore(slug, row.title);
    if (s > second) second = s;
  }
  return bestScore - second;
}

/**
 * Drop Amazon rows whose hero product name does not match the catalog slug.
 * (Prevents "cream" matching Nailactan descriptions.)
 * @param {string} slug
 * @param {any} row
 */
function amazonRowAllowedForSlug(slug, row) {
  const t = ` ${norm(row?.title ?? '')} `;
  const s = String(slug).toLowerCase();
  const rules = [
    ['nailactan', 'nailactan'],
    ['mavaderma', 'mavaderma'],
    ['mava-plus', 'mava-plus'],
    ['mava-white', 'mava-white'],
    ['nail polish remover', 'remover'],
  ];
  for (const [needle, needInSlug] of rules) {
    if (!t.includes(` ${needle} `) && !t.includes(` ${needle},`)) continue;
    if (!s.includes(needInSlug)) {
      return false;
    }
  }
  return true;
}

/**
 * For multi-token slugs, every keyword must appear in the Amazon title
 * (prevents "cream" matching cuticle cream for `bb-cream` / `chronobiological-cream`).
 * @param {string} slug
 * @param {string} amazonTitle
 */
function allSlugTokensInAmazonTitle(slug, amazonTitle) {
  const hay = norm(amazonTitle);
  const words = slugKeyWords(slug).map((w) => norm(w.replace(/\+/g, '')));
  const significant = words.filter((w) => w.length >= 4);
  if (significant.length >= 2) {
    for (const w of significant) {
      if (!hay.includes(w)) return false;
    }
    return true;
  }
  if (words.length >= 2) {
    for (const w of words) {
      if (w.length < 2) continue;
      if (!hay.includes(w)) return false;
    }
  }
  return true;
}

/**
 * @param {any} product
 * @param {number} universalCad
 */
function shouldApplyUniversalShadePrice(product, universalCad) {
  if (universalCad == null || !Number.isFinite(universalCad)) return false;
  const slug = String(product?.slug ?? '');
  if (!slug || UNIVERSAL_SHADE_EXCLUDE_SLUGS.has(slug)) return false;
  for (const sub of NON_COLOUR_SLUG_SUBSTR) {
    if (slug.includes(sub)) return false;
  }
  const cats = Array.isArray(product.categories) ? product.categories : [];
  const hasShadeCategory = cats.some(
    (c) => c === 'Nail Colour' || c === 'Nail Polish Collections',
  );
  if (!hasShadeCategory) return false;
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const sizeStr = sizes.join(' ').toLowerCase();
  if (sizeStr.includes('10ml') || sizeStr.includes('10 ml')) return false;
  if (sizes.length && /5\s*ml/i.test(sizeStr)) return true;
  if (/-shades$|colors$|colours$/.test(slug)) return true;
  if (cats.includes('Nail Polish Collections')) return true;
  return false;
}

/**
 * @param {any[]} amazonRows
 * @param {any} product
 * @param {number | null} universalCad
 */
function pickAmazonPrice(amazonRows, product, universalCad) {
  const slug = String(product?.slug ?? '');
  if (SLUG_CAD_OVERRIDES[slug] != null) {
    return {amount: SLUG_CAD_OVERRIDES[slug], source: 'override'};
  }
  if (shouldApplyUniversalShadePrice(product, universalCad)) {
    return {amount: universalCad, source: 'universal-mini-color-cad'};
  }

  const priced = amazonRows.filter((r) => r?.price?.value != null);
  const pool = priced
    .filter((r) => amazonRowAllowedForSlug(slug, r))
    .filter((r) => allSlugTokensInAmazonTitle(slug, r.title));
  let best = null;
  let bestScore = 0;
  for (const row of pool) {
    const s = matchScore(slug, row.title);
    if (s > bestScore) {
      bestScore = s;
      best = row;
    }
  }
  if (!best) {
    return {amount: null, source: 'unmatched'};
  }
  const margin = marginToSecondBest(slug, pool, best, bestScore);
  if (bestScore >= 5) {
    return {amount: best.price.value, source: `amazon:${best.asin}`};
  }
  if (bestScore >= 3 && margin >= 2) {
    return {amount: best.price.value, source: `amazon-weak:${best.asin}`};
  }
  return {amount: null, source: 'unmatched'};
}

/**
 * @param {number} n
 */
function formatFromCad(n) {
  return `from $${n.toFixed(2)}`;
}

function main() {
  const rawAmazon = JSON.parse(readFileSync(amazonPath, 'utf-8'));
  const amazonRows = Array.isArray(rawAmazon) ? rawAmazon : [];

  const miniSamples = amazonRows.filter(isAmazonMiniColor5mlSample).map((r) => r.price.value);
  const universalCad = median(miniSamples) ?? 13.99;
  if (!miniSamples.length) {
    console.warn(
      'No “Mini Color” / Nail Lacquer samples found; using fallback universal 13.99',
    );
  } else {
    console.log(
      `Universal 5ml mini colour CAD (median of ${miniSamples.length} Amazon samples): ${universalCad.toFixed(2)}`,
    );
  }

  const pricedAmazon = amazonRows.filter((r) => r?.price?.value != null);
  const catalog = JSON.parse(readFileSync(CATALOG_APP, 'utf-8'));
  if (!Array.isArray(catalog)) {
    throw new Error('Expected catalog array');
  }

  let updated = 0;
  const unmatched = [];
  const logLines = [];

  for (const p of catalog) {
    const {amount, source} = pickAmazonPrice(pricedAmazon, p, universalCad);
    if (amount == null) {
      unmatched.push(p.slug);
      continue;
    }
    const fromStr = formatFromCad(amount);
    const before = JSON.stringify({price: p.price, price_from: p.price_from});
    p.price = '';
    p.price_from = fromStr;
    const after = JSON.stringify({price: p.price, price_from: p.price_from});
    if (before !== after) {
      updated++;
      logLines.push(`${p.slug} -> ${fromStr} [${source}]`);
    }
  }

  if (DRY) {
    console.log(`[dry-run] would update ${updated} products, ${unmatched.length} unmatched slugs`);
    if (unmatched.length) {
      console.log('Unmatched:', unmatched.slice(0, 40).join(', '));
      if (unmatched.length > 40) console.log('... and', unmatched.length - 40, 'more');
    }
    return;
  }

  const out = JSON.stringify(catalog, null, 2) + '\n';
  writeFileSync(CATALOG_APP, out, 'utf-8');
  try {
    writeFileSync(CATALOG_PUBLIC, out, 'utf-8');
  } catch {
    console.warn('Could not write public/data copy');
  }

  const logPath = join(ROOT, 'docs/data/amazon-cad-price-apply-log.txt');
  writeFileSync(
    logPath,
    `Universal mini colour CAD: ${universalCad.toFixed(2)}\n\n${logLines.join('\n')}\n\nUnmatched (${unmatched.length}):\n${unmatched.join('\n')}\n`,
    'utf-8',
  );
  console.log(
    `Wrote ${CATALOG_APP} and ${CATALOG_PUBLIC}; ${updated} rows changed; log: ${logPath}`,
  );
}

main();
