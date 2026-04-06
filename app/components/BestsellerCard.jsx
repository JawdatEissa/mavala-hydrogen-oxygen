import {Link} from 'react-router';
import {formatPriceToCad} from '~/lib/currency';
import {BestsellerBadge} from '~/components/BestsellerBadge';

/**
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
}) {
  const priceCurrentCad = priceCurrent ? formatPriceToCad(priceCurrent) : '';
  const priceCompareCad = priceCompare ? formatPriceToCad(priceCompare) : '';

  return (
    <Link
      to={to}
      className="group flex h-full min-h-0 min-w-0 w-[65%] shrink-0 snap-center snap-stop-always flex-col transition-all duration-300 ease-in-out sm:w-[40%] md:w-[24%] lg:w-[23.5%]"
    >
      <div className="relative mx-auto aspect-[4/5] w-[98%] shrink-0 overflow-hidden rounded-[3px] bg-[#f5f5f5] p-4 transition-shadow duration-300 flex items-center justify-center md:aspect-square md:p-10 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        {badgeText ? <BestsellerBadge text={badgeText} /> : null}
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`h-full w-full max-h-[90%] max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-110 ${
            imageClassName ?? ''
          }`}
          loading="lazy"
        />
      </div>

      <div
        className="mx-auto mt-3 flex min-h-0 w-[98%] flex-1 flex-col text-left"
        style={{fontFamily: 'var(--bs-font-family)', paddingLeft: 0}}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <p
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
        </div>

        {priceCurrent || priceCompare || meta ? (
          <div
            className="flex shrink-0 items-baseline"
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
      </div>
    </Link>
  );
}
