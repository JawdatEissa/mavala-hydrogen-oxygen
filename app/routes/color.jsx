import {Link, useLoaderData, data} from 'react-router';
import {buildMeta as seoBuildMeta, PROD_ORIGIN} from '~/lib/seo';
import {useMemo, useState} from 'react';
import {useT, useLocalePath, useLocale} from '~/lib/useLocale';
import {getAllScrapedProducts} from '~/lib/scraped-products.server';
import {formatPriceToCad} from '~/lib/currency';
import {isBestsellerSlug} from '~/lib/bestsellers';
import {BestsellerBadge} from '~/components/BestsellerBadge';
import shadeColorsData from '~/data/shade_colors.json';
import {COLOR_MAPPINGS} from '~/lib/color-mappings-data.js';
import {
  HIDDEN_COLLECTION_CATEGORY_HANDLES,
} from '~/lib/hidden-collection-categories.js';
import {isMiniColorCardDisabled} from '~/lib/mini-color-unavailable.js';
import {
  ARCHIVED_COLOR_FAMILY_SLUGS,
  prepareCategoryTabs,
} from '~/lib/category-tabs';
import {
  isListingForcedOutOfStock,
  isProductListingOutOfStock,
  sortProductsInStockFirst,
} from '~/lib/listing-merch';
import miniColorCollectionAvailability from '~/data/mini-color-collection-availability.json';
import {getFrTitle, getFrCategory} from '~/data/product-title-translations';

const CLASSICS_SLUGS = ['the-basics', 'cream-colors', 'pearl-colors'];

const SHADES_SLUGS = [
  'white-shades',
  'nude-shades',
  'pink-shades',
  'red-shades',
  'coral-shades',
  'orange-shades',
  'purple-shades',
  'burgundy-shades',
  'blue-shades',
  'green-shades',
  'yellow-shades',
  'gold-shades',
  'brown-shades',
  'grey-shades',
  'black-shades',
];

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const allProducts = await getAllScrapedProducts(request);

  const productMap = new Map(allProducts.map((p) => [p.slug, p]));

  const headers = {
    'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
  };

  /**
   * @param {object} product
   */
  const addShadesToProduct = (product) => {
    const mapping = COLOR_MAPPINGS[product.slug];
    if (mapping?.shade_details) {
      return {
        ...product,
        shades: mapping.shade_details.map((s) => ({
          name: s.name,
          image: s.image,
        })),
      };
    }
    return product;
  };

  const getProductsBySlug = (slugs) => {
    return slugs
      .map((slug) => productMap.get(slug))
      .filter((product) => Boolean(product))
      .map(addShadesToProduct);
  };

  const classics = getProductsBySlug(CLASSICS_SLUGS);
  const collections = getProductsBySlug(HIDDEN_COLLECTION_CATEGORY_HANDLES);
  const shades = getProductsBySlug(SHADES_SLUGS);

  const predefinedSlugs = new Set([
    ...CLASSICS_SLUGS,
    ...HIDDEN_COLLECTION_CATEGORY_HANDLES,
    ...SHADES_SLUGS,
  ]);

  const EYE_REMOVER_SLUGS = new Set([
    'bi-phase-make-up-remover',
    'eye-make-up-remover-lotion',
    'remover-pads',
    'remover-gel',
  ]);

  const otherProducts = allProducts.filter((p) => {
    if (predefinedSlugs.has(p.slug)) return false;
    if (EYE_REMOVER_SLUGS.has(p.slug)) return false;

    const titleLower = p.title?.toLowerCase() || '';

    const isBaseCoat =
      titleLower.includes('base') && titleLower.includes('coat');
    const isTopCoat = titleLower.includes('top') && titleLower.includes('coat');
    const isPolishDryer =
      titleLower.includes('dryer') || titleLower.includes('mavadry');
    const isRemover = titleLower.includes('remover');
    const isBioColor =
      titleLower.includes('bio') &&
      (titleLower.includes('color') || titleLower.includes('nail'));
    const is002Base = titleLower.includes('002') && titleLower.includes('base');
    const isMavaStrong = p.slug === 'mava-strong';
    const isColorfix = p.slug === 'colorfix';

    return (
      isBaseCoat ||
      isTopCoat ||
      isPolishDryer ||
      isRemover ||
      isBioColor ||
      is002Base ||
      isMavaStrong ||
      isColorfix
    );
  });

  /** @type {Record<string, { hex: string; rgb: number[] }>} */
  const shadeColors = /** @type {Record<string, { hex: string; rgb: number[] }>} */ (
    shadeColorsData
  );

  return data(
    {
      classics,
      collections,
      shades,
      otherProducts,
      shadeColors,
    },
    {headers},
  );
}

/** @type {Route.MetaFunction} */
export const meta = () => seoBuildMeta({
  // "mavala nail polish" is a P1 exact term (176 clicks / 29 orders / 18% ACOS)
  // and "mavala nail" a P1 term in its own right (23 orders). The previous
  // title read "Mavala Canada Nail Polish", which does not contain either
  // phrase — the word "Canada" sat between the two words that matter.
  title: 'MAVALA Nail Polish | Mini Color — 100+ Swiss Shades | Canada',
  description:
    'Shop MAVALA nail polish in Canada: Mini Color, the breathable 13-free vegan formula in the iconic 5 ml Swiss bottle. Over 100 shades. Free shipping on orders $74.99 and above.',
  url: `${PROD_ORIGIN}/color`,
  enUrl: `${PROD_ORIGIN}/color`,
  frUrl: `${PROD_ORIGIN}/fr-ca/color`,
});

function formatPriceFr(raw) {
  const cad = formatPriceToCad(raw);
  return cad.replace(/^from /i, 'à partir de ');
}

/**
 * @param {string} shadeName
 * @param {Record<string, { hex: string; rgb: number[] }>} shadeColors
 */
function getShadeColor(shadeName, shadeColors) {
  if (shadeColors[shadeName]) {
    return shadeColors[shadeName].hex;
  }

  const normalizedName = shadeName.replace(/\./g, '').toUpperCase().trim();
  for (const [key, value] of Object.entries(shadeColors)) {
    const normalizedKey = key.replace(/\./g, '').toUpperCase().trim();
    if (normalizedKey === normalizedName) {
      return value.hex;
    }
  }

  return '#ae1932';
}

/**
 * @param {{
 *   count: number;
 *   colors?: string[];
 *   inStockCount?: number;
 * }} props
 */
function ShadeCountIndicator({
  count,
  colors = ['#ae1932', '#f5cdb6', '#5c666f'],
  inStockCount,
  t = (en) => en,
}) {
  if (count <= 0) return null;

  const label =
    inStockCount != null
      ? t(
          `${count} Shade${count === 1 ? '' : 's'}, ${inStockCount} in-stock`,
          `${count} teinte${count === 1 ? '' : 's'}, ${inStockCount} en stock`,
        )
      : `${count} ${t(count === 1 ? 'SHADE' : 'SHADES', count === 1 ? 'TEINTE' : 'TEINTES')}`;

  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {colors.slice(0, 3).map((color, idx) => (
          <div
            key={idx}
            className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
            style={{backgroundColor: color, zIndex: 3 - idx}}
          />
        ))}
      </div>
      <span
        className={
          'font-[\'Archivo\'] text-[12px] font-medium text-gray-600 tracking-wide ' +
          (inStockCount != null ? 'normal-case' : 'uppercase')
        }
      >
        {label}
      </span>
    </div>
  );
}

/** @param {string | undefined} rawTitle */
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
 * In-stock shade count for a family card (from `mini-color-collection-availability.json`).
 * @param {string | undefined} slug
 * @returns {number | undefined}
 */
function getShopifyInStockCountForFamily(slug) {
  const s = String(slug || '');
  const row =
    miniColorCollectionAvailability.perCollection?.[
      /** @type {keyof typeof miniColorCollectionAvailability.perCollection} */ (s)
    ];
  if (!row || typeof row.inStockCount !== 'number') return undefined;
  return row.inStockCount;
}

/**
 * @param {{
 *   product: object;
 *   shadeColors: Record<string, { hex: string; rgb: number[] }>;
 * }} props
 */
function ColorProductCard({product, shadeColors, t = (en) => en, lp = (p) => p, isFr = false}) {
  const displayPrice = product.price_from || product.price || '';
  const image = product.images?.[0] || '';
  const enSubtitle =
    Array.isArray(product.categories) && product.categories.length > 0
      ? String(product.categories[0])
      : '';
  const displaySubtitle = isFr && enSubtitle ? (getFrCategory(enSubtitle) || enSubtitle) : enSubtitle;
  const slug = product.slug || '';
  const displayTitle = isFr ? (getFrTitle(slug) || formatTitle(product.title)) : formatTitle(product.title);

  const imageOffsetAdjustments = {
    'mavala-stop-pen': '6.5%',
    'blue-nail-polish-remover': '-6.5%',
  };
  const imageScaleAdjustments = {
    'mavala-stop': 1.38,
    'mavala-stop-pen': 1.21,
    'blue-nail-polish-remover': 1.132,
  };
  const imageOffset = imageOffsetAdjustments[slug] || null;
  const imageScale = imageScaleAdjustments[slug] || null;
  const imageTransform = [
    imageOffset ? `translateY(${imageOffset})` : '',
    imageScale ? `scale(${imageScale})` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const shadeCount = product.shades?.length || 0;

  const sampleColors =
    product.shades
      ?.slice(0, 3)
      .map((shade) => getShadeColor(shade.name, shadeColors)) ||
    ['#ae1932', '#f5cdb6', '#5c666f'];
  const isBestseller = isBestsellerSlug(product.slug);
  const isCardDisabled = isMiniColorCardDisabled(slug);
  const isMerchOos = isListingForcedOutOfStock(slug);
  const isUnavailable = isCardDisabled || isMerchOos;
  const showOutOfStockBadge =
    isUnavailable || Boolean(product.out_of_stock);
  const shopifyInStock = getShopifyInStockCountForFamily(slug);
  const effectiveInStock = isMerchOos ? 0 : shopifyInStock;

  const cardInner = (
    <>
      <div className="relative w-full bg-[#f5f5f5] rounded-[3px] aspect-[4/5] overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        {isBestseller ? <BestsellerBadge /> : null}
        {showOutOfStockBadge ? (
          <div
            className={
              'absolute z-10 bg-[#272724] text-white text-[10px] font-[\'Archivo\'] font-semibold uppercase tracking-widest px-2 py-1 rounded-sm ' +
              (isBestseller ? 'top-2 right-2' : 'top-2 left-2')
            }
          >
            {t('Out of Stock', 'Rupture de stock')}
          </div>
        ) : null}
        {image ? (
          <img
            src={image}
            alt={displayTitle}
            className="absolute inset-0 w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            style={imageTransform ? {transform: imageTransform} : undefined}
          />
        ) : null}
        {shadeCount > 0 ? (
          <div className="absolute bottom-3 left-3">
            <ShadeCountIndicator
              count={shadeCount}
              colors={sampleColors}
              inStockCount={effectiveInStock}
              t={t}
            />
          </div>
        ) : null}
      </div>
      <div className="mt-3 text-left" style={{paddingLeft: 0}}>
        <h3 className="product-card-title">{displayTitle}</h3>
        {displaySubtitle ? (
          <p className="product-card-subtitle">{displaySubtitle}</p>
        ) : null}
        {displayPrice ? (
          <div
            className="flex items-baseline"
            style={{marginLeft: 'var(--bs-price-compare-margin-left)'}}
          >
            <span className="product-card-price-current">
              {isFr ? formatPriceFr(displayPrice) : formatPriceToCad(displayPrice)}
            </span>
            {shadeCount > 0 ? (
              <span className="product-card-meta">
                {effectiveInStock != null
                  ? t(
                      `${shadeCount} shade${shadeCount === 1 ? '' : 's'}, ${effectiveInStock} in-stock`,
                      `${shadeCount} teinte${shadeCount === 1 ? '' : 's'}, ${effectiveInStock} en stock`,
                    )
                  : t(
                      `${shadeCount} shade${shadeCount === 1 ? '' : 's'}`,
                      `${shadeCount} teinte${shadeCount === 1 ? '' : 's'}`,
                    )}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  );

  if (isUnavailable) {
    return (
      <div
        className="product-card group block opacity-80 cursor-not-allowed"
        role="link"
        aria-disabled
        tabIndex={-1}
        title={t('Temporarily unavailable', 'Temporairement indisponible')}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {cardInner}
      </div>
    );
  }

  return (
    <Link to={lp(`/products/${product.slug}`)} className="product-card group block">
      {cardInner}
    </Link>
  );
}

/**
 * @param {{
 *   product: object;
 *   shadeColors: Record<string, { hex: string; rgb: number[] }>;
 * }} props
 */
function CollectionCard({product, shadeColors, t = (en) => en, lp = (p) => p, isFr = false}) {
  const displayPrice = product.price_from || product.price || '';
  const image = product.images?.[0] || '';
  const enSubtitle =
    Array.isArray(product.categories) && product.categories.length > 0
      ? String(product.categories[0])
      : '';
  const displaySubtitle = isFr && enSubtitle ? (getFrCategory(enSubtitle) || enSubtitle) : enSubtitle;
  const slug = product.slug || '';
  const displayTitle = isFr ? (getFrTitle(slug) || formatTitle(product.title)) : formatTitle(product.title);
  const shopifyInStock = getShopifyInStockCountForFamily(slug);

  const shadeCount = product.shades?.length || 0;

  const sampleColors =
    product.shades
      ?.slice(0, 3)
      .map((shade) => getShadeColor(shade.name, shadeColors)) ||
    ['#ae1932', '#f5cdb6', '#5c666f'];
  const isBestseller = isBestsellerSlug(product.slug);
  const isDisabled =
    isMiniColorCardDisabled(product.slug) ||
    isListingForcedOutOfStock(product.slug);
  const isMerchOos = isListingForcedOutOfStock(product.slug);
  const showOutOfStockBadge =
    isDisabled || Boolean(product.out_of_stock);
  const effectiveInStock = isMerchOos ? 0 : shopifyInStock;

  return (
    <div
      className={
        'product-card group block ' +
        (isDisabled ? 'opacity-80 cursor-not-allowed' : '')
      }
      role={isDisabled ? 'link' : undefined}
      aria-disabled={isDisabled ? true : undefined}
      tabIndex={isDisabled ? -1 : undefined}
      title={isDisabled ? t('Temporarily unavailable', 'Temporairement indisponible') : undefined}
      onClick={(e) => {
        if (isDisabled) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <div className="relative w-full bg-[#f5f5f5] rounded-[3px] aspect-[4/5] overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        {isBestseller ? <BestsellerBadge /> : null}
        {showOutOfStockBadge ? (
          <div
            className={
              'absolute z-10 bg-[#272724] text-white text-[10px] font-[\'Archivo\'] font-semibold uppercase tracking-widest px-2 py-1 rounded-sm ' +
              (isBestseller ? 'top-2 right-2' : 'top-2 left-2')
            }
          >
            {t('Out of Stock', 'Rupture de stock')}
          </div>
        ) : null}
        {image ? (
          <img
            src={image}
            alt={displayTitle}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : null}
        {shadeCount > 0 ? (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-md">
            <ShadeCountIndicator
              count={shadeCount}
              colors={sampleColors}
              inStockCount={effectiveInStock}
              t={t}
            />
          </div>
        ) : null}
      </div>
      <div className="mt-3 text-left" style={{paddingLeft: 0}}>
        <h3 className="product-card-title">{displayTitle}</h3>
        {displaySubtitle ? (
          <p className="product-card-subtitle">{displaySubtitle}</p>
        ) : null}
        {displayPrice ? (
          <div
            className="flex items-baseline"
            style={{marginLeft: 'var(--bs-price-compare-margin-left)'}}
          >
            <span className="product-card-price-current">
              {isFr ? formatPriceFr(displayPrice) : formatPriceToCad(displayPrice)}
            </span>
            {shadeCount > 0 ? (
              <span className="product-card-meta">
                {effectiveInStock != null
                  ? t(
                      `${shadeCount} shade${shadeCount === 1 ? '' : 's'}, ${effectiveInStock} in-stock`,
                      `${shadeCount} teinte${shadeCount === 1 ? '' : 's'}, ${effectiveInStock} en stock`,
                    )
                  : t(
                      `${shadeCount} shade${shadeCount === 1 ? '' : 's'}`,
                      `${shadeCount} teinte${shadeCount === 1 ? '' : 's'}`,
                    )}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * @param {object} product
 */
function categorizeProduct(product) {
  const titleLower = product.title?.toLowerCase() || '';
  const slugLower = product.slug?.toLowerCase() || '';
  /** @type {string[]} */
  const categories = [];

  const isBaseCoat =
    (titleLower.includes('base') && titleLower.includes('coat')) ||
    (titleLower.includes('002') && titleLower.includes('base')) ||
    slugLower === 'mava-strong';
  if (isBaseCoat) {
    categories.push('Base Coat');
    return categories;
  }

  const isTopCoat =
    (titleLower.includes('top') && titleLower.includes('coat')) ||
    slugLower === 'colorfix';
  if (isTopCoat) {
    categories.push('Top Coat');
    return categories;
  }

  const isPolishDryer =
    titleLower.includes('dryer') || titleLower.includes('mavadry');
  if (isPolishDryer) {
    categories.push('Polish Dryer');
    return categories;
  }

  const isRemover = titleLower.includes('remover');
  if (isRemover) {
    categories.push('Remover');
    return categories;
  }

  const isBio =
    (titleLower.includes('bio') && titleLower.includes('color')) ||
    slugLower.includes('bio-color');
  if (isBio) {
    categories.push('Mini Bio');
    return categories;
  }

  if (HIDDEN_COLLECTION_CATEGORY_HANDLES.includes(product.slug)) {
    categories.push("Mini Color's Collection");
    return categories;
  }

  const isInClassicsOrShades =
    CLASSICS_SLUGS.includes(product.slug) ||
    SHADES_SLUGS.includes(product.slug);
  const isNailPolish =
    titleLower.includes('mini') ||
    (titleLower.includes('color') && !isBaseCoat && !isTopCoat) ||
    titleLower.includes('polish') ||
    titleLower.includes('shade');

  if (isInClassicsOrShades || isNailPolish) {
    categories.push("Mini Color's");
  }

  return categories;
}

/**
 * @param {string} slug
 */
function isColorFamilySlug(slug) {
  return (
    CLASSICS_SLUGS.includes(slug) ||
    SHADES_SLUGS.includes(slug) ||
    HIDDEN_COLLECTION_CATEGORY_HANDLES.includes(slug)
  );
}

/**
 * Listing availability for `/color` tabs and sort order.
 * @param {object | null | undefined} product
 */
function isColorPageProductInStock(product) {
  if (!product || typeof product !== 'object') return false;
  const slug = String(product.slug || '');
  if (isColorFamilySlug(slug)) {
    if (isListingForcedOutOfStock(slug)) return false;
    if (isMiniColorCardDisabled(slug)) return false;
    return true;
  }
  return !isProductListingOutOfStock(product);
}

export default function ColorPage() {
  const {classics, collections, shades, otherProducts, shadeColors} =
    useLoaderData();
  const t = useT();
  const lp = useLocalePath();
  const lang = useLocale();
  const isFr = lang === 'fr';
  const [activeTab, setActiveTab] = useState("Mini Color's");

  const allProducts = (() => {
    const seen = new Set();
    const combined = [...classics, ...collections, ...shades, ...otherProducts];
    return combined.filter((product) => {
      if (!product?.slug || seen.has(product.slug)) {
        return false;
      }
      seen.add(product.slug);
      return true;
    });
  })();

  const archivedFamilies = useMemo(
    () => new Set(ARCHIVED_COLOR_FAMILY_SLUGS),
    [],
  );

  const visibleTabs = useMemo(() => {
    const tabDefs = [
      {id: "Mini Color's", label: "Mini Color's"},
      {id: "Mini Color's Collection", label: 'Collections'},
      {id: 'Mini Bio', label: 'Mini Bio'},
      {id: 'Base Coat', label: t('Base Coat', 'Base protectrice')},
      {id: 'Top Coat', label: 'Top Coat'},
      {id: 'Polish Dryer', label: t('Polish Dryer', 'Séchant')},
      {id: 'Remover', label: t('Remover', 'Dissolvant')},
    ];

    return prepareCategoryTabs(
      tabDefs.map((tab) => ({
        ...tab,
        products: allProducts.filter((p) =>
          categorizeProduct(p).includes(tab.id),
        ),
      })),
      'color',
      {
        countInStock: (products) =>
          products.filter(isColorPageProductInStock).length,
        hideZeroStockTabs: true,
      },
    );
  }, [allProducts, t]);

  const effectiveActiveTab =
    visibleTabs.find((tab) => tab.id === activeTab)?.id ??
    visibleTabs[0]?.id ??
    "Mini Color's";

  const filteredProducts = useMemo(() => {
    const f = allProducts.filter((p) => {
      if (archivedFamilies.has(p.slug)) return false;
      return categorizeProduct(p).includes(effectiveActiveTab);
    });
    return sortProductsInStockFirst(
      f,
      (product) => !isColorPageProductInStock(product),
    );
  }, [allProducts, effectiveActiveTab, archivedFamilies]);

  const topRowTabs = visibleTabs.slice(0, 3);
  const bottomRowTabs = visibleTabs.slice(3);

  return (
    <div className="min-h-screen bg-white scroll-smooth">
      <h1 className="sr-only">
        {t('Mavala Nail Polish — Mini Color Swiss Shades', 'Vernis à ongles Mavala — Teintes suisses Mini Color')}
      </h1>
      <section className="relative w-full h-[22vh] md:h-[36vh] overflow-hidden">
        <img
          src="/color-hero.png"
          alt="Mavala Mini Color Nail Polishes"
          className="absolute inset-0 w-full h-full object-cover"
          style={{objectPosition: '50% 20%'}}
        />
      </section>

      <section className="pt-4 pb-0 md:pt-6 md:pb-0 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto flex justify-center">
          <div className="md:hidden flex flex-col gap-2 w-full max-w-md">
            <div className="flex items-center justify-center gap-2">
              {topRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-1 px-4 py-3 rounded-full border-0 font-['Archivo'] text-[12px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
                    ${
                      effectiveActiveTab === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2">
              {bottomRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-1 px-3 py-3 rounded-full border-0 font-['Archivo'] text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
                    ${
                      effectiveActiveTab === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-2xl p-2.5 shadow-sm max-w-5xl">
            {visibleTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-6 py-3.5 rounded-xl border-0 font-['Archivo'] text-[14px] font-medium uppercase tracking-wide transition-colors duration-150 whitespace-nowrap
                  ${
                    effectiveActiveTab === tab.id
                      ? 'bg-[#ae1932] text-white'
                      : 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-[#ae1932]'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-4 pb-0 md:py-4 px-4 md:px-8 lg:px-12 bg-white">
        <div className="w-full">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-16">
              {filteredProducts.map((product) => {
                if (!product?.slug || !product?.title) return null;

                try {
                  return HIDDEN_COLLECTION_CATEGORY_HANDLES.includes(
                    product.slug,
                  ) ? (
                    <CollectionCard
                      key={product.slug}
                      product={product}
                      shadeColors={shadeColors}
                      t={t}
                      lp={lp}
                      isFr={isFr}
                    />
                  ) : (
                    <ColorProductCard
                      key={product.slug}
                      product={product}
                      shadeColors={shadeColors}
                      t={t}
                      lp={lp}
                      isFr={isFr}
                    />
                  );
                } catch (error) {
                  console.error(`Error rendering product ${product.slug}:`, error);
                  return null;
                }
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-['Archivo'] text-gray-500 text-lg">
                {t('No products found in this category.', 'Aucun produit trouvé dans cette catégorie.')}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-['Archivo'] text-[13px] text-gray-600 italic">
            {t(
              '* Suitable for Muslim women but not independently halal certified.',
              '* Convient aux femmes musulmanes, mais sans certification halal indépendante.',
            )}
          </p>
        </div>
      </section>
    </div>
  );
}

/** @typedef {import('./+types/color').Route} Route */
