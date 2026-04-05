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
      className="flex flex-col group flex-shrink-0 w-[65%] sm:w-[40%] md:w-[24%] lg:w-[23.5%] snap-center snap-stop-always transition-all duration-300 ease-in-out box-border"
    >
      {/* 98% + mx-auto matches Remix: white inset inside each lane; lane gap from parent column-gap */}
      <div className="relative w-[98%] mx-auto bg-[#f5f5f5] rounded-md p-4 flex justify-center items-center aspect-square overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        {badgeText ? <BestsellerBadge text={badgeText} /> : null}
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`w-full h-full max-w-[90%] max-h-[90%] object-contain transition-transform duration-300 group-hover:scale-110 ${
            imageClassName ?? ''
          }`}
          loading="lazy"
        />
      </div>

      <div
        className="mt-3 text-left w-[98%] mx-auto"
        style={{fontFamily: 'var(--bs-font-family)', paddingLeft: 0}}
      >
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

        {priceCurrent || priceCompare || meta ? (
          <div
            className="flex items-baseline"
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
