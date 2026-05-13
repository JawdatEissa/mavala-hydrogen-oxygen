/**
 * Generate a Phase5-style price allowlist JSON for all shade products
 * (handles starting with `mavala-shade-`) so we can reuse
 * `apply-prices-from-csv.mjs` to update Shopify variant prices.
 *
 * Usage:
 *   node scripts/inventory/gen-shade-price-allowlist.mjs --price 11.95
 *   node scripts/inventory/gen-shade-price-allowlist.mjs --price 11.95 --out scripts/inventory/actions/shades-price-11.95.json
 *   node scripts/inventory/gen-shade-price-allowlist.mjs --price 11.95 --snapshot scripts/inventory/snapshot-2026-04-26.json
 */
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
const priceIdx = args.indexOf('--price');
const priceRaw =
  priceIdx >= 0 && args[priceIdx + 1] ? String(args[priceIdx + 1]).trim() : '';

if (!priceRaw || !Number.isFinite(Number(priceRaw)) || Number(priceRaw) <= 0) {
  console.error('Missing/invalid --price (example: --price 11.95)');
  process.exit(1);
}

const snapIdx = args.indexOf('--snapshot');
const snapshotPath =
  snapIdx >= 0 && args[snapIdx + 1]
    ? join(process.cwd(), args[snapIdx + 1])
    : null;

const outIdx = args.indexOf('--out');
const outPath =
  outIdx >= 0 && args[outIdx + 1]
    ? join(process.cwd(), args[outIdx + 1])
    : join(__dirname, 'actions', `shades-price-${priceRaw}.json`);

/**
 * @param {string} p
 */
function readJson(p) {
  return JSON.parse(readFileSync(p, 'utf-8'));
}

function findLatestSnapshot() {
  if (snapshotPath) return snapshotPath;
  const files = readdirSync(__dirname).filter((f) =>
    /^snapshot-\d{4}-\d{2}-\d{2}\.json$/.test(f),
  );
  if (!files.length) {
    throw new Error(
      'No snapshot-*.json found. Run: npm run inventory:snapshot',
    );
  }
  files.sort();
  return join(__dirname, files[files.length - 1]);
}

const snapFile = findLatestSnapshot();
const snap = readJson(snapFile);
const products = Array.isArray(snap.products) ? snap.products : [];

const shadeHandles = products
  .map((p) => String(p?.handle || '').trim())
  .filter((h) => h.startsWith('mavala-shade-'));

shadeHandles.sort((a, b) => a.localeCompare(b));

const allow = {
  generated_at: new Date().toISOString(),
  kind: 'shade_price_allowlist',
  snapshot: snapFile,
  price_cad: priceRaw,
  items: shadeHandles.map((h) => ({
    shopify_handle: h,
    price_cad: priceRaw,
    reason: 'shade price parity (Hydrogen storefront)',
  })),
};

writeFileSync(outPath, JSON.stringify(allow, null, 2), 'utf-8');
console.log(`Wrote ${outPath}`);
console.log(`Shades: ${shadeHandles.length}`);
console.log(`Snapshot: ${snapFile}`);

