import {useLoaderData} from 'react-router';
import {useState} from 'react';
import {useT} from '~/lib/useLocale';
import {buildMeta as seoBuildMeta, PROD_ORIGIN} from '~/lib/seo';
import {CategoryProductSection} from '~/components/CategoryPageTemplate';
import {
  getAllScrapedProducts,
  getProductsByCategory,
} from '~/lib/scraped-products.server';

const GIFT_SUBCATEGORIES = [
  {
    id: 'all',
    label: 'All Gift Sets',
    mobileLabel: 'All',
    slugs: [],
  },
  {
    id: 'valentines',
    label: "Valentine's",
    slugs: [
      'a-rose-by-any-other-name',
      'cube',
      'delightful',
      'mini-colors-collection-set',
      'mini-manicure-coffret',
    ],
  },
  {
    id: 'for-him',
    label: 'For Him',
    slugs: [
      'perfect-manicure',
      'cuticle-care',
      'french-manicure-kit',
      'gift-card',
    ],
  },
  {
    id: 'mothers-day',
    label: "Mother's Day",
    mobileLabel: "Mother's",
    slugs: [
      'healthy-glow-kit',
      'multi-moisturizing-kit',
      'nutri-elixir-kit-e6dml',
      'lash-party',
      'a-rose-by-any-other-name',
      'extra-soft-foot-care',
    ],
  },
  {
    id: 'all-year',
    label: 'All Year',
    slugs: [
      'gift-card',
      'cube',
      'delightful',
      'french-manicure-kit',
      'mini-manicure-coffret',
      'mini-colors-collection-set',
      'perfect-manicure',
      'cuticle-care',
      'post-artificial-kit',
      'extra-soft-foot-care',
    ],
  },
  {
    id: 'christmas',
    label: 'Christmas / End of Year',
    mobileLabel: 'Christmas',
    slugs: [
      'magic-tree',
      'delightful',
      'mini-manicure-coffret',
      'mini-colors-collection-set',
      'cube',
      'healthy-glow-kit',
      'nutri-elixir-kit-e6dml',
    ],
  },
  {
    id: 'pink-october',
    label: 'Pink October',
    slugs: [
      'a-rose-by-any-other-name',
      'lash-party',
      'healthy-glow-kit',
      'multi-moisturizing-kit',
    ],
  },
];

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const allProducts = await getAllScrapedProducts(request);
  const giftProducts = getProductsByCategory(allProducts, 'Gift Sets').filter(
    (p) => p.slug !== 'professional-manicure-tray',
  );

  const subcategories = GIFT_SUBCATEGORIES.map((sub) => ({
    ...sub,
    products:
      sub.id === 'all'
        ? giftProducts
        : sub.slugs
            .map((slug) => giftProducts.find((p) => p.slug === slug))
            .filter(Boolean),
  }));

  return {
    subcategories,
    totalCount: giftProducts.length,
  };
}

/** @type {Route.MetaFunction} */
export const meta = () =>
  seoBuildMeta({
    title: 'Gift Sets | Mavala Switzerland',
    description:
      "Discover Mavala Swiss beauty gift sets for every occasion. Valentine's, Mother's Day, Christmas, and all year round.",
    url: `${PROD_ORIGIN}/collections/gifts`,
    enUrl: `${PROD_ORIGIN}/collections/gifts`,
    frUrl: `${PROD_ORIGIN}/fr-ca/collections/gifts`,
  });

const GIFT_LABEL_FR = {
  'All Gift Sets': 'Tous les coffrets',
  'All': 'Tous',
  "Valentine's": 'Saint-Valentin',
  'For Him': 'Pour lui',
  "Mother's Day": 'Fête des mères',
  "Mother's": 'Mères',
  'Any Occasion': 'Toute occasion',
  'Any': 'Toute',
  'Christmas / End of Year': 'Noël / Fin d\'année',
  'Christmas': 'Noël',
  'Pink October': 'Octobre rose',
};

export default function GiftSetsPage() {
  const t = useT();
  const {subcategories} = useLoaderData();
  const [activeTabId, setActiveTabId] = useState('all');

  const localizedSubs = subcategories.map((s) => ({
    ...s,
    label: t(s.label, GIFT_LABEL_FR[s.label] || s.label),
    mobileLabel: s.mobileLabel ? t(s.mobileLabel, GIFT_LABEL_FR[s.mobileLabel] || s.mobileLabel) : undefined,
  }));

  const activeSection = localizedSubs.find((s) => s.id === activeTabId);
  const topRowTabs = localizedSubs.slice(0, 4);
  const bottomRowTabs = localizedSubs.slice(4);

  return (
    <div className="min-h-screen bg-white">
      <h1 className="sr-only">
        {t('Mavala Gift Sets — Swiss Beauty Coffrets', 'Coffrets cadeaux Mavala — Ensembles beauté suisses')}
      </h1>
      <div
        className="w-full h-[22vh] md:h-[36vh]"
        style={{
          backgroundImage: "url('/gift-sets-hero.png')",
          backgroundSize: 'cover',
          backgroundPosition: '50% 50%',
          backgroundRepeat: 'no-repeat',
        }}
        role="img"
        aria-label="Mavala Swiss beauty gift sets for every occasion"
      />

      <section className="pt-4 pb-0 md:pt-6 md:pb-0 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto flex justify-center">
          <div className="md:hidden flex flex-col gap-2 w-full max-w-md">
            <div className="flex items-center justify-center gap-2">
              {topRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`
                    flex-1 min-w-0 px-3 py-3 rounded-full border-0 font-['Archivo'] text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
                    ${
                      activeTabId === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                    }
                  `}
                >
                  <span className="block truncate">
                    {tab.mobileLabel ?? tab.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2">
              {bottomRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`
                    flex-1 min-w-0 px-3 py-3 rounded-full border-0 font-['Archivo'] text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
                    ${
                      activeTabId === tab.id
                        ? 'bg-[#ae1932] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                    }
                  `}
                >
                  <span className="block truncate">
                    {tab.mobileLabel ?? tab.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-2xl p-2.5 shadow-sm max-w-5xl">
            {localizedSubs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`
                  px-5 py-3.5 rounded-xl border-0 font-['Archivo'] text-[13px] font-medium uppercase tracking-wide transition-colors duration-150 whitespace-nowrap
                  ${
                    activeTabId === tab.id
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
      </section>

      {activeSection && activeSection.products.length > 0 ? (
        <CategoryProductSection
          title={activeSection.label}
          products={activeSection.products}
          hideHeader
        />
      ) : null}

      {activeSection && activeSection.products.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 font-['Archivo']">
            {t('No products found in this category yet.', 'Aucun produit trouvé dans cette catégorie.')}
          </p>
        </div>
      ) : null}

      <div className="pb-16" />
    </div>
  );
}

/** @typedef {import('./+types/collections.gifts').Route} Route */
