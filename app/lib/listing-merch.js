import {isMiniColorCardDisabled} from './mini-color-unavailable.js';
import miniColorCollectionAvailability from '~/data/mini-color-collection-availability.json';

/**
 * Listing-only: show the standard “Out of Stock” chip on ProductCard for these handles.
 * Source: mavala_OUT_OF_STOCK.csv (warehouse) + merch add-ons. PDP for these handles
 * returns 404 (see `products.$handle` loader).
 */
const LISTING_FORCED_OUT_OF_STOCK_HANDLES = new Set([
  '10ml-bottles',
  'a-rose-by-any-other-name',
  'baby-nail-scissors',
  'bb-cream',
  'bi-phase-make-up-remover',
  'chronobiological-cream',
  'chronobiological-serum',
  'clippers',
  'correcteur-pen',
  'cosmetic-pencil-sharpener',
  'cotton-gloves',
  'creamy-mascara',
  'cube',
  'cuticle-care',
  'cuticle-nippers',
  'delightful',
  'dream-foundation',
  'duo-satin-eye-shadow-powder',
  'extra-soft-foot-care',
  'eye-base',
  'eye-make-up-remover-lotion',
  'eye-shadow-crayon',
  'eyebrow-pencil',
  'french-manicure-stickers',
  'gift-card',
  'healthy-glow-cream',
  'healthy-glow-kit',
  'healthy-glow-serum',
  'intensive-serum',
  'kabuki-brush',
  'khol-kajal-eye-contour-pencil',
  'lash-party',
  'lip-gloss',
  'lip-liner-pencil',
  'lip-shine',
  'liquid-eye-liner',
  'magic-powder',
  'magic-tree',
  'makeup-corrector',
  'manicure-bowl',
  'manicure-pill',
  'mava-clear',
  'mavala-scientifique-pen',
  'mavalia-concealer',
  'mavalip-lipstick',
  'micellar-water',
  'mini-colors-collection-set',
  'mini-manicure-coffret',
  'multi-moisturizing-kit',
  'nail-brush',
  'nail-nippers',
  'nutri-elixir-kit-e6dml',
  'nutrition-absolute-night-balm',
  'nutrition-essential-serum',
  'nutrition-ultimate-cream',
  'pedi-pads',
  'perfect-manicure',
  'pink-nail-polish-remover',
  'post-artificial-kit',
  'pressed-powder',
  'professional-manicure-tray',
  'rejuvinating-mask',
  'remover-gel',
  'remover-pads',
  'repairing-night-cream',
  'satin-eyelid-powder',
  'scissors',
  'serum-foundation',
  'silky-eye-shadow-waterproof',
  'snow-mask',
  'soft-khol-pencil',
  'star-top-coat',
  'straight-cuticle-scissors',
  'straight-tweezers',
  'tanoa-oil-tiare',
  'time-release-system',
  'toenail-nippers',
  'toning-lotion-pore-detox',
  'wet-and-dry-powder',
]);

/**
 * @param {string | undefined} slug
 */
export function isListingForcedOutOfStock(slug) {
  if (!slug) return false;
  return LISTING_FORCED_OUT_OF_STOCK_HANDLES.has(
    String(slug).toLowerCase().trim(),
  );
}

/**
 * Scraped **Nail Polish Collections** rows (Chili & Spice, Eclectic, …) are themed Mini Color
 * family PDPs. Search loads the full catalog, but many never appear on `/color` (that page
 * only injects fixed slug groups). Until `mini-color-collection-availability.json` has a
 * `perCollection.<slug>` row from audit, we cannot know live shade stock — treat as not
 * sellable for listing/search (same as missing OOS signal). Classics use category **Nail
 * Colour** (e.g. cream-colors), so they are not affected.
 *
 * @param {object | null | undefined} product
 */
function isNailPolishCollectionPageWithoutSnapshot(product) {
  if (!product || typeof product !== 'object') return false;
  if (!Array.isArray(product.categories)) return false;
  if (!product.categories.includes('Nail Polish Collections')) return false;
  const slug = String(product.slug || '').trim();
  if (!slug) return false;
  return miniColorCollectionAvailability.perCollection?.[slug] == null;
}

/**
 * PLP/search “unavailable” row: matches `/color` CollectionCard rules — hidden Mini Color
 * families, zero-stock families (`isMiniColorCardDisabled`), JSON/Storefront `out_of_stock`,
 * or merch-forced list (`isListingForcedOutOfStock`).
 *
 * @param {object | null | undefined} product
 */
export function isProductListingOutOfStock(product) {
  if (!product || typeof product !== 'object') return true;
  const slug = String(product.slug || '').trim();
  if (isMiniColorCardDisabled(slug)) return true;
  if (isNailPolishCollectionPageWithoutSnapshot(product)) return true;
  if (isListingForcedOutOfStock(slug)) return true;
  return product.out_of_stock === true;
}

/**
 * In-stock first, out-of-stock last (order is stable when both match).
 *
 * @param {object[]} products
 * @param {(p: object) => boolean} [isOutOfStock] override for routes with extra rules (e.g. Mini Color)
 */
export function sortProductsInStockFirst(
  products,
  isOutOfStock = isProductListingOutOfStock,
) {
  if (!Array.isArray(products)) return [];
  return [...products].sort((a, b) => {
    const ao = isOutOfStock(a);
    const bo = isOutOfStock(b);
    if (ao === bo) return 0;
    return ao ? 1 : -1;
  });
}

/**
 * Chatbot: a product handle may be recommended/linked by the AI assistant only
 * when it is neither on the merch forced-OOS list nor a zero-stock/hidden
 * Mini Color family. Prevents the bot from linking PDPs that 404 or show
 * "Out of Stock" (e.g. mavalip-lipstick).
 *
 * @param {string | undefined} slug
 */
export function isChatRecommendableHandle(slug) {
  if (!slug) return false;
  const h = String(slug).toLowerCase().trim();
  return !isListingForcedOutOfStock(h) && !isMiniColorCardDisabled(h);
}

/** Categories that mean “nail polish” (Mini Color shades, colour cards, collection buckets). */
const NAIL_POLISH_CATALOG_CATEGORIES = new Set([
  'Nail Colour',
  'Nail Polish Collections',
]);

/**
 * True for mini-color shade PDPs and catalog rows that are only nail polish / colour listings.
 * Used for analytics and inventory reports that should ignore nail polish as a class.
 *
 * @param {string | { slug?: string; categories?: string[] } | null | undefined} productOrSlug
 * @returns {boolean}
 */
export function isNailPolishCatalogProduct(productOrSlug) {
  if (productOrSlug == null) return false;
  if (typeof productOrSlug === 'string') {
    return String(productOrSlug).toLowerCase().trim().startsWith('mavala-shade-');
  }
  const slug = String(productOrSlug?.slug || '')
    .toLowerCase()
    .trim();
  if (slug.startsWith('mavala-shade-')) return true;
  const cats = Array.isArray(productOrSlug?.categories)
    ? productOrSlug.categories
    : [];
  for (const c of cats) {
    if (NAIL_POLISH_CATALOG_CATEGORIES.has(String(c))) return true;
  }
  return false;
}
