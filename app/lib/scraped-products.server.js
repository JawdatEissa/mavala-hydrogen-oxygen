import catalogData from '~/data/all_products_new.json';

/** @type {object[]} */
const catalog = /** @type {object[]} */ (catalogData);

function loadCatalog() {
  return catalog;
}

/** @type {Map<string, object> | null} */
let indexMap = null;

function getIndex() {
  const allProducts = loadCatalog();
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
 * Full product array. Use in category loaders.
 * @param {Request} [_request] kept for call-site compat
 */
export function getAllScrapedProducts(_request) {
  return loadCatalog();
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
 * @param {Request} [_request] kept for call-site compat
 * @returns {object | null}
 */
export function getScrapedProductByHandle(handle, _request) {
  if (!handle) return null;
  const idx = getIndex();
  return idx.get(handle.toLowerCase()) ?? null;
}

/**
 * @param {string[]} slugs
 * @param {Request} [_request] kept for call-site compat
 */
export function getScrapedProductsBySlugs(slugs, _request) {
  const idx = getIndex();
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
 * @param {Request} [_request] kept for call-site compat
 */
export function findScrapedProductFlexible(productSlug, _request) {
  if (!productSlug) return null;
  const idx = getIndex();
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
