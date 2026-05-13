/**
 * Set out_of_stock on all_products_new.json (app + public) from a snapshot: true when
 * `tracksInventory` is false: not OOS in storefront (ignores non-positive Admin quantities); else:
 * any variant with available units at the primary or positive inventory quantity.
 *
 * Usage: node scripts/inventory/sync-json-flag.mjs
 *        node scripts/inventory/sync-json-flag.mjs --snapshot path/to/snapshot.json
 * Only overwrites out_of_stock for rows where slug matches a product handle in the snapshot.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
import { normalizeHandleForMatch } from './lib/match-handles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
const CATALOGS = [
  join(ROOT, 'app', 'data', 'all_products_new.json'),
  join(ROOT, 'public', 'data', 'all_products_new.json'),
];

const args = process.argv.slice(2);
const i = args.indexOf('--snapshot');
const sp =
  i >= 0 && args[i + 1] ? join(process.cwd(), args[i + 1]) : null;

function findLatestSnapshot() {
  if (sp) return sp;
  const d = join(__dirname);
  const files = readdirSync(d).filter((f) => /^snapshot-\d{4}-\d{2}-\d{2}\.json$/.test(f));
  if (!files.length) {
    throw new Error('No snapshot-*.json in scripts/inventory. Pass --snapshot or run fetch first.');
  }
  files.sort();
  return join(d, files[files.length - 1]);
}

/**
 * When a product does not track inventory, Shopify still sells it; Admin may report 0,
 * negative, or null quantities. Match storefront: treat as available (no OOS badge).
 *
 * @param {any} p
 */
function isAvailable(p) {
  if (p && p.tracksInventory === false) {
    return true;
  }
  for (const v of p.variants || []) {
    if (typeof v.availableAtPrimaryLocation === 'number' && v.availableAtPrimaryLocation > 0) {
      return true;
    }
    if (typeof v.inventoryQuantity === 'number' && v.inventoryQuantity > 0) {
      return true;
    }
  }
  return false;
}

function main() {
  const snap = JSON.parse(readFileSync(findLatestSnapshot(), 'utf-8'));
  const by = new Map();
  for (const p of snap.products || []) {
    by.set(
      normalizeHandleForMatch(p.handle),
      p,
    );
  }

  for (const path of CATALOGS) {
    const arr = JSON.parse(readFileSync(path, 'utf-8'));
    if (!Array.isArray(arr)) {
      throw new Error('Expected array in ' + path);
    }
    let n = 0;
    for (const row of arr) {
      const slug = String(row.slug || '');
      if (!slug) continue;
      const p = by.get(normalizeHandleForMatch(slug));
      if (!p) continue;
      row.out_of_stock = !isAvailable(p);
      n += 1;
    }
    writeFileSync(path, JSON.stringify(arr, null, 2) + '\n', 'utf-8');
    console.log(`Updated out_of_stock for ${n} rows in ${path}`);
  }
}

main();
