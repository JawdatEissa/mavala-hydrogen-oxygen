import {redirect, useLoaderData} from 'react-router';
import {getPaginationVariables, Analytics} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {ProductItem} from '~/components/ProductItem';
import {Breadcrumbs} from '~/components/Breadcrumbs';
import {
  originFor,
  titleTemplate as seoTitleTemplate,
  stripHtml as seoStripHtml,
  buildMeta as seoBuildMeta,
  collectionJsonLd as seoCollectionJsonLd,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
} from '~/lib/seo';

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const collection = data?.collection;
  if (!collection) return [{title: 'Collection | MAVALA Switzerland'}];

  const origin = data?.seoOrigin || 'https://mavala.ca';
  const seoTitle = collection.seo?.title || collection.title;
  const title = seoTitleTemplate(seoTitle);
  const desc = seoStripHtml(collection.seo?.description || collection.description || '', 155) ||
    `Shop ${collection.title} from MAVALA Switzerland: Swiss-made nail, hand and eye care.`;
  const url = `${origin}/collections/${collection.handle}`;

  return [
    ...seoBuildMeta({title, description: desc, url}),
    {'script:ld+json': seoCollectionJsonLd({collection, url})},
    {'script:ld+json': seoBreadcrumbJsonLd([
      {name: 'Home', url: '/'},
      {name: collection.title, url: `/collections/${collection.handle}`},
    ])},
  ];
};

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader(args) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData, seoOrigin: originFor(args.request)};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 * @param {Route.LoaderArgs}
 */
async function loadCriticalData({context, params, request}) {
  const {handle} = params;
  const {storefront} = context;
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 8,
  });

  if (!handle) {
    throw redirect('/collections');
  }

  // Sparkly collection was removed; keep old links working.
  if (String(handle).toLowerCase() === 'sparkly-shades') {
    throw redirect('/color', 302);
  }

  const [{collection}] = await Promise.all([
    storefront.query(COLLECTION_QUERY, {
      variables: {handle, ...paginationVariables},
      // Add other queries here, so that they are loaded in parallel
    }),
  ]);

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {
      status: 404,
    });
  }

  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: collection});

  return {
    collection,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 * @param {Route.LoaderArgs}
 */
function loadDeferredData() {
  return {};
}

export default function Collection() {
  /** @type {LoaderReturnData} */
  const {collection} = useLoaderData();
  const productCount = collection.products?.nodes?.length ?? 0;

  return (
    <div className="min-h-screen bg-white">
      <Breadcrumbs items={[
        {name: 'Home', url: '/'},
        {name: collection.title, url: `/collections/${collection.handle}`},
      ]} />
      <div className="bg-gray-50 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-['Archivo'] font-bold tracking-[0.15em] uppercase text-gray-900">
            {collection.title}
          </h1>
          {collection.description && (
            <p className="text-gray-600 mt-2 font-['Archivo']">
              {collection.description}
            </p>
          )}
          <p className="text-gray-600 mt-2 font-['Archivo']">
            {productCount} {productCount === 1 ? 'product' : 'products'}
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container mx-auto px-4 py-12">
        <PaginatedResourceSection
          connection={collection.products}
          resourcesClassName="products-grid"
        >
          {({node: product, index}) => (
            <ProductItem
              key={product.id}
              product={product}
              loading={index < 8 ? 'eager' : undefined}
            />
          )}
        </PaginatedResourceSection>
      </div>
      <Analytics.CollectionView
        data={{
          collection: {
            id: collection.id,
            handle: collection.handle,
          },
        }}
      />
    </div>
  );
}

const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
    id
    handle
    title
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
  }
`;

// NOTE: https://shopify.dev/docs/api/storefront/2022-04/objects/collection
const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  query Collection(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      seo {
        title
        description
      }
      products(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor
      ) {
        nodes {
          ...ProductItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
`;

/** @typedef {import('./+types/collections.$handle').Route} Route */
/** @typedef {import('storefrontapi.generated').ProductItemFragment} ProductItemFragment */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
