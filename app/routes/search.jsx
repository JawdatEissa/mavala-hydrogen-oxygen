import {useMemo, useState} from 'react';
import {Link, useLoaderData} from 'react-router';
import {getEmptyPredictiveSearchResult} from '~/lib/search';
import {getAllScrapedProducts} from '~/lib/scraped-products.server';
import {SHADE_NAMES_BY_SLUG} from '~/lib/search-shade-names';
import {ProductCard} from '~/components/ProductCard';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Search - Mavala Switzerland'},
    {name: 'description', content: 'Search for Mavala products'},
  ];
};

/**
 * Remix parity: scraped catalog + client filter; predictive branch kept for API/fetcher use.
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context}) {
  const url = new URL(request.url);
  if (url.searchParams.has('predictive')) {
    return predictiveSearch({request, context});
  }

  const initialQuery = url.searchParams.get('q') || '';
  const products = getAllScrapedProducts(request);
  return {type: 'page', products, initialQuery};
}

/**
 * @param {string} slug
 */
function extractTitleFromSlug(slug) {
  const cleanSlug = String(slug || '').replace(/^all-products_/, '');
  return cleanSlug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Renders the /search route (Remix `search.tsx` layout + behaviour).
 */
export default function SearchPage() {
  /** @type {LoaderReturnData} */
  const data = useLoaderData();

  if (data.type === 'predictive') {
    return null;
  }

  const {products, initialQuery} = data;
  const [searchQuery, setSearchQuery] = useState(initialQuery || '');

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    const query = searchQuery.toLowerCase().trim();
    const searchTerms = query.split(/\s+/);

    return products.filter((product) => {
      const displayTitle =
        product.title && product.title.length < 200
          ? product.title
          : extractTitleFromSlug(product.slug);

      const slugKey = String(product.slug || '');
      const searchableFields = [
        displayTitle || '',
        product.slug || '',
        product.main_description || '',
        product.tagline || '',
        product.key_ingredients || '',
        product.how_to_use || '',
        product.note || '',
        product.notes || '',
        product.safety_directions || '',
        ...(product.categories || []),
        ...(product.description_bullets || []),
        ...(SHADE_NAMES_BY_SLUG[slugKey] || []),
        product.slug?.includes('nail') ? 'nail care nail polish manicure' : '',
        product.slug?.includes('hand') ? 'hand care hand cream' : '',
        product.slug?.includes('foot') ? 'foot care pedicure' : '',
        product.slug?.includes('eye') ? 'eye care eye makeup' : '',
        product.slug?.includes('lip') ? 'lips lipstick lip color' : '',
        product.slug?.includes('skin') ? 'skincare skin care' : '',
        product.slug?.includes('color') || product.slug?.includes('shades')
          ? 'nail polish color'
          : '',
      ]
        .join(' ')
        .toLowerCase()
        .replace(/\s+/g, ' ');

      const haystack = ` ${searchableFields} `;
      return searchTerms.every((term) => {
        if (/^\d+$/.test(term)) {
          return haystack.includes(` ${term} `);
        }
        return haystack.includes(term);
      });
    });
  }, [searchQuery, products]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-12 mb-16">
            <div className="flex-shrink-0">
              <h1 className="font-['Archivo'] text-[32px] lg:text-[40px] font-semibold uppercase tracking-[1px] text-[#A71830]">
                SEARCH
              </h1>
            </div>

            <div className="flex-grow w-full lg:w-auto">
              <div className="relative">
                <label htmlFor="mavala-search-input" className="sr-only">
                  Search products
                </label>
                <input
                  id="mavala-search-input"
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoComplete="off"
                  className="w-full border border-gray-300 px-4 py-3 pr-12 font-['Archivo'] text-[16px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#A71830] focus:ring-1 focus:ring-[#A71830] transition-all"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {searchQuery.trim() ? (
            <>
              <div className="mb-8">
                <p className="font-['Archivo'] text-[16px] text-gray-600">
                  {searchResults.length > 0 ? (
                    <>
                      Found{' '}
                      <span className="font-semibold">{searchResults.length}</span>{' '}
                      {searchResults.length === 1 ? 'product' : 'products'}
                    </>
                  ) : (
                    <>No products found</>
                  )}
                </p>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-16">
                  {searchResults.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 mb-16">
                  <p className="font-['Archivo'] text-[16px] text-gray-600 mb-4">
                    We couldn&apos;t find any products matching &quot;{searchQuery}
                    &quot;
                  </p>
                  <p className="font-['Archivo'] text-[14px] text-gray-500">
                    Try adjusting your search terms or browse our categories
                  </p>
                </div>
              )}
            </>
          ) : null}

          <div className="border-t border-gray-200 mb-16" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="text-center lg:text-left">
              <h2 className="font-['Archivo'] text-[16px] lg:text-[18px] font-semibold uppercase tracking-[1.2px] text-gray-700 mb-4">
                INDEPENDENT SWISS LABORATORY
              </h2>
              <p className="font-['Archivo'] text-[15px] text-gray-600 mb-6">
                Family business since 1959
              </p>
              <Link
                to="/the-brand"
                className="inline-block font-['Archivo'] text-[14px] font-normal text-[#A71830] hover:text-[#8B1426] uppercase tracking-[0.8px] border-b border-[#A71830] hover:border-[#8B1426] transition-colors pb-1"
              >
                Find out more
              </Link>
            </div>

            <div className="text-center lg:text-left">
              <h2 className="font-['Archivo'] text-[16px] lg:text-[18px] font-semibold uppercase tracking-[1.2px] text-gray-700 mb-4">
                AVAILABLE NATIONALLY
              </h2>
              <p className="font-['Archivo'] text-[15px] text-gray-600 mb-6">
                Find MAVALA products online, in pharmacies and beauty salons
              </p>
              <Link
                to="/where-to-buy"
                className="inline-block font-['Archivo'] text-[14px] font-normal text-[#A71830] hover:text-[#8B1426] uppercase tracking-[0.8px] border-b border-[#A71830] hover:border-[#8B1426] transition-colors pb-1"
              >
                Where to buy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PREDICTIVE_SEARCH_ARTICLE_FRAGMENT = `#graphql
  fragment PredictiveArticle on Article {
    __typename
    id
    title
    handle
    blog {
      handle
    }
    image {
      url
      altText
      width
      height
    }
    trackingParameters
  }
`;

const PREDICTIVE_SEARCH_COLLECTION_FRAGMENT = `#graphql
  fragment PredictiveCollection on Collection {
    __typename
    id
    title
    handle
    image {
      url
      altText
      width
      height
    }
    trackingParameters
  }
`;

const PREDICTIVE_SEARCH_PAGE_FRAGMENT = `#graphql
  fragment PredictivePage on Page {
    __typename
    id
    title
    handle
    trackingParameters
  }
`;

const PREDICTIVE_SEARCH_PRODUCT_FRAGMENT = `#graphql
  fragment PredictiveProduct on Product {
    __typename
    id
    title
    handle
    trackingParameters
    selectedOrFirstAvailableVariant(
      selectedOptions: []
      ignoreUnknownOptions: true
      caseInsensitiveMatch: true
    ) {
      id
      image {
        url
        altText
        width
        height
      }
      price {
        amount
        currencyCode
      }
    }
  }
`;

const PREDICTIVE_SEARCH_QUERY_FRAGMENT = `#graphql
  fragment PredictiveQuery on SearchQuerySuggestion {
    __typename
    text
    styledText
    trackingParameters
  }
`;

const PREDICTIVE_SEARCH_QUERY = `#graphql
  query PredictiveSearch(
    $country: CountryCode
    $language: LanguageCode
    $limit: Int!
    $limitScope: PredictiveSearchLimitScope!
    $term: String!
    $types: [PredictiveSearchType!]
  ) @inContext(country: $country, language: $language) {
    predictiveSearch(
      limit: $limit
      limitScope: $limitScope
      query: $term
      types: $types
    ) {
      articles {
        ...PredictiveArticle
      }
      collections {
        ...PredictiveCollection
      }
      pages {
        ...PredictivePage
      }
      products {
        ...PredictiveProduct
      }
      queries {
        ...PredictiveQuery
      }
    }
  }
  ${PREDICTIVE_SEARCH_ARTICLE_FRAGMENT}
  ${PREDICTIVE_SEARCH_COLLECTION_FRAGMENT}
  ${PREDICTIVE_SEARCH_PAGE_FRAGMENT}
  ${PREDICTIVE_SEARCH_PRODUCT_FRAGMENT}
  ${PREDICTIVE_SEARCH_QUERY_FRAGMENT}
`;

/**
 * @param {Pick<Route.LoaderArgs, 'request' | 'context'>}
 */
async function predictiveSearch({request, context}) {
  const {storefront} = context;
  const url = new URL(request.url);
  const term = String(url.searchParams.get('q') || '').trim();
  const limit = Number(url.searchParams.get('limit') || 10);
  const type = 'predictive';

  if (!term) return {type, term, result: getEmptyPredictiveSearchResult()};

  const {predictiveSearch: items, errors} = await storefront.query(
    PREDICTIVE_SEARCH_QUERY,
    {
      variables: {
        limit,
        limitScope: 'EACH',
        term,
      },
    },
  );

  if (errors) {
    throw new Error(
      `Shopify API errors: ${errors.map(({message}) => message).join(', ')}`,
    );
  }

  if (!items) {
    throw new Error('No predictive search data returned from Shopify API');
  }

  const total = Object.values(items).reduce(
    (acc, item) => acc + item.length,
    0,
  );

  return {type, term, result: {items, total}};
}

/** @typedef {import('./+types/search').Route} Route */
/** @typedef {import('~/lib/search').PredictiveSearchReturn} PredictiveSearchReturn */
/** @typedef {import('storefrontapi.generated').PredictiveSearchQuery} PredictiveSearchQuery */
/**
 * @typedef {{
 *   type: 'page';
 *   products: object[];
 *   initialQuery: string;
 * } | PredictiveSearchReturn} LoaderReturnData
 */
