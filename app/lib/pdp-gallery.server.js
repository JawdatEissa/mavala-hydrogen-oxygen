import {getManifestImagesForProductHandle} from '~/lib/scraped-products.server';

const CERT_KEYWORDS = [
  'cares',
  'tested',
  'animal',
  'vegan',
  'cruelty',
  'certification',
  'badge',
  'logo_',
  'icon_',
  'seal_',
];

/**
 * @param {string[]} imgs
 */
export function filterCertificationImages(imgs) {
  return imgs.filter((img) => {
    const lower = String(img).toLowerCase();
    return !CERT_KEYWORDS.some((k) => {
      if (k === 'cares' && lower.includes('caress')) {
        // "cares" matches inside "care**ss**" (e.g. caress-toning-lotion) — not Mavala+cares cert art
        return false;
      }
      return lower.includes(k);
    });
  });
}

/** Only first packshot is valid on PDP; extra manifest rows 404 or broken. */
const SINGLE_IMAGE_PDP_HANDLES = new Set([
  'caress-toning-lotion',
  'cleansing-milk',
  'conditioning-foot-moisturiser',
  'french-manicure-kit',
  'mavala-lipstick',
  'mavalip-lipstick',
  'micro-mist',
  'purifying-mask',
  'revitalising-leg-emulsion',
]);

/**
 * Remix: strip shade-specific filenames from manifest when product has shades.
 * @param {Record<string, unknown> | null | undefined} scraped
 * @param {string[]} manifestImages
 */
function filterManifestForShades(scraped, manifestImages) {
  const shades = scraped?.shades;
  if (!Array.isArray(shades) || shades.length === 0) return manifestImages;

  const shadeNumbers = shades
    .map((s) => {
      const name = typeof s?.name === 'string' ? s.name : '';
      const match = name.match(/^(\d+)/);
      return match ? match[1] : null;
    })
    .filter(Boolean);

  if (shadeNumbers.length === 0) return manifestImages;

  return manifestImages.filter((imgPath) => {
    const filename = String(imgPath).split('/').pop() || '';
    return !shadeNumbers.some(
      (num) =>
        filename.includes(`_${num}+`) || filename.includes(`_${num} `),
    );
  });
}

/**
 * PDP gallery aligned with Remix loader + rawImages (gallery_images precedence, manifest merge).
 *
 * @param {{
 *   handle: string;
 *   shopifyProduct: {title?: string; images?: {edges?: Array<{node: Record<string, unknown>}>}} | null;
 *   scraped: Record<string, unknown> | null | undefined;
 * }} args
 * @returns {Array<Record<string, unknown>>} Image-shaped nodes: Shopify nodes when URL matches, else {url, altText}
 */
export function buildPdpGallery({handle, shopifyProduct, scraped}) {
  const productTitle =
    String(shopifyProduct?.title ?? scraped?.title ?? 'Product');

  const shopifyNodes = (shopifyProduct?.images?.edges ?? []).map(
    (e) => e.node,
  );

  const manifestRaw = handle ? getManifestImagesForProductHandle(handle) : [];
  let manifestPaths = filterManifestForShades(scraped, manifestRaw).filter(
    Boolean,
  );

  const scrapedGallery = Array.isArray(scraped?.gallery_images)
    ? scraped.gallery_images.filter((s) => typeof s === 'string' && s)
    : [];

  const scrapedImages = Array.isArray(scraped?.images)
    ? scraped.images.filter((s) => typeof s === 'string' && s)
    : [];

  /** @type {string[]} */
  let urls = [];

  const shopifyUrls = shopifyNodes.map((n) => n?.url).filter(Boolean);

  // Remix parity:
  // 1) scraped.gallery_images > scraped.images > Shopify URLs.
  // 2) Merge manifest: prefer it when longer, or when empty, or for standalone
  //    `mavala-shade-*` SKUs (Shopify CDN packshots are often white-on-grey; manifest has greys).
  if (scrapedGallery.length > 0) {
    urls = scrapedGallery.map(String);
  } else if (scrapedImages.length > 0) {
    urls = scrapedImages.map(String);
  } else if (shopifyUrls.length > 0) {
    urls = shopifyUrls;
  }

  const isMavalaStandaloneShade =
    typeof handle === 'string' &&
    handle.toLowerCase().startsWith('mavala-shade-');

  if (manifestPaths.length > 0) {
    if (
      isMavalaStandaloneShade ||
      manifestPaths.length > urls.length ||
      urls.length === 0
    ) {
      urls = manifestPaths.map(String);
    }
  }

  urls = filterCertificationImages(urls);

  const urlToNode = new Map(
    shopifyNodes.filter((n) => n?.url).map((n) => [n.url, n]),
  );

  const nodes = urls.map((url, i) => {
    const node = urlToNode.get(url);
    if (node) return node;
    return {
      url,
      altText: `${productTitle} - ${i + 1}`,
    };
  });
  const h = String(handle || '').toLowerCase();
  if (SINGLE_IMAGE_PDP_HANDLES.has(h) && nodes.length > 0) {
    return nodes.slice(0, 1);
  }
  return nodes;
}
