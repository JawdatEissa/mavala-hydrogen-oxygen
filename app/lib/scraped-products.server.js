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

/**
 * @param {string[]} slugs
 * @param {Request} request
 */
export async function getScrapedProductsBySlugs(slugs, request) {
  const idx = await getIndex(request);
  const out = [];
  for (const s of slugs) {
    const p = idx.get(String(s).toLowerCase());
    if (p) out.push(p);
  }
  return out;
}

/**
 * Match Remix `loadScrapedProducts` lookup rules against the JSON index.
 * @param {string} productSlug
 * @param {Request} request
 */
export async function findScrapedProductFlexible(productSlug, request) {
  if (!productSlug) return null;
  const idx = await getIndex(request);
  const slug = String(productSlug).toLowerCase();
  let hit = idx.get(slug);
  if (hit) return hit;
  hit = idx.get(`all-products_${slug}`);
  if (hit) return hit;
  for (const [k, v] of idx) {
    if (k.endsWith(`_${slug}`)) return v;
  }
  return null;
}
