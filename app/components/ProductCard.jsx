import {Link} from 'react-router';
import {formatPriceToCad} from '~/lib/currency';
import {getListingMeta} from '~/lib/product-meta';
import {isBestsellerSlug} from '~/lib/bestsellers';
import {BestsellerBadge} from '~/components/BestsellerBadge';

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
      return product.local_images[0];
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
  };
  const perProductScale = imageScaleAdjustments[slug] || null;
  const imageScale = perProductScale ?? baseImageScale ?? null;

  const reflectionSlugs = new Set(['mavala-stop-pen']);
  const isOutOfStock = Boolean(product.out_of_stock);

  return (
    <div className="product-card group relative flex flex-col w-full">
      <Link to={`/products/${slug}`} className="flex flex-col h-full">
        <div className="relative overflow-hidden bg-[#f5f5f5] rounded-[3px] aspect-[4/5] flex items-center justify-center p-6 border-none outline-none shadow-none transition-shadow duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
          {showBestsellerBadge ? <BestsellerBadge /> : null}
          {isOutOfStock ? (
            <div className="absolute top-2 left-2 z-10 bg-[#272724] text-white text-[10px] font-['Archivo'] font-semibold uppercase tracking-widest px-2 py-1 rounded-sm">
              Out of Stock
            </div>
          ) : null}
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
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 border-none outline-none"
              loading="lazy"
              onError={(e) => {
                e.target.src = '/category-nail-care.png';
              }}
            />
          </div>
        </div>

        <div className="mt-3 text-left" style={{paddingLeft: 0}}>
          <h3 className="product-card-title">{displayTitle}</h3>
          {displaySubtitle ? (
            <p className="product-card-subtitle">{displaySubtitle}</p>
          ) : null}

          {displayPriceCad ? (
            <div
              className="flex items-baseline"
              style={{marginLeft: 'var(--bs-price-compare-margin-left)'}}
            >
              {compareAtCad ? (
                <span className="product-card-price-compare">{compareAtCad}</span>
              ) : null}
              <span className="product-card-price-current">{displayPriceCad}</span>
              {listingMeta ? (
                <span className="product-card-meta">{listingMeta}</span>
              ) : null}
            </div>
          ) : null}
        </div>
      </Link>
    </div>
  );
}
