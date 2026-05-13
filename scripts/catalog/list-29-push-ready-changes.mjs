/**
 * Reconstructs which rows differed at apply-push-ready time by comparing
 * post-Amazon `amazon-cad-price-apply-log.txt` to `mavala_PUSH_READY.csv`.
 * The "29" from the apply script = rows where in-memory `price_from` differed
 * from CSV; that should match: (amazon value !== CSV) ∪ (unmatched in CSV, file had stale/empty).
 */
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '../..');
const csvPath = join(ROOT, 'docs/data/mavala_PUSH_READY.csv');
const amzPath = join(ROOT, 'docs/data/amazon-cad-price-apply-log.txt');

function parseCSVLine(line) {
  const out = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') q = !q;
    else if (c === ',' && !q) {
      out.push(cur);
      cur = '';
    } else cur += c;
  }
  out.push(cur);
  return out;
}

const lines = readFileSync(csvPath, 'utf8').split(/\r?\n/).filter(Boolean);
const hIdx = 0;
const pIdx = 3;
const csv = new Map();
for (let i = 1; i < lines.length; i++) {
  const a = parseCSVLine(lines[i]);
  const slug = String(a[hIdx] || '')
    .trim()
    .toLowerCase();
  const p = parseFloat(String(a[pIdx] || '').replace(/,/g, ''));
  if (slug && Number.isFinite(p)) csv.set(slug, p);
}

const amz = readFileSync(amzPath, 'utf8');
const uStart = amz.indexOf('Unmatched');
const pre = uStart === -1 ? amz : amz.slice(0, uStart);
const amazon = new Map();
const re = /^([a-z0-9-]+) -> from \$([0-9.]+)/gm;
let m;
while ((m = re.exec(pre)) !== null) {
  amazon.set(m[1], m[2]);
}

const unMatch = new Set();
if (uStart !== -1) {
  const after = amz.slice(uStart);
  for (const line of after.split(/\r?\n/)) {
    const t = line.trim();
    if (/^[a-z0-9-]+$/.test(t)) unMatch.add(t);
  }
}

const diffFromAmazon = [];
for (const [slug, p] of csv) {
  const target = p.toFixed(2);
  if (amazon.has(slug)) {
    const a = parseFloat(amazon.get(slug)).toFixed(2);
    if (a !== target) {
      diffFromAmazon.push({
        slug,
        was: 'from $' + a,
        now: 'from $' + target,
      });
    }
  }
}
diffFromAmazon.sort((a, b) => a.slug.localeCompare(b.slug));

const csvInUnm = [];
for (const s of unMatch) {
  if (csv.has(s)) csvInUnm.push(s);
}
csvInUnm.sort();

console.log('--- A) Amazon apply log value !== CSV (your CSV is the fix) ---');
for (const r of diffFromAmazon) {
  console.log(`${r.slug} — ${r.was} -> ${r.now}`);
}
console.log('\nCount A:', diffFromAmazon.length);

console.log('\n--- B) In Amazon "Unmatched" list but present in push CSV (Amazon pass did not set these) ---');
for (const s of csvInUnm) {
  console.log(`${s} -> from $${Number(csv.get(s)).toFixed(2)} (catalog had stale/empty pre-push)`);
}
console.log('\nCount B:', csvInUnm.length);

const sum = diffFromAmazon.length + csvInUnm.length;
console.log(`\nA + B = ${sum} (should equal 29 if the Amazon log + unmatched snapshot matches the file before push)`);

export {};
