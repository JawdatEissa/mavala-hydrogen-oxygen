import {Link, useNavigate} from 'react-router';
import {useState} from 'react';
import {Money} from '@shopify/hydrogen';
import {AddToCartButton} from './AddToCartButton';
import {useAside} from './Aside';

/**
 * @param {{
 *   productOptions: MappedProductOptions[];
 *   selectedVariant: ProductFragment['selectedOrFirstAvailableVariant'];
 * }}
 */
export function ProductForm({productOptions, selectedVariant}) {
  const navigate = useNavigate();
  const {open} = useAside();
  const [quantity, setQuantity] = useState(1);

  const isAvailable = selectedVariant?.availableForSale;
  const price = selectedVariant?.price;

  return (
    <div className="product-form">
      {productOptions.map((option) => {
        if (option.optionValues.length === 1) return null;

        return (
          <div className="product-options" key={option.name}>
            <h5 className="font-['Archivo'] text-sm font-semibold text-[#333] uppercase tracking-wider mb-3">
              {option.name}
            </h5>
            <div className="product-options-grid">
              {option.optionValues.map((value) => {
                const {
                  name,
                  handle,
                  variantUriQuery,
                  selected,
                  available,
                  exists,
                  isDifferentProduct,
                  swatch,
                } = value;

                if (isDifferentProduct) {
                  return (
                    <Link
                      className="product-options-item"
                      key={option.name + name}
                      prefetch="intent"
                      preventScrollReset
                      replace
                      to={`/products/${handle}?${variantUriQuery}`}
                      style={{
                        border: selected
                          ? '1px solid black'
                          : '1px solid transparent',
                        opacity: available ? 1 : 0.3,
                      }}
                    >
                      <ProductOptionSwatch swatch={swatch} name={name} />
                    </Link>
                  );
                } else {
                  return (
                    <button
                      type="button"
                      className={`product-options-item${exists && !selected ? ' link' : ''}`}
                      key={option.name + name}
                      style={{
                        border: selected
                          ? '1px solid black'
                          : '1px solid transparent',
                        opacity: available ? 1 : 0.3,
                      }}
                      disabled={!exists}
                      onClick={() => {
                        if (!selected) {
                          void navigate(`?${variantUriQuery}`, {
                            replace: true,
                            preventScrollReset: true,
                          });
                        }
                      }}
                    >
                      <ProductOptionSwatch swatch={swatch} name={name} />
                    </button>
                  );
                }
              })}
            </div>
          </div>
        );
      })}

      {/* Quantity selector */}
      {isAvailable ? (
        <div className="mb-5">
          <label className="block font-['Archivo'] text-sm text-[#5c666f] mb-2">
            Quantity:
          </label>
          <div className="flex items-center border border-gray-300 rounded w-fit">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 py-2 text-lg hover:bg-gray-100 transition-colors font-['Archivo']"
            >
              −
            </button>
            <span className="px-4 py-2 border-x border-gray-300 min-w-[3rem] text-center font-['Archivo']">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="px-3 py-2 text-lg hover:bg-gray-100 transition-colors font-['Archivo']"
            >
              +
            </button>
          </div>
        </div>
      ) : null}

      {/* Add to Cart – premium black CTA */}
      {isAvailable ? (
        <AddToCartButton
          disabled={!selectedVariant}
          onClick={() => {
            open('cart');
          }}
          lines={
            selectedVariant
              ? [
                  {
                    merchandiseId: selectedVariant.id,
                    quantity,
                    selectedVariant,
                  },
                ]
              : []
          }
          className="w-full py-4 bg-[#272724] hover:bg-[#1f1f1c] rounded-md font-['Archivo'] transition-all duration-200 flex items-center justify-center gap-3 mb-6 disabled:opacity-60"
        >
          <span className="text-white/90 font-extralight">•</span>
          <span className="text-white font-extralight text-[16px] uppercase tracking-[0.2em]">
            ADD
          </span>
          <span className="text-white/90 font-extralight">•</span>
          {price ? (
            <span className="text-white font-extralight text-[14px]">
              <Money data={price} />
            </span>
          ) : null}
        </AddToCartButton>
      ) : (
        <button
          disabled
          className="w-full py-4 bg-gray-200 rounded-md font-['Archivo'] flex items-center justify-center gap-3 cursor-not-allowed mb-6"
        >
          <span className="text-gray-500 font-semibold text-[14px] uppercase tracking-[0.2em]">
            Sold out
          </span>
        </button>
      )}
    </div>
  );
}

/**
 * @param {{
 *   swatch?: Maybe<ProductOptionValueSwatch> | undefined;
 *   name: string;
 * }}
 */
function ProductOptionSwatch({swatch, name}) {
  const image = swatch?.image?.previewImage?.url;
  const color = swatch?.color;

  if (!image && !color) return name;

  return (
    <div
      aria-label={name}
      className="product-option-label-swatch"
      style={{
        backgroundColor: color || 'transparent',
      }}
    >
      {!!image && <img src={image} alt={name} />}
    </div>
  );
}

/** @typedef {import('@shopify/hydrogen').MappedProductOptions} MappedProductOptions */
/** @typedef {import('@shopify/hydrogen/storefront-api-types').Maybe} Maybe */
/** @typedef {import('@shopify/hydrogen/storefront-api-types').ProductOptionValueSwatch} ProductOptionValueSwatch */
/** @typedef {import('storefrontapi.generated').ProductFragment} ProductFragment */
