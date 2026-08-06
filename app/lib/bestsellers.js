const BESTSELLER_SLUGS = new Set([
  'mavala-stop',
  'mavala-scientifique-k',
  'nailactan-1',
  'double-lash',
  'nail-white-crayon',
  'double-brow',
]);

export const BESTSELLER_BADGE_TEXT = 'BESTSELLERS';

/**
 * @param {string} slug
 */
function normalizeSlug(slug) {
  return slug.replace(/^all-products_/, '').replace(/^[^_]+_/, '');
}

/**
 * @param {string} slug
 */
export function isBestsellerSlug(slug) {
  if (!slug) return false;
  return (
    BESTSELLER_SLUGS.has(slug) ||
    BESTSELLER_SLUGS.has(normalizeSlug(slug))
  );
}

