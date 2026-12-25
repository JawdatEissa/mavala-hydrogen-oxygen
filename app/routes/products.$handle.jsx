import {
  Await,
  Link,
  redirect,
  useFetcher,
  useLoaderData,
  useNavigate,
  useSearchParams,
} from 'react-router';
import {Fragment, Suspense, useEffect, useMemo, useRef, useState} from 'react';
import {
  getSelectedProductOptions,
  Analytics,
  CartForm,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
  Money,
} from '@shopify/hydrogen';
import {
  originFor,
  titleTemplate as seoTitleTemplate,
  stripHtml as seoStripHtml,
  buildMeta as seoBuildMeta,
  productJsonLd as seoProductJsonLd,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  frUrlFor,
  categoryPathForProductType,
} from '~/lib/seo';
import {Breadcrumbs} from '~/components/Breadcrumbs';
import {HERO_PRODUCT_FAQS} from '~/data/hero-product-faqs';
import {faqJsonLd as seoFaqJsonLd} from '~/lib/seo';
import {BESTSELLER_SEO} from '~/data/bestseller-seo';
import {
  resolveProductTitle,
  resolveProductDescription,
} from '~/lib/product-seo';
import {getFrTitle, getFrCategory} from '~/data/product-title-translations';
import {useLocale} from '~/lib/useLocale';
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
import {
  applyDescriptionParagraphClasses,
  getPdpExtendedDetailsHtml,
  getSafeDescriptionOverview,
  hasPdpHtmlContent,
} from '~/lib/pdp-description';
import {buildPdpShadeDataForHandle} from '~/lib/pdp-shade-loader.server';
import {buildPdpFlavorDataForHandle} from '~/lib/pdp-flavor-loader.server';
import {FlavorShadePicker} from '~/components/FlavorShadePicker';
import {LipstickShadePicker} from '~/components/LipstickShadePicker';
import {PdpColorSwatchDot} from '~/components/PdpColorSwatchDot';
import {ShadeDrawer} from '~/components/ShadeDrawer';
import {AddToCartButton} from '~/components/AddToCartButton';
import {useAside} from '~/components/Aside';
import {BestsellerCard} from '~/components/BestsellerCard';
import {isBestsellerSlug} from '~/lib/bestsellers';
import imageManifest from '~/data/image-manifest.json';
import {isMiniColorCardDisabled} from '~/lib/mini-color-unavailable.js';
import {isListingForcedOutOfStock} from '~/lib/listing-merch';
import {
  isRetiredProductHandle,
  RETIRED_RESPONSE_HEADERS,
} from '~/lib/retired-products';
import {categoryPathForProductHandle} from '~/lib/legacy-urls';
import {getCadPerEur, parsePrice} from '~/lib/currency';
import {variantPricesForBestsellerCard} from '~/lib/bestseller-pricing';
import miniColorCollectionAvailability from '~/data/mini-color-collection-availability.json';

// `/color` exposes only these families as clickable, user-facing PDPs.
// YMAL shade cards must only link to these.
const COLOR_FAMILY_ALLOWLIST = new Set([
  'the-basics',
  'cream-colors',
  'pearl-colors',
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
]);

/**
 * Reverse map: individual shade handle → parent collection handle.
 * Built once at module load from perCollection[col].expectedHandles.
 * e.g. "mavala-shade-132-duchess-rose" → "cream-colors"
 */
function buildShadeToCollectionCandidatesMap() {
  const map = {};
  const perCol = miniColorCollectionAvailability?.perCollection ?? {};
  for (const [col, data] of Object.entries(perCol)) {
    for (const h of data.expectedHandles ?? []) {
      const key = String(h).toLowerCase();
      if (!key) continue;
      if (!map[key]) map[key] = [];
      map[key].push(col);
    }
  }
  return map;
}
const SHADE_TO_COLLECTION_CANDIDATES = buildShadeToCollectionCandidatesMap();

/**
 * Pick the best parent family PDP for a shade handle.
 * - Never return removed/internal families like `sparkly-shades`, `10ml-bottles`, etc.
 * - Prefer families that appear on `/color` (allowlist above).
 * - Special-case Sparkly shades: split into existing families.
 * @param {string} shadeHandleLower
 * @returns {string | null}
 */
function resolveShadeParentFamilyHandle(shadeHandleLower) {
  const h = String(shadeHandleLower || '').toLowerCase();
  if (!h) return null;

  // Explicit Sparkly removal remap.
  if (h === 'mavala-shade-213-pure-diamond') return 'grey-shades';
  if (h === 'mavala-shade-215-pink-diamond') return 'pink-shades';

  const candidates = SHADE_TO_COLLECTION_CANDIDATES[h];
  if (!Array.isArray(candidates) || candidates.length === 0) return null;

  // Filter down to clickable `/color` families only.
  const allowed = candidates.filter((c) =>
    COLOR_FAMILY_ALLOWLIST.has(String(c || '').toLowerCase()),
  );
  if (allowed.length === 0) return null;

  // Prefer classic ranges over color-families only when that family is truly the intended one.
  // In practice, `cream-colors` / `pearl-colors` are valid parents for many shades and make a
  // better browsing destination than hidden/B2B groupings.
  const priority = ['cream-colors', 'pearl-colors', 'the-basics'];
  for (const p of priority) {
    if (allowed.includes(p)) return p;
  }
  // Otherwise keep the first allowed in stable JSON order.
  return allowed[0] ?? null;
}

/**
 * Build a MoneyV2-like object from scraped pricing (CAD-normalized).
 * @param {any} scraped
 * @returns {{amount: string; currencyCode: string} | null}
 */
function getScrapedCadMoney(scraped) {
  const raw = scraped?.price_from ?? scraped?.price ?? '';
  const parsed = parsePrice(typeof raw === 'string' ? raw : String(raw ?? ''));
  if (!parsed) return null;
  let cadAmount = parsed.amount;
  if (parsed.currency === 'EUR') {
    cadAmount = parsed.amount * getCadPerEur();
  }
  if (!Number.isFinite(cadAmount) || cadAmount <= 0) return null;
  return {amount: cadAmount.toFixed(2), currencyCode: 'CAD'};
}

/**
 * Match PLP `priceRange.minVariantPrice` (see ProductItem) by defaulting the PDP
 * to the cheapest available variant when the URL has no option params.
 *
 * @param {any} p Product node from `PRODUCT_RESOLVE_MIN_QUERY`
 * @returns {Array<{name: string; value: string}> | null}
 */
function getSelectedOptionsForCheapestAvailableVariant(p) {
  const nodes = p?.variants?.nodes;
  if (!Array.isArray(nodes) || !nodes.length) return null;
  const avail = nodes.filter((v) => v?.availableForSale);
  if (!avail.length) return null;
  let min = Infinity;
  for (const v of avail) {
    const a = parseFloat(v?.price?.amount);
    if (Number.isFinite(a) && a < min) min = a;
  }
  if (min === Infinity) return null;
  const atMin = avail.filter((v) => {
    const a = parseFloat(v?.price?.amount);
    return Number.isFinite(a) && Math.abs(a - min) < 0.005;
  });
  atMin.sort((a, b) => String(a.id || '').localeCompare(String(b.id || '')));
  const pick = atMin[0];
  const opts = pick?.selectedOptions;
  if (!Array.isArray(opts) || !opts.length) return null;
  return opts.map((o) => ({name: o.name, value: o.value}));
}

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
 * @param {string} shadeName
 */
function pdpGetShadeNumber(shadeName) {
  const m = String(shadeName ?? '').trim().match(/^(\d+)/);
  return m?.[1] ?? '';
}

/**
 * Map shade display name to Shopify product handle (same as inventory audit).
 * @param {string} shadeName
 */
function pdpShadeNameToHandle(shadeName) {
  const raw = String(shadeName ?? '').trim();
  const num = pdpGetShadeNumber(raw);
  if (!num) return '';
  const rest = raw
    .replace(/^\d+\s*/, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return rest ? `mavala-shade-${num}-${rest}` : `mavala-shade-${num}`;
}

/**
 * @param {string} productHandle
 * @returns {Set<string> | null} null = no snapshot; show all (legacy)
 */
function getInStockHandleSetForProduct(productHandle) {
  const h = String(productHandle || '');
  const rec = miniColorCollectionAvailability?.perCollection?.[h];
  if (!rec?.inStockHandles || !Array.isArray(rec.inStockHandles)) return null;
  return new Set(rec.inStockHandles.map((x) => String(x).toLowerCase()));
}

/**
 * Same availability rule as the in-stock swatch row (primary-location snapshot).
 * @param {{ name: string }} shade
 * @param {Set<string> | null} inStockHandleSet
 */
function isPdpShadeInStock(shade, inStockHandleSet) {
  if (!inStockHandleSet) return true;
  const h = pdpShadeNameToHandle(shade.name);
  return Boolean(h && inStockHandleSet.has(h.toLowerCase()));
}

/**
 * Shade mini-products usually have variant.title "Default Title" — use catalog shade name.
 * @param {string | null | undefined} shadeName
 * @param {string | null | undefined} variantTitle
 */
function formatPdpSelectedShadeLabel(shadeName, variantTitle) {
  const variant = String(variantTitle || '').trim();
  const useVariant =
    variant && variant.toLowerCase() !== 'default title';
  const source = useVariant ? variant : String(shadeName || '').trim();
  if (!source) return '';
  const num = pdpGetShadeNumber(source);
  const namePart = source.replace(/^\d+\.?\s*/, '').trim();
  if (num && namePart) return `${num}. ${namePart.toUpperCase()}`;
  if (num) return num;
  return source.toUpperCase();
}

/**
 * @param {string} shadeName
 * @param {Record<string, { hex: string; rgb?: number[] }>} shadeColors
 * @returns {string | null}
 */
function pdpLookupShadeHexOrNull(shadeName, shadeColors) {
  if (shadeColors[shadeName]) return shadeColors[shadeName].hex;
  const normalizedName = shadeName.replace(/\./g, '').toUpperCase().trim();
  for (const [key, value] of Object.entries(shadeColors)) {
    const nk = key.replace(/\./g, '').toUpperCase().trim();
    if (nk === normalizedName) return value.hex;
  }
  return null;
}

/**
 * @param {string} hex
 * @returns {number | null} WCAG relative luminance, 0–1 (higher = lighter)
 */
function relativeLuminanceFromHex(hex) {
  if (!hex || typeof hex !== 'string') return null;
  let h = hex.replace('#', '').trim();
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (h.length !== 6) return null;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return null;
  const toLin = (c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  const R = toLin(r);
  const Gm = toLin(g);
  const B = toLin(b);
  return 0.2126 * R + 0.7152 * Gm + 0.0722 * B;
}

/**
 * @param {string} name
 * @param {Record<string, { hex: string; rgb?: number[] }>} shadeColors
 */
function pdpLuminanceForShadeName(name, shadeColors) {
  const hex = pdpLookupShadeHexOrNull(name, shadeColors);
  if (!hex) return null;
  return relativeLuminanceFromHex(hex);
}

/**
 * Pick up to `max` in-stock shades: prefer a mix of light / mid / dark, then
 * sub-sample by luminance spread when everything falls in one band.
 *
 * @param {Array<{ name: string; image?: string }>} candidates In stable catalog order
 * @param {Record<string, { hex: string }>} shadeColors
 * @param {number} max
 */
function pickDiversifiedFavoriteShades(candidates, shadeColors, max) {
  if (candidates.length <= max) return candidates;

  const LIGHT = 0.55;
  const DARK = 0.32;

  const items = candidates.map((s) => {
    const L = pdpLuminanceForShadeName(s.name, shadeColors);
    let bucket = 'mid';
    if (L != null) {
      if (L > LIGHT) bucket = 'light';
      else if (L < DARK) bucket = 'dark';
      else bucket = 'mid';
    }
    return {s, bucket};
  });

  const lightQ = items.filter((i) => i.bucket === 'light').map((i) => i.s);
  const midQ = items.filter((i) => i.bucket === 'mid').map((i) => i.s);
  const darkQ = items.filter((i) => i.bucket === 'dark').map((i) => i.s);

  const pools = {
    light: [...lightQ],
    mid: [...midQ],
    dark: [...darkQ],
  };
  const nonEmpty = ['light', 'mid', 'dark'].filter(
    (k) => pools[k].length > 0,
  ).length;

  if (nonEmpty <= 1) {
    return pickEvenlySpacedByLuminance(candidates, shadeColors, max);
  }

  const out = [];
  const add = (s) => {
    if (out.length >= max || out.some((x) => x.name === s.name)) return;
    out.push(s);
  };

  for (const k of ['light', 'mid', 'dark']) {
    if (pools[k].length) add(pools[k].shift());
  }
  while (out.length < max) {
    const before = out.length;
    for (const k of ['light', 'mid', 'dark']) {
      if (out.length >= max) break;
      if (pools[k].length) add(pools[k].shift());
    }
    if (out.length === before) break;
  }
  for (const s of candidates) {
    if (out.length >= max) break;
    add(s);
  }
  return out;
}

/**
 * @param {Array<{ name: string; image?: string }>} candidates
 * @param {Record<string, { hex: string }>} shadeColors
 * @param {number} k
 */
function pickEvenlySpacedByLuminance(candidates, shadeColors, k) {
  if (candidates.length <= k) return candidates;
  const withL = candidates.map((s) => ({
    s,
    L: pdpLuminanceForShadeName(s.name, shadeColors) ?? 0.4,
  }));
  withL.sort((a, b) => a.L - b.L);
  const out = [];
  for (let i = 0; i < k; i++) {
    const idx = Math.min(
      withL.length - 1,
      Math.round((i / Math.max(k - 1, 1)) * (withL.length - 1)),
    );
    const pick = withL[idx].s;
    if (!out.some((x) => x.name === pick.name)) {
      out.push(pick);
    }
  }
  for (const {s} of withL) {
    if (out.length >= k) break;
    if (!out.some((x) => x.name === s.name)) out.push(s);
  }
  return out.slice(0, k);
}

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';

  if (data?.scrapedProduct) {
    const p = data.scrapedProduct;
    const title = seoTitleTemplate(p.title ?? 'Product');
    const desc = seoStripHtml(p.main_description || p.tagline || '', 155) ||
      `Shop ${p.title} from MAVALA Switzerland. Swiss-made nail, hand and eye care.`;
    const url = `${origin}/products/${p.slug ?? ''}`;
    const frUrl = `${origin}${frUrlFor(`/products/${p.slug ?? ''}`)}`;
    const ogImage = p.images?.[0] || null;
    return [
      ...seoBuildMeta({title, description: desc, url, enUrl: url, frUrl, ogImage, ogType: 'product'}),
      // Entity-level Product schema (no offers — pricing/stock not tracked
      // for scraped-only products, and wrong availability is worse than none).
      {'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.title,
        description: seoStripHtml(p.main_description || p.tagline || '', 500),
        ...(ogImage ? {image: ogImage} : {}),
        url,
        brand: {'@type': 'Brand', name: 'MAVALA Switzerland', '@id': `${origin}/#brand`},
        countryOfOrigin: {'@type': 'Country', name: 'Switzerland'},
        inLanguage: 'en-CA',
      }},
    ];
  }

  const product = data?.product;
  if (!product) return [{title: 'Product | MAVALA Switzerland'}];

  const bseo = BESTSELLER_SEO[product.handle];

  // Curated config in bestseller-seo.js outranks Shopify admin SEO fields.
  // See app/lib/product-seo.js for why, and for the per-product opt-out.
  const resolvedTitle = resolveProductTitle({product, bseo, lang: 'en'});
  const title = resolvedTitle.value || seoTitleTemplate(product.title);

  const resolvedDesc = resolveProductDescription({product, bseo, lang: 'en'});
  const rawDesc =
    resolvedDesc.value ||
    product.descriptionHtml ||
    product.description ||
    '';
  const desc =
    seoStripHtml(rawDesc, 155) ||
    `Shop ${product.title} from MAVALA Switzerland. Swiss-made nail, hand and eye care.`;
  const url = `${origin}/products/${product.handle}`;
  const frUrl = `${origin}${frUrlFor(`/products/${product.handle}`)}`;
  const ogImage = product.images?.edges?.[0]?.node?.url || product.featuredImage?.url || null;

  const tags = [
    ...seoBuildMeta({
      title,
      description: desc,
      url,
      enUrl: url,
      frUrl,
      ogImage,
      ogType: 'product',
    }),
    {'script:ld+json': seoProductJsonLd({product, url, category: bseo?.category, seoOverrides: bseo, lang: 'en-CA'})},
    {'script:ld+json': seoBreadcrumbJsonLd([
      {name: 'Home', url: '/'},
      ...(categoryPathForProductType(product.productType)
        ? [{name: product.productType, url: categoryPathForProductType(product.productType)}]
        : []),
      {name: product.title, url: `/products/${product.handle}`},
    ])},
  ];

  const heroFaqs = HERO_PRODUCT_FAQS[product.handle];
  if (heroFaqs?.length) {
    const faqLd = seoFaqJsonLd(heroFaqs, 'en');
    if (faqLd) tags.push({'script:ld+json': faqLd});
  }

  return tags;
};

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader(args) {
  const {params, request} = args;
  const routeHandle = String(params?.handle || '').toLowerCase();

  // Legacy Sparkly family: redirect to the new canonical families.
  if (routeHandle === 'sparkly-shades') {
    const url = new URL(request.url);
    const shade = String(url.searchParams.get('shade') || '').toLowerCase();
    if (shade === 'mavala-shade-213-pure-diamond') {
      throw redirect(
        `/products/grey-shades?shade=${encodeURIComponent(
          'mavala-shade-213-pure-diamond',
        )}`,
        302,
      );
    }
    if (shade === 'mavala-shade-215-pink-diamond') {
      throw redirect(
        `/products/pink-shades?shade=${encodeURIComponent(
          'mavala-shade-215-pink-diamond',
        )}`,
        302,
      );
    }
    // If no shade specified, go to `/color` (Sparkly is no longer a navigable family).
    throw redirect('/color', 302);
  }

  const critical = await loadCriticalData(args);
  const relatedProducts =
    critical.scrapedProduct || !critical.product
      ? Promise.resolve([])
      : loadRelatedProductsRow(args, critical.product);
  const bseo = BESTSELLER_SEO[routeHandle];
  const isFrRoute = new URL(request.url).pathname.startsWith('/fr-ca');

  // For FR PDPs, replace scraped copy fields with their *_fr equivalents when available.
  const rawScraped = critical.scrapedEnrichment;
  const scrapedEnrichment =
    isFrRoute && rawScraped
      ? {
          ...rawScraped,
          main_description:
            rawScraped.main_description_fr || rawScraped.main_description,
          how_to_use: rawScraped.how_to_use_fr || rawScraped.how_to_use,
          key_ingredients:
            rawScraped.key_ingredients_fr || rawScraped.key_ingredients,
          results: rawScraped.results_fr || rawScraped.results,
          safety_directions:
            rawScraped.safety_directions_fr || rawScraped.safety_directions,
          tagline: rawScraped.tagline_fr || rawScraped.tagline,
          key_benefits: Array.isArray(rawScraped.key_benefits_fr)
            ? rawScraped.key_benefits_fr
            : rawScraped.key_benefits,
        }
      : rawScraped;

  return {
    ...critical,
    scrapedEnrichment,
    relatedProducts,
    seoOrigin: originFor(request),
    lang: isFrRoute ? 'fr' : 'en',
    h1Override: (isFrRoute ? bseo?.frH1 : bseo?.h1Override) || bseo?.h1Override || null,
  };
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

  // Permanently discontinued PDPs — merch-forced list plus the internal-only
  // "collection category" handles. Both used to throw a bare 404, which Google
  // re-crawls for months on the assumption the page might return. 410 says the
  // removal is intentional and permanent, and drops the URL far faster.
  //
  // `isRetiredProductHandle` covers both lists (its data file is generated from
  // them). The two original predicates are still checked so a handle added to
  // either list takes effect immediately, even if the generated map has not
  // been rebuilt yet — it degrades to 410 without a category redirect rather
  // than silently serving a PDP for a product that is not for sale.
  if (isRetiredProductHandle(handle) || isListingForcedOutOfStock(handle)) {
    throw new Response(null, {
      status: 410,
      headers: RETIRED_RESPONSE_HEADERS,
    });
  }

  // Zero-stock Mini Color shade families are a DIFFERENT population: inventory
  // state, not a discontinuation. `mini-color-collection-availability.json` is
  // regenerated by the inventory audit and a family can come back in stock, so
  // these keep a 404 — 410-ing a page that returns next quarter would deindex
  // it and cost months of ranking to rebuild. `noindex` plus the sitemap
  // exclusion stops the crawl waste without burning the URL.
  if (isMiniColorCardDisabled(handle)) {
    throw new Response(null, {
      status: 404,
      headers: RETIRED_RESPONSE_HEADERS,
    });
  }

  // Category slugs that were once reachable under a product path
  // (`/fr-ca/products/color`). These are pages, not products — send them to the
  // real category route instead of 404ing.
  const categoryTarget = categoryPathForProductHandle(handle, request);
  if (categoryTarget) {
    throw redirect(categoryTarget, {
      status: 301,
      headers: {'Cache-Control': `max-age=${60 * 60 * 24 * 30}`},
    });
  }

  const fromUrl = getSelectedProductOptions(request);
  let product = null;
  if (fromUrl.length > 0) {
    const r = await storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions: fromUrl},
    });
    product = r?.product;
  } else {
    const {product: resolved} = await storefront.query(
      PRODUCT_RESOLVE_MIN_QUERY,
      {variables: {handle}},
    );
    if (resolved?.id) {
      const minOpts = getSelectedOptionsForCheapestAvailableVariant(resolved);
      const selectedOptionsForQuery =
        minOpts?.length ? minOpts : [];
      const r = await storefront.query(PRODUCT_QUERY, {
        variables: {handle, selectedOptions: selectedOptionsForQuery},
      });
      product = r?.product;
    }
  }

  if (!product?.id) {
    const scraped = await getScrapedProductByHandle(handle, request);
    if (scraped) {
      const pdpGallery = buildPdpGallery({
        handle,
        shopifyProduct: null,
        scraped,
      });
      const pdpShadeData = buildPdpShadeDataForHandle(handle);
      const pdpFlavorData = buildPdpFlavorDataForHandle(handle);
      return {product: null, scrapedProduct: scraped, pdpGallery, pdpShadeData, pdpFlavorData};
    }
    throw new Response(null, {status: 404});
  }

  redirectIfHandleIsLocalized(request, {handle, data: product});

  const scrapedPromise = findScrapedProductFlexible(handle, request);
  const pdpShadeData = buildPdpShadeDataForHandle(handle);
  const pdpFlavorData = buildPdpFlavorDataForHandle(handle);
  const scraped = await scrapedPromise;
  const pdpGallery = buildPdpGallery({
    handle,
    shopifyProduct: product,
    scraped,
  });

  return {
    product,
    scrapedProduct: null,
    /** Same JSON row as Remix — volume, main_description, key_benefits, etc. */
    scrapedEnrichment: scraped,
    pdpGallery,
    pdpShadeData,
    pdpFlavorData,
  };
}

/**
 * "You may also like" — recommendations + related cards (deferred; not in critical path).
 * @param {Route.LoaderArgs} args
 * @param {object} product Shopify product (loader guarantees id when this runs)
 */
async function loadRelatedProductsRow({context, params, request}, product) {
  const {storefront} = context;
  const {handle: routeHandle} = params;
  if (!product?.id || !routeHandle) {
    return [];
  }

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
    const used = new Set([String(routeHandle || '').toLowerCase()]);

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

    // 2 in-stock shades — daily rotation per product page
    // Exclude shades whose parent collection is hidden (would 404 if linked)
    const allInStockShades = (
      miniColorCollectionAvailability?.inStockShadeHandles ?? []
    ).filter((sh) => {
      const col = resolveShadeParentFamilyHandle(String(sh).toLowerCase());
      // Only link to user-facing families.
      return Boolean(col && COLOR_FAMILY_ALLOWLIST.has(col));
    });
    const today = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
    const handleSum = [...String(routeHandle || '')].reduce(
      (s, c) => s + c.charCodeAt(0),
      0,
    );
    const shadeOffset = allInStockShades.length
      ? (today + handleSum) % allInStockShades.length
      : 0;
    const shadePick1 = pickFirstUnused([
      allInStockShades[shadeOffset % allInStockShades.length],
      ...shadeHandles,
    ]);
    if (shadePick1) chosenHandles.push(shadePick1);
    const shadePick2 = pickFirstUnused([
      allInStockShades[(shadeOffset + 1) % allInStockShades.length],
      ...shadeHandles,
    ]);
    if (shadePick2) chosenHandles.push(shadePick2);

    // Track which handles are shades so we can attach linkHandle later
    const shadePickSet = new Set(
      [shadePick1, shadePick2].filter(Boolean),
    );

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

    const handleSlice = chosenHandles.slice(0, 5);
    const results = await Promise.allSettled(
      handleSlice.map((h) =>
        storefront.query(PRODUCT_BY_HANDLE_CARD_QUERY, {variables: {handle: h}}),
      ),
    );
    const fetched = [];
    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (r.status !== 'fulfilled' || !r.value) {
        continue;
      }
      const {product: byHandle} = r.value;
      if (!byHandle?.handle) continue;
      // Skip non-shade products that Shopify reports as fully unavailable
      if (
        !shadePickSet.has(byHandle.handle.toLowerCase()) &&
        byHandle.selectedOrFirstAvailableVariant?.availableForSale === false
      ) {
        continue;
      }
      fetched.push(byHandle);
    }

    relatedProducts = fetched.map((p) => {
      const h = p.handle;
      const manifestUrl = getCardImageUrlFromManifest(h);
      const cardImageUrl =
        manifestUrl ?? p.featuredImage?.url ?? '/category-nail-care.png';
      // Shade cards: link to the parent collection PDP with ?shade= so the
      // shade is pre-selected when the page loads (full picker with drawer).
      let linkTo;
      if (shadePickSet.has(h.toLowerCase())) {
        const col = resolveShadeParentFamilyHandle(h.toLowerCase());
        linkTo = col
          ? `/products/${col}?shade=${encodeURIComponent(h)}`
          : `/products/${h}`;
      } else {
        linkTo = `/products/${h}`;
      }
      return {...p, cardImageUrl, linkTo};
    });
  } catch {
    relatedProducts = [];
  }

  return relatedProducts;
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
      pdpFlavorData={data.pdpFlavorData}
      relatedProducts={data.relatedProducts}
      h1Override={data.h1Override}
      lang={data.lang ?? 'en'}
    />
  );
}

/**
 * @param {{
 *   product: NonNullable<LoaderReturnData['product']>;
 *   pdpGallery: LoaderReturnData['pdpGallery'];
 *   scrapedEnrichment: LoaderReturnData['scrapedEnrichment'];
 *   pdpShadeData: LoaderReturnData['pdpShadeData'];
 *   pdpFlavorData: LoaderReturnData['pdpFlavorData'];
 *   relatedProducts: Promise<LoaderReturnData['relatedProducts']>;
 *   h1Override?: string | null;
 * }} props
 */
function ShopifyProductView({
  product,
  pdpGallery,
  scrapedEnrichment,
  pdpShadeData,
  pdpFlavorData,
  relatedProducts,
  h1Override,
  lang = 'en',
}) {
  const isFr = lang === 'fr';
  const t = (en, fr) => (isFr ? fr : en);
  const navigate = useNavigate();
  const {open} = useAside();
  const shadeVariantFetcher = useFetcher();
  // Dedicated fetcher for the shade add-to-cart. Submitting programmatically
  // ensures the quantity captured at click-time is always what gets sent,
  // regardless of React's render batching or concurrent-mode scheduling.
  const shadeCartFetcher = useFetcher();
  const shadeQtyRef = useRef(1);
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
  // Always reflects the latest shadeQty — read this inside event handlers
  // to avoid stale-closure issues with async React batching.
  shadeQtyRef.current = shadeQty;
  const [showStickyAddToCart, setShowStickyAddToCart] = useState(false);
  const [selectedShadeVariant, setSelectedShadeVariant] = useState(null);
  const [selectedShadeHandle, setSelectedShadeHandle] = useState('');
  const [selectedLipstickShade, setSelectedLipstickShade] = useState(null);
  const mobileAddToCartRef = useRef(null);
  // Tracks which ?shade= URL param was last applied so the preselect effect
  // can distinguish "same param, no-op" from "new param, apply it".
  const appliedShadeParamRef = useRef('');

  // Reset all shade-related and UI state whenever the product handle changes
  // (React Router reuses this component instance across handle navigations).
  useEffect(() => {
    // Shade selection
    setSelectedShade(null);
    setSelectedMainColor(null);
    setSelectedShadeVariant(null);
    setSelectedShadeHandle('');
    setSelectedLipstickShade(null);
    appliedShadeParamRef.current = '';
    // UI state that should restart fresh on a new product
    setActiveTab('details');
    setIsShadeDrawerOpen(false);
    setShadeQty(1);
    setMobileQty(1);
    setShowStickyAddToCart(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handle]);

  const mainGallery = Array.isArray(pdpGallery) ? pdpGallery : [];
  const galleryMain = mainGallery[0] ?? null;
  const galleryRest = mainGallery.slice(1);

  const shades = pdpShadeData?.shades?.length ? pdpShadeData.shades : [];
  const colorMapping = pdpShadeData?.colorMapping ?? null;
  const shadeColors = pdpShadeData?.shadeColors ?? {};
  const shadeImagesMap = pdpShadeData?.shadeImagesMap ?? {};
  const pickerType = pdpFlavorData?.pickerType ?? null;
  const flavors = pdpFlavorData?.flavors?.length ? pdpFlavorData.flavors : [];
  const flavorColors = pdpFlavorData?.flavorColors ?? {};
  const flavorImagesMap = pdpFlavorData?.flavorImagesMap ?? {};
  const isFlavorProduct = pickerType === 'flavor';
  const isLipstickProduct = pickerType === 'lipstick';
  const hasVariantPickerOptions = isFlavorProduct || isLipstickProduct;

  const selectedFlavorFromVariant = useMemo(() => {
    const opts = selectedVariant?.selectedOptions;
    if (!Array.isArray(opts)) return null;
    for (const o of opts) {
      const name = String(o?.name ?? '').toLowerCase();
      if (
        name === 'flavour' ||
        name === 'flavor' ||
        name === 'shade' ||
        name === 'title'
      ) {
        const value = String(o?.value ?? '').trim();
        if (value && value !== 'Default Title') return value;
      }
    }
    return null;
  }, [selectedVariant?.selectedOptions]);

  const defaultPickerOption =
    flavors.find((f) => f.inStock !== false)?.name ?? flavors[0]?.name ?? null;

  const selectedFlavor = isLipstickProduct
    ? selectedLipstickShade ?? defaultPickerOption
    : selectedFlavorFromVariant ||
      (isFlavorProduct ? defaultPickerOption : null);

  /** Remix `getAdditionalImages` / `getCurrentImage`: shade or flavor folder images */
  const {pdpImageMain, pdpImageRest, shadeGreySecondaries} = useMemo(() => {
    if (
      hasVariantPickerOptions &&
      selectedFlavor &&
      flavorImagesMap[selectedFlavor]
    ) {
      const flavorArr = flavorImagesMap[selectedFlavor];
      return {
        pdpImageMain: {url: flavorArr[0], altText: selectedFlavor},
        pdpImageRest: flavorArr.slice(1, 3).map((url, i) => ({
          url,
          altText: `${selectedFlavor} - ${i + 2}`,
        })),
        shadeGreySecondaries: false,
      };
    }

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
  }, [
    galleryMain,
    galleryRest,
    selectedShade,
    shadeImagesMap,
    hasVariantPickerOptions,
    selectedFlavor,
    flavorImagesMap,
  ]);

  const inStockHandleSet = useMemo(
    () => getInStockHandleSetForProduct(handle),
    [handle],
  );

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
        .filter((c) =>
          shadesByColor[c].some((s) => isPdpShadeInStock(s, inStockHandleSet)),
        )
        .map((name) => ({name}));
    }
    const filtered =
      selectedMainColor && shadesByColor[selectedMainColor]
        ? shadesByColor[selectedMainColor]
        : shades;
    return {availableMainColors: mainColors, filteredShades: filtered};
  }, [colorMapping, shades, selectedMainColor, inStockHandleSet]);

  /** Favorites: up to 5 from current main-color filter, in-stock only when we have a snapshot. Light/mid/dark mix when possible. */
  const favoriteShades = useMemo(() => {
    const pool = filteredShades.filter((s) =>
      isPdpShadeInStock(s, inStockHandleSet),
    );
    return pickDiversifiedFavoriteShades(pool, shadeColors, 5);
  }, [filteredShades, inStockHandleSet, shadeColors]);

  /** Drawer: all shades, in-stock first (from primary-location snapshot). */
  const shadesOrderedForDrawer = useMemo(() => {
    if (!inStockHandleSet) return shades;
    const inStock = [];
    const oos = [];
    for (const s of shades) {
      const h = pdpShadeNameToHandle(s.name);
      if (h && inStockHandleSet.has(h.toLowerCase())) inStock.push(s);
      else oos.push(s);
    }
    return [...inStock, ...oos];
  }, [shades, inStockHandleSet]);

  const getShadeImage = (shade) => {
    const fromMap = shadeImagesMap[shade.name]?.[0];
    if (fromMap) return fromMap;
    if (shade.image && String(shade.image).startsWith('/')) return shade.image;
    return '';
  };

  const mainDescription = getPdpMainDescription(scrapedEnrichment, description);
  const pdpExtendedDetailsHtml = getPdpExtendedDetailsHtml({
    descriptionHtml,
    pdpDetailsMetafield: product.pdpDetailsMetafield,
  });
  const displayTitle = formatPdpTitle(
    h1Override || (isFr && handle ? getFrTitle(handle) : null) || title,
  );

  const isShadeProduct = shades.length > 0 && !hasVariantPickerOptions;
  const isVariantPickerProduct =
    isShadeProduct || isFlavorProduct || isLipstickProduct;
  const scrapedCadMoney = getScrapedCadMoney(scrapedEnrichment);
  const stickyQty = isShadeProduct ? shadeQty : mobileQty;

  useEffect(() => {
    if (!isShadeProduct || availableMainColors.length === 0) return;
    if (
      selectedMainColor &&
      availableMainColors.some((c) => c.name === selectedMainColor)
    ) {
      return;
    }
    if (
      selectedMainColor &&
      !availableMainColors.some((c) => c.name === selectedMainColor)
    ) {
      setSelectedMainColor(availableMainColors[0].name);
    }
  }, [isShadeProduct, availableMainColors, selectedMainColor]);

  const normalizeFlavorKey = (v) =>
    String(v ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const findVariantUriQueryForFlavor = (flavorName) => {
    const needle = normalizeFlavorKey(flavorName);
    if (!needle) return null;
    const needleNum = needle.match(/^(\d+)/)?.[1] ?? '';

    for (const opt of Array.isArray(productOptions) ? productOptions : []) {
      const vals = Array.isArray(opt?.optionValues) ? opt.optionValues : [];
      for (const v of vals) {
        const rawName = String(v?.name ?? '');
        const name = normalizeFlavorKey(rawName);
        const nameNum = name.match(/^(\d+)/)?.[1] ?? '';
        const isMatch =
          name === needle ||
          (needleNum && nameNum && needleNum === nameNum) ||
          (name && needle && (name.includes(needle) || needle.includes(name)));
        if (isMatch && v?.variantUriQuery) {
          return String(v.variantUriQuery);
        }
      }
    }
    return null;
  };

  const selectFlavor = (flavorName) => {
    const name = String(flavorName ?? '').trim();
    if (!name) return;
    const query = findVariantUriQueryForFlavor(name);
    if (query) {
      void navigate(`?${query}`, {replace: true, preventScrollReset: true});
    }
  };

  const selectLipstickShade = (shadeName) => {
    const name = String(shadeName ?? '').trim();
    if (!name) return;
    setSelectedLipstickShade(name);
    const query = findVariantUriQueryForFlavor(name);
    if (query) {
      void navigate(`?${query}`, {replace: true, preventScrollReset: true});
    }
  };

  useEffect(() => {
    if (!isFlavorProduct) return;
    if (selectedFlavorFromVariant) return;
    const defaultFlavor =
      flavors.find((f) => f.inStock !== false)?.name ?? flavors[0]?.name;
    if (!defaultFlavor) return;
    const query = findVariantUriQueryForFlavor(defaultFlavor);
    if (query) {
      void navigate(`?${query}`, {replace: true, preventScrollReset: true});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handle, isFlavorProduct]);

  const normalizeShadeKey = (v) =>
    String(v ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\./g, '')
      .toUpperCase()
      .trim();

  const findVariantUriQueryForShade = (shadeName) => {
    const needle = normalizeShadeKey(shadeName);
    const needleNum = pdpGetShadeNumber(shadeName);
    if (!needle) return null;

    for (const opt of Array.isArray(productOptions) ? productOptions : []) {
      const vals = Array.isArray(opt?.optionValues) ? opt.optionValues : [];
      for (const v of vals) {
        const rawName = String(v?.name ?? '');
        const name = normalizeShadeKey(rawName);
        const nameNum = pdpGetShadeNumber(rawName);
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
    const shadeHandle = pdpShadeNameToHandle(name);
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

  // Pre-select a shade when the page is reached via a ?shade= URL param
  // (e.g. clicking a shade card in "You Might Also Like" on another PDP).
  const [searchParams] = useSearchParams();
  const preselectedShadeHandle = searchParams.get('shade');
  useEffect(() => {
    if (!preselectedShadeHandle || !shades.length) return;
    // Skip only if this exact param was already applied (prevents re-applying
    // on every re-render while allowing a new ?shade= param to always win).
    if (appliedShadeParamRef.current === preselectedShadeHandle) return;
    appliedShadeParamRef.current = preselectedShadeHandle;
    const needle = String(preselectedShadeHandle || '').toLowerCase();
    const match =
      // Prefer exact handle match (normal path)
      shades.find((s) => pdpShadeNameToHandle(s.name).toLowerCase() === needle) ??
      // Fallback: match by shade number (handles sometimes differ by spelling, e.g. delhi/dehli)
      (() => {
        const m = needle.match(/^mavala-shade-(\d+)/);
        const num = m?.[1] ?? '';
        if (!num) return null;
        return (
          shades.find((s) => String(pdpGetShadeNumber(s.name)) === num) ?? null
        );
      })();
    if (match) selectShade(match.name);
    // Only run when shades are loaded or the URL param changes; intentional
    // omission of selectShade (defined inline, changes each render).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedShadeHandle, shades.length]);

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
  const shadePrice = (scrapedCadMoney ?? selectedShadeVariant?.price) || null;
  const canAddShade =
    !!selectedShade &&
    !!shadeMerchandiseId &&
    !!selectedShadeVariant?.availableForSale &&
    !isShadeVariantLoading;

  const selectedShadeDisplayLabel = formatPdpSelectedShadeLabel(
    selectedShade,
    selectedShadeVariant?.title,
  );

  const volumeLabel = computePdpVolumeLabel(
    scrapedEnrichment,
    selectedVariant,
    {treatAsShadeProduct: isShadeProduct},
  );

  /** Space above feature bullets: align with default PDP (e.g. double-lash) when using mb-8 description. */
  const shadeFeatureRowTop = volumeLabel
    ? 'mt-[36px]'
    : 'mt-[10px]';

  useEffect(() => {
    const target = mobileAddToCartRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Only show once the main ATC has scrolled above the viewport — not when
        // it is still below the fold on initial load (mobile layout).
        const scrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setShowStickyAddToCart(scrolledPast);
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

  useEffect(() => {
    const isVisible = showStickyAddToCart && !!selectedVariant?.availableForSale;
    document.body.classList.toggle('sticky-cart-visible', isVisible);
    return () => document.body.classList.remove('sticky-cart-visible');
  }, [showStickyAddToCart, selectedVariant?.availableForSale]);

  const categoryPath = categoryPathForProductType(product.productType);
  const breadcrumbItems = [
    {name: t('Home', 'Accueil'), url: isFr ? '/fr-ca' : '/'},
    ...(categoryPath
      ? [{
          name: isFr
            ? (getFrCategory(product.productType) || product.productType)
            : product.productType,
          url: isFr ? `/fr-ca${categoryPath}` : categoryPath,
        }]
      : []),
    {name: displayTitle, url: isFr ? `/fr-ca/products/${handle}` : `/products/${handle}`},
  ];

  const variantPickerMarketingCopy = (
    <>
      <PdpDescriptionBlock
        descriptionHtml={descriptionHtml}
        plainDescription={mainDescription}
        className="pdp-description-before-features max-w-[53ch]"
      />

      {isShadeProduct || isLipstickProduct ? (
        handle === 'mavala-stop' ? (
          <div className="mb-6 flex flex-wrap gap-x-6 gap-y-1 lg:mb-5">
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
              {t('Dermatologically tested', 'Testé dermatologiquement')}
            </span>
          </div>
        ) : (
          <div className="mb-6 flex flex-wrap gap-x-6 gap-y-1 lg:mb-5">
            <span className="product-page-feature flex items-center gap-1.5">
              <span
                className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                aria-hidden
              />
              {t('Vegan formula', 'Formule végane')}
            </span>
            <span className="product-page-feature flex items-center gap-1.5">
              <span
                className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
                aria-hidden
              />
              {t('Long-lasting shine', 'Brillance longue durée')}
            </span>
          </div>
        )
      ) : (
        <div className="mb-6 lg:mb-5">
          <FeatureBullets
            handle={handle}
            scraped={scrapedEnrichment}
            benefitsMetafield={product.benefitsMetafield}
          />
        </div>
      )}
    </>
  );

  return (
    <article className="product-page">
      <div className="hidden lg:block">
        <Breadcrumbs items={breadcrumbItems} />
      </div>
      {/*
        Remix `products.$handle.tsx` desktop: `max-w-[2000px] mx-auto px-4 md:px-8 py-2 md:py-4` wraps
        *only* the split grid. We use `px-0` below `md` so the gallery can stay full-bleed; `md:px-8`
        matches Remix’s effective horizontal inset for that block.
      */}
      <div className="w-full max-w-[2000px] mx-auto px-0 md:px-8 pt-0 pb-2 md:pt-2 md:pb-4">
      <div className="product-page-split">
        {/* Mobile: title above gallery. Desktop: duplicate hidden (a11y: one viewport = one visible h1). */}
        <div className="lg:hidden px-4 pb-3 pt-[17px] bg-white min-w-0">
          <h1 className="product-page-title mb-1">{displayTitle}</h1>
          {volumeLabel ? (
            <p className="product-page-volume !mb-0">{volumeLabel}</p>
          ) : null}
        </div>

        <div className="product-content-scrollable min-w-0">
          <ProductImage
            key={product.handle}
            image={pdpImageMain}
            images={pdpImageRest}
            productHandle={product.handle}
            shadeGreySecondaries={shadeGreySecondaries}
            plainSecondaryBackground={hasVariantPickerOptions}
          />

          <div className="hidden lg:block mt-8">
            <ProductTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              descriptionHtml={descriptionHtml}
              extendedDetailsHtml={pdpExtendedDetailsHtml}
              description={mainDescription || description}
              scraped={scrapedEnrichment}
              handle={handle}
              lang={lang}
            />
          </div>
        </div>

        <div className="product-info-sticky min-w-0 px-4 lg:pl-6 lg:pr-8 pt-2 lg:pt-0">
        <div className="hidden lg:block">
        <h1 className="product-page-title mb-2">{displayTitle}</h1>

        {volumeLabel ? (
          <p
            className={`product-page-volume ${isVariantPickerProduct ? '!mb-0' : '!mb-6'}`}
          >
            {volumeLabel}
          </p>
        ) : null}
        </div>

        {isVariantPickerProduct ? (
          <div className="hidden lg:block">{variantPickerMarketingCopy}</div>
        ) : null}

        {!isVariantPickerProduct ? (
          <PdpDescriptionBlock
            descriptionHtml={descriptionHtml}
            plainDescription={mainDescription}
            className="mt-3 lg:mt-0 mb-8 max-w-[53ch]"
          />
        ) : null}

        {/* Feature bullets / highlights — variant pickers move copy below add-to-cart */}
        {!isVariantPickerProduct ? (
          <div className={shadeFeatureRowTop}>
            <FeatureBullets
              handle={handle}
              scraped={scrapedEnrichment}
              benefitsMetafield={product.benefitsMetafield}
            />
          </div>
        ) : null}

        {!isVariantPickerProduct ? (
          <hr className="border-t border-gray-200 mb-6" />
        ) : null}

        {isVariantPickerProduct ? (
          <hr className="border-t border-gray-200 !mt-0 mb-4" />
        ) : null}

        {isFlavorProduct ? (
          <FlavorShadePicker
            flavors={flavors}
            flavorColors={flavorColors}
            selectedFlavor={selectedFlavor}
            onSelectFlavor={selectFlavor}
            lang={lang}
          />
        ) : null}

        {isLipstickProduct ? (
          <LipstickShadePicker
            shades={flavors}
            shadeColors={flavorColors}
            selectedShade={selectedFlavor}
            onSelectShade={selectLipstickShade}
            lang={lang}
          />
        ) : null}

        {isShadeProduct ? (
          <div className="mb-4 flex flex-col">
            {availableMainColors.length >= 1 ? (
              <div className="order-2 mb-0 lg:order-1">
                <div className="mb-5">
                  <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider mb-3">
                    {t('Main Color', 'Couleur principale')}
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
                        className={`cursor-pointer px-3.5 py-2 text-xs font-['Archivo'] transition-all rounded-full bg-white shadow-sm ${
                          selectedMainColor === color.name
                            ? 'text-black ring-2 ring-black ring-offset-1 border border-transparent'
                            : 'border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 hover:ring-2 hover:ring-[#E31837]/20'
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
                <hr className="hidden lg:block border-t border-gray-200 mb-5" />
              </div>
            ) : null}

            <div className="order-1 mb-3 lg:order-2">
              <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider mb-3">
                {inStockHandleSet ? t('In-stock shades', 'Teintes en stock') : t('Favorite Shades', 'Teintes favorites')}
              </h3>
              <div className="flex flex-wrap gap-2.5 mb-3">
                {favoriteShades.length > 0 ? (
                  favoriteShades.map((shade, idx) => {
                    const swatch = pdpGetShadeColorHex(shade.name, shadeColors);
                    const shadeNumber = shade.name.match(/^\d+/)?.[0] || '';
                    return (
                      <button
                        key={`${shade.name}-${idx}`}
                        type="button"
                        onClick={() => selectShade(shade.name)}
                        className="group m-0 flex cursor-pointer flex-col items-center appearance-none border-0 bg-transparent p-1 shadow-none focus:outline-none"
                        title={shade.name}
                      >
                        <PdpColorSwatchDot
                          hex={swatch || '#f5f5f5'}
                          isSelected={selectedShade === shade.name}
                        />
                        <span className="text-[10px] font-['Archivo'] text-[#5c666f]">
                          {shadeNumber}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <p className="text-sm font-['Archivo'] text-[#5c666f] max-w-md">
                    {t(
                      `No shades in stock${selectedMainColor ? ` in ${selectedMainColor}` : ''} right now. Use "See all shades" to browse the full list (in-stock items are listed first).`,
                      `Aucune teinte en stock${selectedMainColor ? ` en ${selectedMainColor}` : ''} pour le moment. Utilisez « Voir toutes les teintes » pour parcourir la liste complète (les teintes en stock sont affichées en premier).`,
                    )}
                  </p>
                )}
              </div>

              {selectedShade ? (
                <>
                  <hr className="border-t border-gray-200 mt-3 mb-2" />

                  <div className="flex min-w-0 items-center justify-between gap-3 py-0.5">
                    <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider shrink-0">
                      {t('Selected shade', 'Teinte sélectionnée')}
                    </h3>
                    <div className="flex min-w-0 items-center justify-end gap-2">
                      <span className="truncate font-['Archivo'] text-[13px] font-semibold uppercase tracking-wider text-[#333]">
                        {selectedShadeDisplayLabel}
                      </span>
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                        style={{
                          backgroundColor:
                            pdpGetShadeColorHex(selectedShade, shadeColors) ||
                            '#f5f5f5',
                        }}
                        aria-hidden
                      />
                    </div>
                  </div>

                  <hr className="border-t border-gray-200 mt-2 mb-3" />
                </>
              ) : null}
            </div>

            {filteredShades.length > 0 ? (
              <button
                type="button"
                onClick={() => setIsShadeDrawerOpen(true)}
                className="order-3 inline-flex items-center gap-2 text-sm font-['Archivo'] text-[#8b7355] m-0 cursor-pointer border-0 bg-transparent p-0 shadow-none underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b7355]/30 focus-visible:ring-offset-2 rounded-sm"
              >
                <span
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{
                    background:
                      'linear-gradient(135deg, #f5cdb6 0%, #e8a87c 25%, #c38d6d 50%, #8b5a3c 75%, #5c3d2e 100%)',
                  }}
                />
                <span>{t(`See all shades (${filteredShades.length})`, `Voir toutes les teintes (${filteredShades.length})`)}</span>
              </button>
            ) : null}
          </div>
        ) : null}

        <ProductForm
          productOptions={productOptions}
          selectedVariant={selectedVariant}
          hideQuantityAndAddToCart={isShadeProduct}
          hideOptions={hasVariantPickerOptions}
          maxQuantity={selectedVariant?.quantityAvailable ?? 99}
          addToCartRef={!isShadeProduct ? mobileAddToCartRef : undefined}
        />

        {isShadeProduct && selectedVariant?.availableForSale ? (
          <div
            className="mb-4 flex w-full min-w-0 items-center gap-4"
            ref={mobileAddToCartRef}
          >
            {/* Qty label + stepper */}
            <div className="flex shrink-0 items-center gap-2">
              <label
                htmlFor="pdp-shade-qty"
                className="font-['Archivo'] text-xs text-[#5c666f]"
              >
                {t('Qty:', 'Qté :')}
              </label>
              <div className="flex h-10 items-center overflow-hidden rounded-md border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setShadeQty((prev) => Math.max(1, prev - 1))}
                  className="h-full w-9 shrink-0 border-0 bg-transparent flex items-center justify-center text-[#272724] font-['Archivo'] text-base leading-none hover:bg-slate-50 active:bg-slate-100 transition-all duration-100 select-none cursor-pointer focus-visible:outline-none"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <div className="h-full w-10 border-x border-slate-200 flex items-center justify-center">
                  <span className="font-['Archivo'] text-[13px] leading-none text-[#272724] tabular-nums select-none">
                    {shadeQty}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setShadeQty((prev) =>
                      Math.min(
                        selectedShadeVariant?.quantityAvailable ?? 99,
                        prev + 1,
                      ),
                    )
                  }
                  className="h-full w-9 shrink-0 border-0 bg-slate-50 flex items-center justify-center text-[#272724] font-['Archivo'] text-base leading-none hover:bg-slate-100 active:bg-slate-200 transition-all duration-100 select-none cursor-pointer focus-visible:outline-none"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* ADD — programmatic submit via shadeCartFetcher so the quantity
                is captured from shadeQtyRef at click-time, not from a
                pre-rendered hidden input that might lag behind state. */}
            <div className="flex min-w-0 flex-1">
              <ShadeAddButton
                canAddShade={canAddShade}
                shadeMerchandiseId={shadeMerchandiseId}
                selectedShadeVariant={selectedShadeVariant}
                shadeQtyRef={shadeQtyRef}
                shadePrice={shadePrice}
                fetcher={shadeCartFetcher}
                onOpen={() => open('cart')}
                onAdded={() => setShadeQty(1)}
                className="w-full py-3.5 bg-[#272724] hover:bg-[#1f1f1c] rounded-md font-['Archivo'] transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-60"
              />
            </div>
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

        {isVariantPickerProduct ? (
          <div className="lg:hidden mt-6">{variantPickerMarketingCopy}</div>
        ) : null}

        <PdpChatRevealAnchor>
          <ShareButton compact={isVariantPickerProduct} />
        </PdpChatRevealAnchor>

        <ShadeDrawer
          isOpen={isShadeDrawerOpen}
          onClose={() => setIsShadeDrawerOpen(false)}
          shades={shadesOrderedForDrawer}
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
      </div>

      <div className="lg:hidden mt-8 w-full px-4" data-pdp-chat-hide>
        <ProductTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          descriptionHtml={descriptionHtml}
          extendedDetailsHtml={pdpExtendedDetailsHtml}
          description={mainDescription || description}
          scraped={scrapedEnrichment}
          handle={handle}
          lang={lang}
          breadcrumbItems={breadcrumbItems}
        />
      </div>

      <Suspense fallback={null}>
        <Await resolve={relatedProducts}>
          {(related) => <YouMightAlsoLikeSection products={related} />}
        </Await>
      </Suspense>

      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out ${
          showStickyAddToCart && selectedVariant?.availableForSale
            ? 'translate-y-0'
            : 'translate-y-full'
        }`}
      >
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-shrink-0">
            {(isShadeProduct ? scrapedCadMoney : selectedVariant?.price) ? (
              <span className="font-['Archivo'] text-base font-medium text-[#272724]">
                <Money data={(isShadeProduct ? scrapedCadMoney : selectedVariant.price) || selectedVariant.price} />
              </span>
            ) : null}
          </div>

          <div className="flex items-center border border-gray-300 rounded flex-shrink-0">
            <button
              type="button"
              onClick={() =>
                isShadeProduct
                  ? setShadeQty((prev) => Math.max(1, prev - 1))
                  : setMobileQty((prev) => Math.max(1, prev - 1))
              }
              className="px-2.5 py-1.5 text-base hover:bg-gray-100 active:bg-gray-200 transition-all duration-100 cursor-pointer"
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
                  ? setShadeQty((prev) =>
                      Math.min(
                        selectedShadeVariant?.quantityAvailable ?? 99,
                        prev + 1,
                      ),
                    )
                  : setMobileQty((prev) => prev + 1)
              }
              className="px-2.5 py-1.5 text-base hover:bg-gray-100 active:bg-gray-200 transition-all duration-100 cursor-pointer"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {isShadeProduct ? (
            <ShadeAddButton
              plain
              canAddShade={canAddShade}
              shadeMerchandiseId={shadeMerchandiseId}
              selectedShadeVariant={selectedShadeVariant}
              shadeQtyRef={shadeQtyRef}
              shadePrice={null}
              fetcher={shadeCartFetcher}
              onOpen={() => open('cart')}
              onAdded={() => setShadeQty(1)}
              className="flex-1 py-3 bg-[#272724] hover:bg-[#1f1f1c] rounded-md font-['Archivo'] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
            />
          ) : (
            <AddToCartButton
              plain
              disabled={!selectedVariant?.availableForSale}
              onClick={() => open('cart')}
              onAdded={() => setMobileQty(1)}
              lines={
                selectedVariant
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
                {t('ADD', 'AJOUTER')}
              </span>
              <span className="text-white/90 font-extralight text-sm">•</span>
            </AddToCartButton>
          )}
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
              sku: selectedVariant?.sku,
              productType: product.productType,
              quantity: 1,
            },
          ],
        }}
      />
    </article>
  );
}

/**
 * Renders Shopify descriptionHtml with prose styling, or plain scraped copy.
 * @param {{
 *   descriptionHtml?: string | null;
 *   plainDescription?: string;
 *   className?: string;
 * }} props
 */
function PdpDescriptionBlock({descriptionHtml, plainDescription, className = ''}) {
  const overview = getSafeDescriptionOverview(descriptionHtml || '');

  if (hasPdpHtmlContent(overview)) {
    return (
      <div
        className={`product-page-description product-page-description-html ${className}`.trim()}
        dangerouslySetInnerHTML={{
          __html: applyDescriptionParagraphClasses(overview),
        }}
      />
    );
  }

  if (!plainDescription) return null;

  return (
    <div className={`product-page-description ${className}`.trim()}>
      {plainDescription
        .split('\n')
        .filter((p) => p.trim())
        .map((paragraph, idx) => (
          <p key={idx} className="mb-0 product-page-description-p">
            {paragraph}
          </p>
        ))}
    </div>
  );
}

/**
 * @param {{
 *   handle: string;
 *   scraped: LoaderReturnData['scrapedEnrichment'];
 *   benefitsMetafield?: { value?: string | null; type?: string | null } | null;
 * }} props
 */
function FeatureBullets({handle, scraped, benefitsMetafield}) {
  const lines = getPdpFeatureLines(handle, scraped, benefitsMetafield);
  return (
    <ul
      className="mb-6 list-none space-y-3 p-0"
      aria-label="Product benefits"
    >
      {lines.map((f) => (
        <li key={f} className="flex items-center gap-1.5">
          <span
            className="h-3.5 w-1 shrink-0 rounded-sm bg-black"
            aria-hidden
          />
          <span className="product-page-feature">{f}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Scroll anchor for mobile chat FAB — revealed once this row enters the viewport.
 * @param {{children: import('react').ReactNode; className?: string}} props
 */
function PdpChatRevealAnchor({children, className = ''}) {
  return (
    <div data-pdp-chat-reveal className={`pb-3 mb-4 ${className}`.trim()}>
      {children}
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
 * MAVALA's own Mavala Stop copy ends with "Follow our detailed stop nail biting
 * treatment plan to stop biting your nails in 33 days!" — a sentence that
 * pointed at nothing for a long time, because the page did not exist. It does
 * now, at /stop-nail-biting-plan, so the sentence becomes an actual link.
 *
 * The French `how_to_use_fr` does not carry the equivalent sentence, so the FR
 * page gets the link appended instead of linkified.
 *
 * Kept deliberately narrow: matched by phrase, applied only to the nail-biting
 * handles. If the source copy is ever reworded the paragraph still renders
 * exactly as before — it just stops linking, rather than breaking.
 */
const PLAN_LINK_HANDLES = new Set(['mavala-stop', 'mavala-stop-pen']);
const PLAN_PROMISE_EN = 'Follow our detailed stop nail biting treatment plan';

/**
 * Guide links appended under "How to use", by handle.
 *
 * Generalised from the single hard-coded Mavala Stop case above so that adding
 * the next guide is a data change rather than a code change. Nothing here is
 * matched against the source copy: these products' `how_to_use` text does not
 * contain a sentence to linkify, so the link is appended instead.
 *
 * A handle in PLAN_LINK_HANDLES takes precedence — Mavala Stop keeps its
 * in-place linkified promise rather than getting a second link tacked on.
 *
 * Paths are stored without the /fr-ca prefix and resolved at render time.
 */
const PDP_GUIDE_LINKS = {
  // The whitening cluster, added 2026-09-19. Phase 5 of the content plan had
  // 112 orders on `nail-white-crayon` and no supporting content at all, and
  // the guide is where the pencil-vs-whitener confusion finally gets settled.
  'mava-white': {
    path: '/blog/yellow-nails-after-polish',
    en: 'Why nails go yellow under polish, and what whitening actually does',
    fr: 'Pourquoi les ongles jaunissent sous le vernis, et ce que le blanchiment fait vraiment',
  },
  'nail-white-crayon': {
    path: '/blog/yellow-nails-after-polish',
    en: 'White pencil or nail whitener? Which one your problem needs',
    fr: 'Crayon blanc ou blanchissant ? Lequel votre problème appelle',
  },
  'mavala-002-protective-base-coat': {
    path: '/blog/yellow-nails-after-polish',
    en: 'How polish stains a nail, and why a base coat is the step that prevents it',
    fr: 'Comment le vernis tache un ongle, et pourquoi la base est l’étape qui l’évite',
  },
  'hydra-base-coat': {
    path: '/blog/yellow-nails-after-polish',
    en: 'How polish stains a nail, and why a base coat is the step that prevents it',
    fr: 'Comment le vernis tache un ongle, et pourquoi la base est l’étape qui l’évite',
  },
  'mavala-scientifique-k': {
    path: '/blog/strengthen-weak-nails-plan',
    en: 'Read the 12-week plan for weak, splitting and peeling nails',
    fr: 'Lire le plan 12 semaines pour ongles mous, cassants et dédoublés',
  },
  'mavala-scientifique-k-pen': {
    path: '/blog/strengthen-weak-nails-plan',
    en: 'Read the 12-week plan for weak, splitting and peeling nails',
    fr: 'Lire le plan 12 semaines pour ongles mous, cassants et dédoublés',
  },
  // The growth cluster. Nailactan and Mavaderma are the two products whose
  // buyers arrive asking a *timeline* question the PDP cannot answer in a
  // paragraph, which is exactly what the guide is for.
  'nailactan-1': {
    path: '/blog/nail-growth-plan',
    en: 'Read the 6-week night routine for nails that will not grow',
    fr: 'Lire la cure du soir de 6 semaines pour les ongles qui ne poussent pas',
  },
  'nailactan-jar': {
    path: '/blog/nail-growth-plan',
    en: 'Read the 6-week night routine for nails that will not grow',
    fr: 'Lire la cure du soir de 6 semaines pour les ongles qui ne poussent pas',
  },
  mavaderma: {
    path: '/blog/nail-growth-plan',
    en: 'Read the 6-week night routine for nails that will not grow',
    fr: 'Lire la cure du soir de 6 semaines pour les ongles qui ne poussent pas',
  },
  // The lash cluster. Search Console on /products/double-lash shows the
  // conversational half of its query set asking category questions the PDP
  // answers in one paragraph and the guide answers properly — "is this brand
  // good", "i have sensitive eyes", "which is best", "ingredient".
  'double-lash': {
    path: '/blog/prostaglandin-free-lash-serum',
    en: 'Read the guide: what is in a lash serum, and how to read the label',
    fr: 'Lire le guide : ce que contient un sérum à cils et comment lire l’étiquette',
  },
  'double-brow': {
    path: '/blog/prostaglandin-free-lash-serum',
    en: 'Read the guide: what is in a lash serum, and how to read the label',
    fr: 'Lire le guide : ce que contient un sérum à cils et comment lire l’étiquette',
  },
};

/**
 * Additional guide links, appended *after* whatever PLAN_LINK_HANDLES or
 * PDP_GUIDE_LINKS already produced.
 *
 * PDP_GUIDE_LINKS is deliberately one-link-per-handle, and PLAN_LINK_HANDLES
 * suppresses it entirely so Mavala Stop is not given a second link on top of
 * its linkified promise. That was the right call when there was one guide.
 * There are now three in this cluster, and the Search Console pass on
 * 2026-09-04 showed why the extra links earn their place on this PDP
 * specifically:
 *
 *   kids / toddler / "N year old" queries   353 impressions, position 4.2, 1.70% CTR
 *   thumb-sucking queries                    64 impressions, position 12.8, no clicks
 *   "most bitter" / "best" / "does it work"  ~260 impressions, mostly unclicked
 *
 * Those are three different questions arriving on one product page, and a PDP
 * can only answer the commercial one well. Sending each to the page written
 * for it is the point.
 *
 * Keyed by handle so this stays a data change. Empty for every other product.
 */
const PDP_EXTRA_GUIDE_LINKS = {
  'mavala-stop': [
    {
      path: '/blog/nail-biting-in-children',
      en: 'For a child: what works at each age, and why the floor is 3',
      fr: 'Pour un enfant : ce qui marche à chaque âge, et pourquoi le plancher est 3 ans',
    },
    {
      path: '/blog/do-bitter-nail-polishes-work',
      en: 'Do bitter nail polishes actually work? An honest answer',
      fr: 'Les vernis amers fonctionnent-ils vraiment ? Une réponse honnête',
    },
    {
      path: '/blog/why-do-i-bite-my-nails',
      en: 'Why you bite your nails: a reflex, not a choice',
      fr: 'Pourquoi vous vous rongez les ongles : un réflexe, pas un choix',
    },
  ],
  'mavala-stop-pen': [
    {
      path: '/blog/nail-biting-in-children',
      en: 'For a child: what works at each age, and why the floor is 3',
      fr: 'Pour un enfant : ce qui marche à chaque âge, et pourquoi le plancher est 3 ans',
    },
    {
      path: '/blog/why-do-i-bite-my-nails',
      en: 'Why you bite your nails: a reflex, not a choice',
      fr: 'Pourquoi vous vous rongez les ongles : un réflexe, pas un choix',
    },
  ],
};

/** Renders the extra guide links for a handle, or nothing. */
function ExtraGuideLinks({handle, lang}) {
  const extras = handle ? PDP_EXTRA_GUIDE_LINKS[handle] : null;
  if (!extras?.length) return null;
  return (
    <>
      {extras.map((g) => (
        <Fragment key={g.path}>
          {'\n'}
          <Link
            to={lang === 'fr' ? `/fr-ca${g.path}` : g.path}
            className="text-[#ae1932] underline"
          >
            {lang === 'fr' ? g.fr : g.en}
          </Link>
        </Fragment>
      ))}
    </>
  );
}

function HowToUseText({text, lang, handle}) {
  const planPath =
    lang === 'fr'
      ? '/fr-ca/blog/stop-nail-biting-plan'
      : '/blog/stop-nail-biting-plan';
  const showPlanLink = handle && PLAN_LINK_HANDLES.has(handle);
  const guide = !showPlanLink && handle ? PDP_GUIDE_LINKS[handle] : null;

  if (guide) {
    const guidePath = lang === 'fr' ? `/fr-ca${guide.path}` : guide.path;
    return (
      <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
        {text}
        {'\n\n'}
        <Link to={guidePath} className="text-[#ae1932] underline">
          {lang === 'fr' ? guide.fr : guide.en}
        </Link>
        <ExtraGuideLinks handle={handle} lang={lang} />
      </p>
    );
  }

  if (!showPlanLink) {
    // No primary guide for this handle. Extras still render if any are
    // configured — before 2026-09-19 this branch returned early and a handle
    // listed only in PDP_EXTRA_GUIDE_LINKS silently produced no link at all.
    return (
      <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
        {text}
        <ExtraGuideLinks handle={handle} lang={lang} />
      </p>
    );
  }

  const idx = lang === 'fr' ? -1 : text.indexOf(PLAN_PROMISE_EN);

  if (idx === -1) {
    // FR, or EN copy that no longer carries the sentence. Append the link.
    return (
      <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
        {text}
        {'\n\n'}
        <Link to={planPath} className="text-[#ae1932] underline">
          {lang === 'fr'
            ? 'Suivez le plan 33 jours pour arrêter de se ronger les ongles'
            : 'Follow the 33-day plan to stop nail biting'}
        </Link>
        <ExtraGuideLinks handle={handle} lang={lang} />
      </p>
    );
  }

  // EN: linkify the promise in place, keeping the rest of the sentence intact.
  const before = text.slice(0, idx);
  const after = text.slice(idx + PLAN_PROMISE_EN.length);

  return (
    <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
      {before}
      <Link to={planPath} className="text-[#ae1932] underline">
        {PLAN_PROMISE_EN}
      </Link>
      {after}
      <ExtraGuideLinks handle={handle} lang={lang} />
    </p>
  );
}

/**
 * @param {{
 *   activeTab: string;
 *   setActiveTab: (t: string) => void;
 *   descriptionHtml: string;
 *   extendedDetailsHtml?: string;
 *   description?: string;
 *   scraped?: any;
 *   handle?: string;
 * }} props
 */
function ProductTabs({
  activeTab,
  setActiveTab,
  descriptionHtml,
  extendedDetailsHtml = '',
  description,
  scraped,
  handle,
  lang = 'en',
  breadcrumbItems,
}) {
  const _isFr = lang === 'fr';
  const _t = (en, fr) => (_isFr ? fr : en);
  const resolvedExtendedDetails =
    extendedDetailsHtml?.trim() ||
    getPdpExtendedDetailsHtml({descriptionHtml, pdpDetailsMetafield: null});
  const hasExtendedDetails = hasPdpHtmlContent(resolvedExtendedDetails);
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
  const results =
    typeof scraped?.results === 'string' ? scraped.results : '';
  const isTintedLipBalm = handle === 'tinted-lip-balm';

  const rawFaqs = handle ? HERO_PRODUCT_FAQS[handle] : null;
  const faqs =
    Array.isArray(rawFaqs) && lang === 'fr'
      ? rawFaqs.map((faq) => ({
          question: faq.question_fr || faq.question,
          answer: faq.answer_fr || faq.answer,
        }))
      : rawFaqs;
  const hasFaqs = Array.isArray(faqs) && faqs.length > 0;

  const tabBtnClass = (tab) =>
    `bg-transparent border-0 outline-none appearance-none px-0 pb-3 text-base font-medium transition-colors border-b-2 -mb-[1px] focus:outline-none focus-visible:outline-none ${
      activeTab === tab
        ? 'text-[#0070bb] border-[#0070bb]'
        : 'text-gray-400 border-transparent hover:text-gray-600'
    }`;

  return (
    <div className="w-full">
      {/* Tab headers */}
      <div className="w-full border-b border-gray-200">
        <div
          className="flex gap-6 md:gap-8 overflow-x-auto md:overflow-visible scrollbar-hide"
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
            className={tabBtnClass('details')}
          >
            {_t('Product details', 'Détails du produit')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ingredients')}
            role="tab"
            aria-selected={activeTab === 'ingredients'}
            aria-controls="pdp-tabpanel-ingredients"
            id="pdp-tab-ingredients"
            className={tabBtnClass('ingredients')}
          >
            {_t('Ingredients', 'Ingrédients')}
          </button>
          {hasFaqs && (
            <button
              type="button"
              onClick={() => setActiveTab('faqs')}
              role="tab"
              aria-selected={activeTab === 'faqs'}
              aria-controls="pdp-tabpanel-faqs"
              id="pdp-tab-faqs"
              className={tabBtnClass('faqs')}
            >
              {_t('FAQs', 'FAQ')}
            </button>
          )}
        </div>
      </div>

      {/* Tab panels — all rendered in DOM for SSR/SEO, hidden with CSS */}
      <div className="pt-3 pb-8 min-h-[100px]">
          <div
            className={`space-y-8 ${activeTab !== 'details' ? 'hidden' : ''}`}
            role="tabpanel"
            aria-labelledby="pdp-tab-details"
            id="pdp-tabpanel-details"
          >
          <div>
            {breadcrumbItems?.length >= 2 ? (
              <Breadcrumbs items={breadcrumbItems} variant="inline" />
            ) : null}

            {hasExtendedDetails ? (
              <div
                className="product-page-details-html mb-8"
                dangerouslySetInnerHTML={{__html: resolvedExtendedDetails}}
              />
            ) : (
              <>
                <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                  {_t('How to Use', 'Mode d\'emploi')}
                </h3>
                <HowToUseText
                  text={
                    howToUse
                      ? howToUse
                      : _t('Apply evenly to clean, dry nails. Allow to dry completely between coats.', 'Appliquer uniformément sur des ongles propres et secs. Laisser sécher complètement entre les couches.')
                  }
                  lang={lang}
                  handle={handle}
                />
              </>
            )}

            {results ? (
              <div className="mt-8">
                <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                  {_t('Results', 'Résultats')}
                </h3>
                <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                  {results}
                </p>
              </div>
            ) : null}

            {youtubeVideo ? (
              <div className="mt-8">
                <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                  {_t('Tutorial Video', 'Vidéo tutoriel')}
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

          {safetyDirections ? (
            <div>
              <h3 className="font-['Archivo'] text-xl font-medium text-gray-900 mb-4">
                {isTintedLipBalm
                  ? _t('Precautions of use', 'Précautions d\'emploi')
                  : _t('Safety Directions', 'Consignes de sécurité')}
              </h3>
              <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                {safetyDirections}
              </p>
              {firstAid ? (
                <div className="mt-4">
                  <h4 className="font-['Archivo'] font-medium text-gray-800 mb-2">
                    {_t('First Aid', 'Premiers soins')}
                  </h4>
                  <p className="product-page-accordion-text whitespace-pre-line">
                    {firstAid}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div
          className={`space-y-8 ${activeTab !== 'ingredients' ? 'hidden' : ''}`}
          role="tabpanel"
          aria-labelledby="pdp-tab-ingredients"
          id="pdp-tabpanel-ingredients"
        >
          {keyIngredients && !hasExtendedDetails ? (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {isTintedLipBalm
                  ? _t('Active Ingredients', 'Ingrédients actifs')
                  : _t('Key Ingredients', 'Ingrédients clés')}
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
                {_t('Full Ingredients', 'Liste complète des ingrédients')}
              </h3>
              <p className="product-page-accordion-text whitespace-pre-line leading-relaxed">
                {fullIngredients}
              </p>
            </div>
          ) : null}

          {!keyIngredients && !fullIngredients ? (
            <p className="product-page-accordion-text text-gray-500 italic">
              {_t('See packaging for full ingredients list.', 'Voir l\'emballage pour la liste complète des ingrédients.')}
            </p>
          ) : null}
        </div>

        {hasFaqs && (
          <div
            className={activeTab !== 'faqs' ? 'hidden' : ''}
            role="tabpanel"
            aria-labelledby="pdp-tab-faqs"
            id="pdp-tabpanel-faqs"
          >
            <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {faqs.map((faq, i) => (
                <TabFaqItem key={i} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * FAQ accordion item used inside the ProductTabs panel.
 * @param {{question: string; answer: string}} props
 */
function TabFaqItem({question, answer}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left font-['Archivo'] text-[15px] text-[#272724] hover:text-[#ae1932] transition-colors cursor-pointer bg-transparent border-0"
        aria-expanded={open}
      >
        <span className="pr-4 font-medium">{question}</span>
        <svg
          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-4 pr-8">
          <p className="font-['Archivo'] text-[14px] text-gray-600 leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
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
              to={p.linkTo ?? `/products/${handle}`}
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
      <div className="w-full max-w-[2000px] mx-auto px-0 md:px-8 py-2 md:py-4">
      <div className="product-page-split">
        <div className="lg:hidden px-4 pb-3 pt-[17px] bg-white min-w-0">
          <h1 className="product-page-title mb-1">{displayTitle}</h1>
          {volumeLabel ? (
            <p className="product-page-volume !mb-0">{volumeLabel}</p>
          ) : null}
        </div>

        {/* LEFT COLUMN: Gallery + Tabs */}
        <div className="product-content-scrollable min-w-0">
          <ProductImage
            key={slug}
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
        <div className="product-info-sticky min-w-0 px-4 lg:pl-6 lg:pr-8 pt-2 lg:pt-0">
        <div className="hidden lg:block">
        <h1 className="product-page-title mb-2">{displayTitle}</h1>

        {volumeLabel ? (
          <p className="product-page-volume mb-6">{volumeLabel}</p>
        ) : null}
        </div>

        {bodyCopy ? (
          <div className="product-page-description mt-3 lg:mt-0 mb-8 max-w-[53ch]">
            {bodyCopy
              .split('\n')
              .filter((p) => p.trim())
              .map((paragraph, idx) => (
                <p key={idx} className="mb-0 product-page-description-p">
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

        <PdpChatRevealAnchor>
          <ShareButton />
        </PdpChatRevealAnchor>
        </div>
      </div>
      </div>

      {/* Mobile tabs */}
      <div className="lg:hidden mt-8 w-full px-4" data-pdp-chat-hide>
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
    availableForSale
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

/** Lightweight: resolve cheapest variant’s options for default PDP (aligns with minVariantPrice on PLP). */
const PRODUCT_RESOLVE_MIN_QUERY = `#graphql
  query ProductResolveMin(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      variants(first: 100) {
        nodes {
          id
          availableForSale
          price {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
        }
      }
    }
  }
`;

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    quantityAvailable
    barcode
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
    productType
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    featuredImage {
      url
      altText
      width
      height
    }
    benefitsMetafield: metafield(namespace: "custom", key: "benefits") {
      value
      type
    }
    pdpDetailsMetafield: metafield(namespace: "custom", key: "pdp_details") {
      value
      type
    }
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
    variants(first: 50) {
      nodes {
        ...ProductVariant
      }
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

// ---------------------------------------------------------------------------
// ShadeAddButton — bypasses CartForm's hidden-input approach and submits the
// cart mutation programmatically so the quantity is captured from a ref at
// click-time, eliminating stale-closure / render-batching timing issues.
// ---------------------------------------------------------------------------
/**
 * @param {{
 *   canAddShade: boolean;
 *   shadeMerchandiseId: string;
 *   selectedShadeVariant: object | null;
 *   shadeQtyRef: React.MutableRefObject<number>;
 *   shadePrice: object | null;
 *   fetcher: import('react-router').FetcherWithComponents<unknown>;
 *   onOpen: () => void;
 *   onAdded: () => void;
 *   plain?: boolean;
 *   className?: string;
 * }}
 */
function ShadeAddButton({
  canAddShade,
  shadeMerchandiseId,
  selectedShadeVariant,
  shadeQtyRef,
  shadePrice,
  fetcher,
  onOpen,
  onAdded,
  plain = false,
  className = '',
}) {
  const _lang = useLocale();
  const _t = (en, fr) => (_lang === 'fr' ? fr : en);
  const isAdding = fetcher.state !== 'idle';
  const prevStateRef = useRef('idle');
  const [showAdded, setShowAdded] = useState(false);
  // Stable ref for onAdded so the effect doesn't re-run on every render
  const onAddedRef = useRef(onAdded);
  onAddedRef.current = onAdded;

  useEffect(() => {
    if (prevStateRef.current !== 'idle' && fetcher.state === 'idle') {
      setShowAdded(true);
      onAddedRef.current();
      const t = setTimeout(() => setShowAdded(false), 1500);
      return () => clearTimeout(t);
    }
    prevStateRef.current = fetcher.state;
  }, [fetcher.state]);

  const handleClick = () => {
    if (!canAddShade || isAdding) return;
    onOpen();
    const qty = shadeQtyRef.current;
    fetcher.submit(
      {
        cartFormInput: JSON.stringify({
          action: CartForm.ACTIONS.LinesAdd,
          inputs: {
            lines: [
              {
                merchandiseId: shadeMerchandiseId,
                quantity: qty,
                selectedVariant: selectedShadeVariant,
              },
            ],
          },
        }),
      },
      {method: 'post', action: '/cart'},
    );
  };

  const btnClass = `group cursor-pointer disabled:cursor-not-allowed ${className} ${isAdding ? 'animate-pulse' : ''} ${showAdded ? '!bg-green-700' : ''} transition-all duration-150`;

  return (
    <button
      type="button"
      disabled={!canAddShade || isAdding}
      onClick={handleClick}
      className={btnClass}
    >
      {isAdding ? (
        <>
          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">{_t('Adding...', 'Ajout...')}</span>
        </>
      ) : showAdded ? (
        <>
          <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
          <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">{_t('Added', 'Ajouté')}</span>
        </>
      ) : plain ? (
        <>
          <span className="text-white/90 font-extralight text-sm">•</span>
          <span className="text-white font-extralight text-[14px] uppercase tracking-[0.15em]">{_t('ADD', 'AJOUTER')}</span>
          <span className="text-white/90 font-extralight text-sm">•</span>
        </>
      ) : (
        <span className="inline-flex items-center gap-[inherit] transition-transform duration-200 ease-out group-hover:-translate-x-2">
          <span className="text-white/90 font-extralight">•</span>
          <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">{_t('ADD', 'AJOUTER')}</span>
          <span className="text-white/90 font-extralight">•</span>
          {shadePrice ? (
            <span className="text-white font-extralight text-[13px]">
              <Money data={shadePrice} />
            </span>
          ) : null}
          <span aria-hidden="true" className="text-white/70 text-[12px] leading-none opacity-0 -translate-x-1 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-x-0">→</span>
        </span>
      )}
    </button>
  );
}

/** @typedef {import('./+types/products.$handle').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
/* `LoaderReturnData.relatedProducts` is the resolved row array; the loader also exposes it as a Promise for streaming. */
