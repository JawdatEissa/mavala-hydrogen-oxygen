import {Link, useNavigate} from 'react-router';
import {useState} from 'react';
import {Money} from '@shopify/hydrogen';
import {AddToCartButton} from './AddToCartButton';
import {useAside} from './Aside';
import {useLocale} from '~/lib/useLocale';

/**
 * @param {{
 *   productOptions: MappedProductOptions[];
 *   selectedVariant: ProductFragment['selectedOrFirstAvailableVariant'];
 *   hideQuantityAndAddToCart?: boolean;
 *   hideOptions?: boolean;
 *   maxQuantity?: number;
 *   addToCartRef?: React.Ref<HTMLDivElement>;
 * }}
 */
export function ProductForm({
  productOptions,
  selectedVariant,
  hideQuantityAndAddToCart = false,
  hideOptions = false,
  maxQuantity = 99,
  addToCartRef,
}) {
  const navigate = useNavigate();
  const {open} = useAside();
  const _lang = useLocale();
  const _t = (en, fr) => (_lang === 'fr' ? fr : en);
  const [quantity, setQuantity] = useState(1);
  const resetQty = () => setQuantity(1);

  const isAvailable = selectedVariant?.availableForSale;
  const price = selectedVariant?.price;

  return (
    <div className="product-form">
      {!hideOptions &&
        productOptions.map((option) => {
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

      {/* Quantity + Add to Cart — single row */}
      {!hideQuantityAndAddToCart && isAvailable ? (
        <div ref={addToCartRef} className="mb-6 flex items-center gap-4 w-full">
          {/* Qty stepper */}
          <div className="flex shrink-0 items-center gap-2">
            <label className="font-['Archivo'] text-xs font-normal text-[#5c666f]">
              {_t('Qty:', 'Qté :')}
            </label>
            <div className="flex items-center h-10 border border-slate-200 rounded-md bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="h-full w-[36px] shrink-0 appearance-none border-0 bg-transparent flex items-center justify-center text-[#272724] font-['Archivo'] text-[16px] leading-none hover:bg-slate-50 active:bg-slate-100 transition-all duration-100 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/10 focus-visible:ring-inset cursor-pointer"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <div className="h-full w-10 border-x border-slate-200 flex items-center justify-center">
                <span
                  className="font-['Archivo'] text-[13px] font-normal leading-none text-[#272724] tabular-nums select-none"
                  aria-label="Quantity"
                >
                  {quantity}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.min(maxQuantity, prev + 1))
                }
                disabled={quantity >= maxQuantity}
                className="h-full w-[36px] shrink-0 appearance-none border-0 bg-slate-50 flex items-center justify-center text-[#272724] font-['Archivo'] text-[16px] leading-none hover:bg-slate-100 active:bg-slate-200 transition-all duration-100 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/10 focus-visible:ring-inset cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* ADD button: flex-1 must be on a div wrapper — CartForm renders a <form>
              and className goes to the inner <button>, not the <form>.
              Without a flex-1 wrapper div the form never grows to fill the row. */}
          <div className="flex min-w-0 flex-1">
            <AddToCartButton
              disabled={!selectedVariant}
              onClick={() => {
                open('cart');
              }}
              onAdded={resetQty}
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
              className="w-full py-3.5 bg-[#272724] hover:bg-[#1f1f1c] rounded-md font-['Archivo'] transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-60"
            >
              <span className="text-white/90 font-extralight">•</span>
              <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">
                {_t('ADD', 'AJOUTER')}
              </span>
              <span className="text-white/90 font-extralight">•</span>
              {price ? (
                <span className="text-white font-extralight text-[13px]">
                  <Money data={price} />
                </span>
              ) : null}
            </AddToCartButton>
          </div>
        </div>
      ) : null}
      {!hideQuantityAndAddToCart && !isAvailable ? (
        <button
          disabled
          className="w-full py-4 bg-gray-200 rounded-md font-['Archivo'] flex items-center justify-center gap-3 cursor-not-allowed mb-6"
        >
          <span className="text-gray-500 font-semibold text-[14px] uppercase tracking-[0.2em]">
            {_t('Sold out', 'Épuisé')}
          </span>
        </button>
      ) : null}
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
