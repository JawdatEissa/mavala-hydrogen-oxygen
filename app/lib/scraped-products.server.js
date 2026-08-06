import imageManifest from '~/data/image-manifest.json';
import catalogData from '~/data/all_products_new.json';

/** @type {object[]} */
const rawCatalog = /** @type {object[]} */ (catalogData);

/** @type {{ products?: Record<string, string[]>; shades?: Record<string, string[]> }} */
const manifest = imageManifest;

/**
 * Same normalization as `pdp-shade-loader.server.js` for shade folder matching.
 * @param {string} str
 */
function normalizeShadeKey(str) {
  return String(str || '')
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[*\.]/g, '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Standalone Shopify shade SKUs use handles like `mavala-shade-991-quebec`. Those are
 * not keys under manifest.products (unlike collection/set PLP folders). Images live in
 * `manifest.shades` (e.g. "993 WINDSOR") or collection folders (`gold-shades/08_991-Quebec.png`).
 * @param {string} handleLower
 * @returns {string[]}
 */
function getMavalaShadeManifestImagePaths(handleLower) {
  const m = String(handleLower || '').match(/^mavala-shade-(\d+)-(.+)$/);
  if (!m) return [];
  const num = m[1];
  const nameSlug = m[2];
  const words = nameSlug.split('-').filter(Boolean);
  if (words.length === 0) return [];

  const shades = manifest.shades || {};

  const shadeFolderGuess = `${num} ${words.map((w) => w.toUpperCase()).join(' ')}`;
  if (shades[shadeFolderGuess]?.length) {
    return [...shades[shadeFolderGuess]];
  }

  const shadeFolderNames = Object.keys(shades);
  const shadeNorm = normalizeShadeKey(shadeFolderGuess);
  const matchingFolder = shadeFolderNames.find((folder) => {
    const folderName = normalizeShadeKey(folder);
    if (folderName === shadeNorm) return true;
    if (folderName.includes(shadeNorm) || shadeNorm.includes(folderName))
      return true;
    const shadeWords = shadeNorm.split(/\s+/);
    return shadeWords.every((word) => word && folderName.includes(word));
  });
  if (matchingFolder && shades[matchingFolder]?.length) {
    return [...shades[matchingFolder]];
  }

  const dashNeedle =
    `${num}-` +
    words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('-');
  const plusNeedle =
    `${num}+` +
    words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('+');

  /** @type {Set<string>} */
  const found = new Set();
  for (const arr of Object.values(manifest.products || {})) {
    if (!Array.isArray(arr)) continue;
    for (const p of arr) {
      if (typeof p !== 'string') continue;
      if (p.includes(dashNeedle) || p.includes(plusNeedle)) found.add(p);
    }
  }
  return [...found].sort((a, b) => a.localeCompare(b));
}

/**
 * All manifest image paths for a product handle: product folder, then mavala-shade-* resolution.
 * @param {string | undefined} handle
 * @returns {string[]}
 */
export function getManifestImagesForProductHandle(handle) {
  const slug = String(handle || '').trim().toLowerCase();
  const local = getLocalImages(slug);
  if (local.length > 0) return local;
  return getMavalaShadeManifestImagePaths(slug);
}

/**
 * @param {string} slug
 */
function extractTitleFromSlug(slug) {
  const cleanSlug = String(slug || '').replace(/^all-products_/, '');
  return cleanSlug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Local image paths from image-manifest (same rules as Remix loadScrapedProducts).
 * @param {string} slug
 * @returns {string[]}
 */
function getLocalImages(slug) {
  const folderVariants = [slug, `all-products_${slug}`];
  for (const folder of folderVariants) {
    const images = manifest.products?.[folder];
    if (images && images.length > 0) {
      return images;
    }
  }
  return [];
}

/**
 * Primary packshot path from image-manifest for card tiles (Remix parity with ProductCard).
 * @param {string | undefined} handle
 * @returns {string | null}
 */
export function getCardImageUrlFromManifest(handle) {
  const paths = getManifestImagesForProductHandle(handle);
  return paths.length > 0 ? paths[0] : null;
}

/** @type {object[] | null} */
let cachedProducts = null;

/**
 * Processed catalog: titles from slug when empty; images/local_images from manifest when present.
 * Mirrors legacy-reference/mavala-hydrogen/app/lib/scraped-products.server.ts loadScrapedProducts().
 */
function loadProcessedProducts() {
  if (cachedProducts) {
    return cachedProducts;
  }

  cachedProducts = rawCatalog.map((raw) => {
    const product = {...raw};
    if (!product.title || String(product.title).trim() === '') {
      product.title = extractTitleFromSlug(product.slug);
    }
    const localImages = getLocalImages(product.slug);
    if (localImages.length > 0) {
      product.local_images = localImages;
      if (!product.gallery_images?.length) {
        product.gallery_images = localImages;
      }
      product.images = product.gallery_images?.length
        ? product.gallery_images
        : localImages;
    } else if (!product.images || !Array.isArray(product.images)) {
      product.images = [];
    }
    return product;
  });

  return cachedProducts;
}

/** @type {Map<string, object> | null} */
let indexMap = null;

function getIndex() {
  const allProducts = loadProcessedProducts();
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
 * Full product array (manifest-merged). Use in category loaders.
 * @param {Request} [_request] kept for call-site compat
 */
export function getAllScrapedProducts(_request) {
  return loadProcessedProducts();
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

/** @type {Record<string, string[]>} */
const CATEGORY_KEYWORDS = {
  Complexion: [
    'complexion',
    'foundation',
    'concealer',
    'powder',
    'bb cream',
  ],
  'Cuticle Care': ['cuticle', 'nail', 'mava'],
  'Eye Colour': ['eye shadow', 'eyelid', 'eye colour'],
  'Eyebrows & Lashes': [
    'lash',
    'brow',
    'eyebrow',
    'mascara',
    'double-lash',
    'double-brow',
  ],
  'Foot Care': ['foot', 'pedi'],
  'Gift Sets': ['kit', 'set', 'gift', 'coffret', 'collection'],
  'Hair & Body': ['hair', 'body', 'tanoa'],
  'Hand care': ['hand', 'hand cream'],
  'Lip balm': ['lip balm', 'lip-balm'],
  'Lip Colour': ['lipstick', 'lip', 'lip colour', 'lip-colour', 'mavalip'],
  'Makeup Removers': ['remover', 'makeup remover', 'make-up remover'],
  'Manicure Essentials': [
    'manicure',
    'nail',
    'emery',
    'buffer',
    'scissors',
    'clippers',
    'stick',
  ],
  'Nail Colour': [
    'nail polish',
    'nail-polish',
    'shades',
    'colors',
    'colours',
    'pop wave',
    'neo nudes',
  ],
  'Nail Polish Collections': [
    'collection',
    'pop wave',
    'neo nudes',
    'terra topia',
    'yummy',
    'whisper',
  ],
  'Nail Polish Removers': ['remover', 'nail polish remover', 'thinner'],
  'Nail Repair': [
    'scientifique',
    'nailactan',
    'mava-flex',
    'mavaderma',
    'nail shield',
    'ridge filler',
  ],
  Skincare: [
    'skin',
    'serum',
    'cream',
    'mask',
    'chrono',
    'anti-age',
    'multi-moisturizing',
    'vitalizing',
  ],
};

/**
 * Remix `getProductsByCategory` — categories array first, then keyword fallback.
 * @param {object[]} products
 * @param {string | null} category
 */
export function getProductsByCategory(products, category) {
  if (!category || category === 'All' || category === '') {
    return products;
  }

  const matchedByCategory = products.filter((product) => {
    if (product.categories && Array.isArray(product.categories)) {
      return product.categories.some(
        (cat) => String(cat).toLowerCase() === category.toLowerCase(),
      );
    }
    return false;
  });

  if (matchedByCategory.length > 0) {
    return matchedByCategory;
  }

  const keywords = CATEGORY_KEYWORDS[category] || [category.toLowerCase()];

  return products.filter((product) => {
    const searchText =
      `${product.title} ${product.slug} ${product.main_description || ''}`.toLowerCase();
    return keywords.some((keyword) => searchText.includes(keyword.toLowerCase()));
  });
}
