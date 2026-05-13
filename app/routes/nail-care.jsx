import {Link, useLoaderData} from 'react-router';
import {useMemo, useState} from 'react';
import {
  CategoryHero,
  CategoryProductSection,
} from '~/components/CategoryPageTemplate';
import {
  getAllScrapedProducts,
  getScrapedProductsBySlugPatterns,
} from '~/lib/scraped-products.server';
import {
  getProductAvailableForSaleByHandles,
  withStorefrontOutOfStockOverride,
} from '~/lib/storefront-availability.server';

const NAIL_CONCERN_PREVIEWS = [
  {name: 'DRY NAIL?', image: '/diagnosis/dry-nail.png'},
  {name: 'DAMAGED, BRITTLE NAIL?', image: '/diagnosis/damaged-brittle-nail.png'},
  {name: 'LIGHTLY RIDGED NAIL?', image: '/diagnosis/lightly-ridged-nail.png'},
  {name: 'BITTEN NAIL?', image: '/diagnosis/bitten-nail.png'},
];

const PENETRATING_CARE_SLUGS = [
  'mavala-scientifique-k',
  'mavala-scientifique-k-pen',
  'mavala-scientifique',
  'mavala-scientifique-pen',
  'nailactan',
  'mava-flex',
  'mavaderma',
];

const CUTICLE_CARE_SLUGS = [
  'mavapen',
  // Scraped handle is `lightening-nail-scrub` (LIGHTENING SCRUB MASK)
  'lightening-nail-scrub',
  'cuticle-remover',
  'cuticle-cream',
  'cuticle-oil',
  'cuticle-care-kit',
];

const NAIL_CAMOUFLAGE_SLUGS = [
  'nail-shield',
  'ridge-filler',
  'mava-white',
  'post-artificial-nails-kit',
];

const NAIL_ALERT_SLUGS = ['mavala-stop', 'mavala-stop-pen'];

const NAIL_BEAUTY_SLUGS = [
  'mava-strong',
  'mavala-002-protective-base-coat',
  'hydra-base-coat',
  'colorfix',
  'gel-finish-top-coat',
  'star-top-coat',
  'oil-seal-dryer',
  'mavadry',
  'mavadry-spray',
  'perfect-manicure-kit',
];

const MANICURE_INSTRUMENTS_SLUGS = [
  'mini-emery-boards',
  'emery-boards',
  'manicure-sticks',
  'nail-white-crayon',
  'hoofstick',
  'nail-buffer-kit',
  'manicure-bowl',
  'manicure-pill',
  'nail-brush',
  'french-manicure-stickers',
  'pedi-pads',
  'scissors',
  'straight-cuticle-scissors',
  'baby-nail-scissors',
  'cuticle-nippers',
  'nail-nippers',
  'toenail-nippers',
  'clippers',
  'professional-manicure-tray',
];

const NAIL_POLISH_REMOVERS_SLUGS = [
  'blue-nail-polish-remover',
  'pink-nail-polish-remover',
  'crystal-nail-polish-remover',
  'correcteur-pen',
  'nail-polish-remover-pads',
  'make-up-remover-cotton-pads',
  'thinner-for-nail-polish',
];

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request, context}) {
  const allProducts = await getAllScrapedProducts(request);

  const penetratingCare = getScrapedProductsBySlugPatterns(
    allProducts,
    PENETRATING_CARE_SLUGS,
  );
  const cuticleCare = getScrapedProductsBySlugPatterns(
    allProducts,
    CUTICLE_CARE_SLUGS,
  );
  const nailCamouflage = getScrapedProductsBySlugPatterns(
    allProducts,
    NAIL_CAMOUFLAGE_SLUGS,
  );
  const nailAlert = getScrapedProductsBySlugPatterns(allProducts, NAIL_ALERT_SLUGS);
  const nailBeauty = getScrapedProductsBySlugPatterns(allProducts, NAIL_BEAUTY_SLUGS);
  const manicureInstruments = getScrapedProductsBySlugPatterns(
    allProducts,
    MANICURE_INSTRUMENTS_SLUGS,
  );
  const nailPolishRemovers = getScrapedProductsBySlugPatterns(
    allProducts,
    NAIL_POLISH_REMOVERS_SLUGS,
  );

  const sections = [
    penetratingCare,
    cuticleCare,
    nailCamouflage,
    nailAlert,
    nailBeauty,
    manicureInstruments,
    nailPolishRemovers,
  ];
  const handles = sections.flat().map((p) => p.slug);
  const live = await getProductAvailableForSaleByHandles(
    context.storefront,
    /** @type {string[]} */ (handles),
  );

  return {
    penetratingCare: withStorefrontOutOfStockOverride(
      penetratingCare,
      live,
    ),
    cuticleCare: withStorefrontOutOfStockOverride(cuticleCare, live),
    nailCamouflage: withStorefrontOutOfStockOverride(nailCamouflage, live),
    nailAlert: withStorefrontOutOfStockOverride(nailAlert, live),
    nailBeauty: withStorefrontOutOfStockOverride(nailBeauty, live),
    manicureInstruments: withStorefrontOutOfStockOverride(
      manicureInstruments,
      live,
    ),
    nailPolishRemovers: withStorefrontOutOfStockOverride(
      nailPolishRemovers,
      live,
    ),
  };
}

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Swiss Nail Care Products | MAVALA Switzerland Canada'},
  {
    name: 'description',
    content:
      "Shop MAVALA nail care in Canada: penetrating treatments, cuticle care, nail camouflage and beauty products from the Swiss laboratory founded in 1959.",
  },
];

export default function NailCarePage() {
  const {
    penetratingCare,
    cuticleCare,
    nailCamouflage,
    nailAlert,
    nailBeauty,
    manicureInstruments,
    nailPolishRemovers,
  } = useLoaderData();

  const categories = useMemo(() => {
    return [
      {
        id: 'penetrating-care',
        label: 'Penetrating Nail Care',
        mobileLabel: 'CARE',
        title: 'PENETRATING NAIL CARE',
        products: penetratingCare,
      },
      {
        id: 'cuticle-care',
        label: 'Cuticle Care',
        mobileLabel: 'CUTICLE',
        title: 'CUTICLE CARE',
        products: cuticleCare,
      },
      {
        id: 'nail-camouflage',
        label: 'Nail Camouflage',
        mobileLabel: 'CAMOUFLAGE',
        title: 'NAIL CAMOUFLAGE',
        products: nailCamouflage,
      },
      {
        id: 'nail-alert',
        label: 'Nail Alert',
        mobileLabel: 'ALERT',
        title: 'NAIL ALERT',
        products: nailAlert,
      },
      {
        id: 'nail-beauty',
        label: 'Nail Beauty',
        mobileLabel: 'BEAUTY',
        title: 'NAIL BEAUTY',
        products: nailBeauty,
      },
      {
        id: 'manicure-instruments',
        label: 'Manicure Instruments',
        mobileLabel: 'MANICURE',
        title: 'MANICURE INSTRUMENTS',
        products: manicureInstruments,
      },
      {
        id: 'nail-polish-removers',
        label: 'Nail Polish Removers',
        mobileLabel: 'REMOVER',
        title: 'NAIL POLISH REMOVERS',
        products: nailPolishRemovers,
      },
    ];
  }, [
    penetratingCare,
    cuticleCare,
    nailCamouflage,
    nailAlert,
    nailBeauty,
    manicureInstruments,
    nailPolishRemovers,
  ]);

  const topRowTabs = categories.slice(0, 4);
  const bottomRowTabs = categories.slice(4);
  const [activeCategoryId, setActiveCategoryId] = useState(
    categories[0]?.id ?? 'penetrating-care',
  );

  const activeCategory = categories.find((c) => c.id === activeCategoryId);

  return (
    <div className="min-h-screen bg-white">
      <CategoryHero
        imageSrc="/nail-care-hero.jpg"
        alt="Swiss Quality Nail Care for damaged nails"
        heightClassName="h-[22vh] md:h-[36vh]"
        objectPosition="50% 49%"
      />

      <section className="pt-5 pb-6 md:pt-7 md:pb-7 px-4 md:px-8 bg-gradient-to-b from-white to-[#fafafa]">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm px-4 py-6 md:px-8 md:py-9">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="nail-care-concern-title font-['Archivo'] text-[20px] md:text-[26px] font-bold text-[#ae1932] uppercase tracking-[1px] mb-3">
                WHAT IS YOUR NAIL CONCERN?
              </h2>
              <p className="nail-care-concern-copy font-['Archivo'] text-[15px] md:text-[15px] text-gray-600 mb-5 md:mb-7 leading-relaxed">
                Let us help you choose the products adapted to your nails.
              </p>

              <Link
                to="/nail-diagnosis"
                className="group block mb-6"
                aria-label="Take the nail quiz"
              >
                <div className="sm:hidden grid grid-cols-2 gap-x-8 gap-y-6 justify-items-center max-w-[280px] mx-auto">
                  {NAIL_CONCERN_PREVIEWS.slice(0, 2).map((concern, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-[86px] h-[74px] overflow-hidden flex items-start justify-center">
                        <img
                          src={concern.image}
                          alt={concern.name}
                          className="w-full h-full object-cover object-top rounded-none group-hover:scale-105 transition-transform duration-200"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <p className="nail-care-concern-label mt-2 font-['Archivo'] text-[10px] font-semibold uppercase tracking-widest text-gray-900 leading-[1.15] text-center max-w-[7.5rem] line-clamp-2 min-h-[24px]">
                        {concern.name}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="hidden sm:grid grid-cols-4 gap-5 justify-items-center mx-auto">
                  {NAIL_CONCERN_PREVIEWS.map((concern, idx) => (
                    <div key={idx} className="flex items-center justify-center">
                      <div className="w-[92px] h-[130px] md:w-[110px] md:h-[160px] flex items-center justify-center">
                        <img
                          src={concern.image}
                          alt={concern.name}
                          className="w-full h-full object-contain object-center rounded-none group-hover:scale-105 transition-transform duration-200"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Link>

              <Link
                to="/nail-diagnosis"
                className="inline-block px-8 md:px-10 py-3 border-solid border border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[12px] md:text-[13px] font-semibold uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-200"
              >
                TAKE THE NAIL QUIZ →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-4 pb-0 md:pt-6 md:pb-0 px-4 md:px-8 bg-white">
        <div className="max-w-5xl md:max-w-[80rem] mx-auto flex justify-center">
          <div className="md:hidden flex flex-col gap-2 w-full max-w-md">
            <div className="flex items-center justify-center gap-1.5">
              {topRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategoryId(tab.id)}
                  className={`
                    flex-1 min-w-0 px-2 py-3 rounded-full border-0 font-['Archivo'] text-[10px] font-semibold uppercase tracking-wide transition-colors duration-150 text-center
                    ${
                      activeCategoryId === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                    }
                  `}
                >
                  {tab.mobileLabel ?? tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-1.5">
              {bottomRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategoryId(tab.id)}
                  className={`
                    flex-1 min-w-0 px-2 py-3 rounded-full border-0 font-['Archivo'] text-[10px] font-semibold uppercase tracking-wide transition-colors duration-150 text-center
                    ${
                      activeCategoryId === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                    }
                  `}
                >
                  {tab.mobileLabel ?? tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:block w-full overflow-x-auto">
            <div className="flex items-center gap-2 bg-white border border-solid border-gray-200 rounded-2xl p-2.5 shadow-sm w-max mx-auto">
              {categories.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategoryId(tab.id)}
                  className={`
                    px-5 py-3.5 rounded-xl border-0 font-['Archivo'] text-[13px] font-medium uppercase tracking-wide transition-colors duration-150 whitespace-nowrap
                    ${
                      activeCategoryId === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-[#ae1932]'
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeCategory ? (
        <CategoryProductSection
          title={activeCategory.title}
          products={activeCategory.products}
          hideHeader
        />
      ) : null}
    </div>
  );
}

/** @typedef {import('./+types/nail-care').Route} Route */
