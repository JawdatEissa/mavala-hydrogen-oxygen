import {getScrapedProductByHandle} from '~/lib/scraped-products.server';
import {variantPricesForBestsellerCard} from '~/lib/bestseller-pricing';

const HOME_BESTSELLER_PRODUCT_QUERY = `#graphql
  query HomeBestsellerProduct(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      handle
      variants(first: 100) {
        nodes {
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
      }
    }
  }
`;

/**
 * Same rule as default PDP: cheapest **available** variant, else cheapest of any.
 * @param {Array<{ availableForSale?: boolean; price?: { amount: string } }> | null | undefined} nodes
 */
export function pickCheapestVariantForListing(nodes) {
  if (!Array.isArray(nodes) || !nodes.length) return null;
  const available = nodes.filter((v) => v?.availableForSale);
  const pool = available.length ? available : nodes;
  let best = null;
  let min = Infinity;
  for (const v of pool) {
    const a = parseFloat(v?.price?.amount);
    if (Number.isFinite(a) && a < min) {
      min = a;
      best = v;
    }
  }
  return best;
}

/**
 * Static image / layout for the homepage carousel. Prices come from the loader.
 * Order is preserved in the UI.
 */
export const HOME_BESTSELLER_STATIC = [
  {
    handle: 'mavala-stop',
    to: '/products/mavala-stop',
    imageSrc: '/bestseller-stop.png',
    imageAlt:
      'Mavala Stop bitter nail polish to stop nail biting and thumb sucking',
    name: 'Mavala Stop',
    category: 'Nail care',
    meta: '10ml',
    imageClassName:
      '!max-w-full !max-h-full !scale-[1.13] md:!scale-[1.35] group-hover:!scale-[1.21] md:group-hover:!scale-[1.44]',
  },
  {
    handle: 'mavala-scientifique-k',
    to: '/products/mavala-scientifique-k',
    imageSrc: '/bestseller-k-plus.png',
    imageAlt:
      'Scientifique K+ Swiss nail hardener for weak and peeling nails',
    name: 'Scientifique K+ Nail Hardener',
    category: 'Nail care',
    meta: '5ml',
    imageClassName:
      '!max-w-full !max-h-full !scale-[1.12] md:!scale-[1.18] group-hover:!scale-[1.22] md:group-hover:!scale-[1.28]',
  },
  {
    handle: 'nailactan-1',
    to: '/products/nailactan-1',
    imageSrc: '/bestseller-nailactan.png',
    imageAlt:
      'Nailactan nutritive nail cream for damaged nails and dry cuticles',
    name: 'Nailactan Nutritive Nail Cream',
    category: 'Nail care',
    meta: '15ml',
    imageClassName:
      '!max-w-full !max-h-full !scale-[1.20] md:!scale-[1.33] group-hover:!scale-[1.29] md:group-hover:!scale-[1.43]',
  },
  {
    handle: 'double-lash',
    to: '/products/double-lash',
    imageSrc: '/bestseller-double-lash.png',
    imageAlt:
      'Mavala Double Lash prostaglandin-free eyelash growth serum',
    name: 'Double Lash Eyelash Serum',
    category: 'Eye care',
    meta: '10ml',
    imageClassName:
      '!scale-[1.62] md:!scale-[1.7] -translate-y-12 group-hover:!scale-[1.78] md:group-hover:!scale-[1.87]',
  },
  {
    handle: 'nail-white-crayon',
    to: '/products/nail-white-crayon',
    imageSrc: '/bestseller-nail-white-crayon.png',
    imageAlt:
      'Mavala Nail White Crayon for a natural French manicure without polish',
    name: 'Nail White Crayon',
    category: 'Makeup',
    meta: '1.6g',
    imageClassName:
      '!scale-[0.9] md:!scale-100 group-hover:!scale-[0.99] md:group-hover:!scale-110',
  },
  {
    handle: 'double-brow',
    to: '/products/double-brow',
    imageSrc: '/bestseller-double-brow.png',
    imageAlt:
      'Mavala Double-Brow prostaglandin-free eyebrow growth serum',
    name: 'Double-Brow Serum',
    category: 'Eye care',
    meta: '4.5ml',
    imageClassName:
      '!max-w-full !max-h-full !scale-[1.13] group-hover:!scale-[1.27]',
  },
];

/**
 * @param {{ storefront: { query: Function; i18n?: { country?: string; language?: string } }; request: Request }} args
 * @returns {Promise<Array<Record<string, unknown>>>}
 */
export async function loadHomeBestsellersData({storefront, request}) {
  const isFr =
    request && new URL(request.url).pathname.startsWith('/fr-ca');
  const country = storefront?.i18n?.country;
  const language = storefront?.i18n?.language;

  const results = await Promise.all(
    HOME_BESTSELLER_STATIC.map((cfg) =>
      storefront
        .query(HOME_BESTSELLER_PRODUCT_QUERY, {
          variables: {handle: cfg.handle, country, language},
        })
        .then((res) => {
          const product = res?.product ?? null;
          return {cfg, product};
        })
        .catch(() => ({cfg, product: null})),
    ),
  );

  return results.map(({cfg, product}) => {
    const nodes = product?.variants?.nodes;
    const variant = pickCheapestVariantForListing(nodes);
    let priceCurrent = '';
    let priceCompare = '';
    if (variant) {
      const p = variantPricesForBestsellerCard(variant);
      priceCurrent = p.priceCurrent;
      priceCompare = p.priceCompare;
    }
    if (!priceCurrent) {
      const scraped = getScrapedProductByHandle(cfg.handle, request);
      if (scraped) {
        const raw = scraped.price_from || scraped.price || '';
        if (String(raw).trim()) {
          priceCurrent = String(raw).trim();
        }
      }
    }
    return {
      key: cfg.handle,
      to: isFr ? `/fr-ca${cfg.to}` : cfg.to,
      imageSrc: cfg.imageSrc,
      imageAlt: cfg.imageAlt,
      name: cfg.name,
      category: cfg.category,
      priceCurrent,
      priceCompare,
      meta: cfg.meta,
      imageClassName: cfg.imageClassName,
    };
  });
}
