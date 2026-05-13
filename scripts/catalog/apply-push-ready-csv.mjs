/**
 * Apply `mavala_PUSH_READY.csv` (shopify_handle + price) to `all_products_new.json`.
 * Verifies catalog title vs CSV title with token overlap; logs weak matches.
 *
 * Usage:
 *   node scripts/catalog/apply-push-ready-csv.mjs
 *   node scripts/catalog/apply-push-ready-csv.mjs --from path/to.csv
 *   node scripts/catalog/apply-push-ready-csv.mjs --dry-run
 */
import {readFileSync, writeFileSync, copyFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '../..');
const CATALOG = join(ROOT, 'app/data/all_products_new.json');
const CATALOG_PUBLIC = join(ROOT, 'public/data/all_products_new.json');

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const fromIdx = args.indexOf('--from');
const csvPath =
  fromIdx >= 0 && args[fromIdx + 1]
    ? args[fromIdx + 1]
    : join(ROOT, 'docs/data/mavala_PUSH_READY.csv');

/**
 * @param {string} line
 * @returns {string[]}
 */
function parseCSVLine(line) {
  const out = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      q = !q;
    } else if (c === ',' && !q) {
      out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
}

/**
 * @param {string} s
 */
function normWords(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

/**
 * Jaccard-like overlap on word sets (0–1).
 * @param {string} a
 * @param {string} b
 */
function titleWordOverlap(a, b) {
  const A = new Set(normWords(a));
  const B = new Set(normWords(b));
  if (A.size === 0 || B.size === 0) return 1;
  let inter = 0;
  for (const w of A) {
    if (B.has(w)) inter++;
  }
  const union = A.size + B.size - inter;
  return union ? inter / union : 0;
}

function main() {
  let raw;
  try {
    raw = readFileSync(csvPath, 'utf8');
  } catch (e) {
    console.error('Cannot read:', csvPath, e.message);
    process.exit(1);
  }

  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) {
    console.error('CSV empty or no data rows');
    process.exit(1);
  }

  const header = parseCSVLine(lines[0]);
  const hIdx = header.indexOf('shopify_handle');
  const tIdx = header.indexOf('title');
  const pIdx = header.indexOf('price');
  if (hIdx < 0 || pIdx < 0) {
    console.error('CSV must have shopify_handle and price columns');
    process.exit(1);
  }

  /** @type {Map<string, {title: string; price: number}>} */
  const byHandle = new Map();
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols.length < pIdx + 1) continue;
    const handle = String(cols[hIdx] || '').trim();
    const p = parseFloat(String(cols[pIdx] || '').replace(/,/g, ''));
    if (!handle || !Number.isFinite(p)) continue;
    byHandle.set(handle.toLowerCase(), {
      title: tIdx >= 0 ? String(cols[tIdx] || '').trim() : '',
      price: p,
    });
  }

  const catalog = JSON.parse(readFileSync(CATALOG, 'utf8'));
  if (!Array.isArray(catalog)) {
    throw new Error('Expected catalog array');
  }

  const bySlug = new Map(catalog.map((p) => [String(p.slug || '').toLowerCase(), p]));

  const log = [];
  let updated = 0;
  let skippedWeakTitle = 0;
  const MIN_OVERLAP = 0.12;

  for (const [handle, row] of byHandle) {
    const p = bySlug.get(handle);
    if (!p) {
      log.push(`NOT_IN_CATALOG ${handle} $${row.price.toFixed(2)}`);
      continue;
    }
    const catTitle = String(p.title || '');
    const overlap = tIdx < 0 || !row.title ? 1 : titleWordOverlap(catTitle, row.title);
    if (overlap < MIN_OVERLAP) {
      log.push(
        `WEAK_TITLE_MATCH ${handle} overlap=${overlap.toFixed(2)} catalog="${catTitle}" csv="${row.title}" — skipped`,
      );
      skippedWeakTitle++;
      continue;
    }
    if (overlap < 0.35) {
      log.push(
        `LOW_TITLE_OVERLAP ${handle} overlap=${overlap.toFixed(2)} catalog="${catTitle}"`,
      );
    }
    const fromStr = `from $${row.price.toFixed(2)}`;
    const before = p.price_from;
    p.price = '';
    p.price_from = fromStr;
    if (before !== fromStr) {
      updated++;
    }
  }

  const inCsvNotFound = log.filter((l) => l.startsWith('NOT_IN_CATALOG'));
  if (inCsvNotFound.length) {
    console.log('Handles in CSV but not in all_products_new.json:');
    inCsvNotFound.forEach((l) => console.log(' ', l));
  }
  if (skippedWeakTitle) {
    console.log('Skipped (title overlap < ' + MIN_OVERLAP + '):', skippedWeakTitle);
  }

  const out =
    `apply-push-ready-csv\n` +
    `source: ${csvPath}\n` +
    `rows in CSV: ${byHandle.size}\n` +
    `products updated: ${updated}\n` +
    `weak title skipped: ${skippedWeakTitle}\n\n` +
    log.join('\n') +
    '\n';
  const logFile = join(ROOT, 'docs/data/push-ready-csv-apply-log.txt');
  if (!DRY) {
    writeFileSync(
      CATALOG,
      JSON.stringify(catalog, null, 2) + '\n',
      'utf8',
    );
    try {
      writeFileSync(
        CATALOG_PUBLIC,
        JSON.stringify(catalog, null, 2) + '\n',
        'utf8',
      );
    } catch {
      /* */
    }
    writeFileSync(logFile, out, 'utf8');
  }
  console.log(
    DRY
      ? `[dry-run] would update ${updated} prices; see overlap warnings above`
      : `Wrote ${CATALOG} + public copy; ${updated} price_from changes; log: ${logFile}`,
  );
}

main();
