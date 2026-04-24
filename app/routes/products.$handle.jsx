import {useFetcher, useLoaderData} from 'react-router';
import {useEffect, useMemo, useRef, useState} from 'react';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
  Money,
} from '@shopify/hydrogen';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {buildPdpGallery} from '~/lib/pdp-gallery.server';
import {
  findScrapedProductFlexible,
  getCardImageUrlFromManifest,
  getAllScrapedProducts,
  getScrapedProductByHandle,
} from '~/lib/scraped-products.server';
import {
  computePdpVolumeLabel,
  formatPdpTitle,
  getPdpFeatureLines,
  getPdpMainDescription,
} from '~/lib/pdp-copy';
import {buildPdpShadeDataForHandle} from '~/lib/pdp-shade-loader.server';
import {ShadeDrawer} from '~/components/ShadeDrawer';
import {AddToCartButton} from '~/components/AddToCartButton';
import {useAside} from '~/components/Aside';
import {BestsellerCard} from '~/components/BestsellerCard';
import {isBestsellerSlug} from '~/lib/bestsellers';
import imageManifest from '~/data/image-manifest.json';

/** Main Color pill swatches (Remix PDP) */
const MAIN_COLOR_BTN_CLASS = {
  Nude: 'bg-[#f5cdb6]',
  Pink: 'bg-pink-400',
  Purple: 'bg-purple-500',
  Gray: 'bg-gray-500',
  Grey: 'bg-gray-500',
  Brown: 'bg-amber-800',
  Gold: 'bg-yellow-400',
  Golden: 'bg-yellow-400',
  Silver: 'bg-gray-300',
  White: 'bg-white border border-gray-300',
  Blue: 'bg-blue-500',
  Yellow: 'bg-yellow-300',
  Black: 'bg-black',
  Orange: 'bg-orange-500',
  Red: 'bg-red-600',
  Transparent: 'bg-transparent border border-gray-300',
  Green: 'bg-green-600',
  Special: 'bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400',
};

/**
 * @param {string} shadeName
 * @param {Record<string, { hex: string; rgb: number[] }>} shadeColors
 */
function pdpGetShadeColorHex(shadeName, shadeColors) {
  if (shadeColors[shadeName]) return shadeColors[shadeName].hex;
  const normalizedName = shadeName.replace(/\./g, '').toUpperCase().trim();
  for (const [key, value] of Object.entries(shadeColors)) {
    const nk = key.replace(/\./g, '').toUpperCase().trim();
    if (nk === normalizedName) return value.hex;
  }
  return '#ae1932';
}

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  if (data?.scrapedProduct) {
    const p = data.scrapedProduct;
    return [
      {title: `Mavala | ${p.title ?? 'Product'}`},
      {rel: 'canonical', href: `/products/${p.slug ?? ''}`},
    ];
  }
  return [
    {title: `Mavala | ${data?.product?.title ?? ''}`},
    {
      rel: 'canonical',
      href: `/products/${data?.product?.handle ?? ''}`,
    },
  ];
};

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader(args) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

/**
 * @param {Route.LoaderArgs}
 */
async function loadCriticalData({context, params, request}) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  const [{product}] = await Promise.all([
    storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions: getSelectedProductOptions(request)},
    }),
  ]);

  if (!product?.id) {
    const scraped = await getScrapedProductByHandle(handle, request);
    if (scraped) {
      const pdpGallery = buildPdpGallery({
        handle,
        shopifyProduct: null,
        scraped,
      });
      const pdpShadeData = buildPdpShadeDataForHandle(handle);
      return {product: null, scrapedProduct: scraped, pdpGallery, pdpShadeData};
    }
    throw new Response(null, {status: 404});
  }

  redirectIfHandleIsLocalized(request, {handle, data: product});

  const scraped = await findScrapedProductFlexible(handle, request);
  const pdpGallery = buildPdpGallery({
    handle,
    shopifyProduct: product,
    scraped,
  });

  const pdpShadeData = buildPdpShadeDataForHandle(handle);

  let relatedProducts = [];
  try {
    const {productRecommendations} = await storefront.query(
      PRODUCT_RECOMMENDATIONS_QUERY,
      {
        variables: {productId: product.id},
      },
    );
    const nodes = Array.isArray(productRecommendations)
      ? productRecommendations
      : [];

    const allScraped = getAllScrapedProducts(request);
    const used = new Set([String(handle || '').toLowerCase()]);

    const pickFirstUnused = (handles) => {
      for (const h of handles) {
        const key = String(h || '').toLowerCase();
        if (!key || used.has(key)) continue;
        used.add(key);
        return key;
      }
      return null;
    };

    const inCategory = (p, needle) => {
      const cats = Array.isArray(p?.categories) ? p.categories : [];
      const n = String(needle || '').toLowerCase();
      return cats.some((c) => String(c || '').toLowerCase().includes(n));
    };

    const bestSellerHandles = allScraped
      .map((p) => String(p?.slug || '').toLowerCase())
      .filter((h) => h && isBestsellerSlug(h))
      .sort((a, b) => a.localeCompare(b));

    const nailCareHandles = allScraped
      .filter((p) => inCategory(p, 'nail care'))
      .map((p) => String(p?.slug || '').toLowerCase())
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));

    const handCareHandles = allScraped
      .filter((p) => inCategory(p, 'hand care'))
      .map((p) => String(p?.slug || '').toLowerCase())
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));

    const shadeFolderKeys = Object.keys(imageManifest?.shades || {}).sort(
      (a, b) => a.localeCompare(b),
    );
    const shadeHandles = shadeFolderKeys
      .map((folder) => {
        const m = String(folder).match(/^(\d+)\s+(.+)$/);
        if (!m) return null;
        const num = m[1];
        const rest = m[2]
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '');
        if (!rest) return null;
        return `mavala-shade-${num}-${rest}`;
      })
      .filter(Boolean);

    /** @type {string[]} */
    const chosenHandles = [];

    // 2 bestsellers
    const bs1 = pickFirstUnused(bestSellerHandles);
    if (bs1) chosenHandles.push(bs1);
    const bs2 = pickFirstUnused(bestSellerHandles);
    if (bs2) chosenHandles.push(bs2);

    // 1 shade option
    const shade = pickFirstUnused(shadeHandles);
    if (shade) chosenHandles.push(shade);

    // 1 nail care
    const nailCare = pickFirstUnused(nailCareHandles);
    if (nailCare) chosenHandles.push(nailCare);

    // 1 hand care
    const handCare = pickFirstUnused(handCareHandles);
    if (handCare) chosenHandles.push(handCare);

    // Backfill to 5 (stable): recommendations → bestsellers → nail care → hand care
    const recHandles = nodes
      .map((p) => String(p?.handle || '').toLowerCase())
      .filter(Boolean);
    while (chosenHandles.length < 5) {
      const next =
        pickFirstUnused(recHandles) ??
        pickFirstUnused(bestSellerHandles) ??
        pickFirstUnused(nailCareHandles) ??
        pickFirstUnused(handCareHandles);
      if (!next) break;
      chosenHandles.push(next);
    }

    const fetched = [];
    for (const h of chosenHandles.slice(0, 5)) {
      try {
        const {product: byHandle} = await storefront.query(
          PRODUCT_BY_HANDLE_CARD_QUERY,
          {variables: {handle: h}},
        );
        if (byHandle?.handle) fetched.push(byHandle);
      } catch {
        // ignore individual failures
      }
    }

    relatedProducts = fetched.map((p) => {
      const h = p.handle;
      const manifestUrl = getCardImageUrlFromManifest(h);
      const cardImageUrl =
        manifestUrl ?? p.featuredImage?.url ?? '/category-nail-care.png';
      return {...p, cardImageUrl};
    });
  } catch {
    relatedProducts = [];
  }

  return {
    product,
    scrapedProduct: null,
    /** Same JSON row as Remix — volume, main_description, key_benefits, etc. */
    scrapedEnrichment: scraped,
    pdpGallery,
    pdpShadeData,
    relatedProducts,
  };
}

/**
 * @param {Route.LoaderArgs}
 */
function loadDeferredData() {
  return {};
}

export default function Product() {
  /** @type {LoaderReturnData} */
  const data = useLoaderData();
  if (data.scrapedProduct) {
    return (
      <ScrapedProductFallback
        product={data.scrapedProduct}
        pdpGallery={data.pdpGallery}
        pdpShadeData={data.pdpShadeData}
      />
    );
  }
  return (
    <ShopifyProductView
      product={data.product}
      pdpGallery={data.pdpGallery}
      scrapedEnrichment={data.scrapedEnrichment}
      pdpShadeData={data.pdpShadeData}
      relatedProducts={data.relatedProducts}
    />
  );
}

/**
 * @param {{
 *   product: NonNullable<LoaderReturnData['product']>;
 *   pdpGallery: LoaderReturnData['pdpGallery'];
 *   scrapedEnrichment: LoaderReturnData['scrapedEnrichment'];
 *   pdpShadeData: LoaderReturnData['pdpShadeData'];
 *   relatedProducts: LoaderReturnData['relatedProducts'];
 * }} props
 */
function ShopifyProductView({
  product,
  pdpGallery,
  scrapedEnrichment,
  pdpShadeData,
  relatedProducts = [],
}) {
  const {open} = useAside();
  const shadeVariantFetcher = useFetcher();
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml, description, handle} = product;
  const [activeTab, setActiveTab] = useState('details');
  const [selectedShade, setSelectedShade] = useState(null);
  const [selectedMainColor, setSelectedMainColor] = useState(null);
  const [isShadeDrawerOpen, setIsShadeDrawerOpen] = useState(false);
  const [shadeQty, setShadeQty] = useState(1);
  const [mobileQty, setMobileQty] = useState(1);
  const [showStickyAddToCart, setShowStickyAddToCart] = useState(false);
  const [selectedShadeVariant, setSelectedShadeVariant] = useState(null);
  const [selectedShadeHandle, setSelectedShadeHandle] = useState('');
  const mobileAddToCartRef = useRef(null);

  const mainGallery = Array.isArray(pdpGallery) ? pdpGallery : [];
  const galleryMain = mainGallery[0] ?? null;
  const galleryRest = mainGallery.slice(1);

  const shades = pdpShadeData?.shades?.length ? pdpShadeData.shades : [];
  const colorMapping = pdpShadeData?.colorMapping ?? null;
  const shadeColors = pdpShadeData?.shadeColors ?? {};
  const shadeImagesMap = pdpShadeData?.shadeImagesMap ?? {};

  /** Remix `getAdditionalImages` / `getCurrentImage`: shade folder images 1–3, not PDP gallery tail */
  const {pdpImageMain, pdpImageRest, shadeGreySecondaries} = useMemo(() => {
    const shadeArr =
      selectedShade && shadeImagesMap[selectedShade]
        ? shadeImagesMap[selectedShade]
        : null;
    const hasShadeImages = Array.isArray(shadeArr) && shadeArr.length > 0;
    if (hasShadeImages) {
      return {
        pdpImageMain: {url: shadeArr[0], altText: selectedShade},
        pdpImageRest: shadeArr.slice(1, 3).map((url, i) => ({
          url,
          altText: `${selectedShade} - ${i + 2}`,
        })),
        shadeGreySecondaries: shadeArr.length > 1,
      };
    }
    return {
      pdpImageMain: galleryMain,
      pdpImageRest: galleryRest,
      shadeGreySecondaries: false,
    };
  }, [galleryMain, galleryRest, selectedShade, shadeImagesMap]);

  const {availableMainColors, filteredShades} = useMemo(() => {
    /** @type {Record<string, typeof shades>} */
    const shadesByColor = {};
    let mainColors = [];
    const colorGroups = colorMapping?.color_groups;
    if (colorGroups && shades.length > 0) {
      for (const colorName of Object.keys(colorGroups)) {
        const shadeNames = colorGroups[colorName];
        shadesByColor[colorName] = shades.filter((s) =>
          shadeNames.includes(s.name),
        );
      }
      mainColors = Object.keys(shadesByColor)
        .filter((c) => shadesByColor[c].length > 0)
        .map((name) => ({name}));
    }
    const filtered =
      selectedMainColor && shadesByColor[selectedMainColor]
        ? shadesByColor[selectedMainColor]
        : shades;
    return {availableMainColors: mainColors, filteredShades: filtered};
  }, [colorMapping, shades, selectedMainColor]);

  const getShadeImage = (shade) => {
    const fromMap = shadeImagesMap[shade.name]?.[0];
    if (fromMap) return fromMap;
    if (shade.image && String(shade.image).startsWith('/')) return shade.image;
    return '';
  };

  const mainDescription = getPdpMainDescription(scrapedEnrichment, description);
  const displayTitle = formatPdpTitle(title);

  const isShadeProduct = shades.length > 0;
  const scientifiqueStyleIntro =
    handle === 'mavadry-spray' || handle === 'double-brow';
  const introLikeShade = isShadeProduct || scientifiqueStyleIntro;
  const stickyQty = isShadeProduct ? shadeQty : mobileQty;

  const normalizeShadeKey = (v) =>
    String(v ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\./g, '')
      .toUpperCase()
      .trim();

  const getShadeNumber = (shadeName) => {
    const m = String(shadeName ?? '').trim().match(/^(\d+)/);
    return m?.[1] ?? '';
  };

  const shadeNameToHandle = (shadeName) => {
    const raw = String(shadeName ?? '').trim();
    const num = getShadeNumber(raw);
    if (!num) return '';
    const rest = raw
      .replace(/^\d+\s*/, '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return rest ? `mavala-shade-${num}-${rest}` : `mavala-shade-${num}`;
  };

  const findVariantUriQueryForShade = (shadeName) => {
    const needle = normalizeShadeKey(shadeName);
    const needleNum = getShadeNumber(shadeName);
    if (!needle) return null;

    for (const opt of Array.isArray(productOptions) ? productOptions : []) {
      const vals = Array.isArray(opt?.optionValues) ? opt.optionValues : [];
      for (const v of vals) {
        const rawName = String(v?.name ?? '');
        const name = normalizeShadeKey(rawName);
        const nameNum = getShadeNumber(rawName);
        const isMatch =
          (needleNum && nameNum && needleNum === nameNum) ||
          (name && needle && (name === needle || name.includes(needle) || needle.includes(name)));

        if (isMatch && v?.variantUriQuery) {
          return String(v.variantUriQuery);
        }
      }
    }
    return null;
  };

  const selectShade = (shadeName) => {
    const name = String(shadeName ?? '').trim();
    if (!name) return;

    setSelectedShade(name);
    const shadeHandle = shadeNameToHandle(name);
    setSelectedShadeVariant(null);
    setSelectedShadeHandle(shadeHandle);
    if (!shadeHandle) return;

    const q = findVariantUriQueryForShade(name);
    if (q) {
      // Keep URL option in sync when a real variant exists on this product.
      // Do not navigate away from the current PDP.
      shadeVariantFetcher.load(
        `/api/shade-variant?handle=${encodeURIComponent(shadeHandle)}`,
      );
      return;
    }

    shadeVariantFetcher.load(
      `/api/shade-variant?handle=${encodeURIComponent(shadeHandle)}`,
    );
  };

  useEffect(() => {
    const d = shadeVariantFetcher.data;
    if (!d || typeof d !== 'object') return;
    if (!d.ok || !d.shade) return;
    if (d.handle && d.handle === selectedShadeHandle) {
      setSelectedShadeVariant(d.shade);
    }
  }, [shadeVariantFetcher.data, selectedShadeHandle]);

  const isShadeVariantLoading = shadeVariantFetcher.state !== 'idle';
  const shadeMerchandiseId = selectedShadeVariant?.id || '';
  const shadePrice = selectedShadeVariant?.price || null;
  const canAddShade =
    !!selectedShade &&
    !!shadeMerchandiseId &&
    !!selectedShadeVariant?.availableForSale &&
    !isShadeVariantLoading;

  const volumeLabel = computePdpVolumeLabel(
    scrapedEnrichment,
    selectedVariant,
    {treatAsShadeProduct: isShadeProduct},
  );

  /** PDP intro stack (reference): title→volume ~10px, volume→description ~28px, description→bullets ~24px, bullets→rule ~32px */
  const shadeFeatureRowTop =
    mainDescription && isShadeProduct
      ? 'mt-[20px]'
      : volumeLabel
        ? 'mt-[36px]'
        : 'mt-[10px]';

  useEffect(() => {
    const target = mobileAddToCartRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyAddToCart(!entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0,
      },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [isShadeProduct, selectedVariant?.id]);

  return (
    <div className="product-page">
      <div className="product-page-split">
        {/* Mobile: title above gallery (Remix / Vercel PDP). Desktop: duplicate hidden (a11y: one viewport = one visible h1). */}
        <div className="lg:hidden px-4 pb-3 pt-0 bg-white min-w-0">
          <h1
            className={`product-page-title ${
              introLikeShade ? '!mb-0' : 'mb-1'
            }`}
          >
            {displayTitle}
          </h1>
          {volumeLabel ? (
            <p
              className={`product-page-volume ${
                introLikeShade ? '!mb-0 mt-[10px]' : '!mb-0'
              }`}
            >
              {volumeLabel}
            </p>
          ) : null}
        </div>

        <div className="product-content-scrollable min-w-0">
          <ProductImage
            image={pdpImageMain}
            images={pdpImageRest}
            productHandle={product.handle}
            shadeGreySecondaries={shadeGreySecondaries}
          />

          <div className="hidden lg:block mt-8">
            <ProductTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              descriptionHtml={descriptionHtml}
              description={mainDescription || description}
              scraped={scrapedEnrichment}
            />
          </div>
        </div>

        <div className="product-info-sticky min-w-0 px-4 lg:px-0 lg:pl-6 lg:pr-8 pt-2 lg:pt-0">
        <div className="hidden lg:block">
        <h1
          className={`product-page-title ${
            introLikeShade ? '!mb-0' : 'mb-2'
          }`}
        >
          {displayTitle}
        </h1>

        {volumeLabel ? (
          <p
            className={`product-page-volume ${
              introLikeShade ? '!mb-0 mt-[10px]' : '!mb-6'
            }`}
          >
            {volumeLabel}
          </p>
        ) : null}
        </div>

        {mainDescription && isShadeProduct ? (
          <div
            className={`product-page-description !mb-0 max-w-[53ch] ${
              volumeLabel ? 'mt-0 lg:mt-[28px]' : 'mt-0 lg:mt-[10px]'
            }`}
          >
            <p className="mb-0 line-clamp-3">
              {mainDescription.replace(/\n/g, ' ')}
            </p>
          </div>
        ) : mainDescription && scientifiqueStyleIntro ? (
          <div
            className={`product-page-description !mb-0 max-w-[53ch] ${
              volumeLabel ? 'mt-0 lg:mt-[28px]' : 'mt-0 lg:mt-[10px]'
            }`}
          >
            {mainDescription
              .split('\n')
              .filter((p) => p.trim())
              .map((paragraph, idx) => (
                <p key={idx} className="mb-0">
                  {paragraph}
                </p>
              ))}
          </div>
        ) : mainDescription ? (
          <div className="product-page-description mb-8 max-w-[53ch]">
            {mainDescription
              .split('\n')
              .filter((p) => p.trim())
              .map((paragraph, idx) => (
                <p key={idx} className="mb-0">
                  {paragraph}
                </p>
              ))}
          </div>
        ) : null}

        {/* Feature bullets / highlights */}
        {isShadeProduct ? (
          handle === 'mavala-stop' ? (
            <div
              className={`mb-[32px] flex flex-wrap gap-x-6 gap-y-1 ${shadeFeatureRowTop}`}
            >
              <span className="product-page-feature flex items-center gap-1.5">
                <span
                  className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                  aria-hidden
                />
                Bitter nail polish
              </span>
              <span className="product-page-feature flex items-center gap-1.5">
                <span
                  className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                  aria-hidden
                />
                Dermatologically tested
              </span>
            </div>
          ) : (
            <div
              className={`mb-[32px] flex flex-wrap gap-x-6 gap-y-1 ${shadeFeatureRowTop}`}
            >
              <span className="product-page-feature flex items-center gap-1.5">
                <span
                  className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                  aria-hidden
                />
                Vegan formula
              </span>
              <span className="product-page-feature flex items-center gap-1.5">
                <span
                  className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                  aria-hidden
                />
                Long-lasting shine
              </span>
            </div>
          )
        ) : scientifiqueStyleIntro ? (
          <div
            className={`mb-[32px] flex flex-wrap gap-x-6 gap-y-1 ${
              mainDescription
                ? 'mt-[20px]'
                : volumeLabel
                  ? 'mt-[36px]'
                  : 'mt-[10px]'
            }`}
          >
            {getPdpFeatureLines(handle, scrapedEnrichment).map((line, i) => (
              <span
                key={`${i}-${line}`}
                className="product-page-feature flex items-center gap-1.5"
              >
                <span
                  className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                  aria-hidden
                />
                {line}
              </span>
            ))}
          </div>
        ) : (
          <div className={shadeFeatureRowTop}>
            <FeatureBullets handle={handle} scraped={scrapedEnrichment} />
          </div>
        )}

        <hr
          className={`border-t border-gray-200 ${
            isShadeProduct || scientifiqueStyleIntro ? '!mt-0 mb-4' : 'mb-6'
          }`}
        />

        {isShadeProduct ? (
          <div className="mb-4">
            {availableMainColors.length >= 1 ? (
              <div className="mb-5">
                <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider mb-3">
                  Main Color
                </h3>
                <div className="flex flex-wrap gap-2">
                  {availableMainColors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() =>
                        setSelectedMainColor(
                          selectedMainColor === color.name ? null : color.name,
                        )
                      }
                      className={`px-3.5 py-2 text-xs font-['Archivo'] transition-all rounded-full bg-white shadow-sm ${
                        selectedMainColor === color.name
                          ? 'text-black ring-2 ring-black ring-offset-1 border border-transparent'
                          : 'border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full flex-shrink-0 ${
                            MAIN_COLOR_BTN_CLASS[color.name] || 'bg-gray-400'
                          }`}
                        />
                        <span>{color.name}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <hr className="border-t border-gray-200 mb-5" />

            <div className="mb-3">
              <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider mb-3">
                Favorite Shades
              </h3>
              <div className="flex flex-wrap gap-2.5 mb-3">
                {filteredShades.slice(0, 5).map((shade, idx) => {
                  const swatch = pdpGetShadeColorHex(shade.name, shadeColors);
                  const shadeNumber = shade.name.match(/^\d+/)?.[0] || '';
                  return (
                    <button
                      key={`${shade.name}-${idx}`}
                      type="button"
                      onClick={() => selectShade(shade.name)}
                      className="flex flex-col items-center group m-0 border-0 bg-transparent p-1 shadow-none appearance-none rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:ring-offset-2"
                      title={shade.name}
                    >
                      <div
                        className={`w-10 h-10 rounded-full transition-all mb-1 ${
                          selectedShade === shade.name
                            ? 'ring-2 ring-black ring-offset-1 scale-[1.02]'
                            : 'ring-1 ring-transparent group-hover:ring-gray-200'
                        }`}
                        style={{backgroundColor: swatch || '#f5f5f5'}}
                      />
                      <span className="text-[10px] font-['Archivo'] text-[#5c666f]">
                        {shadeNumber}
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredShades.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setIsShadeDrawerOpen(true)}
                  className="inline-flex items-center gap-2 text-sm font-['Archivo'] text-[#8b7355] m-0 cursor-pointer border-0 bg-transparent p-0 shadow-none underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b7355]/30 focus-visible:ring-offset-2 rounded-sm"
                >
                  <span
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{
                      background:
                        'linear-gradient(135deg, #f5cdb6 0%, #e8a87c 25%, #c38d6d 50%, #8b5a3c 75%, #5c3d2e 100%)',
                    }}
                  />
                  <span>See all shades ({filteredShades.length})</span>
                </button>
              ) : null}
            </div>

            {selectedShade ? (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50/80 px-3 py-2">
                <span className="font-['Archivo'] text-[10px] text-[#5c666f] uppercase">
                  Selected:
                </span>
                <div
                  className="w-5 h-5 rounded-full border border-black"
                  style={{
                    backgroundColor:
                      pdpGetShadeColorHex(selectedShade, shadeColors) ||
                      '#f5f5f5',
                  }}
                />
                <span className="font-['Archivo'] text-sm font-medium text-[#333]">
                  {selectedShade}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}

        <div ref={!isShadeProduct ? mobileAddToCartRef : null}>
          <ProductForm
            productOptions={productOptions}
            selectedVariant={selectedVariant}
            hideQuantityAndAddToCart={isShadeProduct}
          />
        </div>

        {isShadeProduct && selectedVariant?.availableForSale ? (
          <div className="mb-4 space-y-4" ref={mobileAddToCartRef}>
            <div>
              <label className="block font-['Archivo'] text-[13px] font-normal text-[#5c666f] mb-2">
                Quantity:
              </label>
              <div className="flex items-center w-[132px] h-10 border border-slate-200 rounded-md bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShadeQty(Math.max(1, shadeQty - 1))}
                  className="h-full w-[44px] shrink-0 appearance-none border-0 bg-transparent flex items-center justify-center text-[#272724] font-['Archivo'] text-[16px] leading-none hover:bg-slate-50 active:bg-slate-100 active:scale-90 transition-all duration-100 select-none cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <div className="h-full flex-1 border-x border-slate-200 flex items-center justify-center">
                  <span className="font-['Archivo'] text-[13px] font-normal leading-none text-[#272724] tabular-nums select-none">
                    {shadeQty}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShadeQty(shadeQty + 1)}
                  className="h-full w-[44px] shrink-0 appearance-none border-0 bg-slate-50 flex items-center justify-center text-[#272724] font-['Archivo'] text-[16px] leading-none hover:bg-slate-100 active:bg-slate-200 active:scale-90 transition-all duration-100 select-none cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <AddToCartButton
              disabled={!canAddShade}
              onClick={() => open('cart')}
              lines={
                canAddShade
                  ? [
                      {
                        merchandiseId: shadeMerchandiseId,
                        quantity: shadeQty,
                        selectedVariant: selectedShadeVariant,
                      },
                    ]
                  : []
              }
              className="w-full py-4 bg-[#272724] hover:bg-[#1f1f1c] rounded-md font-['Archivo'] transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-60"
            >
              <span className="text-white/90 font-extralight">•</span>
              <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">
                ADD
              </span>
              <span className="text-white/90 font-extralight">•</span>
              {shadePrice ? (
                <span className="text-white font-extralight text-[13px]">
                  <Money data={shadePrice} />
                </span>
              ) : null}
            </AddToCartButton>
          </div>
        ) : null}

        {isShadeProduct &&
        selectedShade &&
        selectedShadeVariant &&
        !selectedShadeVariant.availableForSale ? (
          <button
            type="button"
            disabled
            className="w-full py-4 bg-gray-200 rounded-md font-['Archivo'] flex items-center justify-center gap-3 cursor-not-allowed mb-6"
          >
            <span className="text-gray-500 font-semibold text-[14px] uppercase tracking-[0.2em]">
              Sold out
            </span>
          </button>
        ) : null}

        <ShareButton compact={isShadeProduct} />

        <ShadeDrawer
          isOpen={isShadeDrawerOpen}
          onClose={() => setIsShadeDrawerOpen(false)}
          shades={shades}
          selectedShade={selectedShade}
          onSelectShade={(name) => {
            selectShade(name);
            setIsShadeDrawerOpen(false);
          }}
          shadeColors={shadeColors}
          getShadeImage={getShadeImage}
          availableMainColors={availableMainColors}
          productTitle={title}
          colorMapping={colorMapping}
        />
        </div>
      </div>

      <div className="lg:hidden mt-8 w-full px-4">
        <ProductTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          descriptionHtml={descriptionHtml}
          description={mainDescription || description}
          scraped={scrapedEnrichment}
        />
      </div>

      <YouMightAlsoLikeSection products={relatedProducts} />

      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out ${
          showStickyAddToCart && selectedVariant?.availableForSale
            ? 'translate-y-0'
            : 'translate-y-full'
        }`}
      >
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-shrink-0">
            {selectedVariant?.price ? (
              <span className="font-['Archivo'] text-lg font-medium text-[#272724]">
                <Money data={selectedVariant.price} />
              </span>
            ) : null}
          </div>

          <div className="flex items-center border border-gray-300 rounded flex-shrink-0">
            <button
              type="button"
              onClick={() =>
                isShadeProduct
                  ? setShadeQty(Math.max(1, shadeQty - 1))
                  : setMobileQty(Math.max(1, mobileQty - 1))
              }
              className="px-2.5 py-1.5 text-base hover:bg-gray-100 active:bg-gray-200 active:scale-90 transition-all duration-100 cursor-pointer"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="px-3 py-1.5 border-x border-gray-300 min-w-[2.5rem] text-center text-sm tabular-nums select-none">
              {stickyQty}
            </span>
            <button
              type="button"
              onClick={() =>
                isShadeProduct
                  ? setShadeQty(shadeQty + 1)
                  : setMobileQty(mobileQty + 1)
              }
              className="px-2.5 py-1.5 text-base hover:bg-gray-100 active:bg-gray-200 active:scale-90 transition-all duration-100 cursor-pointer"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <AddToCartButton
            plain
            disabled={
              isShadeProduct ? !canAddShade : !selectedVariant?.availableForSale
            }
            onClick={() => open('cart')}
            lines={
              isShadeProduct
                ? canAddShade
                  ? [
                      {
                        merchandiseId: shadeMerchandiseId,
                        quantity: stickyQty,
                        selectedVariant: selectedShadeVariant,
                      },
                    ]
                  : []
                : selectedVariant
                  ? [
                      {
                        merchandiseId: selectedVariant.id,
                        quantity: mobileQty,
                        selectedVariant,
                      },
                    ]
                  : []
            }
            className="flex-1 py-3 bg-[#272724] hover:bg-[#1f1f1c] rounded-md font-['Archivo'] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <span className="text-white/90 font-extralight text-sm">•</span>
            <span className="text-white font-extralight text-[14px] uppercase tracking-[0.15em]">
              ADD
            </span>
            <span className="text-white/90 font-extralight text-sm">•</span>
          </AddToCartButton>
        </div>
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>

      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </div>
  );
}

/**
 * @param {{handle: string; scraped: LoaderReturnData['scrapedEnrichment']}} props
 */
function FeatureBullets({handle, scraped}) {
  const lines = getPdpFeatureLines(handle, scraped);
  return (
    <div className="mb-8 space-y-5">
      {lines.map((f) => (
        <div key={f} className="flex items-start">
          <span className="w-[5px] h-[18px] flex-shrink-0 mt-0 mr-2 bg-black rounded-full" />
          <span className="product-page-feature">{f}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * @param {{ compact?: boolean }} props
 */
function ShareButton({compact = false}) {
  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } catch {
        // user cancelled or error
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`font-['Archivo'] text-[#5c666f] hover:text-[#9e1b32] flex items-center uppercase tracking-wider transition-colors ${
        compact ? 'text-xs gap-1.5' : 'gap-2 text-sm'
      }`}
    >
      <svg
        className={compact ? 'w-4 h-4' : 'w-[18px] h-[18px]'}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
        />
      </svg>
      Share
    </button>
  );
}

/**
 * @param {{
 *   activeTab: string;
 *   setActiveTab: (t: string) => void;
 *   descriptionHtml: string;
 *   description?: string;
 *   scraped?: any;
 * }} props
 */
function ProductTabs({
  activeTab,
  setActiveTab,
  descriptionHtml,
  description,
  scraped,
}) {
  const howToUse =
    typeof scraped?.how_to_use === 'string' ? scraped.how_to_use : '';
  const keyIngredients =
    typeof scraped?.key_ingredients === 'string' ? scraped.key_ingredients : '';
  const fullIngredients =
    typeof scraped?.ingredients === 'string' ? scraped.ingredients : '';
  const youtubeVideo =
    typeof scraped?.youtube_video === 'string' ? scraped.youtube_video : '';
  const safetyDirections =
    typeof scraped?.safety_directions === 'string'
      ? scraped.safety_directions
      : '';
  const firstAid = typeof scraped?.first_aid === 'string' ? scraped.first_aid : '';

  return (
    <div className="w-full">
      {/* Tab headers */}
      <div className="w-full border-b border-gray-200">
        <div
          className="flex gap-8"
          role="tablist"
          aria-label="Product information tabs"
        >
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            role="tab"
            aria-selected={activeTab === 'details'}
            aria-controls="pdp-tabpanel-details"
            id="pdp-tab-details"
            className={`bg-transparent border-0 outline-none appearance-none px-0 pb-3 text-base font-medium transition-colors border-b-2 -mb-[1px] focus:outline-none focus-visible:outline-none ${
              activeTab === 'details'
                ? 'text-[#0070bb] border-[#0070bb]'
                : 'text-gray-400 border-transparent hover:text-gray-600'
            }`}
          >
            Product details
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ingredients')}
            role="tab"
            aria-selected={activeTab === 'ingredients'}
            aria-controls="pdp-tabpanel-ingredients"
            id="pdp-tab-ingredients"
            className={`bg-transparent border-0 outline-none appearance-none px-0 pb-3 text-base font-medium transition-colors border-b-2 -mb-[1px] focus:outline-none focus-visible:outline-none ${
              activeTab === 'ingredients'
                ? 'text-[#0070bb] border-[#0070bb]'
                : 'text-gray-400 border-transparent hover:text-gray-600'
            }`}
          >
            Ingredients
          </button>
        </div>
      </div>

      {/* Tab content */}
      <div className="py-8 min-h-[100px]">
        {activeTab === 'details' ? (
          <div
            className="space-y-8"
            role="tabpanel"
            aria-labelledby="pdp-tab-details"
            id="pdp-tabpanel-details"
          >
            {/* How to Use (with Remix fallback copy) */}
            <div>
              <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                How to Use
              </h3>
              <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                {howToUse
                  ? howToUse
                  : 'Apply evenly to clean, dry nails. Allow to dry completely between coats.'}
              </p>

              {/* Tutorial Video (when present) */}
              {youtubeVideo ? (
                <div className="mt-8">
                  <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                    Tutorial Video
                  </h3>
                  <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                    <iframe
                      src={youtubeVideo}
                      title="Product Tutorial Video"
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Safety Directions + First Aid (visibility rules like Remix) */}
            {safetyDirections ? (
              <div>
                <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                  Safety Directions
                </h3>
                <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                  {safetyDirections}
                </p>
                {firstAid ? (
                  <div className="mt-4">
                    <h4 className="font-['Archivo'] font-medium text-gray-800 mb-2">
                      First Aid
                    </h4>
                    <p className="product-page-accordion-text whitespace-pre-line">
                      {firstAid}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {activeTab === 'ingredients' ? (
          <div
            className="space-y-8"
            role="tabpanel"
            aria-labelledby="pdp-tab-ingredients"
            id="pdp-tabpanel-ingredients"
          >
            {keyIngredients ? (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Key Ingredients
                </h3>
                <div className="flex items-start gap-2 text-gray-700 leading-relaxed">
                  <span aria-hidden>🌱</span>
                  <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                    {keyIngredients}
                  </p>
                </div>
              </div>
            ) : null}

            {fullIngredients ? (
              <div>
                <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                  Full Ingredients
                </h3>
                <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                  {fullIngredients}
                </p>
              </div>
            ) : null}

            {!keyIngredients && !fullIngredients ? (
              <p className="product-page-accordion-text text-gray-500 italic">
                See packaging for full ingredients list.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * @param {{amount: string; currencyCode: string} | null | undefined} money
 */
function shopifyMoneyToBestsellerPriceString(money) {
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
function variantPricesForBestsellerCard(variant) {
  if (!variant?.price?.amount) {
    return {priceCurrent: '', priceCompare: ''};
  }
  const p = Number(variant.price.amount);
  const cap = variant.compareAtPrice?.amount;
  const c = cap != null ? Number(cap) : null;
  const currentStr = shopifyMoneyToBestsellerPriceString(variant.price);
  if (c != null && c > p && variant.compareAtPrice) {
    return {
      priceCurrent: currentStr,
      priceCompare: shopifyMoneyToBestsellerPriceString(variant.compareAtPrice),
    };
  }
  return {priceCurrent: currentStr, priceCompare: ''};
}

/**
 * @param {{
 *   products: Array<
 *     LoaderReturnData['relatedProducts'][number] & {cardImageUrl?: string}
 *   >;
 * }} props
 */
function YouMightAlsoLikeSection({products}) {
  if (!products?.length) return null;

  return (
    <section className="w-full min-w-0 mt-10 md:mt-16 pt-10 md:pt-14 pb-16 md:pb-20 border-t border-b border-gray-200 bg-white px-4 md:px-6 lg:px-8">
      <h2 className="font-['Archivo'] text-[20px] md:text-[26px] font-bold text-[#ae1932] uppercase tracking-[1px] text-center mb-8 md:mb-14">
        You Might Also Like
      </h2>
      <div className="grid w-full min-w-0 gap-3 md:gap-4 max-w-[1800px] mx-auto [grid-template-columns:repeat(2,minmax(0,1fr))] md:[grid-template-columns:repeat(3,minmax(0,1fr))] lg:[grid-template-columns:repeat(5,minmax(0,1fr))]">
        {products.map((p) => {
          const handle = p.handle;
          const variant = p.selectedOrFirstAvailableVariant;
          const {priceCurrent, priceCompare} = variantPricesForBestsellerCard(
            variant,
          );
          const imageUrl =
            p.cardImageUrl ??
            p.featuredImage?.url ??
            '/category-nail-care.png';
          const imageAlt =
            p.featuredImage?.altText || formatPdpTitle(p.title) || handle;
          const category =
            typeof p.productType === 'string' && p.productType.trim()
              ? p.productType
              : '';
          return (
            <BestsellerCard
              key={p.id}
              layout="grid"
              to={`/products/${handle}`}
              imageSrc={imageUrl}
              imageAlt={String(imageAlt)}
              badgeText={isBestsellerSlug(handle) ? 'BESTSELLERS' : ''}
              name={formatPdpTitle(p.title)}
              category={category}
              priceCurrent={priceCurrent}
              priceCompare={priceCompare}
            />
          );
        })}
      </div>
    </section>
  );
}

/**
 * @param {{
 *   product: Record<string, unknown>;
 *   pdpGallery: LoaderReturnData['pdpGallery'];
 * }} props
 */
function ScrapedProductFallback({product, pdpGallery}) {
  const title = String(product.title ?? '');
  const slug = String(product.slug ?? '');
  const priceFrom = String(product.price_from ?? product.price ?? '');
  const bodyCopy = getPdpMainDescription(product, '');
  const volumeLabel = computePdpVolumeLabel(product, null);
  const displayTitle = formatPdpTitle(title);
  const [activeTab, setActiveTab] = useState('details');

  const mainGallery = Array.isArray(pdpGallery) ? pdpGallery : [];
  const galleryMain = mainGallery[0] ?? null;
  const galleryRest = mainGallery.slice(1);

  return (
    <div className="product-page">
      <div className="product-page-split">
        <div className="lg:hidden px-4 pb-3 pt-0 bg-white min-w-0">
          <h1 className="product-page-title mb-1">{displayTitle}</h1>
          {volumeLabel ? (
            <p className="product-page-volume !mb-0">{volumeLabel}</p>
          ) : null}
        </div>

        {/* LEFT COLUMN: Gallery + Tabs */}
        <div className="product-content-scrollable min-w-0">
          <ProductImage
            image={galleryMain}
            images={galleryRest}
            productHandle={slug}
          />

          <div className="hidden lg:block mt-8">
            <ProductTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              descriptionHtml=""
              description={bodyCopy}
              scraped={product}
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Product info */}
        <div className="product-info-sticky min-w-0 px-4 lg:px-0 lg:pl-6 lg:pr-8 pt-2 lg:pt-0">
        <div className="hidden lg:block">
        <h1 className="product-page-title mb-2">{displayTitle}</h1>

        {volumeLabel ? (
          <p className="product-page-volume mb-6">{volumeLabel}</p>
        ) : null}
        </div>

        {bodyCopy ? (
          <div className="product-page-description mb-8 max-w-[53ch]">
            {bodyCopy
              .split('\n')
              .filter((p) => p.trim())
              .map((paragraph, idx) => (
                <p key={idx} className="mb-0">
                  {paragraph}
                </p>
              ))}
          </div>
        ) : null}

        <FeatureBullets handle={slug} scraped={product} />

        <hr className="border-t border-gray-200 mb-6" />

        {priceFrom && (
          <p className="font-['Archivo'] text-lg font-medium text-black mb-6">
            {priceFrom}
          </p>
        )}

        <p className="font-['Archivo'] text-sm text-[#5c666f] bg-gray-50 p-4 rounded mb-6">
          This product is shown from the archived catalog. When the same handle
          exists in Shopify, the live product and checkout options appear here
          automatically.
        </p>

        <ShareButton />
        </div>
      </div>

      {/* Mobile tabs */}
      <div className="lg:hidden mt-8 w-full px-4">
        <ProductTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          descriptionHtml=""
          description={bodyCopy}
          scraped={product}
        />
      </div>
    </div>
  );
}

const RECOMMENDED_VARIANT_FRAGMENT = `#graphql
  fragment RecommendedVariant on ProductVariant {
    price {
      amount
      currencyCode
    }
    compareAtPrice {
      amount
      currencyCode
    }
  }
`;

const PRODUCT_RECOMMENDATIONS_QUERY = `#graphql
  query ProductRecommendations(
    $productId: ID!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    productRecommendations(productId: $productId) {
      id
      handle
      title
      productType
      featuredImage {
        url
        altText
      }
      selectedOrFirstAvailableVariant(ignoreUnknownOptions: true) {
        ...RecommendedVariant
      }
    }
  }
  ${RECOMMENDED_VARIANT_FRAGMENT}
`;

const PRODUCT_BY_HANDLE_CARD_QUERY = `#graphql
  query ProductByHandleCard(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      handle
      title
      productType
      featuredImage {
        url
        altText
      }
      selectedOrFirstAvailableVariant(ignoreUnknownOptions: true) {
        ...RecommendedVariant
      }
    }
  }
  ${RECOMMENDED_VARIANT_FRAGMENT}
`;

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
`;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    images(first: 10) {
      edges {
        node {
          id
          url
          altText
          width
          height
        }
      }
    }
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
`;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
`;

/** @typedef {import('./+types/products.$handle').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
