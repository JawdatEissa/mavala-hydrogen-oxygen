/**
 * Align PLP "out of stock" flags with the Storefront API (same signal as the PDP / cart).
 * Avoids stale all_products_new.json or Admin snapshot drift.
 *
 * @param {import('@shopify/hydrogen').Storefront} storefront
 * @param {string[]} handles lower-case product handles
 * @returns {Promise<Map<string, boolean>>} handle -> Product.availableForSale
 */
export async function getProductAvailableForSaleByHandles(storefront, handles) {
  const unique = [
    ...new Set(
      handles
        .map((h) => String(h || '').toLowerCase().trim())
        .filter(Boolean),
    ),
  ];
  const out = new Map();
  if (unique.length === 0) return out;

  const CHUNK = 12;
  for (let i = 0; i < unique.length; i += CHUNK) {
    const chunk = unique.slice(i, i + CHUNK);
    const selections = chunk
      .map(
        (handle, j) =>
          `  p${i}_${j}: product(handle: ${JSON.stringify(handle)}) { handle availableForSale }`,
      )
      .join('\n');

    const query = `#graphql
      query ProductAvailability${i} {
${selections}
      }
    `;

    const result = await storefront.query(query);
    if (result.errors?.length) {
      console.error(
        'storefront-availability:',
        result.errors.map((e) => e.message).join('; '),
      );
    }
    const data = result.data;
    if (!data || typeof data !== 'object') continue;

    for (let j = 0; j < chunk.length; j++) {
      const key = `p${i}_${j}`;
      const node = data[key];
      if (node?.handle) {
        out.set(
          String(node.handle).toLowerCase(),
          Boolean(node.availableForSale),
        );
      }
    }
  }
  return out;
}

/**
 * @param {object[]} products
 * @param {Map<string, boolean>} byHandle
 */
export function withStorefrontOutOfStockOverride(products, byHandle) {
  return products.map((p) => {
    const slug = String(p?.slug || '').toLowerCase();
    if (!slug) return p;
    const available = byHandle.get(slug);
    if (available === undefined) return p;
    return {...p, out_of_stock: !available};
  });
}
