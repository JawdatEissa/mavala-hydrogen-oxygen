/**
 * Centralized SEO helpers for the MAVALA Canada Hydrogen storefront.
 *
 * Provides: canonical URL resolution, default meta builders, and JSON-LD
 * schema constructors for Organization (operator), Brand, WebSite, Product,
 * CollectionPage, Article, BreadcrumbList, and FAQPage.
 *
 * All JSON-LD builders return plain objects suitable for embedding via
 * `{ 'script:ld+json': ... }` inside React Router 7 / Hydrogen `meta` arrays.
 */

import {SHIPPING, SHIPPING_FREE_LABEL_EN} from '~/config/shipping';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

export const PROD_ORIGIN = 'https://mavala.ca';

/** @type {import('./seo-types').SiteConfig} */
export const SITE = {
  brand: 'MAVALA Switzerland',
  operatorLegalName: 'Vanir Merchants Incorporated',
  operatorDisplayName: 'MAVALA Canada',
  titleSuffix: ' | MAVALA',
  homeTitleFull:
    'MAVALA | Official Swiss Nail Care Store in Canada | Since 1959',
  defaultDescription:
    'Mavala Canada — the official Canadian store for MAVALA Switzerland. Swiss-made nail care, nail polish, hand care and eye care from an independent Geneva laboratory, founded in 1959. ' +
    SHIPPING_FREE_LABEL_EN +
    '.',
  defaultOgImage: `${PROD_ORIGIN}/MAVALA_GROUP.jpg`,
  twitterHandle: null,
  socials: [
    'https://www.instagram.com/mavala.canada/',
    'https://www.facebook.com/mavalacanada/',
    'https://www.mavala.com',
    'https://www.instagram.com/mavala/',
    'https://www.facebook.com/MavalaInternational/',
    'https://www.linkedin.com/company/mavala/',
  ],
  operatorPhone: '+12362466090',
  operatorEmail: 'info@mavala-canada.ca',
};

// ---------------------------------------------------------------------------
// URL helpers
// ---------------------------------------------------------------------------

/**
 * Build the fr-CA path from an English path, e.g. /products/mavala-stop → /fr-ca/products/mavala-stop.
 * @param {string} enPath  Absolute or root-relative English URL/path.
 * @returns {string}
 */
export function frUrlFor(enPath) {
  if (!enPath) return '/fr-ca';
  if (enPath.startsWith('http://') || enPath.startsWith('https://')) {
    try {
      const u = new URL(enPath);
      u.pathname = `/fr-ca${u.pathname === '/' ? '' : u.pathname}`;
      return u.toString();
    } catch {
      return enPath;
    }
  }
  const path = enPath.startsWith('/') ? enPath : `/${enPath}`;
  return `/fr-ca${path === '/' ? '' : path}`;
}

/**
 * Strip the /fr-ca prefix from a French path to get the English equivalent.
 * @param {string} frPath
 * @returns {string}
 */
export function enUrlFor(frPath) {
  if (!frPath) return '/';
  const stripped = frPath.replace(/^\/fr-ca/, '');
  return stripped || '/';
}

/**
 * Map a Shopify productType to the live first-party category page.
 * Used for breadcrumbs so the middle crumb never points at a
 * redirect-only URL like /collections/all (301 → home fragment).
 * Returns null when there is no matching category page.
 * @param {string | undefined | null} productType
 * @returns {string | null}
 */
export function categoryPathForProductType(productType) {
  if (!productType) return null;
  /** @type {Record<string, string>} */
  const map = {
    'nail colour': '/color',
    'nail care': '/nail-care',
    'nail repair': '/nail-care',
    'manicure essentials': '/nail-care',
    'eye beauty': '/eye-beauty',
    'eyebrows & lashes': '/eye-beauty',
    'eye colour': '/eye-beauty',
    'face & lips': '/face-lips',
    'skincare': '/face-lips',
    'lip colour': '/face-lips',
    'lip balm': '/face-lips',
    'complexion': '/face-lips',
    'hand care': '/hand-care',
    'foot care': '/foot-care',
    'gift sets': '/collections/gifts',
  };
  return map[productType.trim().toLowerCase()] ?? null;
}

/**
 * Resolve the canonical origin for the current request.
 * Production (mavala.ca) uses the hardcoded origin.
 * Oxygen previews / staging use the request's own origin to avoid
 * leaking production URLs into preview environments.
 * @param {Request} [request]
 * @returns {string}
 */
export function originFor(request) {
  if (!request) return PROD_ORIGIN;
  try {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    if (host === 'mavala.ca' || host === 'www.mavala.ca') {
      return PROD_ORIGIN;
    }
    return `${url.protocol}//${url.host}`;
  } catch {
    return PROD_ORIGIN;
  }
}

/**
 * Build an absolute URL for a path, environment-aware.
 * @param {string} pathOrUrl
 * @param {Request} [request]
 * @returns {string}
 */
export function absoluteUrl(pathOrUrl, request) {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const origin = originFor(request);
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${path}`;
}

const STRIP_PARAMS = [
  'sort_by',
  'page',
  'cursor',
  'direction',
  'Title',
  'variant',
  'selling_plan',
];

/**
 * Canonical URL for a given path. Strips faceting / sorting query params
 * per the decided canonical strategy (base collection URL only).
 * @param {string} path
 * @param {Request} [request]
 * @param {{ stripQuery?: boolean }} [options]
 * @returns {string}
 */
export function canonicalFor(path, request, options) {
  const origin = originFor(request);
  let cleanPath = path.split('?')[0].split('#')[0];
  if (cleanPath !== '/' && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.slice(0, -1);
  }
  if (options?.stripQuery) {
    return `${origin}${cleanPath}`;
  }
  const qIdx = path.indexOf('?');
  if (qIdx === -1) return `${origin}${cleanPath}`;
  try {
    const sp = new URLSearchParams(path.slice(qIdx));
    for (const key of [...sp.keys()]) {
      if (
        STRIP_PARAMS.includes(key) ||
        key.startsWith('filter.')
      ) {
        sp.delete(key);
      }
    }
    if (sp.get('page') === '1') sp.delete('page');
    const qs = sp.toString();
    return qs ? `${origin}${cleanPath}?${qs}` : `${origin}${cleanPath}`;
  } catch {
    return `${origin}${cleanPath}`;
  }
}

// ---------------------------------------------------------------------------
// Title helper
// ---------------------------------------------------------------------------

/**
 * @param {string} pageTitle
 * @returns {string}
 */
export function titleTemplate(pageTitle) {
  if (!pageTitle) return SITE.brand;
  return `${pageTitle}${SITE.titleSuffix}`;
}

// ---------------------------------------------------------------------------
// Strip HTML for plain-text descriptions
// ---------------------------------------------------------------------------

/**
 * @param {string} html
 * @param {number} [maxLen]
 * @returns {string}
 */
export function stripHtml(html, maxLen = 155) {
  if (!html) return '';
  const text = html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
}

// ---------------------------------------------------------------------------
// Default meta builder
// ---------------------------------------------------------------------------

/**
 * Build a base set of meta descriptors for a route.
 * Routes call this and spread/override as needed.
 *
 * hreflang reciprocity:
 *   - `enUrl` is the canonical English URL (self on EN pages, alternate on FR pages).
 *   - `frUrl` is the canonical French URL (alternate on EN pages, self on FR pages).
 *   - When both are provided, each page references the other — satisfying Google's
 *     reciprocity requirement. Pass only one and the other falls back to `url`.
 *
 * @param {{
 *   title: string;
 *   description?: string;
 *   url: string;
 *   enUrl?: string;
 *   frUrl?: string;
 *   lang?: 'en' | 'fr';
 *   ogImage?: string | null;
 *   ogType?: string;
 *   noIndex?: boolean;
 * }} opts
 * @returns {Array<Record<string, unknown>>}
 */
export function buildMeta({
  title,
  description,
  url,
  enUrl,
  frUrl,
  lang = 'en',
  ogImage,
  ogType = 'website',
  noIndex = false,
}) {
  const resolvedEnUrl = enUrl ?? url;
  const resolvedFrUrl = frUrl ?? url;
  const isFr = lang === 'fr';

  /** @type {Array<Record<string, unknown>>} */
  const tags = [
    {title},
    {tagName: 'link', rel: 'canonical', href: url},
    {tagName: 'link', rel: 'alternate', hrefLang: 'en-CA', href: resolvedEnUrl},
    {tagName: 'link', rel: 'alternate', hrefLang: 'fr-CA', href: resolvedFrUrl},
    {tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: resolvedEnUrl},
    {property: 'og:title', content: title},
    {property: 'og:url', content: url},
    {property: 'og:type', content: ogType},
    {property: 'og:locale', content: isFr ? 'fr_CA' : 'en_CA'},
    {property: 'og:locale:alternate', content: isFr ? 'en_CA' : 'fr_CA'},
    {property: 'og:site_name', content: 'MAVALA'},
    {name: 'twitter:card', content: ogImage ? 'summary_large_image' : 'summary'},
    {name: 'twitter:title', content: title},
    {name: 'geo.region', content: 'CA'},
    {name: 'geo.position', content: '45.5017;-73.5673'},
    {name: 'ICBM', content: '45.5017, -73.5673'},
  ];

  if (description) {
    tags.push(
      {name: 'description', content: description},
      {property: 'og:description', content: description},
      {name: 'twitter:description', content: description},
    );
  }

  const img = ogImage || SITE.defaultOgImage;
  if (img) {
    tags.push(
      {property: 'og:image', content: img},
      {name: 'twitter:image', content: img},
    );
  }

  if (SITE.twitterHandle) {
    tags.push({name: 'twitter:site', content: SITE.twitterHandle});
  }

  if (noIndex) {
    tags.push({name: 'robots', content: 'noindex, nofollow'});
  }

  return tags;
}

// ---------------------------------------------------------------------------
// JSON-LD Builders — all return plain objects to embed via 'script:ld+json'
// ---------------------------------------------------------------------------

/**
 * Operator Organization node (Vanir Merchants Incorporated).
 * @param {Request} [request]
 */
export function organizationJsonLd(request) {
  const origin = originFor(request);
  return {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: SITE.operatorLegalName,
    alternateName: SITE.operatorDisplayName,
    description:
      'Authorised Canadian distributor of MAVALA Switzerland nail, hand and eye care.',
    url: origin,
    logo: `${origin}/brand/mavala-m-favicon-512.png`,
    areaServed: [
      {
        '@type': 'Country',
        name: 'Canada',
        sameAs: 'https://en.wikipedia.org/wiki/Canada',
      },
      {'@type': 'AdministrativeArea', name: 'Ontario'},
      {'@type': 'AdministrativeArea', name: 'Quebec'},
      {'@type': 'AdministrativeArea', name: 'British Columbia'},
      {'@type': 'AdministrativeArea', name: 'Alberta'},
      {'@type': 'AdministrativeArea', name: 'Manitoba'},
      {'@type': 'AdministrativeArea', name: 'Saskatchewan'},
      {'@type': 'AdministrativeArea', name: 'Nova Scotia'},
      {'@type': 'AdministrativeArea', name: 'New Brunswick'},
      {'@type': 'AdministrativeArea', name: 'Newfoundland and Labrador'},
      {'@type': 'AdministrativeArea', name: 'Prince Edward Island'},
      {'@type': 'AdministrativeArea', name: 'Northwest Territories'},
      {'@type': 'AdministrativeArea', name: 'Yukon'},
      {'@type': 'AdministrativeArea', name: 'Nunavut'},
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.operatorPhone,
      email: SITE.operatorEmail,
      contactType: 'customer service',
      areaServed: 'CA',
      availableLanguage: [
        {'@type': 'Language', name: 'English', alternateName: 'en'},
        {'@type': 'Language', name: 'French', alternateName: 'fr'},
      ],
    },
    knowsLanguage: ['en', 'fr'],
    sameAs: [
      'https://www.instagram.com/mavala.canada/',
      'https://www.facebook.com/mavalacanada/',
    ],
  };
}

/**
 * Brand node (MAVALA Switzerland). Heritage lives in description prose.
 * @param {Request} [request]
 */
export function brandJsonLd(request) {
  const origin = originFor(request);
  return {
    '@type': 'Brand',
    '@id': `${origin}/#brand`,
    name: 'MAVALA Switzerland',
    description:
      'Independent Swiss laboratory of nail, hand and eye care, founded in Geneva in 1959 by Madeleine Van Landeghem. Developed and manufactured in Switzerland; cruelty-free; sold in approximately 100 countries.',
    logo: `${origin}/brand/mavala-m-favicon-512.png`,
    sameAs: SITE.socials,
  };
}

/**
 * WebSite node with SearchAction.
 * @param {Request} [request]
 */
export function websiteJsonLd(request) {
  const origin = originFor(request);
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: 'MAVALA Switzerland Canada',
    url: origin,
    publisher: {'@id': `${origin}/#organization`},
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Root @graph combining Organization, Brand, and WebSite.
 * Emit once in root.jsx.
 * @param {Request} [request]
 */
export function rootGraphJsonLd(request) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationJsonLd(request),
      brandJsonLd(request),
      websiteJsonLd(request),
    ],
  };
}

/**
 * BreadcrumbList JSON-LD.
 * @param {Array<{name: string; url: string}>} items
 * @param {Request} [request]
 */
export function breadcrumbJsonLd(items, request) {
  const origin = originFor(request);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${origin}${item.url}`,
    })),
  };
}

/**
 * Shared return-policy and shipping-details for Product Offer schema.
 * Required for free Google Shopping listings (2025+).
 * @param {string} origin
 */
function merchantReturnPolicy(origin) {
  return {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'CA',
    returnPolicyCategory:
      'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 30,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/FreeReturn',
    returnShippingFeesAmount: {
      '@type': 'MonetaryAmount',
      value: '0',
      currency: 'CAD',
    },
    url: `${origin}/terms-and-conditions`,
  };
}

/**
 * @param {string} origin
 */
function shippingDetails(origin) {
  return {
    '@type': 'OfferShippingDetails',
    shippingDestination: {
      '@type': 'DefinedRegion',
      addressCountry: 'CA',
    },
    shippingRate: {
      '@type': 'MonetaryAmount',
      value: String(SHIPPING.flatRate),
      currency: 'CAD',
    },
    shippingLabel: `${SHIPPING_FREE_LABEL_EN}; $${SHIPPING.flatRate.toFixed(2)} flat rate otherwise`,
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: {
        '@type': 'QuantitativeValue',
        minValue: 1,
        maxValue: 3,
        unitCode: 'DAY',
      },
      transitTime: {
        '@type': 'QuantitativeValue',
        minValue: 3,
        maxValue: 10,
        unitCode: 'DAY',
      },
    },
  };
}

/**
 * Product JSON-LD. Brand references the root Brand node by @id.
 * @param {{
 *   product: Record<string, any>;
 *   url: string;
 *   request?: Request;
 *   category?: string;
 *   seoOverrides?: Record<string, any>;
 *   lang?: 'en-CA' | 'fr-CA';
 * }} opts
 */
export function productJsonLd({product, url, request, category, seoOverrides, lang = 'en-CA'}) {
  const origin = originFor(request);
  const variant = product.selectedOrFirstAvailableVariant;
  const images = (product.images?.edges || []).map(
    (/** @type {any} */ e) => e.node?.url,
  ).filter(Boolean);
  if (product.featuredImage?.url && !images.includes(product.featuredImage.url)) {
    images.unshift(product.featuredImage.url);
  }

  /** @type {Record<string, any>} */
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    // schemaDescription lets a bestseller state its purpose in the language
    // buyers actually search, which the merchandising copy in Shopify does not
    // always do. Answer engines quote this field, so it is written as a
    // self-contained factual paragraph rather than marketing copy.
    description:
      seoOverrides?.schemaDescription ||
      stripHtml(product.descriptionHtml || product.description || '', 500),
    image: images,
    url,
    brand: {
      '@type': 'Brand',
      name: seoOverrides?.brandName || 'MAVALA Switzerland',
      '@id': `${origin}/#brand`,
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'Switzerland',
    },
    inLanguage: lang,
    audience: {
      '@type': 'PeopleAudience',
      suggestedMinAge: '3',
      geographicArea: {
        '@type': 'Country',
        name: 'Canada',
      },
    },
  };

  // alternateName carries the names real buyers use for the product — the
  // French product name plus the descriptive phrases people search instead of
  // the brand name ("nail biting deterrent for kids", "white nail pencil").
  // schema.org allows repeated values, so this is emitted as an array.
  const altNames = [];
  if (seoOverrides?.frTitle) {
    altNames.push(seoOverrides.frTitle.replace(/\s*[—|]\s*.*/g, '').trim());
  }
  if (Array.isArray(seoOverrides?.alternateNames)) {
    altNames.push(...seoOverrides.alternateNames);
  }
  const uniqueAltNames = [...new Set(altNames.filter(Boolean))];
  if (uniqueAltNames.length === 1) {
    schema.alternateName = uniqueAltNames[0];
  } else if (uniqueAltNames.length > 1) {
    schema.alternateName = uniqueAltNames;
  }

  if (category) schema.category = category;
  if (variant?.sku) schema.sku = variant.sku;
  if (variant?.barcode) schema.gtin13 = variant.barcode;

  if (seoOverrides?.gtin) schema.gtin13 = seoOverrides.gtin;
  if (seoOverrides?.mpn) schema.mpn = seoOverrides.mpn;
  if (seoOverrides?.size) schema.size = seoOverrides.size;
  if (seoOverrides?.material) schema.material = seoOverrides.material;
  if (seoOverrides?.additionalProperties) {
    schema.additionalProperty = seoOverrides.additionalProperties.map(
      (/** @type {{name: string; value: string}} */ p) => ({
        '@type': 'PropertyValue',
        name: p.name,
        value: p.value,
      }),
    );
  }

  const now = new Date();
  const priceValidUntil = `${now.getFullYear()}-12-31`;

  const offerBase = {
    itemCondition: 'https://schema.org/NewCondition',
    priceValidUntil,
    hasMerchantReturnPolicy: merchantReturnPolicy(origin),
    shippingDetails: shippingDetails(origin),
    seller: {'@id': `${origin}/#organization`},
  };

  const variants = product.variants?.nodes || [];
  if (variants.length > 1) {
    const prices = variants
      .map((/** @type {any} */ v) => parseFloat(v.price?.amount))
      .filter((/** @type {number} */ p) => Number.isFinite(p));
    if (prices.length) {
      schema.offers = {
        '@type': 'AggregateOffer',
        priceCurrency: variant?.price?.currencyCode || 'CAD',
        lowPrice: Math.min(...prices).toFixed(2),
        highPrice: Math.max(...prices).toFixed(2),
        offerCount: variants.length,
        availability: product.availableForSale !== false
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url,
        ...offerBase,
      };
    }
  } else if (variant?.price) {
    schema.offers = {
      '@type': 'Offer',
      priceCurrency: variant.price.currencyCode || 'CAD',
      price: variant.price.amount,
      availability: variant.availableForSale !== false
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url,
      ...offerBase,
    };
  }

  return schema;
}

/**
 * CollectionPage JSON-LD with ItemList of products.
 * @param {{
 *   collection: Record<string, any>;
 *   url: string;
 *   products?: Array<Record<string, any>>;
 *   request?: Request;
 * }} opts
 */
export function collectionJsonLd({collection, url, products, request}) {
  const origin = originFor(request);
  const items = (products || collection.products?.nodes || []).map(
    (/** @type {any} */ p, /** @type {number} */ i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${origin}/products/${p.handle}`,
    }),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: collection.title,
    description: collection.description || undefined,
    url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items,
    },
  };
}

/**
 * Article / BlogPosting JSON-LD.
 * Publisher references the operator Organization node by @id.
 * @param {{
 *   title: string;
 *   description?: string;
 *   image?: string | string[];
 *   datePublished?: string;
 *   dateModified?: string;
 *   authorName?: string;
 *   keywords?: string[];
 *   inLanguage?: string;
 *   url: string;
 *   request?: Request;
 * }} opts
 */
export function articleJsonLd({
  title,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  keywords,
  inLanguage,
  url,
  request,
}) {
  const origin = originFor(request);
  // `authorName` is the publishing brand, not a natural person — model it as an
  // Organization so the author entity matches the site operator.
  const isBrandAuthor =
    !authorName || /mavala/i.test(authorName) || /vanir/i.test(authorName);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description || undefined,
    image: image || undefined,
    datePublished: datePublished || undefined,
    dateModified: dateModified || datePublished || undefined,
    author: isBrandAuthor
      ? {'@type': 'Organization', '@id': `${origin}/#organization`}
      : {'@type': 'Person', name: authorName},
    publisher: {'@id': `${origin}/#organization`},
    inLanguage: inLanguage || undefined,
    keywords: keywords && keywords.length ? keywords.join(', ') : undefined,
    isAccessibleForFree: true,
    mainEntityOfPage: {'@type': 'WebPage', '@id': url},
  };
}

/**
 * FAQPage JSON-LD.
 *
 * When `lang` is `'fr'` the function reads `question_fr` / `answer_fr` fields and
 * skips any entry that doesn't have both. This feeds Google AI Overviews and
 * assistant answers in French (biggest AEO lever per §5 of the SEO pack).
 *
 * @param {Array<{question: string; answer: string; question_fr?: string; answer_fr?: string}>} qas
 * @param {'en' | 'fr'} [lang]
 */
export function faqJsonLd(qas, lang = 'en') {
  if (!qas || !qas.length) return null;
  const isFr = lang === 'fr';
  const filtered = isFr
    ? qas.filter((qa) => qa.question_fr && qa.answer_fr)
    : qas.filter((qa) => qa.question && qa.answer);
  if (!filtered.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: isFr ? 'fr-CA' : 'en-CA',
    mainEntity: filtered.map((qa) => ({
      '@type': 'Question',
      name: isFr ? qa.question_fr : qa.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isFr ? qa.answer_fr : qa.answer,
      },
    })),
  };
}

/**
 * HowTo JSON-LD.
 *
 * Built for /stop-nail-biting-plan, where a dated multi-step protocol is
 * literally what the page is. Almost nobody in this category emits HowTo, so
 * it is one of the few structured-data slots that is not already contested.
 *
 * Pass `steps` straight from the same array the page renders — if the schema
 * and the visible list are built from different sources they will drift, and a
 * HowTo that does not match the page is worse than no HowTo at all.
 *
 * `totalTime` takes an ISO 8601 duration (e.g. 'P33D').
 *
 * @param {{
 *   name: string;
 *   description?: string;
 *   url: string;
 *   image?: string | null;
 *   totalTime?: string;
 *   supply?: string[];
 *   tool?: string[];
 *   steps: Array<{name: string; text: string; url?: string}>;
 *   lang?: 'en' | 'fr';
 * }} args
 */
export function howToJsonLd({
  name,
  description,
  url,
  image,
  totalTime,
  supply = [],
  tool = [],
  steps,
  lang = 'en',
}) {
  if (!steps || !steps.length) return null;
  const node = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    url,
    inLanguage: lang === 'fr' ? 'fr-CA' : 'en-CA',
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
      ...(s.url ? {url: s.url} : {}),
    })),
  };
  if (description) node.description = description;
  if (totalTime) node.totalTime = totalTime;
  if (image) node.image = image;
  if (supply.length) {
    node.supply = supply.map((s) => ({'@type': 'HowToSupply', name: s}));
  }
  if (tool.length) {
    node.tool = tool.map((s) => ({'@type': 'HowToTool', name: s}));
  }
  return node;
}
