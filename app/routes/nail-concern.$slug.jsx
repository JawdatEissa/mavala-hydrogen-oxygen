import {Link, useLoaderData} from 'react-router';
import nailConcernsData from '~/data/nail-concerns.json';
import {NAIL_CONCERN_SEO} from '~/data/nail-concern-seo';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';
import {
  PROD_ORIGIN,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  titleTemplate as seoTitleTemplate,
  stripHtml as seoStripHtml,
} from '~/lib/seo';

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

  const {concern} = data;
  const cseo = NAIL_CONCERN_SEO[concern.slug];

  // Without an override the title was the raw shouting name — "SOFT NAIL? |
  // Mavala Switzerland". Title-case it and drop the trailing question mark so
  // the fallback is at least presentable in a SERP.
  const fallbackName = String(concern.name || '')
    .replace(/\?+\s*$/, '')
    .trim()
    .toLowerCase()
    .replace(/^\w/, (ch) => ch.toUpperCase());

  const title = cseo?.titleTag || seoTitleTemplate(fallbackName);
  const description =
    cseo?.metaDescription ||
    seoStripHtml(concern.concern || '', 155) ||
    'Understand this nail concern and find the MAVALA treatment for it.';

  const path = `/nail-concern/${concern.slug}`;
  const url = `${PROD_ORIGIN}${path}`;
  const ogImage = concern.main_image?.src || null;

  return [
    ...seoBuildMeta({
      title,
      description,
      url,
      enUrl: url,
      // Real French alternates as of 2026-08-06. This used to be `frUrl: url`
      // — a self-reference that existed only so hreflang would not point at a
      // 404, which meant telling Google there was no French version at all.
      // All 19 slugs now have a /fr-ca/ twin; see app/data/nail-concern-fr.js.
      frUrl: `${PROD_ORIGIN}/fr-ca${path}`,
      ogImage,
      ogType: 'article',
    }),
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Nail Care', url: '/nail-care'},
        {name: fallbackName, url: path},
      ]),
    },
    // The page states a problem and then answers it. Marking that up as a
    // FAQPage is what makes it quotable by AI Overviews and assistants, which
    // is the whole reason research-intent terms are routed here.
    ...(concern.concern && concern.solution
      ? [
          {
            'script:ld+json': {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage: 'en-CA',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: `What causes ${fallbackName.toLowerCase()}?`,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: seoStripHtml(concern.concern, 1200),
                  },
                },
                {
                  '@type': 'Question',
                  name: `How do you treat ${fallbackName.toLowerCase()}?`,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: seoStripHtml(concern.solution, 1200),
                  },
                },
              ],
            },
          },
        ]
      : []),
  ];
};

/**
 * Concerns whose answer is the 12-week strengthening routine. `nail-fungus`
 * and `thick-inflexible-nail` are deliberately absent — the first routes to a
 * professional, and the second needs flexibility rather than hardness.
 */
const WEAK_NAIL_CONCERN_SLUGS = new Set([
  'soft-nail',
  'thin-nail',
  'splitting-breaking-nail',
  'damaged-brittle-nail',
]);

/**
 * Concerns whose answer is the 6-week growth routine — the matrix half of the
 * problem rather than the free-edge half. Kept separate from
 * WEAK_NAIL_CONCERN_SLUGS on purpose: a page should send a reader to one guide,
 * not offer them a choice of two, and these four are about what is being made
 * rather than what is breaking.
 */
const GROWTH_CONCERN_SLUGS = new Set([
  'slow-growing-nail',
  'dry-nail',
  'lightly-ridged-nail',
  'nail-with-longitudinal-grooves',
]);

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
                width={200}
                height={200}
                className="max-w-[200px] object-contain"
                loading="eager"
                fetchPriority="high"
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

          {/* The concern page diagnoses; the plan page is the protocol.
              Keeping that split is what stops the two cannibalising each
              other — see docs/CONTENT-PLAN-2026-H2.md Phase 2. */}
          {concern.slug === 'bitten-nail' ? (
            <div className="mt-12 bg-[#f6f3ef] p-6 md:p-8 rounded-lg">
              <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-900 mb-3">
                The 33-day plan
              </h2>
              <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700 mb-5">
                Knowing what bitten nails are is one thing; stopping is another.
                The step-by-step protocol — sixteen applications over 33 days,
                what each week feels like, and what to do when you slip — is set
                out on its own page.
              </p>
              <Link
                to="/blog/stop-nail-biting-plan"
                className="inline-block px-6 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
              >
                How to stop nail biting: the 33-day plan
              </Link>
            </div>
          ) : null}

          {/* Same split, different cluster: these four concerns diagnose a
              weak or damaged nail, and the 12-week guide is the routine.
              Deliberately not on `thick-inflexible-nail` — that page's answer
              is Mava-Flex, and sending it to a hardening plan would be the
              opposite of what the reader needs. */}
          {WEAK_NAIL_CONCERN_SLUGS.has(concern.slug) ? (
            <div className="mt-12 bg-[#f6f3ef] p-6 md:p-8 rounded-lg">
              <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-900 mb-3">
                The 12-week plan
              </h2>
              <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700 mb-5">
                Knowing what a weak nail is one thing; rebuilding one is
                another. The routine — where on the nail a hardener actually
                goes, how often, what to pair it with, and the four mistakes
                that stop it working — is set out on its own page.
              </p>
              <Link
                to="/blog/strengthen-weak-nails-plan"
                className="inline-block px-6 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
              >
                How to strengthen weak nails: the 12-week plan
              </Link>
            </div>
          ) : null}

          {GROWTH_CONCERN_SLUGS.has(concern.slug) ? (
            <div className="mt-12 bg-[#f6f3ef] p-6 md:p-8 rounded-lg">
              <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-900 mb-3">
                The 6-week night routine
              </h2>
              <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700 mb-5">
                A nail is made under the cuticle, and everything past it is
                finished material. The nightly routine that acts on the part
                that is still alive — and the five mechanical things quietly
                costing you length — is set out on its own page.
              </p>
              <Link
                to="/blog/nail-growth-plan"
                className="inline-block px-6 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
              >
                Why your nails aren’t growing: the 6-week routine
              </Link>
            </div>
          ) : null}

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
