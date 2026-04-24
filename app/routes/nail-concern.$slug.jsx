import {Link, useLoaderData} from 'react-router';
import nailConcernsData from '~/data/nail-concerns.json';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({params, request}) {
  const slug = params.slug;
  const concernData = nailConcernsData.find((c) => c.slug === slug);
  if (!concernData) {
    throw new Response('Nail concern not found', {status: 404});
  }

  const products = [];
  for (const p of concernData.products || []) {
    const productSlug = p.product_slug;
    const scraped = await findScrapedProductFlexible(productSlug, request);
    if (scraped) {
      products.push({...scraped, slug: productSlug});
    } else {
      products.push({
        url: p.product_url || `/products/${productSlug}`,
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
  if (!data) {
    return [{title: 'Nail Concern Not Found'}];
  }
  return [
    {title: `${data.concern.name} | Mavala Switzerland`},
    {
      name: 'description',
      content:
        data.concern.concern ||
        'Learn about this nail concern and find the right products.',
    },
  ];
};

export default function NailConcernPage() {
  const {concern} = useLoaderData();

  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-[1000px] mx-auto">
          {concern.main_image ? (
            <div className="flex justify-center mb-8">
              <img
                src={concern.main_image.src}
                alt={concern.main_image.alt}
                className="max-w-[200px] object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : null}

          <h1 className="font-['Archivo'] text-[28px] md:text-[36px] font-bold text-[#ae1932] uppercase text-center tracking-[1px] mb-12">
            {concern.name}
          </h1>

          <div className="mb-12">
            <h2 className="font-['Archivo'] text-[20px] md:text-[24px] font-bold text-gray-800 uppercase tracking-wide mb-6">
              CONCERN
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-relaxed text-gray-800">
              {concern.concern}
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-['Archivo'] text-[20px] md:text-[24px] font-bold text-gray-800 uppercase tracking-wide mb-8">
              SOLUTION
            </h2>

            {concern.solution ? (
              <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-relaxed text-gray-800 mb-10">
                {concern.solution}
              </p>
            ) : null}

            {concern.products && concern.products.length > 0 ? (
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
                    />
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="flex justify-center mt-12">
            <Link
              to="/nail-diagnosis"
              className="inline-block px-8 py-3 border border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
            >
              ← BACK TO ALL CONCERNS
            </Link>
          </div>
        </div>
      </section>

      <MavalaCares />
    </div>
  );
}

/** @typedef {import('./+types/nail-concern.$slug').Route} Route */
