/** @type {Promise<object[]> | null} */
let catalogPromise = null;

/**
 * @param {Request} request
 */
async function loadCatalog(request) {
  if (!catalogPromise) {
    catalogPromise = (async () => {
      const url = new URL('/data/all_products_new.json', request.url).toString();
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Scraped products JSON: ${res.status}`);
      }
      return res.json();
    })();
  }
  return catalogPromise;
}

/** @type {Map<string, object> | null} */
let indexMap = null;

/**
 * @param {Request} request
 */
async function getIndex(request) {
  const allProducts = await loadCatalog(request);
  if (!indexMap) {
    indexMap = new Map();
    for (const p of allProducts) {
      const slug = typeof p.slug === 'string' ? p.slug.toLowerCase() : '';
      if (slug) indexMap.set(slug, p);
    }
  }
  return indexMap;
}

/**
 * Full product array (same fetch as slug index). Use in category loaders.
 * @param {Request} request
 */
export async function getAllScrapedProducts(request) {
  return loadCatalog(request);
}

/**
 * Remix nail-care loader: exact slug match first, else slug includes pattern; dedupe; stable order.
 * @param {object[]} allProducts
 * @param {string[]} patterns
 */
export function getScrapedProductsBySlugPatterns(allProducts, patterns) {
  const bySlug = new Map(
    allProducts.map((p) => [String(p.slug || '').toLowerCase(), p]),
  );
  const seen = new Set();
  const out = [];
  for (const pattern of patterns) {
    const pLower = pattern.toLowerCase();
    const direct = bySlug.get(pLower);
    const matches = direct
      ? [direct]
      : allProducts.filter((p) =>
          String(p.slug || '')
            .toLowerCase()
            .includes(pLower),
        );
    matches
      .slice()
      .sort((a, b) => String(a.slug).localeCompare(String(b.slug)))
      .forEach((p) => {
        const s = String(p.slug || '').toLowerCase();
        if (s && !seen.has(s)) {
          seen.add(s);
          out.push(p);
        }
      });
  }
  return out;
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
