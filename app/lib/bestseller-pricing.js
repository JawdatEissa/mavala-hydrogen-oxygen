/**
 * Format Storefront Money for BestsellerCard → formatPriceToCad (parsePrice accepts CA$, €, etc.)
 * @param {{amount: string; currencyCode: string} | null | undefined} money
 */
export function shopifyMoneyToBestsellerPriceString(money) {
  if (!money?.amount) return '';
  const n = Number(money.amount).toFixed(2);
  const code = money.currencyCode;
  if (code === 'EUR') return `€${n}`;
  if (code === 'CAD') return `CA$${n}`;
  if (code === 'USD') return `$${n}`;
  return `${n} ${code}`;
}

/**
 * @param {{ price: {amount: string; currencyCode: string}; compareAtPrice?: {amount: string; currencyCode: string} | null }} variant
 */
export function variantPricesForBestsellerCard(variant) {
  if (!variant?.price?.amount) {
    return {priceCurrent: '', priceCompare: ''};
  }
  const p = Number(variant.price.amount);
  const c =
    variant.compareAtPrice?.amount != null
      ? Number(variant.compareAtPrice.amount)
      : null;
  const currentStr = shopifyMoneyToBestsellerPriceString(variant.price);
  if (c != null && c > p && variant.compareAtPrice) {
    return {
      priceCurrent: currentStr,
      priceCompare: shopifyMoneyToBestsellerPriceString(variant.compareAtPrice),
    };
  }
  return {priceCurrent: currentStr, priceCompare: ''};
}
