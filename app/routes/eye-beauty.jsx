import {useLoaderData} from 'react-router';
import {useMemo, useState} from 'react';
import {
  CategoryHero,
  CategoryProductSection,
} from '~/components/CategoryPageTemplate';
import {getAllScrapedProducts} from '~/lib/scraped-products.server';
import eyeBeautyData from '~/data/eye-beauty-page.json';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const allProducts = await getAllScrapedProducts(request);
  const bySlug = new Map(
    allProducts.map((p) => [String(p.slug || '').toLowerCase(), p]),
  );

  const sections = eyeBeautyData.sections.map((section) => ({
    title: section.title,
    products: section.products.map((product) => {
      const scrapedProduct = bySlug.get(String(product.slug).toLowerCase());

      if (scrapedProduct) {
        return {
          ...scrapedProduct,
          title: product.name || scrapedProduct.title,
          tagline: product.description || scrapedProduct.tagline,
        };
      }

      return {
        url: `/products/${product.slug}`,
        slug: product.slug,
        title: product.name,
        price: product.price || '',
        price_from: '',
        tagline: product.description,
        images: [],
        categories: [],
      };
    }),
  }));

  return {
    sections,
    pageData: eyeBeautyData,
  };
}

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Eye Beauty & Lash Care | MAVALA Switzerland Canada'},
  {
    name: 'description',
    content:
      'Shop MAVALA eye care in Canada: ophthalmologically tested products for sensitive eyes. Double-Lash, eye contour, brow care and serums.',
  },
];

const EYE_BEAUTY_IMAGE_SCALE = 1.2;

export default function EyeBeautyPage() {
  const {sections} = useLoaderData();

  const normalizedSections = useMemo(() => {
    return sections.map((s) => {
      const rawTitle = (s.title || '').toUpperCase().trim();
      const id = (s.title || 'section')
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const labelMap = {
        'EYE CARE': 'EYE CARE',
        'EYE MAKE-UP': 'EYE MAKE-UP',
        'EYE LASHES': 'EYE LASHES',
        EYEBROWS: 'EYEBROWS',
        'EYE LIDS': 'EYELIDS',
        'EYE MAKE-UP COMPANIONS': 'ACCESSORIES',
      };

      const label =
        labelMap[rawTitle] ??
        s.title
          .toLowerCase()
          .split(/[\s-]+/)
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');

      return {
        id,
        label,
        title: s.title,
        products: s.products,
      };
    });
  }, [sections]);

  const [activeTabId, setActiveTabId] = useState(
    normalizedSections[0]?.id ?? 'eye-care',
  );

  const activeSection = normalizedSections.find((s) => s.id === activeTabId);

  const topRowTabs = normalizedSections.slice(0, 3);
  const bottomRowTabs = normalizedSections.slice(3);

  return (
    <div className="min-h-screen bg-white">
      <CategoryHero
        imageSrc="/eye-beauty-hero.jpg"
        alt="Ophthalmologically tested eye care and makeup for sensitive eyes"
        heightClassName="h-[22vh] md:h-[36vh]"
        objectPosition="50% 50%"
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
                  <span className="block truncate">{tab.label}</span>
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
                  <span className="block truncate">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-2xl p-2.5 shadow-sm max-w-5xl">
            {normalizedSections.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`
                  px-6 py-3.5 rounded-xl border-0 font-['Archivo'] text-[14px] font-medium uppercase tracking-wide transition-colors duration-150 whitespace-nowrap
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

      {activeSection ? (
        <CategoryProductSection
          title={activeSection.title}
          products={activeSection.products}
          hideHeader
          imageScale={EYE_BEAUTY_IMAGE_SCALE}
        />
      ) : null}

      <div className="pb-16" />
    </div>
  );
}

/** @typedef {import('./+types/eye-beauty').Route} Route */
