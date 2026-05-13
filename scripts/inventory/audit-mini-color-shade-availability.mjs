/**
 * Live Shopify: which mavala-shade-* products have stock at the primary location,
 * and which "Mini Color" family cards (classics + *-shades) have **zero** in-stock shades.
 *
 * Requires: .env.local with SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET, PUBLIC_STORE_DOMAIN,
 *           SHOPIFY_PRIMARY_LOCATION_ID (see scripts/inventory/check-scopes.mjs)
 *
 * Usage:
 *   node scripts/inventory/audit-mini-color-shade-availability.mjs
 *   node scripts/inventory/audit-mini-color-shade-availability.mjs --no-write
 */
import {readFileSync, writeFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {adminGQL, requireCreds} from './lib/admin-client.mjs';
import {normalizeHandleForMatch} from './lib/match-handles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');

const args = process.argv.slice(2);
const NO_WRITE = args.includes('--no-write');

const CLASSICS_SLUGS = ['the-basics', 'cream-colors', 'pearl-colors'];
const SHADES_SLUGS = [
  'white-shades',
  'nude-shades',
  'pink-shades',
  'red-shades',
  'coral-shades',
  'orange-shades',
  'purple-shades',
  'burgundy-shades',
  'blue-shades',
  'green-shades',
  'yellow-shades',
  'gold-shades',
  'brown-shades',
  'grey-shades',
  'black-shades',
];

const MINI_COLOR_CARD_SLUGS = [...CLASSICS_SLUGS, ...SHADES_SLUGS];

/** Collections tab (hidden PDPs) — include in perCollection for in-stock labels only */
const HIDDEN_COLLECTION_SLUGS = [
  'pop-wave',
  'neo-nudes',
  'terra-topia',
  'yummy',
  'whisper',
  'timeless',
  'color-block',
  'digital-art',
  'bio-colors',
  'tandem',
  'delight',
  'sofuture',
  'prismatic',
  'color-vibe',
  'iconic',
  'bubble-gum',
  'cyber-chic',
  'blush-colors',
  'new-look',
  'cosmic',
  'chill-relax',
  'heritage',
  'pastel-fiesta',
  'solaris',
];

/**
 * Other `app/data/color_mapping_*.json` families (e.g. charming, poolside) so audit
 * fills `perCollection` and `isMiniColorCardDisabled` / search stay aligned after regen.
 */
function extraFamilySlugsFromMappingFiles() {
  const dir = join(ROOT, 'app', 'data');
  const base = new Set([
    ...MINI_COLOR_CARD_SLUGS,
    ...HIDDEN_COLLECTION_SLUGS,
  ]);
  /** @type {string[]} */
  const out = [];
  for (const f of readdirSync(dir)) {
    const m = f.match(/^color_mapping_(.+)\.json$/);
    if (!m) continue;
    const slug = m[1];
    if (!base.has(slug)) out.push(slug);
  }
  return out.sort((a, b) => a.localeCompare(b));
}

const ALL_FAMILY_SLUGS_FOR_PER_COLLECTION = [
  ...MINI_COLOR_CARD_SLUGS,
  ...HIDDEN_COLLECTION_SLUGS,
  ...extraFamilySlugsFromMappingFiles(),
];

const PRODUCTS_PER_PAGE = 30;
const VARIANTS_PER_PRODUCT = 5;
const INVENTORY_LEVELS = 5;

const PRODUCT_FRAG = `
  id
  handle
  status
  tracksInventory
  variants(first: ${VARIANTS_PER_PRODUCT}) {
    nodes {
      id
      inventoryQuantity
      inventoryItem {
        id
        inventoryLevels(first: ${INVENTORY_LEVELS}) {
          nodes {
            location { id }
            quantities(names: ["available"]) { name quantity }
          }
        }
      }
    }
  }
`;

const PRODUCTS_PAGE = `#graphql
  query MavalaShadePage($cursor: String) {
    products(first: ${PRODUCTS_PER_PAGE}, after: $cursor, sortKey: UPDATED_AT, query: "mavala") {
      pageInfo { hasNextPage endCursor }
      nodes { ${PRODUCT_FRAG} }
    }
  }
`;

/**
 * @param {string} shadeName
 */
function shadeNameToHandle(shadeName) {
  const raw = String(shadeName ?? '').trim();
  const m = raw.match(/^(\d+)/);
  const num = m?.[1] ?? '';
  if (!num) return '';
  const rest = raw
    .replace(/^\d+\s*/, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return rest ? `mavala-shade-${num}-${rest}` : `mavala-shade-${num}`;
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
function shadeHandleInStock(loc, node) {
  if (!node?.handle || !String(node.handle).startsWith('mavala-shade-')) {
    return false;
  }
  if (node.status && node.status !== 'ACTIVE') return false;
  const v0 = node.variants?.nodes?.[0];
  if (!v0) return false;
  const tracks = node.tracksInventory;
  if (!tracks) {
    // Not tracking: treat as sellable if product is active (avoids false "all OOS")
    return true;
  }
  const avail = primaryAvailable(loc, v0.inventoryItem);
  if (avail != null) return avail > 0;
  return (v0.inventoryQuantity ?? 0) > 0;
}

/**
 * @param {string} slug
 * @returns {string[]}
 */
function shadeNamesForFamilySlug(slug) {
  const path = join(ROOT, 'app', 'data', `color_mapping_${slug}.json`);
  if (!existsSync(path)) {
    console.warn(`Missing mapping file: color_mapping_${slug}.json`);
    return [];
  }
  const j = JSON.parse(readFileSync(path, 'utf-8'));
  /** @type {Set<string>} */
  const names = new Set();
  const details = j.shade_details;
  if (Array.isArray(details)) {
    for (const s of details) {
      if (s?.name) names.add(String(s.name).trim());
    }
  }
  const groups = j.color_groups;
  if (groups && typeof groups === 'object') {
    for (const arr of Object.values(groups)) {
      if (!Array.isArray(arr)) continue;
      for (const n of arr) {
        if (n) names.add(String(n).trim());
      }
    }
  }
  return [...names].filter(Boolean);
}

async function main() {
  requireCreds(() => {});
  const loc = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim();
  if (!loc) {
    console.error('Set SHOPIFY_PRIMARY_LOCATION_ID in .env.local');
    process.exit(1);
  }

  /** @type {Map<string, { inStock: boolean }>} */
  const byHandle = new Map();
  let cursor = null;
  let hasNext = true;
  while (hasNext) {
    const json = await adminGQL(PRODUCTS_PAGE, {cursor});
    if (json.errors?.length) {
      console.error(JSON.stringify(json.errors, null, 2));
      process.exit(1);
    }
    const conn = json.data?.products;
    hasNext = Boolean(conn?.pageInfo?.hasNextPage);
    cursor = conn?.pageInfo?.endCursor || null;
    for (const n of conn?.nodes || []) {
      const h = n?.handle;
      if (!h || !String(h).startsWith('mavala-shade-')) continue;
      const inStock = shadeHandleInStock(loc, n);
      byHandle.set(normalizeHandleForMatch(h), {inStock, handle: h});
    }
  }

  const inStockHandles = [...byHandle.entries()]
    .filter(([, v]) => v.inStock)
    .map(([, v]) => v.handle)
    .sort((a, b) => a.localeCompare(b));

  /** @type {Record<string, { expectedHandles: string[]; inStockHandles: string[]; inStockCount: number; zeroStock: boolean }>} */
  const perCollection = {};
  /** @type {string[]} */
  const oosCollectionHandles = [];

  for (const slug of ALL_FAMILY_SLUGS_FOR_PER_COLLECTION) {
    const names = shadeNamesForFamilySlug(slug);
    const expectedHandles = [
      ...new Set(names.map(shadeNameToHandle).filter(Boolean)),
    ];
    const inStockForFamily = expectedHandles.filter((h) => {
      const rec = byHandle.get(normalizeHandleForMatch(h));
      return rec?.inStock;
    });
    const zeroStock = inStockForFamily.length === 0;
    perCollection[slug] = {
      expectedHandles,
      inStockHandles: inStockForFamily,
      inStockCount: inStockForFamily.length,
      zeroStock,
    };
    if (zeroStock && MINI_COLOR_CARD_SLUGS.includes(slug)) {
      oosCollectionHandles.push(slug);
    }
  }

  const out = {
    generatedAt: new Date().toISOString(),
    primaryLocationId: loc,
    inStockShadeCount: inStockHandles.length,
    inStockShadeHandles: inStockHandles,
    oosCollectionHandles,
    perCollection,
  };

  const outPath = join(ROOT, 'app', 'data', 'mini-color-collection-availability.json');
  if (!NO_WRITE) {
    writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n', 'utf-8');
    console.log(`Wrote ${outPath}`);
  }

  console.log('\n--- In-stock shade products (mavala-shade-*) at primary location ---');
  console.log(`Count: ${inStockHandles.length}`);
  console.log(inStockHandles.join('\n'));

  console.log('\n--- Mini Color family cards with ZERO in-stock shades ---');
  console.log(
    oosCollectionHandles.length
      ? oosCollectionHandles.join('\n')
      : '(none)',
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
