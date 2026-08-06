import {Link} from 'react-router';
import {useState, useMemo} from 'react';
import {MavalaCares} from '~/components/MavalaCares';
import {useT} from '~/lib/useLocale';
import diagnosisCdnUrls from '~/data/diagnosis-cdn-urls.json';
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export const meta = () =>
  buildMeta({
    title: 'Mavala Canada Nail Diagnosis | Identify Your Nail Concern',
    description:
      'Over 65 years of Swiss nail expertise. Identify your nail concern and discover the targeted Mavala Canada treatment. Free shipping on orders $74.99 and above.',
    url: `${PROD_ORIGIN}/nail-diagnosis`,
    enUrl: `${PROD_ORIGIN}/nail-diagnosis`,
    frUrl: `${PROD_ORIGIN}/fr-ca/nail-diagnosis`,
  });

const CDN_BASE = 'https://cdn.shopify.com/s/files/1/0992/3280/9259/files/diagnosis-';

function cdnImg(slug) {
  return diagnosisCdnUrls[slug] || `${CDN_BASE}${slug}.png`;
}

// Categorized nail concerns with 6 balanced categories
// Each category represents a specific aspect of nail health
// Custom scale: 0.75 = reduce by 25%, 1 = normal (will be globally scaled up by 25%)
const NAIL_CONDITIONS = [
  {
    name: "HEALTHY NAIL?",
    name_fr: "ONGLE SAIN ?",
    slug: "healthy-nail",
    categories: ["ALL"],
    scale: 1,
  },
  {
    name: "DRY NAIL?",
    name_fr: "ONGLE SEC ?",
    slug: "dry-nail",
    categories: ["ALL", "Flexibility"],
    scale: 1,
  },
  {
    name: "SOFT NAIL?",
    name_fr: "ONGLE MOU ?",
    slug: "soft-nail",
    categories: ["ALL", "Flexibility"],
    scale: 1,
  },
  {
    name: "THIN NAIL?",
    name_fr: "ONGLE MINCE ?",
    slug: "thin-nail",
    categories: ["ALL", "Strength", "Growth"],
    scale: 1.02,
  },
  {
    name: "DAMAGED, BRITTLE NAIL?",
    name_fr: "ONGLE ABÎMÉ ET CASSANT ?",
    slug: "damaged-brittle-nail",
    categories: ["ALL", "Strength", "Growth"],
    scale: 1,
  },
  {
    name: "LIGHTLY RIDGED NAIL?",
    name_fr: "ONGLE LÉGÈREMENT STRIÉ ?",
    slug: "lightly-ridged-nail",
    categories: ["ALL", "Texture"],
    scale: 1,
  },
  {
    name: "SPLITTING, BREAKING NAIL?",
    name_fr: "ONGLE QUI SE DÉDOUBLE ?",
    slug: "splitting-breaking-nail",
    categories: ["ALL", "Strength", "Cuticles"],
    scale: 1,
  },
  {
    name: "BITTEN NAIL?",
    name_fr: "ONGLE RONGÉ ?",
    slug: "bitten-nail",
    categories: ["ALL", "Strength", "Cuticles"],
    scale: 1,
  },
  {
    name: "SLOW GROWING NAIL?",
    name_fr: "ONGLE À CROISSANCE LENTE ?",
    slug: "slow-growing-nail",
    categories: ["ALL", "Growth"],
    scale: 1,
  },
  {
    name: "LIGHTLY STAINED OR YELLOW NAIL?",
    name_fr: "ONGLE LÉGÈREMENT TACHÉ OU JAUNI ?",
    slug: "lightly-stained-or-yellow-nail",
    categories: ["ALL", "Colour"],
    scale: 1,
  },
  {
    name: "YELLOW, STAINED, DULL NAIL?",
    name_fr: "ONGLE JAUNE, TACHÉ ET TERNE ?",
    slug: "yellow-stained-dull-nail",
    categories: ["ALL", "Colour"],
    scale: 0.89,
  },
  {
    name: "OVERGROWN CUTICLES?",
    name_fr: "CUTICULES ENVAHISSANTES ?",
    slug: "overgrown-cuticles",
    categories: ["ALL", "Cuticles"],
    scale: 1,
  },
  {
    name: "THICK, INFLEXIBLE NAIL?",
    name_fr: "ONGLE ÉPAIS ET RIGIDE ?",
    slug: "thick-inflexible-nail",
    categories: ["ALL", "Flexibility"],
    scale: 0.85,
  },
  {
    name: "NAIL WITH LONGITUDINAL GROOVES?",
    name_fr: "ONGLE AVEC STRIES LONGITUDINALES ?",
    slug: "nail-with-longitudinal-grooves",
    categories: ["ALL", "Texture"],
    scale: 1,
  },
  {
    name: "NAIL WITH TRANSVERSAL GROOVES?",
    name_fr: "ONGLE AVEC STRIES TRANSVERSALES ?",
    slug: "nail-with-transversal-grooves",
    categories: ["ALL", "Texture"],
    scale: 1.19,
    reducedGap: true,
  },
  {
    name: "NAIL WITH SPOTTED EROSION?",
    name_fr: "ONGLE AVEC ÉROSION PONCTUÉE ?",
    slug: "nail-with-spotted-erosion",
    categories: ["ALL", "Texture"],
    scale: 1,
  },
  {
    name: "WHITE OR WHITE SPOTTED NAIL?",
    name_fr: "ONGLE BLANC OU AVEC TACHES BLANCHES ?",
    slug: "white-or-white-spotted-nail",
    categories: ["ALL", "Colour"],
    scale: 0.97,
  },
  {
    name: "BLACK OR BROWN NAIL?",
    name_fr: "ONGLE NOIR OU BRUN ?",
    slug: "black-or-brown-nail",
    categories: ["ALL", "Colour"],
    scale: 0.97,
  },
  {
    name: "NAIL FUNGUS?",
    name_fr: "MYCOSE DE L'ONGLE ?",
    slug: "nail-fungus",
    categories: ["ALL", "Colour", "Texture"],
    scale: 1.17,
  },
];

export default function NailDiagnosisPage() {
  const t = useT();
  const [activeCategory, setActiveCategory] = useState("ALL");

  // Filter conditions based on active category
  const filteredConditions = useMemo(() => {
    return NAIL_CONDITIONS.filter((condition) =>
      condition.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  // Navigation categories - 6 balanced categories based on nail health aspects
  // Colour (4), Strength (4), Texture (4), Flexibility (3), Growth (3), Cuticles (3)
  const categories = [
    { id: "ALL", label: "All", label_fr: "Tous" },
    { id: "Colour", label: "Colour", label_fr: "Couleur" },
    { id: "Strength", label: "Strength", label_fr: "Solidité" },
    { id: "Texture", label: "Texture", label_fr: "Texture" },
    { id: "Flexibility", label: "Flexibility", label_fr: "Souplesse" },
    { id: "Growth", label: "Growth", label_fr: "Croissance" },
    { id: "Cuticles", label: "Cuticles", label_fr: "Cuticules" },
  ];

  // Split categories for mobile 2-row layout (4 + 3)
  const topRowTabs = categories.slice(0, 4); // ALL, Colour, Strength, Texture
  const bottomRowTabs = categories.slice(4); // Flexibility, Growth, Cuticles

  return (
    <div className="min-h-screen bg-white font-sans font-extralight">
      {/* Navigation Bar Section */}
      <section className="pt-4 pb-2 md:pt-6 md:pb-3 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto flex justify-center">
          {/* Mobile: 2-row pill-style layout */}
          <div className="md:hidden flex flex-col gap-2 w-full max-w-lg">
            {/* First row: ALL, Colour, Strength, Texture */}
            <div className="flex items-center justify-center gap-1.5">
              {topRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`
                    flex-1 min-w-0 px-2 py-2.5 rounded-full border-0 font-['Archivo'] text-[10px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
                    ${
                      activeCategory === tab.id
                        ? "bg-[#ae1932] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300"
                    }
                  `}
                >
                  <span className="block truncate">{t(tab.label, tab.label_fr)}</span>
                </button>
              ))}
            </div>
            {/* Second row: Flexibility, Growth, Cuticles */}
            <div className="flex items-center justify-center gap-1.5">
              {bottomRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`
                    flex-1 min-w-0 px-2 py-2.5 rounded-full border-0 font-['Archivo'] text-[10px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
                    ${
                      activeCategory === tab.id
                        ? "bg-[#ae1932] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300"
                    }
                  `}
                >
                  <span className="block truncate">{t(tab.label, tab.label_fr)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Desktop: Single row (matching color.tsx pattern) */}
          <div className="hidden md:flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-2xl p-[10.5px] shadow-sm w-fit max-w-full">
            {categories.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`
                  px-6 py-[14.7px] rounded-xl border-0 font-['Archivo'] text-[14px] font-medium uppercase tracking-wide transition-colors duration-150 whitespace-nowrap
                  ${
                    activeCategory === tab.id
                      ? "bg-[#ae1932] text-white"
                      : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-[#ae1932]"
                  }
                `}
              >
                {t(tab.label, tab.label_fr)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-2 md:py-4 px-2 sm:px-4 md:px-6 lg:px-6 xl:px-4">
        <div className="max-w-[1600px] mx-auto">
          {/* Title */}
          <h1 className="font-['Archivo'] text-[46px] md:text-[42px] font-medium text-[#ae1932] uppercase text-center tracking-[1px] mb-5 md:mb-8">
            {t('NAIL CONCERNS', 'PROBLÈMES D\'ONGLES')}
          </h1>

          {/* Nail Conditions Grid - 2 cols on mobile, scales up on larger screens */}
          <div className="flex flex-wrap justify-center gap-x-1 gap-y-6 sm:gap-x-2 md:gap-x-3 md:gap-y-8">
            {filteredConditions.map((condition, idx) => (
              <Link
                key={idx}
                to={`/nail-concern/${condition.slug}`}
                className="flex flex-col items-center justify-start text-center cursor-pointer hover:opacity-80 transition-opacity duration-200 group w-[calc(50%-4px)] sm:w-[calc(25%-6px)] md:w-[calc(20%-10px)] lg:w-[calc(14.28%-10px)] xl:w-[calc(11.11%-10px)]"
              >
                {/* Fixed height container - images scale from bottom for consistent text gap */}
                <div className="w-full h-[125px] sm:h-[150px] md:h-[175px] lg:h-[188px] flex items-end justify-center bg-white">
                  <img
                    src={cdnImg(condition.slug)}
                    alt={condition.name}
                    width={188}
                    height={188}
                    className="max-w-full max-h-full object-contain object-bottom transition-transform duration-200"
                    style={{
                      transform: `scale(${condition.scale})`,
                      transformOrigin: "bottom center",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = `scale(${
                        condition.scale * 1.05
                      })`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = `scale(${condition.scale})`;
                    }}
                    loading={idx < 7 ? "eager" : "lazy"}
                    decoding={idx < 7 ? "sync" : "async"}
                    fetchPriority={idx < 7 ? "high" : "auto"}
                  />
                </div>
                <p className="font-['Archivo'] text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] uppercase text-gray-800 leading-tight font-medium mt-3">
                  {t(condition.name, condition.name_fr)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MavalaCares />
    </div>
  );
}
