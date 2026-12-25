import RETIRED_PRODUCT_REDIRECTS from '~/data/retired-product-redirects.json';
import {isMiniColorCardDisabled} from '~/lib/mini-color-unavailable.js';

/**
 * Permanently discontinued PDPs — status codes, redirect targets, crawl policy.
 *
 * ---------------------------------------------------------------------------
 * WHY 410 AND NOT 404
 * ---------------------------------------------------------------------------
 * These handles used to throw a bare 404. Google treats 404 as "maybe it comes
 * back" and keeps re-requesting the URL for months; 410 Gone means "this is
 * over" and drops it from the index materially faster. With 103 retired handles
 * served on two locales (EN + /fr-ca) that is 206 URLs Googlebot no longer has
 * a reason to keep fetching.
 *
 * 410 is deliberately irreversible-ish. Only put a handle on the retired lists
 * when the product is genuinely discontinued. For a temporary stockout keep the
 * PDP live and let the "Out of Stock" state render — deindexing a product you
 * intend to sell again costs months of ranking to rebuild.
 *
 * ---------------------------------------------------------------------------
 * SOURCE OF TRUTH
 * ---------------------------------------------------------------------------
 * `app/data/retired-product-redirects.json` is GENERATED from the two
 * hand-maintained lists:
 *
 *   - `LISTING_FORCED_OUT_OF_STOCK_HANDLES` (app/lib/listing-merch.js)
 *   - `HIDDEN_COLLECTION_CATEGORY_HANDLES` (app/lib/hidden-collection-categories.js)
 *
 * After editing either list run:
 *
 *   node scripts/generate-retired-redirects.mjs
 *
 * `scripts/verify-retired-redirects.mjs` fails CI if the generated file has
 * drifted, so the two cannot silently disagree.
 */

/** @type {Record<string, string>} */
const REDIRECTS = RETIRED_PRODUCT_REDIRECTS;

const RETIRED_HANDLES = new Set(Object.keys(REDIRECTS));

/**
 * Response headers for a retired PDP.
 *
 * `X-Robots-Tag` is belt-and-braces: a 410 body is never indexed anyway, but
 * the header also covers the case where a CDN or middleware rewrites the status
 * on the way out. `no-store` keeps a retired PDP from being cached at the edge
 * if the handle is ever revived.
 */
export const RETIRED_RESPONSE_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

/**
 * @param {string | null | undefined} handle
 * @returns {boolean}
 */
export function isRetiredProductHandle(handle) {
  if (!handle) return false;
  return RETIRED_HANDLES.has(String(handle).toLowerCase().trim());
}

/**
 * Category page a retired handle should 301 to when it is reached through a
 * *legacy* URL that carries link equity (`/all-products/…`, `/EN-CA/…`).
 *
 * Returns null for handles that are not retired, so callers can tell "no
 * redirect needed" apart from "retired, send them to /nail-care".
 *
 * Note the asymmetry, and it is deliberate: the canonical `/products/:handle`
 * URL for a retired product returns **410**, while a legacy alias for the same
 * product **301s to the category**. The canonical URL is what Google has
 * indexed and what we want dropped; the legacy alias is what third-party links
 * point at and what we want to keep passing equity.
 *
 * @param {string | null | undefined} handle
 * @param {{locale?: 'en' | 'fr'}} [options]
 * @returns {string | null}
 */
export function retiredCategoryPathFor(handle, {locale = 'en'} = {}) {
  if (!handle) return null;
  const path = REDIRECTS[String(handle).toLowerCase().trim()];
  if (!path) return null;
  return locale === 'fr' ? frCategoryPath(path) : path;
}

/**
 * French twin of a category path.
 *
 * Every target in the generated map (`/color`, `/face-lips`, `/eye-beauty`,
 * `/nail-care`, `/hand-care`, `/foot-care`, `/collections/gifts`) has a
 * deployed `/fr-ca` route — the same list as `categoryWithFr` in
 * `sitemap.custom[.xml].jsx`. Guarded anyway so a future target added without a
 * French route degrades to the English page rather than a 404.
 *
 * @param {string} path
 * @returns {string}
 */
function frCategoryPath(path) {
  return FR_CATEGORY_ROUTES.has(path) ? `/fr-ca${path}` : path;
}

const FR_CATEGORY_ROUTES = new Set([
  '/color',
  '/face-lips',
  '/eye-beauty',
  '/nail-care',
  '/hand-care',
  '/foot-care',
  '/collections/gifts',
]);

/** Total retired handles — used by the verification script. */
export const RETIRED_HANDLE_COUNT = RETIRED_HANDLES.size;

export {RETIRED_HANDLES};

/**
 * ---------------------------------------------------------------------------
 * ZERO-STOCK MINI COLOR FAMILIES — a different population, on purpose
 * ---------------------------------------------------------------------------
 * `isMiniColorCardDisabled()` covers two things: the 24 hidden collection
 * handles (permanent, already in RETIRED_HANDLES) and any shade family whose
 * inventory audit found zero in-stock shades. That second group is **inventory
 * state, not a discontinuation** — `mini-color-collection-availability.json` is
 * regenerated by `scripts/inventory/audit-mini-color-shade-availability.mjs`,
 * and a family can come back in stock.
 *
 * So they get different treatment:
 *
 *   permanent (RETIRED_HANDLES)  → 410 Gone, deindex, never coming back
 *   zero-stock family            → 404 + noindex, pruned from the sitemap
 *
 * 410-ing a family that restocks next quarter would deindex a page we want back,
 * and re-earning those rankings takes months. 404 + sitemap exclusion stops the
 * crawl waste without burning the URL.
 *
 * @param {string | null | undefined} handle
 * @returns {boolean}
 */
export function isTemporarilyUnservableHandle(handle) {
  if (!handle) return false;
  const h = String(handle).toLowerCase().trim();
  return !RETIRED_HANDLES.has(h) && isMiniColorCardDisabled(h);
}

/**
 * Any handle whose PDP does not serve a page — permanent or inventory-driven.
 *
 * This is the predicate the sitemap must use. Advertising a URL that answers
 * 404 or 410 is wasted crawl either way, and the two populations are computed
 * from different sources, so checking only one of them leaves a gap. That gap
 * was real: 13 zero-stock families were still being submitted after the first
 * pass of this work, because pruning checked the static retired map while the
 * loader also checked the dynamic availability file.
 *
 * @param {string | null | undefined} handle
 * @returns {boolean}
 */
export function isUnservablePdpHandle(handle) {
  return (
    isRetiredProductHandle(handle) ||
    isTemporarilyUnservableHandle(handle) ||
    isNonBrowsableSku(handle)
  );
}

/**
 * Internal SKUs that exist in Shopify for mechanics, not for browsing.
 *
 * `free-gift` is added to the cart automatically once the subtotal clears
 * `FREE_GIFT_THRESHOLD_CAD` (see `app/routes/cart.jsx`). It has to be published
 * for the cart mutation to reference it, but it is not a product anyone should
 * land on from search — it has no real PDP content and ranking it would be
 * actively confusing.
 *
 * Excluded from the sitemap only. The PDP is deliberately left serving, because
 * the cart line item resolves through the same handle.
 *
 * @param {string | null | undefined} handle
 * @returns {boolean}
 */
export function isNonBrowsableSku(handle) {
  if (!handle) return false;
  return NON_BROWSABLE_SKUS.has(String(handle).toLowerCase().trim());
}

const NON_BROWSABLE_SKUS = new Set(['free-gift']);

/**
 * Category page for any unservable handle, for legacy-URL redirects.
 *
 * Zero-stock families are all nail-polish shade families, so `/color` is the
 * exact match — the same target the hidden collection handles already use.
 *
 * @param {string | null | undefined} handle
 * @param {{locale?: 'en' | 'fr'}} [options]
 * @returns {string | null}
 */
export function unservableCategoryPathFor(handle, {locale = 'en'} = {}) {
  const retiredPath = retiredCategoryPathFor(handle, {locale});
  if (retiredPath) return retiredPath;
  if (!isTemporarilyUnservableHandle(handle)) return null;
  return locale === 'fr' ? '/fr-ca/color' : '/color';
}
