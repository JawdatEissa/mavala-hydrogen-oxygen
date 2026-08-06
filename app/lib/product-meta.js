const MEASUREMENT_RE =
  /\b\d+(?:[.,]\d+)?\s?(?:ml|mL|g|kg|oz|fl\.?\s?oz|l|L)\b/;

/**
 * @param {string} value
 */
function looksLikeMeasurement(value) {
  return MEASUREMENT_RE.test(value);
}

const UNIT_KEYWORD_RE = /(?:ml|kg|oz|fl\s?oz|bottles?|tubes?|pens?|sticks?|pieces?|pcs|sizes?|packs?|sets?|pairs?|sachets?|wipes?|pads?|sheets?)\b/i;

/**
 * Meta shown alongside price on listing cards.
 * @param {{sizes?: unknown}} product
 */
export function getListingMeta(product) {
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];

  const measurement = sizes.find(
    (s) => typeof s === 'string' && looksLikeMeasurement(s),
  );
  if (measurement) return measurement.trim();

  const hasUnitKeyword = sizes.some(
    (s) => typeof s === 'string' && UNIT_KEYWORD_RE.test(s),
  );
  if (hasUnitKeyword) return '';

  if (sizes.length >= 2) return `${sizes.length} shades`;

  return '';
}
