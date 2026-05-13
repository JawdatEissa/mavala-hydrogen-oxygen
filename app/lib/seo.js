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

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

export const PROD_ORIGIN = 'https://mavala.ca';

/** @type {import('./seo-types').SiteConfig} */
export const SITE = {
  brand: 'MAVALA Switzerland',
  operatorLegalName: 'Vanir Merchants Incorporated',
  operatorDisplayName: 'MAVALA Canada',
  titleSuffix: ' | MAVALA Switzerland',
  homeTitleFull:
    'MAVALA Switzerland Canada | Swiss Nail, Hand & Eye Care Since 1959',
  defaultDescription:
    'Shop MAVALA in Canada: Swiss-made nail care, hand care and eye care from an independent Geneva laboratory, founded in 1959. Free shipping over $75.',
  defaultOgImage: null,
  twitterHandle: null,
  socials: [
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
 * @param {{
 *   title: string;
 *   description?: string;
 *   url: string;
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
  ogImage,
  ogType = 'website',
  noIndex = false,
}) {
  /** @type {Array<Record<string, unknown>>} */
  const tags = [
    {title},
    {tagName: 'link', rel: 'canonical', href: url},
    {property: 'og:title', content: title},
    {property: 'og:url', content: url},
    {property: 'og:type', content: ogType},
    {property: 'og:locale', content: 'en_CA'},
    {property: 'og:site_name', content: SITE.brand},
    {name: 'twitter:card', content: ogImage ? 'summary_large_image' : 'summary'},
    {name: 'twitter:title', content: title},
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
    areaServed: {
      '@type': 'Country',
      name: 'Canada',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.operatorPhone,
      email: SITE.operatorEmail,
      contactType: 'customer service',
      areaServed: 'CA',
      availableLanguage: ['English', 'French'],
    },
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
    returnFees: 'https://schema.org/ReturnShippingFees',
    returnPolicySeasonalOverride: undefined,
    url: `${origin}/terms-and-conditions`,
  };
}

/**
 * @param {string} origin
 */
function shippingDetails(origin) {
  return [
    {
      '@type': 'OfferShippingDetails',
      shippingDestination: {
        '@type': 'DefinedRegion',
        addressCountry: 'CA',
      },
      shippingRate: {
        '@type': 'MonetaryAmount',
        value: '0',
        currency: 'CAD',
      },
      shippingLabel: 'Free shipping on orders over $75',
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
    },
  ];
}

/**
 * Product JSON-LD. Brand references the root Brand node by @id.
 * @param {{
 *   product: Record<string, any>;
 *   url: string;
 *   request?: Request;
 *   category?: string;
 * }} opts
 */
export function productJsonLd({product, url, request, category}) {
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
    description: stripHtml(product.descriptionHtml || product.description || '', 500),
    image: images,
    url,
    brand: {'@id': `${origin}/#brand`},
  };

  if (category) schema.category = category;
  if (variant?.sku) schema.sku = variant.sku;
  if (variant?.barcode) schema.gtin13 = variant.barcode;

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
  url,
  request,
}) {
  const origin = originFor(request);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description || undefined,
    image: image || undefined,
    datePublished: datePublished || undefined,
    dateModified: dateModified || datePublished || undefined,
    author: authorName
      ? {'@type': 'Person', name: authorName}
      : {'@type': 'Organization', '@id': `${origin}/#organization`},
    publisher: {'@id': `${origin}/#organization`},
    mainEntityOfPage: url,
  };
}

/**
 * FAQPage JSON-LD.
 * @param {Array<{question: string; answer: string}>} qas
 */
export function faqJsonLd(qas) {
  if (!qas || !qas.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qas.map((qa) => ({
      '@type': 'Question',
      name: qa.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: qa.answer,
      },
    })),
  };
}
