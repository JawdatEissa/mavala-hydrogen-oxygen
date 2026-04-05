const MEASUREMENT_RE =
  /\b\d+(?:[.,]\d+)?\s?(?:ml|mL|g|kg|oz|fl\.?\s?oz|l|L)\b/;

/**
 * @param {string} value
 */
function looksLikeMeasurement(value) {
  return MEASUREMENT_RE.test(value);
}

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

  if (sizes.length >= 2) return `${sizes.length} shades`;

  return '';
}
