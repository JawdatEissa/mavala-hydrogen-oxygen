/**
 * Generates `app/data/retired-product-redirects.json` — the handle → category
 * path map used for 301s away from permanently discontinued PDPs.
 *
 * WHY A GENERATED FILE
 * --------------------
 * The retired set is the union of two hand-maintained lists
 * (`LISTING_FORCED_OUT_OF_STOCK_HANDLES`, `HIDDEN_COLLECTION_CATEGORY_HANDLES`)
 * and the category for each handle lives in `all-products.json` (203 entries,
 * ~1 MB). Importing that catalogue into a route module just to look up a
 * category would pull it into the server bundle on every request path that can
 * 404 — including the splat route, which is the hottest 404 path there is.
 *
 * So the lookup is flattened ahead of time into a ~4 KB map. Re-run this after
 * editing either list:
 *
 *   node scripts/generate-retired-redirects.mjs
 *
 * The script fails loudly rather than emitting a partial map: an unmapped
 * category would silently become a homepage redirect, which Google treats as a
 * soft 404 across the whole group.
 */
import {readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

/**
 * Category → live category route.
 *
 * Targets are the *destination* of the redirect-only routes, never the
 * redirect-only route itself — `/skincare`, `/complexion`, `/lips`,
 * `/eye-care` and `/accessories` all 301 elsewhere, and pointing here would
 * build a two-hop chain for no reason.
 */
const CATEGORY_ROUTES = {
  'Nail Polish Collections': '/color',
  'Nail Colour': '/color',
  'Gift Sets': '/collections/gifts',
  'Manicure Essentials': '/nail-care',
  'Nail Polish Removers': '/nail-care',
  'Nail Repair': '/nail-care',
  'Cuticle Care': '/nail-care',
  Skincare: '/face-lips',
  Complexion: '/face-lips',
  'Lip Colour': '/face-lips',
  'Eye Colour': '/eye-beauty',
  'Eyebrows & Lashes': '/eye-beauty',
  'Makeup Removers': '/eye-beauty',
  'Hand care': '/hand-care',
  'Hair & Body': '/hand-care',
  'Foot Care': '/foot-care',
};

/**
 * Handles that are retired but absent from `all-products.json`, so there is no
 * category to look up. Listed explicitly so they cannot silently fall through.
 */
const MANUAL_ROUTES = {
  'intensive-serum': '/face-lips',
  'toning-lotion-pore-detox': '/face-lips',
};

/** Every hidden Mini Color family is a nail-polish family — `/color` is exact. */
const HIDDEN_COLLECTION_ROUTE = '/color';

function extractQuotedList(source, pattern) {
  const match = pattern.exec(source);
  if (!match) throw new Error(`could not locate list with ${pattern}`);
  return [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
}

const listingMerch = readFileSync(join(root, 'app/lib/listing-merch.js'), 'utf8');
const hiddenSource = readFileSync(
  join(root, 'app/lib/hidden-collection-categories.js'),
  'utf8',
);

const forcedOos = extractQuotedList(
  listingMerch,
  /LISTING_FORCED_OUT_OF_STOCK_HANDLES = new Set\(\[([\s\S]*?)\]\)/,
);
const hidden = extractQuotedList(
  hiddenSource,
  /HIDDEN_COLLECTION_CATEGORY_HANDLES = \[([\s\S]*?)\]/,
);

const catalogue = JSON.parse(
  readFileSync(join(root, 'app/data/all-products.json'), 'utf8'),
);
const categoryByHandle = new Map(
  catalogue
    .filter((p) => p?.slug)
    .map((p) => [p.slug, (p.categories || [])[0] || null]),
);

/** @type {Record<string, string>} */
const map = {};
/** @type {string[]} */
const unresolved = [];

for (const handle of hidden) map[handle] = HIDDEN_COLLECTION_ROUTE;

for (const handle of forcedOos) {
  if (map[handle]) continue;
  if (MANUAL_ROUTES[handle]) {
    map[handle] = MANUAL_ROUTES[handle];
    continue;
  }
  const category = categoryByHandle.get(handle);
  const route = category ? CATEGORY_ROUTES[category] : null;
  if (!route) {
    unresolved.push(`${handle} (category: ${category ?? 'not in catalogue'})`);
    continue;
  }
  map[handle] = route;
}

if (unresolved.length) {
  console.error(
    'Unmapped retired handles — add the category to CATEGORY_ROUTES or the ' +
      'handle to MANUAL_ROUTES, then re-run:\n  ' +
      unresolved.join('\n  '),
  );
  process.exit(1);
}

const sorted = Object.fromEntries(
  Object.entries(map).sort(([a], [b]) => a.localeCompare(b)),
);

writeFileSync(
  join(root, 'app/data/retired-product-redirects.json'),
  `${JSON.stringify(sorted, null, 2)}\n`,
  'utf8',
);

/**
 * Second output: the catalogue handles that a **bare** legacy path may redirect
 * to (`/liquid-eye-liner` → `/products/liquid-eye-liner`).
 *
 * This list is the allow-list for that rule and it exists specifically to keep
 * the rule narrow. Redirecting any unmatched single segment to `/products/<it>`
 * would turn every typo and every future route into a redirect, and would mask
 * genuine 404s. Only handles we know were once real products qualify.
 */
const catalogueHandles = [
  ...new Set(catalogue.map((p) => p?.slug).filter(Boolean)),
].sort();

writeFileSync(
  join(root, 'app/data/legacy-product-handles.json'),
  `${JSON.stringify(catalogueHandles, null, 2)}\n`,
  'utf8',
);
console.log(
  `Wrote app/data/legacy-product-handles.json — ${catalogueHandles.length} catalogue handles`,
);

const counts = Object.values(sorted).reduce((acc, route) => {
  acc[route] = (acc[route] || 0) + 1;
  return acc;
}, /** @type {Record<string, number>} */ ({}));

console.log(
  `Wrote app/data/retired-product-redirects.json — ${
    Object.keys(sorted).length
  } handles (${forcedOos.length} forced-OOS + ${hidden.length} hidden)`,
);
for (const [route, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(n).padStart(3)}  → ${route}`);
}
