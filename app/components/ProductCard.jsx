import {Link} from 'react-router';
import {formatPriceToCad} from '~/lib/currency';
import {getListingMeta} from '~/lib/product-meta';
import {isBestsellerSlug} from '~/lib/bestsellers';
import {BestsellerBadge} from '~/components/BestsellerBadge';
import {isProductListingOutOfStock} from '~/lib/listing-merch';

/**
 * @param {object} product
 */
function formatTitle(rawTitle) {
  if (!rawTitle) return '';
  const trimmed = rawTitle.trim();
  if (trimmed === 'THE BASICS') return 'The Basics';
  const isAllCaps = trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed);
  if (isAllCaps) {
    const lower = trimmed.toLowerCase();
    return lower.replace(/\b([a-z])/g, (match) => match.toUpperCase());
  }
  return trimmed;
}

/**
 * @param {{product: object; showQuickAdd?: boolean; imageScale?: number}} props
 */
export function ProductCard({product, imageScale: baseImageScale}) {
  const slug =
    product.slug ||
    (typeof product.url === 'string' ? product.url.split('/').pop() : '') ||
    '';
  const showBestsellerBadge = isBestsellerSlug(slug);

  const getDisplayTitle = () => {
    if (
      product.title &&
      product.title.trim().length > 0 &&
      product.title.length < 100 &&
      !product.title.includes('<') &&
      !product.title.includes('function') &&
      !product.title.includes('window.')
    ) {
      return formatTitle(product.title);
    }
    const cleanSlug = slug.replace(/^all-products_/, '').replace(/^[^_]+_/, '');
    return formatTitle(
      cleanSlug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' '),
    );
  };

  const getProductImage = () => {
    if (product.local_images && product.local_images.length > 0) {
      const raw = String(product.local_images[0] || '');
      const cleaned = raw.replace(/\\/g, '/').trim();
      if (!cleaned) return '/category-nail-care.png';
      // scraped paths look like `images\\foo\\bar.png` — normalize for the public folder
      if (cleaned.startsWith('images/')) return `/${cleaned}`;
      if (cleaned.startsWith('/images/')) return cleaned;
      return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    }
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images[0];
    }
    return '/category-nail-care.png';
  };

  const productImage = getProductImage();

  const getDisplayPrice = () => {
    if (product.price_from && String(product.price_from).trim()) {
      return String(product.price_from);
    }
    if (
      product.price &&
      product.price.length < 20 &&
      (product.price.startsWith('$') ||
        product.price.startsWith('€') ||
        /^\d/.test(product.price))
    ) {
      return product.price;
    }
    return '';
  };

  const displayPrice = getDisplayPrice();
  const displayTitle = getDisplayTitle();
  const displaySubtitle =
    Array.isArray(product.categories) && product.categories.length > 0
      ? String(product.categories[0])
      : '';

  const compareAtPrice = String(
    product.compare_at_price ??
      product.compareAtPrice ??
      product.original_price ??
      '',
  ).trim();
  const showCompareAt = Boolean(
    compareAtPrice &&
      compareAtPrice !== displayPrice &&
      compareAtPrice !== product.price,
  );

  const displayPriceCad = displayPrice ? formatPriceToCad(displayPrice) : '';
  const compareAtCad = showCompareAt ? formatPriceToCad(compareAtPrice) : '';
  const listingMeta =
    typeof product.sizes !== 'undefined' ? getListingMeta(product) : '';

  const imageOffsetAdjustments = {
    'mavala-stop-pen': '6.5%',
    'blue-nail-polish-remover': '-6.5%',
    'micellar-water': '2%',
    'anti-spot-cream-for-hands': '5%',
    // packshot has lots of whitespace; match PDP framing
    'lightening-nail-scrub': '2%',
    'rejuvinating-mask': '9%',
  };
  const imageOffset = imageOffsetAdjustments[slug] || null;

  const imageScaleAdjustments = {
    'mavala-stop': 1.38,
    'mavala-stop-pen': 1.21,
    'blue-nail-polish-remover': 1.132,
    'double-lash': 1.4,
    'micellar-water': 1.35,
    'anti-spot-cream-for-hands': 1.22,
    'repairing-night-cream': 1.18,
    // packshot needs a tighter crop on tiles
    'lightening-nail-scrub': 1.28,
  };
  const perProductScale = imageScaleAdjustments[slug] || null;
  const imageScale = perProductScale ?? baseImageScale ?? null;

  const reflectionSlugs = new Set(['mavala-stop-pen']);
  const blendWhiteBgSlugs = new Set(['lightening-nail-scrub']);
  /** Align with `/color` + search sort: hidden/mini-unavailable, merch list, JSON OOS */
  const isUnavailable = isProductListingOutOfStock(product);
  const merchBlocked = isUnavailable;
  const isOutOfStock = isUnavailable;

  const media = (
    <div
      className={`w-full h-full flex items-center justify-center${
        reflectionSlugs.has(slug) ? ' product-image-reflection' : ''
      }`}
      style={{
        ...(imageOffset || imageScale
          ? {
              transform: [
                imageOffset ? `translateY(${imageOffset})` : '',
                imageScale ? `scale(${imageScale})` : '',
              ]
                .filter(Boolean)
                .join(' '),
            }
          : {}),
      }}
    >
      <img
        src={productImage}
        alt={displayTitle}
        className={
          'w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 border-none outline-none' +
          (blendWhiteBgSlugs.has(slug) ? ' mix-blend-multiply' : '')
        }
        loading="lazy"
        onError={(e) => {
          e.target.src = '/category-nail-care.png';
        }}
      />
    </div>
  );

  const textBlock = (
    <div className="mt-3 text-left w-full min-w-0 flex flex-col" style={{fontFamily: 'var(--bs-font-family)', paddingLeft: 0}}>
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
            {displayTitle}
          </p>
          {displaySubtitle ? (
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
              {displaySubtitle}
            </p>
          ) : null}

          {displayPriceCad ? (
            <div
              className="flex flex-wrap items-baseline gap-x-1"
              style={{marginLeft: 'var(--bs-price-compare-margin-left)'}}
            >
              {compareAtCad ? (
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
                  {compareAtCad}
                </span>
              ) : null}
              <span
                style={{
                  fontSize: 'var(--bs-price-sale-size)',
                  fontWeight: 'var(--bs-price-sale-weight)',
                  color: 'var(--bs-price-sale-color)',
                  display: 'inline',
                  marginRight: 'var(--bs-price-sale-margin-right)',
                }}
              >
                {displayPriceCad}
              </span>
              {listingMeta ? (
                <span
                  style={{
                    fontSize: 'var(--bs-meta-size)',
                    fontWeight: 'var(--bs-meta-weight)',
                    color: 'var(--bs-meta-color)',
                    display: 'inline',
                  }}
                >
                  {listingMeta}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
  );

  const imagePanel = (
    <div
      className={
        'relative overflow-hidden bg-[#f5f5f5] rounded-[3px] aspect-[4/5] flex items-center justify-center p-6 border-none outline-none shadow-none transition-shadow duration-300 ' +
        (merchBlocked
          ? ''
          : 'group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]')
      }
    >
      {showBestsellerBadge ? <BestsellerBadge /> : null}
      {isOutOfStock ? (
        <div
          className={
            'absolute z-10 bg-[#272724] text-white text-[10px] font-[\'Archivo\'] font-semibold uppercase tracking-widest px-2 py-1 rounded-sm ' +
            (showBestsellerBadge ? 'top-2 right-2' : 'top-2 left-2')
          }
        >
          Out of Stock
        </div>
      ) : null}
      {media}
    </div>
  );

  return (
    <div
      className={
        'product-card group relative flex flex-col w-full' +
        (merchBlocked ? ' border-0 outline-none ring-0' : '')
      }
    >
      {merchBlocked ? (
        <div
          className="flex flex-col h-full cursor-not-allowed opacity-80 border-0 outline-none ring-0 ring-offset-0 focus:outline-none focus-visible:outline-none"
          role="group"
          aria-label={`${displayTitle} — out of stock — unavailable`}
        >
          {imagePanel}
          {textBlock}
        </div>
      ) : (
        <Link
          to={`/products/${slug}`}
          prefetch="intent"
          className="flex flex-col h-full"
        >
          {imagePanel}
          {textBlock}
        </Link>
      )}
    </div>
  );
}
