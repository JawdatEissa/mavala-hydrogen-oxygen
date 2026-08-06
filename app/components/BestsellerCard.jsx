import {Link} from 'react-router';
import {formatPriceToCad} from '~/lib/currency';
import {BestsellerBadge} from '~/components/BestsellerBadge';

/**
 * Card width must be definite (`flex-none` + explicit `w-*`). Otherwise flex
 * `min-width:auto` uses the image’s intrinsic width and blows up the carousel.
 *
 * @param {{
 *   to: string;
 *   imageSrc: string;
 *   imageAlt: string;
 *   badgeText?: string;
 *   name: string;
 *   category?: string;
 *   priceCurrent?: string;
 *   priceCompare?: string;
 *   meta?: string;
 *   imageClassName?: string;
 *   layout?: 'carousel' | 'grid';
 *   imageWellBackground?: string;
 *   imageWellClassName?: string;
 *   showQuickAdd?: boolean;
 *   outOfStock?: boolean;
 *   outOfStockLabel?: string;
 * }} props
 */
export function BestsellerCard({
  to,
  imageSrc,
  imageAlt,
  badgeText = 'BESTSELLERS',
  name,
  category,
  priceCurrent,
  priceCompare,
  meta,
  imageClassName,
  layout = 'carousel',
  imageWellBackground = '#f5f5f5',
  imageWellClassName = '',
  showQuickAdd = true,
  outOfStock = false,
  outOfStockLabel = 'Out of Stock',
}) {
  const priceCurrentCad = priceCurrent ? formatPriceToCad(priceCurrent) : '';
  const priceCompareCad = priceCompare ? formatPriceToCad(priceCompare) : '';

  const rootClass =
    layout === 'grid'
      ? 'flex h-full min-h-0 min-w-0 flex-col group flex-shrink-0 w-full transition-all duration-300 ease-in-out no-underline'
      : 'flex flex-col group flex-shrink-0 w-[min(78vw,24rem)] sm:w-[min(48vw,24rem)] md:w-[min(28.8vw,22.8rem)] lg:w-[min(28.2vw,22.2rem)] snap-center snap-stop-always transition-all duration-300 ease-in-out no-underline';

  const imageWellPad =
    layout === 'grid' ? 'p-3 sm:p-4 md:p-6' : 'p-5 md:p-12';

  // Out of stock: no `group` (kills hover zoom/shadow) and the card is not a link,
  // so shoppers are not sent to a PDP that 404s. Mirrors ProductCard's merchBlocked.
  const cardClass = outOfStock
    ? rootClass.replace(' group ', ' ') + ' cursor-not-allowed opacity-80'
    : rootClass;

  const body = (
    <>
      <div className="w-full min-w-0 shrink-0">
        <div
          className={`relative rounded-[3px] border-0 ${imageWellPad} flex justify-center items-center aspect-[4/5] md:aspect-square overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] ${imageWellClassName}`.trim()}
          style={{
            backgroundColor: imageWellBackground,
            marginInline: '0px',
          }}
        >
          {badgeText ? <BestsellerBadge text={badgeText} /> : null}
          {outOfStock ? (
            <div
              className={
                "absolute z-10 bg-[#272724] text-white text-[10px] font-['Archivo'] font-semibold uppercase tracking-widest px-2 py-1 rounded-sm " +
                (badgeText ? 'top-2 right-2' : 'top-2 left-2')
              }
            >
              {outOfStockLabel}
            </div>
          ) : null}
          <img
            src={imageSrc}
            alt={imageAlt}
            className={`max-h-[100%] max-w-[100%] h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 ${
              imageClassName ?? ''
            }`}
            loading="lazy"
          />
        </div>
      </div>

      <div
        className="mt-3 text-left w-full min-w-0 flex flex-col flex-1"
        style={{fontFamily: 'var(--bs-font-family)', paddingLeft: 0}}
      >
        <p
          className="break-words"
          style={{
            fontSize: 'var(--bs-title-size)',
            fontWeight: 'var(--bs-title-weight)',
            lineHeight: 'var(--bs-title-line-height)',
            letterSpacing: 'var(--bs-title-letter-spacing)',
            color: 'var(--bs-title-color)',
            marginBottom: 'var(--bs-title-margin-bottom)',
            marginLeft: 'var(--bs-title-margin-left)',
            textTransform: 'none',
          }}
        >
          {name}
        </p>

        {category ? (
          <p
            className="break-words"
            style={{
              fontSize: 'var(--bs-category-size)',
              fontWeight: 'var(--bs-category-weight)',
              lineHeight: 'var(--bs-category-line-height)',
              color: 'var(--bs-category-color)',
              marginBottom: 'var(--bs-category-margin-bottom)',
              marginLeft: 'var(--bs-category-margin-left)',
              textTransform: 'none',
            }}
          >
            {category}
          </p>
        ) : null}

        {priceCurrent || priceCompare || meta ? (
          <div
            className="flex flex-wrap items-baseline gap-x-1"
            style={{marginLeft: 'var(--bs-price-compare-margin-left)'}}
          >
            {priceCompareCad ? (
              <span
                className="line-through"
                style={{
                  fontSize: 'var(--bs-price-compare-size)',
                  fontWeight: 'var(--bs-price-compare-weight)',
                  color: 'var(--bs-price-compare-color)',
                  display: 'inline',
                  marginRight: 'var(--bs-price-compare-margin-right)',
                  textDecoration: 'line-through',
                }}
              >
                {priceCompareCad}
              </span>
            ) : null}

            {priceCurrentCad ? (
              <span
                style={{
                  fontSize: 'var(--bs-price-sale-size)',
                  fontWeight: 'var(--bs-price-sale-weight)',
                  color: 'var(--bs-price-sale-color)',
                  display: 'inline',
                  marginRight: 'var(--bs-price-sale-margin-right)',
                }}
              >
                {priceCurrentCad}
              </span>
            ) : null}

            {meta ? (
              <span
                style={{
                  fontSize: 'var(--bs-meta-size)',
                  fontWeight: 'var(--bs-meta-weight)',
                  color: 'var(--bs-meta-color)',
                  display: 'inline',
                }}
              >
                {meta}
              </span>
            ) : null}
          </div>
        ) : null}

        {showQuickAdd && !outOfStock ? (
          <>
            {layout === 'grid' ? <div className="flex-1" /> : null}
            <div
              className="w-full shrink-0 border border-[#272724] py-2.5 mt-3 text-center text-xs font-medium uppercase tracking-wider transition-colors duration-200 group-hover:bg-[#272724] group-hover:text-white"
              style={{fontFamily: 'var(--bs-font-family)'}}
            >
              Quick Add
            </div>
          </>
        ) : null}
      </div>
    </>
  );

  if (outOfStock) {
    return (
      <div
        className={cardClass}
        role="group"
        aria-label={`${name} — ${outOfStockLabel} — unavailable`}
      >
        {body}
      </div>
    );
  }

  return (
    <Link to={to} prefetch="intent" className={cardClass}>
      {body}
    </Link>
  );
}
