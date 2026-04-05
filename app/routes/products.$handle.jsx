import {useLoaderData} from 'react-router';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {getScrapedProductByHandle} from '~/lib/scraped-products.server';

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
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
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
    // Add other queries here, so that they are loaded in parallel
  ]);

  if (!product?.id) {
    const scraped = await getScrapedProductByHandle(handle, request);
    if (scraped) {
      return {product: null, scrapedProduct: scraped};
    }
    throw new Response(null, {status: 404});
  }

  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: product});

  return {
    product,
    scrapedProduct: null,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 * @param {Route.LoaderArgs}
 */
function loadDeferredData() {
  // Put any API calls that is not critical to be available on first page render
  // For example: product reviews, product recommendations, social feeds.

  return {};
}

/**
 * @param {{product: Record<string, unknown>}} props
 */
function ScrapedProductFallback({product}) {
  const title = String(product.title ?? '');
  const priceFrom = String(product.price_from ?? product.price ?? '');
  const tagline = product.tagline ? String(product.tagline) : '';
  const mainDescription = product.main_description
    ? String(product.main_description)
    : '';
  const images = Array.isArray(product.images) ? product.images : [];

  return (
    <div className="product">
      <div className="product-scraped-gallery">
        {images.slice(0, 6).map((src, i) => (
          <img
            key={typeof src === 'string' ? src : `img-${i}`}
            src={typeof src === 'string' ? src : ''}
            alt=""
            width={400}
            height={400}
            loading={i === 0 ? 'eager' : 'lazy'}
            style={{maxWidth: '100%', height: 'auto', display: 'block'}}
          />
        ))}
      </div>
      <div className="product-main">
        <h1>{title}</h1>
        {priceFrom ? <p className="product-price-from">{priceFrom}</p> : null}
        {tagline ? <p>{tagline}</p> : null}
        <p className="product-scraped-note">
          This product is shown from the archived catalog. When the same handle exists
          in Shopify, the live product and checkout options appear here automatically.
        </p>
        {mainDescription ? (
          <>
            <p>
              <strong>Description</strong>
            </p>
            <p style={{whiteSpace: 'pre-wrap'}}>{mainDescription}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default function Product() {
  /** @type {LoaderReturnData} */
  const data = useLoaderData();
  if (data.scrapedProduct) {
    return <ScrapedProductFallback product={data.scrapedProduct} />;
  }
  return <ShopifyProductView product={data.product} />;
}

/**
 * @param {{product: NonNullable<LoaderReturnData['product']>}} props
 */
function ShopifyProductView({product}) {
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;

  return (
    <div className="product">
      <ProductImage image={selectedVariant?.image} />
      <div className="product-main">
        <h1>{title}</h1>
        <ProductPrice
          price={selectedVariant?.price}
          compareAtPrice={selectedVariant?.compareAtPrice}
        />
        <br />
        <ProductForm
          productOptions={productOptions}
          selectedVariant={selectedVariant}
        />
        <br />
        <br />
        <p>
          <strong>Description</strong>
        </p>
        <br />
        <div dangerouslySetInnerHTML={{__html: descriptionHtml}} />
        <br />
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
