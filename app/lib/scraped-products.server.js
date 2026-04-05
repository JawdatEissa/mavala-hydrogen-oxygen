/** @type {Promise<Map<string, object>> | null} */
let indexPromise = null;

/**
 * Build slug → product map from fetched JSON (one fetch per worker isolate, cached).
 * JSON lives in public/data so it is deployed as a static asset, not inlined in the worker bundle.
 *
 * @param {Request} request
 */
async function getIndex(request) {
  if (!indexPromise) {
    indexPromise = (async () => {
      const url = new URL('/data/all_products_new.json', request.url).toString();
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Scraped products JSON: ${res.status}`);
      }
      const allProducts = await res.json();
      const map = new Map();
      for (const p of allProducts) {
        const slug = typeof p.slug === 'string' ? p.slug.toLowerCase() : '';
        if (slug) map.set(slug, p);
      }
      return map;
    })();
  }
  return indexPromise;
}

/**
 * @param {string | undefined} handle
 * @param {Request} request
 * @returns {Promise<object | null>}
 */
export async function getScrapedProductByHandle(handle, request) {
  if (!handle) return null;
  const idx = await getIndex(request);
  return idx.get(handle.toLowerCase()) ?? null;
}
