/**
 * Read-only: paginate Admin `products` for the Mavala / PDF list, write snapshot JSON.
 *
 * 1) Paginate `products(query: "mavala", …)` (covers `mavala-shade-*`, `mavala-stop`, …)
 * 2) For every `expected_handle` in in-stock.json not yet seen, run `handle:{slug}` (exact).
 *
 * Usage:
 *   node scripts/inventory/fetch-shopify-snapshot.mjs
 *   node scripts/inventory/fetch-shopify-snapshot.mjs --authoritative path/to/mavala_inventory_authoritative-*.csv
 * Env:   same as check-scopes; SHOPIFY_PRIMARY_LOCATION_ID required
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { adminGQL, requireCreds } from './lib/admin-client.mjs';
import { normalizeHandleForMatch } from './lib/match-handles.mjs';
import { loadAuthoritativeCsvFile, findLatestAuthoritativeExport } from './lib/authoritative-csv.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IN_STOCK = join(__dirname, 'in-stock.json');
const CATALOG_JSON = join(__dirname, '..', '..', 'app', 'data', 'all_products_new.json');

const args = process.argv.slice(2);
const authIdx = args.indexOf('--authoritative');
const authoritativePath =
  authIdx >= 0 && args[authIdx + 1]
    ? join(process.cwd(), args[authIdx + 1])
    : null;

/** Admin GraphQL single-query max cost is 1000; use smaller pages + lean fragment. */
const PRODUCTS_PER_PAGE = 30;
const VARIANTS_PER_PRODUCT = 10;
const INVENTORY_LEVELS = 5;

const PRODUCT_FRAG = `
  id
  handle
  status
  tracksInventory
  variants(first: ${VARIANTS_PER_PRODUCT}) {
    nodes {
      id
      title
      sku
      inventoryQuantity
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

const PRODUCTS_PAGE = `#graphql
  query MavalaPage($cursor: String) {
    products(first: ${PRODUCTS_PER_PAGE}, after: $cursor, sortKey: UPDATED_AT, query: "mavala") {
      pageInfo { hasNextPage endCursor }
      nodes { ${PRODUCT_FRAG} }
    }
  }
`;

const BY_HANDLE = `#graphql
  query OneHandle($q: String!) {
    products(first: 5, query: $q) {
      nodes { ${PRODUCT_FRAG} }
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
 * @param {string} loc
 * @param {any} node
 * @returns {any}
 */
function mapProductNode(loc, node) {
  const variants = (node.variants?.nodes || []).map((v) => {
    const item = v.inventoryItem;
    return {
      id: v.id,
      title: v.title,
      sku: v.sku,
      inventoryQuantity: v.inventoryQuantity,
      availableAtPrimaryLocation: primaryAvailable(loc, item),
      inventoryItemId: item?.id,
    };
  });
  return {
    id: node.id,
    handle: node.handle,
    status: node.status,
    tracksInventory: node.tracksInventory,
    variants,
  };
}

/**
 * @param {Map<string, any>} byNorm
 * @param {any} p
 * @param {string} loc
 */
function addProduct(byNorm, p, loc) {
  if (!p?.handle) return;
  byNorm.set(normalizeHandleForMatch(p.handle), mapProductNode(loc, p));
}

async function main() {
  requireCreds(() => {});
  const loc = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim();
  if (!loc) {
    console.error('Set SHOPIFY_PRIMARY_LOCATION_ID in .env.local (run check-scopes.mjs).');
    process.exit(1);
  }

  /** @type {Map<string, any>} */
  const byNorm = new Map();
  let cursor = null;
  let hasNext = true;
  while (hasNext) {
    const json = await adminGQL(PRODUCTS_PAGE, { cursor });
    if (json.errors?.length) {
      console.error(JSON.stringify(json.errors, null, 2));
      process.exit(1);
    }
    const conn = json.data?.products;
    hasNext = Boolean(conn?.pageInfo?.hasNextPage);
    cursor = conn?.pageInfo?.endCursor || null;
    for (const n of conn?.nodes || []) {
      addProduct(byNorm, n, loc);
    }
  }
  console.log(`After "mavala" query: ${byNorm.size} product handles (normalized).`);

  let inStock;
  try {
    inStock = JSON.parse(readFileSync(IN_STOCK, 'utf-8'));
  } catch {
    inStock = [];
  }
  const expected = new Set(
    inStock.map(
      (/** @type {{ expected_handle: string }} */ r) =>
        normalizeHandleForMatch(r.expected_handle),
    ),
  );
  if (authoritativePath) {
    if (!existsSync(authoritativePath)) {
      console.error(`FATAL: --authoritative file not found: ${authoritativePath}`);
      process.exit(1);
    }
    const { rows, path: authPath } = loadAuthoritativeCsvFile(authoritativePath);
    let n = 0;
    for (const row of rows) {
      if ((row.match_confidence || '').trim().toUpperCase() !== 'HIGH') continue;
      const h = (row.shopify_handle || '').trim();
      if (!h) continue;
      expected.add(normalizeHandleForMatch(h));
      n += 1;
    }
    console.log(`--authoritative ${authPath}: merged ${n} HIGH handle(s) into backfill set`);
  } else if (args.includes('--authoritative')) {
    const fall = findLatestAuthoritativeExport();
    if (fall) {
      const { rows, path: authPath } = loadAuthoritativeCsvFile(fall);
      let n = 0;
      for (const row of rows) {
        if ((row.match_confidence || '').trim().toUpperCase() !== 'HIGH') continue;
        const h = (row.shopify_handle || '').trim();
        if (!h) continue;
        expected.add(normalizeHandleForMatch(h));
        n += 1;
      }
      console.log(`--authoritative (default ${authPath}): merged ${n} HIGH handle(s) into backfill set`);
    } else {
      console.warn('No --authoritative path and no mavala_inventory_authoritative-*.csv in exports; skipping');
    }
  }
  if (existsSync(CATALOG_JSON)) {
    const cat = JSON.parse(readFileSync(CATALOG_JSON, 'utf-8'));
    let n = 0;
    if (Array.isArray(cat)) {
      for (const row of cat) {
        const s = String(row?.slug || '').trim();
        if (!s) continue;
        const before = expected.size;
        expected.add(normalizeHandleForMatch(s));
        if (expected.size > before) n += 1;
      }
    }
    console.log(
      `all_products_new.json: merged ${n} unique slug(s) into backfill (exact handle: queries for any handle still missing)`,
    );
  } else {
    console.warn(`Catalog not found at ${CATALOG_JSON} — backfill is only in-stock + authoritative + mavala page`);
  }
  for (const h of expected) {
    if (byNorm.has(h)) continue;
    const q = `handle:"${h.replace(/"/g, '')}"`;
    const json = await adminGQL(BY_HANDLE, { q });
    if (json.errors?.length) {
      console.error(`query ${q}:`, JSON.stringify(json.errors, null, 2));
      process.exit(1);
    }
    for (const n of json.data?.products?.nodes || []) {
      addProduct(byNorm, n, loc);
    }
  }

  const all = [...byNorm.values()].sort((a, b) =>
    a.handle < b.handle ? -1 : 1,
  );
  const cap = new Date().toISOString();
  const payload = {
    capturedAt: cap,
    primaryLocationId: loc,
    productQueries: {
      main: 'mavala',
      backfill: 'handle exact for each in-stock expected_handle not found in first pass',
    },
    products: all,
  };
  const day = cap.slice(0, 10);
  const out = join(__dirname, `snapshot-${day}.json`);
  writeFileSync(out, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`Wrote ${all.length} products to ${out}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
