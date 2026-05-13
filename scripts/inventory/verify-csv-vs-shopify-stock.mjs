/**
 * Compare `in_stock` column in an authoritative CSV against live Admin inventory
 * at SHOPIFY_PRIMARY_LOCATION_ID (per-variant available at primary, same as snapshot).
 *
 * Usage:
 *   node scripts/inventory/verify-csv-vs-shopify-stock.mjs
 *   node scripts/inventory/verify-csv-vs-shopify-stock.mjs --csv "C:\path\mavala_inventory_authoritative.csv"
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { adminGQL, requireCreds } from './lib/admin-client.mjs';
import { parseAuthoritativeCsv } from './lib/authoritative-csv.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const csvIdx = args.indexOf('--csv');
const csvPath =
  csvIdx >= 0 && args[csvIdx + 1]
    ? args[csvIdx + 1]
    : join(process.env.USERPROFILE || process.env.HOME || '', 'Downloads', 'mavala_inventory_authoritative.csv');

const VARIANTS_PER_PRODUCT = 15;
const INVENTORY_LEVELS = 5;
const PRIMARY_LOC = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim() || '';

const FRAG = `
  id
  handle
  tracksInventory
  variants(first: ${VARIANTS_PER_PRODUCT}) {
    nodes {
      id
      title
      inventoryItem {
        id
        inventoryLevels(first: ${INVENTORY_LEVELS}) {
          nodes {
            id
            location { id }
            quantities(names: ["available"]) { name quantity }
          }
        }
      }
    }
  }
`;

const BY_HANDLE = `#graphql
  query VerifyHandle($q: String!) {
    products(first: 3, query: $q) {
      nodes { ${FRAG} }
    }
  }
`;

/**
 * @param {string} locationId
 * @param {any} invItem
 * @returns {number | null}
 */
function primaryAvailable(locationId, invItem) {
  if (!invItem?.inventoryLevels?.nodes?.length) {
    return null;
  }
  for (const n of invItem.inventoryLevels.nodes) {
    if (n.location?.id === locationId) {
      const q = n.quantities?.find((x) => x.name === 'available');
      if (q && typeof q.quantity === 'number') return q.quantity;
    }
  }
  return null;
}

/**
 * @param {any} node
 * @returns {{ total: number, untracked: boolean, variantCount: number }}
 */
function summarizeProduct(node) {
  if (!node) return { total: 0, untracked: true, variantCount: 0 };
  const untracked = node.tracksInventory === false;
  const variants = node.variants?.nodes || [];
  let total = 0;
  for (const v of variants) {
    const q = primaryAvailable(PRIMARY_LOC, v.inventoryItem);
    if (typeof q === 'number') total += q;
  }
  return { total, untracked, variantCount: variants.length };
}

/**
 * "Live in stock" for comparison: any positive available at primary, or inventory not tracked.
 */
function liveInStock(s) {
  if (s.untracked) return { yes: true, reason: 'tracksInventory=false' };
  return { yes: s.total > 0, reason: s.total > 0 ? `qty=${s.total}` : 'qty=0' };
}

async function main() {
  requireCreds(() => {});
  if (!PRIMARY_LOC) {
    console.error('Set SHOPIFY_PRIMARY_LOCATION_ID in .env.local');
    process.exit(1);
  }

  let text;
  try {
    text = readFileSync(csvPath, 'utf-8');
  } catch (e) {
    console.error(`Cannot read ${csvPath}:`, e?.message);
    process.exit(1);
  }
  const { rows } = parseAuthoritativeCsv(text);
  if (!rows.length) {
    console.error('No rows in CSV');
    process.exit(1);
  }

  const rowInStock = (r) => (r.in_stock || '').toLowerCase() === 'true';

  const nTrue = rows.filter(rowInStock).length;
  const nFalse = rows.filter((r) => !rowInStock(r)).length;

  console.log(`CSV file: ${csvPath}`);
  console.log(`Rows: ${rows.length} | in_stock=true: ${nTrue} | in_stock=false: ${nFalse}`);
  console.log(`Primary location: ${PRIMARY_LOC}\n--- Live checks (may take 1–2 min) ---\n`);

  let matchYes = 0;
  let matchNo = 0;
  let notFound = 0;
  const mismatches = [];
  const notFoundList = [];
  const delay = 200;

  const inStockRows = rows.filter(rowInStock);
  let i = 0;
  for (const r of inStockRows) {
    i++;
    const h = (r.shopify_handle || '').trim();
    if (!h) continue;
    const q = `handle:"${h.replace(/"/g, '')}"`;
    const json = await adminGQL(BY_HANDLE, { q });
    if (json.errors?.length) {
      console.error(JSON.stringify(json.errors));
      process.exit(1);
    }
    const nodes = json.data?.products?.nodes || [];
    const node = nodes[0] || null;
    if (!node) {
      notFound++;
      notFoundList.push(h);
      continue;
    }
    const s = summarizeProduct(node);
    const li = liveInStock(s);
    if (li.yes) {
      matchYes++;
    } else {
      matchNo++;
      mismatches.push({
        handle: h,
        csv: 'in_stock=true',
        live: li.reason,
        total: s.total,
        tracks: node.tracksInventory,
      });
    }
    if (delay && i < inStockRows.length) {
      await new Promise((r) => setTimeout(r, delay));
    }
  }

  console.log('Where CSV says in_stock=true:');
  console.log(`  Live has stock (or untracked):  ${matchYes}  (matches the “should sell” intent)`);
  console.log(`  Live has 0 at primary:          ${matchNo}  (MISMATCH: CSV in stock, Shopify 0)`);
  console.log(`  Product not found in Admin:     ${notFound}  (handle not returned by query)\n`);
  if (mismatches.length) {
    console.log('MISMATCH (CSV in stock, Shopify 0 at primary) — first 30:');
    for (const m of mismatches.slice(0, 30)) {
      console.log(`  - ${m.handle}  (tracks=${m.tracks})  ${m.live} total=${m.total}`);
    }
    if (mismatches.length > 30) console.log(`  ... +${mismatches.length - 30} more`);
  }
  if (notFoundList.length) {
    console.log('\nNot found in Admin — first 30 handles:');
    for (const x of notFoundList.slice(0, 30)) console.log('  -', x);
    if (notFoundList.length > 30) console.log(`  ... +${notFoundList.length - 30} more`);
  }

  console.log('\nNote: "tracksInventory=false" is counted as live in stock (same as sync-json heuristics for badges).');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
