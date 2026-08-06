import {Money} from '@shopify/hydrogen';

/**
 * @param {{
 *   price?: MoneyV2;
 *   compareAtPrice?: MoneyV2 | null;
 * }}
 */
export function ProductPrice({price, compareAtPrice}) {
  return (
    <div
      aria-label="Price"
      className="font-['Archivo'] text-lg font-medium text-black"
      role="group"
    >
      {compareAtPrice ? (
        <div className="flex items-baseline gap-2">
          {price ? <Money data={price} /> : null}
          <s className="text-sm text-gray-400 font-normal">
            <Money data={compareAtPrice} />
          </s>
        </div>
      ) : price ? (
        <Money data={price} />
      ) : (
        <span>&nbsp;</span>
      )}
    </div>
  );
}

/** @typedef {import('@shopify/hydrogen/storefront-api-types').MoneyV2} MoneyV2 */
