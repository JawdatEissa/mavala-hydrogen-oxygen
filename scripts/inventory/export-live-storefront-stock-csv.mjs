/**
 * Live catalog stock export: prefers Storefront `Product.availableForSale` (customer view).
 * If the Storefront token is rejected (HTTP 401) or missing, falls back to Admin API:
 * same availability rule as `sync-json-flag.mjs` (primary location qty + `tracksInventory`).
 *
 *   In stock     — available to sell (Storefront) or Admin proxy says in stock
 *   Out of stock — not available
 *   Not in Shopify — no product for this handle
 *
 * Usage:
 *   npm run inventory:export-csv:live
 *   node scripts/inventory/export-live-storefront-stock-csv.mjs --out path/to/file.csv
 *   node scripts/inventory/export-live-storefront-stock-csv.mjs --admin-only
 *
 * Env: PUBLIC_STORE_DOMAIN; for Storefront: PUBLIC_STOREFRONT_API_TOKEN (or PRIVATE_).
 *      For Admin fallback: SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET, SHOPIFY_PRIMARY_LOCATION_ID
 */
import dotenv from 'dotenv';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { adminGQL, requireCreds } from './lib/admin-client.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
dotenv.config({ path: join(ROOT, '.env.local') });
dotenv.config({ path: join(ROOT, '.env') });

const CATALOG = join(ROOT, 'app', 'data', 'all_products_new.json');

const args = process.argv.slice(2);
const adminOnly = args.includes('--admin-only');
const oi = args.indexOf('--out');
const outPath =
  oi >= 0 && args[oi + 1]
    ? join(process.cwd(), args[oi + 1])
    : join(
        __dirname,
        'exports',
        `inventory-live-storefront-${new Date().toISOString().slice(0, 10)}.csv`,
      );

const domain =
  process.env.PUBLIC_STORE_DOMAIN?.replace(/^https?:\/\//, '').trim() || '';
const sfVersion =
  process.env.PUBLIC_STOREFRONT_API_VERSION?.trim() || '2026-01';
const sfToken =
  process.env.PRIVATE_STOREFRONT_API_TOKEN?.trim() ||
  process.env.PUBLIC_STOREFRONT_API_TOKEN?.trim() ||
  '';

const CHUNK = 12;
const ADMIN_CONCURRENCY = 8;
const VARIANTS_PER_PRODUCT = 10;
const INVENTORY_LEVELS = 5;

const PRODUCT_FRAG = `
  id
  title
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

const BY_HANDLE = `#graphql
  query OneHandle($q: String!) {
    products(first: 5, query: $q) {
      nodes { ${PRODUCT_FRAG} }
    }
  }
`;

/**
 * @param {string} s
 */
function csvCell(s) {
  const t = String(s ?? '');
  if (/[",\n\r]/.test(t)) return `"${t.replace(/"/g, '""')}"`;
  return t;
}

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
 * @param {any} p
 * @returns {boolean}
 */
function isAvailable(p) {
  if (p && p.tracksInventory === false) {
    return true;
  }
  for (const v of p.variants || []) {
    if (
      typeof v.availableAtPrimaryLocation === 'number' &&
      v.availableAtPrimaryLocation > 0
    ) {
      return true;
    }
    if (typeof v.inventoryQuantity === 'number' && v.inventoryQuantity > 0) {
      return true;
    }
  }
  return false;
}

/**
 * @param {string} query
 * @param {Record<string, unknown>} variables
 */
async function storefrontGQL(query, variables) {
  const url = `https://${domain}/api/${sfVersion}/graphql.json`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': sfToken,
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok) {
    const hint =
      res.status === 401
        ? ' Check PUBLIC_STORE_DOMAIN and a valid Storefront access token in .env.local'
        : '';
    throw new Error(
      `Storefront HTTP ${res.status}: ${JSON.stringify(json).slice(0, 500)}${hint}`,
    );
  }
  if (json.errors?.length) {
    const msg = json.errors.map((e) => e.message).join('; ');
    throw new Error(`Storefront GraphQL: ${msg}`);
  }
  return json.data;
}

/**
 * @param {string[]} handles lower-case
 * @returns {Promise<Map<string, { availableForSale: boolean, title: string } | null>>}
 */
async function fetchAvailabilityByHandles(handles) {
  const out = new Map();
  for (let i = 0; i < handles.length; i += CHUNK) {
    const chunk = handles.slice(i, i + CHUNK);
    const selections = chunk
      .map(
        (handle, j) =>
          `  c${i}_${j}: product(handle: ${JSON.stringify(
            handle,
          )}) { handle availableForSale title }`,
      )
      .join('\n');
    const query = `#graphql
      query LiveStock${i} {
${selections}
      }
    `;
    const data = await storefrontGQL(query, {});
    for (let j = 0; j < chunk.length; j++) {
      const key = `c${i}_${j}`;
      const node = data?.[key];
      const h = chunk[j];
      if (!node?.handle) {
        out.set(h, null);
      } else {
        out.set(String(node.handle).toLowerCase(), {
          availableForSale: Boolean(node.availableForSale),
          title: String(node.title || '').trim(),
        });
      }
    }
  }
  return out;
}

/**
 * @param {string[]} handles
 * @returns {Promise<Map<string, { availableForSale: boolean, title: string } | null>>}
 */
async function fetchAvailabilityByHandlesAdmin(handles) {
  const loc = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim();
  if (!loc) {
    throw new Error(
      'Set SHOPIFY_PRIMARY_LOCATION_ID in .env.local for Admin API fallback',
    );
  }
  requireCreds(() => {});
  const out = new Map();
  for (let i = 0; i < handles.length; i += ADMIN_CONCURRENCY) {
    const chunk = handles.slice(i, i + ADMIN_CONCURRENCY);
    await Promise.all(
      chunk.map(
        (h) =>
          new Promise((resolve) => {
            (async () => {
              const q = `handle:"${h.replace(/"/g, '')}"`;
              try {
                const json = await adminGQL(BY_HANDLE, { q });
                if (json.errors?.length) {
                  out.set(
                    h,
                    null,
                  );
                  return resolve();
                }
                const node = json.data?.products?.nodes?.[0];
                if (!node?.handle) {
                  out.set(h, null);
                  return resolve();
                }
                if (node.status && node.status !== 'ACTIVE') {
                  out.set(String(node.handle).toLowerCase(), {
                    availableForSale: false,
                    title: String(node.title || '').trim(),
                  });
                  return resolve();
                }
                const mapped = mapProductNode(loc, node);
                out.set(String(node.handle).toLowerCase(), {
                  availableForSale: isAvailable(mapped),
                  title: String(node.title || '').trim(),
                });
              } catch {
                out.set(h, null);
              }
              resolve();
            })();
          }),
      ),
    );
  }
  return out;
}

/**
 * @param {string} msg
 * @returns {boolean}
 */
function isUnauthorizedError(msg) {
  return /401|UNAUTHORIZED|Storefront HTTP 401/i.test(String(msg));
}

async function main() {
  if (!domain) {
    console.error('Missing PUBLIC_STORE_DOMAIN in .env.local');
    process.exit(1);
  }

  const raw = readFileSync(CATALOG, 'utf-8');
  const arr = JSON.parse(raw);
  if (!Array.isArray(arr)) {
    throw new Error('Expected array in all_products_new.json');
  }

  const rows = [];
  const handleList = [];
  for (const row of arr) {
    const slug = String(row.slug ?? '').trim();
    if (!slug) continue;
    const h = slug.toLowerCase();
    handleList.push(h);
    rows.push({ slug, h, row });
  }

  const unique = [...new Set(handleList)];

  /** @type {Map<string, { availableForSale: boolean, title: string } | null>} */
  let byHandle;
  /** @type {string} */
  let dataSource;
  /** @type {string} */
  let metaNote =
    'storefront_status: In/Out = Product.availableForSale (Storefront) or Admin inventory proxy if fallback.';

  if (adminOnly) {
    console.log(
      `Admin API only: ${unique.length} handles (concurrency ${ADMIN_CONCURRENCY})…`,
    );
    byHandle = await fetchAvailabilityByHandlesAdmin(unique);
    dataSource = `admin_api_live:${domain}`;
    metaNote +=
      ' --admin-only: not using Storefront. Untracked inventory = In stock (same as sync-json).';
  } else if (sfToken) {
    try {
      console.log(
        `Querying Storefront API for ${unique.length} unique handles (batched)…`,
      );
      byHandle = await fetchAvailabilityByHandles(unique);
      dataSource = `storefront_api_live:${domain}`;
    } catch (e) {
      if (!isUnauthorizedError((/** @type {Error} */ (e))?.message)) {
        throw e;
      }
      console.warn(
        'Storefront API returned 401 — using Admin API fallback (fix Storefront token for exact web parity).',
      );
      byHandle = await fetchAvailabilityByHandlesAdmin(unique);
      dataSource = `admin_api_proxy:${domain}`;
      metaNote +=
        ' Storefront 401: Admin uses primary-location inventory; untracked = In stock — regenerate Headless token for customer-exact list.';
    }
  } else {
    console.log(
      'No Storefront token — using Admin API for ' + unique.length + ' handles…',
    );
    byHandle = await fetchAvailabilityByHandlesAdmin(unique);
    dataSource = `admin_api_proxy:${domain}`;
  }

  const header = [
    'index',
    'shopify_handle',
    'title_catalog',
    'title_shopify',
    'primary_category',
    'categories',
    'storefront_status',
    'available_for_sale',
    'data_source',
  ];
  const lines = [header.join(',')];

  let inStock = 0;
  let outOfStock = 0;
  let notInShopify = 0;
  let i = 0;

  for (const { slug, h, row } of rows) {
    i += 1;
    const titleCatalog = String(row.title ?? '').trim();
    const cats = Array.isArray(row.categories) ? row.categories : [];
    const primary = cats[0] != null ? String(cats[0]) : '';
    const catsJoined = cats.map((c) => String(c)).join(' | ');

    const node = byHandle.get(h);
    let status;
    let afs = '';
    let titleShop = '';

    if (node == null) {
      status = 'Not in Shopify';
      notInShopify += 1;
    } else {
      titleShop = node.title;
      afs = node.availableForSale ? 'true' : 'false';
      if (node.availableForSale) {
        status = 'In stock';
        inStock += 1;
      } else {
        status = 'Out of stock';
        outOfStock += 1;
      }
    }

    lines.push(
      [
        i,
        csvCell(slug),
        csvCell(titleCatalog),
        csvCell(titleShop),
        csvCell(primary),
        csvCell(catsJoined),
        csvCell(status),
        afs,
        csvCell(dataSource),
      ].join(','),
    );
  }

  lines.push('');
  lines.push('section,metric,value');
  lines.push(['totals', 'total_products', i].join(','));
  lines.push(['totals', 'in_stock_count', inStock].join(','));
  lines.push(['totals', 'out_of_stock_count', outOfStock].join(','));
  lines.push(['totals', 'not_in_shopify_count', notInShopify].join(','));
  lines.push(['meta', 'note', csvCell(metaNote)].join(','));

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, lines.join('\n') + '\n', 'utf-8');
  console.log(
    `Wrote ${i} rows to ${outPath} — in stock: ${inStock}, out of stock: ${outOfStock}, not in Shopify: ${notInShopify} [${dataSource}]`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
