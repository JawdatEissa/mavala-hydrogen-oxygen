import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Link, useLoaderData, useLocation, useSearchParams} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {getEmptyPredictiveSearchResult} from '~/lib/search';
import {getAllScrapedProducts} from '~/lib/scraped-products.server';
import {SHADE_NAMES_BY_SLUG} from '~/lib/search-shade-names';
import {ProductCard} from '~/components/ProductCard';
import {
  isProductListingOutOfStock,
  sortProductsInStockFirst,
} from '~/lib/listing-merch';

const MAX_QUERY_LEN = 200;

const EMPTY_PRODUCTS = [];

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
 * @param {object[]} products
 * @param {string} rawQuery
 */
function filterProductsByQuery(products, rawQuery) {
  if (!String(rawQuery || '').trim()) {
    return [];
  }

  const query = String(rawQuery).toLowerCase().trim();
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
}

/**
 * Search page only: drop listing-unavailable products (hidden Mini Color families, merch
 * list, `out_of_stock` in catalog JSON). When those inputs change, matches show again
 * without extra wiring — same predicate as `ProductCard` / `/color`.
 *
 * @param {object[]} products
 * @param {string} rawQuery
 */
function filterSearchResultsByQuery(products, rawQuery) {
  return filterProductsByQuery(products, rawQuery).filter(
    (p) => !isProductListingOutOfStock(p),
  );
}

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Search | MAVALA Switzerland'},
    {name: 'description', content: 'Search for MAVALA Switzerland products: nail care, hand care, eye care and more.'},
    {name: 'robots', content: 'noindex, nofollow'},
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

  const initialQuery = (url.searchParams.get('q') ?? '').slice(0, MAX_QUERY_LEN);
  const products = getAllScrapedProducts(request);
  return {type: 'page', products, initialQuery};
}

/**
 * Renders the /search route (Remix `search.tsx` layout + behaviour).
 */
export default function SearchPage() {
  /** @type {LoaderReturnData} */
  const data = useLoaderData();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef(null);
  const didAutoFocusRef = useRef(false);
  const isPredictive = data.type === 'predictive';
  const products = isPredictive ? EMPTY_PRODUCTS : data.products;
  const initialQuery = isPredictive ? '' : data.initialQuery;
  const qParam = searchParams.get('q');
  const committedQuery =
    qParam !== null ? qParam : String(initialQuery || '');

  const [draft, setDraft] = useState(committedQuery);

  useEffect(() => {
    setDraft(committedQuery);
  }, [committedQuery]);

  useLayoutEffect(() => {
    if (didAutoFocusRef.current || !location.state?.focusSearch) return;
    didAutoFocusRef.current = true;

    const input = inputRef.current;
    if (input) {
      input.focus({preventScroll: true});
    }

    document.getElementById('mobile-search-bridge')?.blur();
  }, [location.state?.focusSearch]);

  const searchResults = useMemo(
    () => sortProductsInStockFirst(filterSearchResultsByQuery(products, draft)),
    [draft, products],
  );

  const committedSearchResults = useMemo(
    () =>
      sortProductsInStockFirst(
        filterSearchResultsByQuery(products, committedQuery),
      ),
    [committedQuery, products],
  );

  const commitParamsOpts = {
    // replace: avoid stacking a new history entry on every committed search; Back leaves /search for the previous route
    replace: true,
    preventScrollReset: true,
  };

  if (isPredictive) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 py-6 lg:px-8 lg:py-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center gap-4 lg:gap-12 mb-8 lg:mb-16">
            <div className="flex-shrink-0 max-lg:sr-only">
              <h1 className="font-['Archivo'] text-[32px] lg:text-[40px] font-semibold uppercase tracking-[1px] text-[#A71830]">
                SEARCH
              </h1>
            </div>

            <div className="flex-grow w-full lg:w-auto">
              <form
                role="search"
                className="relative"
                onSubmit={(e) => {
                  e.preventDefault();
                  const next = draft.trim().slice(0, MAX_QUERY_LEN);
                  setSearchParams(
                    next ? {q: next} : {},
                    commitParamsOpts,
                  );
                }}
              >
                <label htmlFor="mavala-search-input" className="sr-only">
                  Search products
                </label>
                <input
                  ref={inputRef}
                  id="mavala-search-input"
                  name="q"
                  type="search"
                  inputMode="search"
                  enterKeyHint="search"
                  placeholder="Search"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  autoComplete="off"
                  maxLength={MAX_QUERY_LEN}
                  className={`w-full border border-gray-300 px-4 py-3 font-['Archivo'] text-[16px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#A71830] focus:ring-1 focus:ring-[#A71830] transition-all ${
                    draft ? 'pr-24' : 'pr-14'
                  }`}
                />
                <div className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-0.5">
                  {draft ? (
                    <button
                      type="button"
                      aria-label="Clear search"
                      className="cursor-pointer rounded p-1.5 font-['Archivo'] text-[20px] leading-none text-gray-400 hover:text-gray-700"
                      onClick={() => {
                        setDraft('');
                        setSearchParams({}, commitParamsOpts);
                      }}
                    >
                      ×
                    </button>
                  ) : null}
                  <button
                    type="submit"
                    aria-label="Search"
                    className="cursor-pointer rounded p-1.5 text-gray-400 transition-colors hover:text-[#A71830] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A71830] focus-visible:ring-offset-1"
                  >
                    <svg
                      className="h-5 w-5"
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
                  </button>
                </div>
              </form>
            </div>
          </div>

          {draft.trim() ? (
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
                    We couldn&apos;t find any products matching &quot;
                    {draft.trim()}&quot;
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
                prefetch="intent"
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
                prefetch="intent"
              >
                Where to buy
              </Link>
            </div>
          </div>
        </div>
      </div>
      {committedQuery.trim() ? (
        <Analytics.SearchView
          data={{
            searchTerm: committedQuery.trim(),
            searchResults: committedSearchResults.map((product) => ({
              id: product.id || product.slug,
              handle: product.slug,
              title: product.title || extractTitleFromSlug(product.slug),
            })),
          }}
        />
      ) : null}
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
