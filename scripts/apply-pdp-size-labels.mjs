/**
 * Fills `sizes: ["…"]` on each catalog product for PDP volume line
 * (see computePdpVolumeLabel in app/lib/pdp-copy.js).
 *
 * Run: node scripts/apply-pdp-size-labels.mjs
 * Optional: DRY_RUN=1 node scripts/apply-pdp-size-labels.mjs
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const CATALOG = path.join(ROOT, 'app', 'data', 'all_products_new.json');
const PUBLIC = path.join(ROOT, 'public', 'data', 'all_products_new.json');
const OVERRIDES = path.join(ROOT, 'app', 'data', 'pdp-size-overrides.json');
const DRY = process.env.DRY_RUN === '1' || process.env.DRY_RUN === 'true';

/**
 * @param {string} s
 * @param {string} pre
 * @param {string} post
 */
function isFalsePositiveThirteen(s, pre, post) {
  if (s !== '13' && s !== '13.0') return false;
  const c = (pre + post).toLowerCase();
  return /13-free|13 free/.test(c);
}

/**
 * @param {string} text
 * @param {{skipKeyIngredients?: boolean}} o
 * @returns {string | null} first Nml in priority order: note, main, how, tag, key, title
 */
function firstMlInOrderedFields(p, o = {}) {
  const blocks = o.skipKeyIngredients
    ? [
        ['note', p.note],
        ['main_description', p.main_description],
        ['how_to_use', p.how_to_use],
        ['tagline', p.tagline],
        ['title', p.title],
      ]
    : [
        ['note', p.note],
        ['main_description', p.main_description],
        ['how_to_use', p.how_to_use],
        ['tagline', p.tagline],
        ['key_ingredients', p.key_ingredients],
        ['title', p.title],
      ];
  for (const [, str] of blocks) {
    if (typeof str !== 'string' || !str.trim()) continue;
    const m = str.match(
      /(?:^|[^\d.])(\d{1,4}(?:[.,]\d+)?)\s*ml\b(?!i)/gi,
    );
    if (!m) continue;
    for (const full of m) {
      const inner = full.match(/(\d{1,4}(?:[.,]\d+)?)\s*ml/i);
      if (!inner) continue;
      const num = inner[1].replace(',', '.');
      if (isFalsePositiveThirteen(num, full, '')) continue;
      if (parseFloat(num) <= 0) continue;
      if (parseFloat(num) < 1 && p.slug && /nail|polish|remover|mini/i.test(p.slug))
        continue;
      return formatMl(num);
    }
  }
  return null;
}

function formatMl(num) {
  const f = parseFloat(String(num).replace(',', '.'));
  if (Number.isInteger(f)) return `${f}ml`;
  return `${f}ml`.replace(/\.0+$/, 'ml');
}

/**
 * e.g. "(5ml), (5ml) and (5ml)" or "(75ml) and ... (50ml)"
 */
function labelFromParensKits(p) {
  const main = typeof p.main_description === 'string' ? p.main_description : '';
  const re = /\((\d{1,4}(?:[.,]\d+)?)\s*ml\)/gi;
  const found = [];
  let m;
  while ((m = re.exec(main))) {
    const raw = m[1].replace(',', '.');
    found.push({raw, label: formatMl(raw)});
  }
  if (found.length === 0) return null;
  const lab = found.map((x) => x.label);
  if (new Set(lab).size === 1 && lab.length > 1) {
    return `${lab.length} x ${lab[0]}`;
  }
  if (lab.length >= 2) {
    return lab.join(' + ');
  }
  return lab[0] ?? null;
}

function labelFromNtimesHarmoniousSlugs(p) {
  if (p.slug !== 'mini-colors-collection-set') return null;
  const s = [p.main_description, p.tagline, p.note].filter(Boolean).join(' ');
  const m = s.match(/(\d+)\s+harmonious\s+shades/i);
  if (m) return `${m[1]} x 5ml`;
  return '6 x 5ml';
}

/**
 * @param {object} p
 */
function inferMiniPolishMl(p) {
  const n = String(p.note || '');
  const main = String(p.main_description || '');
  const tag = String(p.tagline || '');
  if (/MINI's|MINI’s/i.test(n)) return '5ml';
  if (/mini nail polishes/i.test(main) || /MAVALA MINI|MINI BIO-COLORS/i.test(main))
    return '5ml';
  if (/\bmini\b/i.test(tag) && /color|nail|polish/i.test(main + tag + n)) {
    if (/Mavala "MINI|MINI's/i.test(n) || /Mini Color/i.test(main)) return '5ml';
  }
  return null;
}

function inferTenMlLine(p) {
  if (p.slug === '10ml-bottles') return '10ml';
  const t = String(p.title || '');
  if (/\b10\s*ml\s*size/i.test(t)) return '10ml';
  return null;
}

/**
 * g not mg — skip key_ingredients if 0.01% style issues
 */
function firstGrams(p) {
  const str = [p.note, p.main_description, p.how_to_use, p.key_ingredients, p.title]
    .filter(Boolean)
    .join('\n');
  const m = str.match(/(?:^|[^\d/L])(\d{1,4}(?:[.,]\d+)?)\s*g\b/i);
  if (!m) return null;
  if (/SPF\s*15/i.test(str) && m[1] === '15' && /lip|balm/i.test(String(p.slug || '')))
    return null;
  return `${parseFloat(m[1].replace(',', '.'))}g`.replace(/(\d)g/, '$1g');
}

/**
 * 30 pads, 40 strips
 */
function firstCountItem(p) {
  const s = [p.main_description, p.how_to_use, p.note, p.tagline].filter(Boolean).join(' ');
  let m = s.match(/(\d+)\s*(pads?|strips?|swabs)\b/i);
  if (m) return `${m[1]} ${m[2].toLowerCase()}`;

  m = s.match(/(\d+)\s*sticks?\b/i);
  if (m) return `${m[1]} sticks`;

  m = s.match(/(\d+)\s*pills?\b/i);
  if (m) return `${m[1]} pills`;
  return null;
}

const multiX = (text) => {
  const m = text?.match?.(/(\d+)\s*x\s*(\d+)\s*ml/i);
  if (m) return `${m[1]}x${m[2]}ml`;
  return null;
};

/**
 * @param {object} p
 */
function mlFromImagePaths(p) {
  const all = [
    ...((Array.isArray(p.images) && p.images) || []),
    ...((Array.isArray(p.local_images) && p.local_images) || []),
  ].join(' ');

  const raw = all.toLowerCase().match(/\d{1,4}ml/g) || [];
  const nums = raw
    .map((x) => parseInt(x.replace('ml', ''), 10))
    .filter((n) => n >= 2 && n <= 5000);

  if (nums.length === 0) return null;
  const uniq = [...new Set(nums)].sort((a, b) => a - b);
  if (uniq.length === 1) return `${uniq[0]}ml`;
  return uniq.map((n) => `${n}ml`).join(' & ');
}

function labelCubeMini(p) {
  if (p.slug !== 'cube') return null;
  const s = [p.tagline, p.title, p.main_description].filter(Boolean).join(' ');
  const m = s.match(/(\d+)\s+Mavala Mini/i) || s.match(/(\d+)\s+Color'?s?/i);
  if (m) return `${m[1]} x 5ml`;
  return '4 x 5ml';
}

/**
 * @param {object} p
 */
function deriveLabel(p) {
  if (!p || typeof p !== 'object') return {label: null, from: 'none'};

  if (p.slug === 'a-rose-by-any-other-name') {
    if (/mini/i.test(String(p.main_description)) || /minis/i.test(String(p.tagline || '')))
      return {label: '5ml', from: 'rules'};
  }

  const ten = inferTenMlLine(p);
  if (ten) return {label: ten, from: 'rules'};

  const mini = inferMiniPolishMl(p);
  if (mini) return {label: mini, from: 'rules'};

  const nPack = labelFromNtimesHarmoniousSlugs(p);
  if (nPack) return {label: nPack, from: 'rules'};

  const cubeL = labelCubeMini(p);
  if (cubeL) return {label: cubeL, from: 'rules'};

  const kitParens = labelFromParensKits(p);
  if (kitParens) return {label: kitParens, from: 'parens'};

  const fullBlob = [p.title, p.tagline, p.main_description, p.how_to_use, p.note, p.key_ingredients]
    .filter((x) => typeof x === 'string')
    .join('\n');
  const mx = multiX(fullBlob);
  if (mx) return {label: mx, from: 'text'};

  const ml1 = firstMlInOrderedFields(p, {});
  if (ml1) return {label: ml1, from: 'text'};

  const g1 = firstGrams(p);
  if (g1) return {label: g1, from: 'grams'};

  const cnt = firstCountItem(p);
  if (cnt) return {label: cnt, from: 'count'};

  const img = mlFromImagePaths(p);
  if (img) return {label: img, from: 'images'};

  const skipKeys = firstMlInOrderedFields(p, {skipKeyIngredients: true});
  if (skipKeys) return {label: skipKeys, from: 'text-no-ki'};

  return {label: null, from: 'none'};
}

function main() {
  let data = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
  if (!Array.isArray(data)) throw new Error('Catalog must be an array');

  /** @type {Record<string, string>} */
  let overrides = {};
  if (fs.existsSync(OVERRIDES)) {
    overrides = JSON.parse(fs.readFileSync(OVERRIDES, 'utf8'));
    for (const k of Object.keys(overrides)) {
      if (k.startsWith('_')) delete overrides[k];
    }
  }

  const report = {filled: [], already: [], skipped: [], from: {}};

  for (const p of data) {
    if (!Array.isArray(p.sizes)) p.sizes = [];
    if (p.sizes.length > 0) {
      report.already.push(p.slug);
      continue;
    }

    const {label, from} = deriveLabel(p);

  let use = label;
  let fromFinal = from;
  if (!use) {
    const o = p.slug && overrides[p.slug] ? String(overrides[p.slug]).trim() : '';
    if (o) {
      use = o;
      fromFinal = 'override';
    }
  }

    if (!use) {
      report.skipped.push(p.slug);
      continue;
    }

    p.sizes = [use];
    report.filled.push({slug: p.slug, label: use, from: fromFinal});
    report.from[fromFinal] = (report.from[fromFinal] || 0) + 1;
  }

  if (DRY) {
    console.log('DRY_RUN: would fill', report.filled.length, '— skipped', report.skipped.length);
    report.skipped.forEach((s) => console.log('  skip:', s));
  } else {
    fs.writeFileSync(CATALOG, JSON.stringify(data, null, 2) + '\n', 'utf8');
    if (fs.existsSync(path.dirname(PUBLIC))) {
      fs.writeFileSync(PUBLIC, JSON.stringify(data, null, 2) + '\n', 'utf8');
    }
  }

  console.log(
    JSON.stringify(
      {
        filled: report.filled.length,
        alreadyHadSizes: report.already.length,
        skipped: report.skipped.length,
        bySource: report.from,
      },
      null,
      2,
    ),
  );

  if (DRY) {
    console.log('sample fills:', report.filled.slice(0, 20));
  }

  if (report.skipped.length && !DRY) {
    console.log('Still missing label:', report.skipped.join(', '));
  }
}

main();
