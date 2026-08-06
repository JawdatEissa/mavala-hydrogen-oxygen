import {Link, useLoaderData} from 'react-router';
import faceConcernsData from '~/data/face-concerns.json';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';
import {isProductListingOutOfStock} from '~/lib/listing-merch';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({params, request}) {
  const slug = params.slug;
  const concernData = faceConcernsData.find((c) => c.slug === slug);
  if (!concernData) {
    throw new Response('Face concern not found', {status: 404});
  }

  const products = [];
  for (const p of concernData.products || []) {
    const productSlug = p.product_slug;
    const scraped = await findScrapedProductFlexible(productSlug, request);
    if (scraped) {
      products.push({...scraped, slug: productSlug});
    } else {
      products.push({
        url: `/products/${productSlug}`,
        slug: productSlug,
        title: p.name,
        price: '',
        images: p.src ? [p.src] : [],
        local_images: p.src ? [p.src] : [],
      });
    }
  }

  return {
    concern: {
      ...concernData,
      products,
    },
  };
}

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  return [
    {
      title: `${data?.concern.title || 'Face Concern'} | Mavala Switzerland`,
    },
    {
      name: 'description',
      content:
        data?.concern.concern ||
        'Expert skincare advice from Mavala Switzerland',
    },
  ];
};

export default function FaceConcernPage() {
  const {concern} = useLoaderData();
  const solutionParagraphs =
    typeof concern.solution === 'string'
      ? concern.solution.split('\n\n').filter(Boolean)
      : [];

  return (
    <div className="min-h-screen bg-white">
      <div className="py-8 px-4 md:px-8">
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="w-[200px] h-[200px] rounded-full overflow-hidden">
              <img
                src={`/face-concerns/${concern.slug}.jpg`}
                alt={concern.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="font-['Archivo'] text-[28px] md:text-[36px] font-bold text-[#ae1932] uppercase tracking-[1px] mb-12">
            {concern.title}
          </h1>
        </div>
      </div>

      <div className="py-8 px-4 md:px-8 bg-white">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-800 uppercase mb-4">
            Concern
          </h2>
          <p className="font-['Archivo'] text-[14px] md:text-[15px] text-gray-700 leading-relaxed">
            {concern.concern}
          </p>
        </div>
      </div>

      <div className="py-8 px-4 md:px-8 bg-white">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-800 uppercase mb-6">
            Solution
          </h2>

          <div className="font-['Archivo'] text-[14px] md:text-[15px] text-gray-700 leading-relaxed space-y-4 mb-12">
            {solutionParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {concern.products && concern.products.length > 0 ? (
            <div className="mt-12">
              <h3 className="font-['Archivo'] text-[16px] md:text-[18px] font-semibold text-gray-800 uppercase mb-8">
                Recommended Products
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {concern.products.map((product) => {
                  const img =
                    (Array.isArray(product.local_images) &&
                      product.local_images[0]) ||
                    (Array.isArray(product.images) && product.images[0]) ||
                    '';
                  const rawTitle =
                    (typeof product.title === 'string' && product.title) ||
                    product.slug ||
                    'Product';
                  const title = formatPdpTitle(rawTitle);
                  const category =
                    Array.isArray(product.categories) &&
                    product.categories.length > 0
                      ? String(product.categories[0])
                      : '';
                  const displayPrice =
                    (product.price_from && product.price_from.trim()) ||
                    (product.price &&
                      product.price.length < 20 &&
                      product.price) ||
                    '';
                  const meta = getListingMeta(product);
                  // Same rule as /color and /search: merch-forced OOS list or
                  // `out_of_stock` in the catalog JSON.
                  const outOfStock = isProductListingOutOfStock(product);
                  return (
                    <BestsellerCard
                      key={product.slug}
                      layout="grid"
                      to={`/products/${product.slug}`}
                      imageSrc={img}
                      imageAlt={title}
                      name={title}
                      category={category}
                      priceCurrent={displayPrice}
                      meta={meta}
                      badgeText=""
                      showQuickAdd={false}
                      outOfStock={outOfStock}
                    />
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex justify-center py-12 px-4 md:px-8">
        <Link
          to="/face-concerns"
          className="inline-block px-8 py-3 border border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
        >
          ← BACK TO ALL CONCERNS
        </Link>
      </div>

      <MavalaCares />
    </div>
  );
}

/** @typedef {import('./+types/face-concern.$slug').Route} Route */
