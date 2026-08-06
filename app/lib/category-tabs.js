import {
  isProductListingOutOfStock,
  sortProductsInStockFirst,
} from '~/lib/listing-merch';

/**
 * Tab IDs hidden from category filtration bars. Section data stays in page JSON
 * so tabs can be restored when stock returns.
 *
 * @type {Record<string, string[]>}
 */
export const ARCHIVED_CATEGORY_TAB_IDS = {
  'face-lips': ['complexion', 'anti-age'],
  'eye-beauty': ['eye-make-up', 'eyebrows', 'eye-lids'],
  color: ["Mini Color's Collection", 'Mini Bio'],
};

/** Mini Color shade families hidden from `/color` grids (0 in-stock). */
export const ARCHIVED_COLOR_FAMILY_SLUGS = [
  'the-basics',
  'blue-shades',
  'yellow-shades',
  'brown-shades',
];

/**
 * @param {object[] | null | undefined} products
 */
export function countInStockProducts(products) {
  if (!Array.isArray(products)) return 0;
  return products.filter((p) => !isProductListingOutOfStock(p)).length;
}

/**
 * Drop archived tabs, sort products in-stock first, order tabs by in-stock count
 * (descending). Ties keep the caller's original tab order.
 *
 * @param {Array<{id: string; label?: string; products?: object[]}>} tabs
 * @param {string} routeKey e.g. `face-lips`
 * @param {{
 *   countInStock?: (products: object[]) => number;
 *   hideZeroStockTabs?: boolean;
 * }} [options]
 */
export function prepareCategoryTabs(tabs, routeKey, options = {}) {
  const {
    countInStock = countInStockProducts,
    hideZeroStockTabs = false,
  } = options;
  const archived = new Set(ARCHIVED_CATEGORY_TAB_IDS[routeKey] ?? []);

  return tabs
    .map((tab, index) => ({
      ...tab,
      products: sortProductsInStockFirst(tab.products ?? []),
      _order: index,
      inStockCount: countInStock(tab.products),
    }))
    .filter((tab) => {
      if (archived.has(tab.id)) return false;
      if ((tab.products?.length ?? 0) === 0) return false;
      if (hideZeroStockTabs && tab.inStockCount === 0) return false;
      return true;
    })
    .sort((a, b) => {
      if (b.inStockCount !== a.inStockCount) {
        return b.inStockCount - a.inStockCount;
      }
      return a._order - b._order;
    })
    .map(({_order, inStockCount, ...tab}) => tab);
}
