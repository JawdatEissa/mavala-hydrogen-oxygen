import {useLoaderData} from 'react-router';
import {useState} from 'react';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
  Money,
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
      return {product: null, scrapedProduct: scraped};
    }
    throw new Response(null, {status: 404});
  }

  redirectIfHandleIsLocalized(request, {handle, data: product});

  return {
    product,
    scrapedProduct: null,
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

  const {title, descriptionHtml, description} = product;
  const [activeTab, setActiveTab] = useState('details');

  const productImages = product.images?.edges?.map((e) => e.node) ?? [];

  return (
    <div className="product-page">
      {/* LEFT COLUMN: Gallery + Tabs */}
      <div className="product-content-scrollable">
        <ProductImage image={selectedVariant?.image} images={productImages} />

        {/* Horizontal tabs – desktop (below gallery) */}
        <div className="hidden lg:block mt-8">
          <ProductTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            descriptionHtml={descriptionHtml}
            description={description}
          />
        </div>
      </div>

      {/* RIGHT COLUMN: Product info (sticky) */}
      <div className="product-info-sticky lg:pl-6 pr-4 lg:pr-8 pt-4 lg:pt-0">
        {/* Title */}
        <h1 className="product-page-title mb-2">{title}</h1>

        {/* Volume / meta from variant title */}
        {selectedVariant?.title &&
          selectedVariant.title !== 'Default Title' && (
            <p className="product-page-volume mb-6">{selectedVariant.title}</p>
          )}

        {/* Description excerpt */}
        {description && (
          <div className="product-page-description mb-8 max-w-[53ch]">
            <p className="mb-0">
              {description.length > 200
                ? description.slice(0, 200) + '…'
                : description}
            </p>
          </div>
        )}

        {/* Feature bullets */}
        <FeatureBullets />

        {/* Divider */}
        <hr className="border-t border-gray-200 mb-6" />

        {/* Price */}
        <div className="mb-4">
          <ProductPrice
            price={selectedVariant?.price}
            compareAtPrice={selectedVariant?.compareAtPrice}
          />
        </div>

        {/* Variant options + Quantity + ATC */}
        <ProductForm
          productOptions={productOptions}
          selectedVariant={selectedVariant}
        />

        {/* Share */}
        <ShareButton />
      </div>

      {/* Mobile tabs (shown after product info) */}
      <div className="lg:hidden mt-8 col-span-full">
        <ProductTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          descriptionHtml={descriptionHtml}
          description={description}
        />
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

function FeatureBullets() {
  const features = ['Vegan formula', 'Long-lasting hold and shine'];
  return (
    <div className="mb-8 space-y-4">
      {features.map((f) => (
        <div key={f} className="flex items-start">
          <span className="w-[5px] h-[18px] flex-shrink-0 mt-1 mr-2 bg-black rounded-full" />
          <span className="product-page-feature">{f}</span>
        </div>
      ))}
    </div>
  );
}

function ShareButton() {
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
      className="font-['Archivo'] text-[#5c666f] hover:text-[#9e1b32] flex items-center gap-2 uppercase tracking-wider text-sm transition-colors"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
        />
      </svg>
      Share
    </button>
  );
}

/**
 * @param {{activeTab: string; setActiveTab: (t: string) => void; descriptionHtml: string; description?: string}} props
 */
function ProductTabs({activeTab, setActiveTab, descriptionHtml, description}) {
  return (
    <div>
      {/* Tab headers */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('details')}
          className={`font-['Archivo'] text-sm uppercase tracking-wider px-4 pb-3 transition-colors ${
            activeTab === 'details'
              ? 'text-black border-b-2 border-black font-medium'
              : 'text-[#5c666f] hover:text-black'
          }`}
        >
          Product details
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ingredients')}
          className={`font-['Archivo'] text-sm uppercase tracking-wider px-4 pb-3 transition-colors ${
            activeTab === 'ingredients'
              ? 'text-black border-b-2 border-black font-medium'
              : 'text-[#5c666f] hover:text-black'
          }`}
        >
          Ingredients
        </button>
      </div>

      {/* Tab content */}
      <div className="min-h-[100px]">
        {activeTab === 'details' && descriptionHtml ? (
          <div
            className="product-page-accordion-text prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{__html: descriptionHtml}}
          />
        ) : activeTab === 'details' && description ? (
          <p className="product-page-accordion-text whitespace-pre-line">
            {description}
          </p>
        ) : activeTab === 'details' ? (
          <p className="product-page-accordion-text text-gray-500 italic">
            No product details available.
          </p>
        ) : null}

        {activeTab === 'ingredients' && (
          <p className="product-page-accordion-text text-gray-500 italic">
            See packaging for full ingredients list.
          </p>
        )}
      </div>
    </div>
  );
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
  const [activeTab, setActiveTab] = useState('details');

  const galleryImages = images
    .filter((src) => typeof src === 'string' && src)
    .slice(0, 6)
    .map((src, i) => ({url: src, altText: `${title} - ${i + 1}`}));

  return (
    <div className="product-page">
      {/* LEFT COLUMN: Gallery + Tabs */}
      <div className="product-content-scrollable">
        <ProductImage
          image={
            galleryImages[0]
              ? {
                  url: galleryImages[0].url,
                  altText: galleryImages[0].altText,
                }
              : null
          }
          images={galleryImages.slice(1)}
        />

        <div className="hidden lg:block mt-8">
          <ProductTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            descriptionHtml=""
            description={mainDescription}
          />
        </div>
      </div>

      {/* RIGHT COLUMN: Product info */}
      <div className="product-info-sticky lg:pl-6 pr-4 lg:pr-8 pt-4 lg:pt-0">
        <h1 className="product-page-title mb-2">{title}</h1>

        {tagline && <p className="product-page-volume mb-6">{tagline}</p>}

        {mainDescription && (
          <div className="product-page-description mb-8 max-w-[53ch]">
            <p className="mb-0">
              {mainDescription.length > 200
                ? mainDescription.slice(0, 200) + '…'
                : mainDescription}
            </p>
          </div>
        )}

        <FeatureBullets />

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

      {/* Mobile tabs */}
      <div className="lg:hidden mt-8 col-span-full">
        <ProductTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          descriptionHtml=""
          description={mainDescription}
        />
      </div>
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
