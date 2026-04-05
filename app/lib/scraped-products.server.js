import allProducts from '~/data/products/all_products_new.json';

/** @type {Map<string, object> | null} */
let bySlug = null;

function getIndex() {
  if (!bySlug) {
    bySlug = new Map();
    for (const p of allProducts) {
      const slug = typeof p.slug === 'string' ? p.slug.toLowerCase() : '';
      if (slug) bySlug.set(slug, p);
    }
  }
  return bySlug;
}

/**
 * @param {string | undefined} handle
 * @returns {object | null}
 */
export function getScrapedProductByHandle(handle) {
  if (!handle) return null;
  return getIndex().get(handle.toLowerCase()) ?? null;
}
