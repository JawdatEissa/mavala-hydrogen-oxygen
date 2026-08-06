import {Link} from 'react-router';
import {useState, useMemo} from 'react';
import {MavalaCares} from '~/components/MavalaCares';
import {useT} from '~/lib/useLocale';
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export const meta = () =>
  buildMeta({
    title: 'Face Concerns | Mavala Switzerland',
    description:
      "Every skin tells a story. Discover your concern and find the Swiss skincare solution crafted to restore, protect, and reveal your skin's natural radiance.",
    url: `${PROD_ORIGIN}/face-concerns`,
    enUrl: `${PROD_ORIGIN}/face-concerns`,
    frUrl: `${PROD_ORIGIN}/fr-ca/face-concerns`,
  });

// All 12 face concerns - restructured to avoid sparse categories
const FACE_CONCERNS = [
  {
    id: "wrinkles",
    label: "WRINKLES?",
    label_fr: "RIDES ?",
    image: "/face-concerns/wrinkles.jpg",
    categories: ["ALL", "Aging & Dullness"],
  },
  {
    id: "lack-of-radiance",
    label: "LACK OF RADIANCE?",
    label_fr: "MANQUE D'ÉCLAT ?",
    image: "/face-concerns/lack-of-radiance.jpg",
    categories: ["ALL", "Aging & Dullness"],
  },
  {
    id: "uneven-complexion",
    label: "UNEVEN COMPLEXION?",
    label_fr: "TEINT IRRÉGULIER ?",
    image: "/face-concerns/uneven-complexion.jpg",
    categories: ["ALL", "Complexion"],
  },
  {
    id: "dehydrated-skin",
    label: "DEHYDRATED SKIN?",
    label_fr: "PEAU DÉSHYDRATÉE ?",
    image: "/face-concerns/dehydrated-skin.jpg",
    categories: ["ALL", "Skin Type"],
  },
  {
    id: "dry-skin",
    label: "DRY SKIN?",
    label_fr: "PEAU SÈCHE ?",
    image: "/face-concerns/dry-skin.jpg",
    categories: ["ALL", "Skin Type"],
  },
  {
    id: "tired-dull-skin",
    label: "TIRED, DULL SKIN?",
    label_fr: "PEAU FATIGUÉE ET TERNE ?",
    image: "/face-concerns/tired-dull-skin.jpg",
    categories: ["ALL", "Aging & Dullness"],
  },
  {
    id: "clogged-skin",
    label: "CLOGGED SKIN?",
    label_fr: "PEAU CONGESTIONNÉE ?",
    image: "/face-concerns/clogged-skin.jpg",
    categories: ["ALL", "Skin Type"],
  },
  {
    id: "dilated-pores",
    label: "DILATED PORES?",
    label_fr: "PORES DILATÉS ?",
    image: "/face-concerns/dilated-pores.jpg",
    categories: ["ALL", "Skin Type"],
  },
  {
    id: "clear-complexion",
    label: "CLEAR COMPLEXION?",
    label_fr: "TEINT CLAIR ?",
    image: "/face-concerns/clear-complexion.jpg",
    categories: ["ALL", "Complexion"],
  },
  {
    id: "dull-complexion",
    label: "DULL COMPLEXION?",
    label_fr: "TEINT TERNE ?",
    image: "/face-concerns/dull-complexion.jpg",
    categories: ["ALL", "Complexion", "Aging & Dullness"],
  },
  {
    id: "blotchy-complexion",
    label: "BLOTCHY COMPLEXION?",
    label_fr: "TEINT TACHETÉ ?",
    image: "/face-concerns/blotchy-complexion.jpg",
    categories: ["ALL", "Complexion"],
  },
  {
    id: "complexion-with-irregularities",
    label: "COMPLEXION WITH IRREGULARITIES?",
    label_fr: "TEINT AVEC IRRÉGULARITÉS ?",
    image: "/face-concerns/complexion-with-irregularities.jpg",
    categories: ["ALL", "Complexion"],
  },
];

export default function FaceConcernsPage() {
  const t = useT();
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Filter concerns based on active category
  const filteredConcerns = useMemo(() => {
    return FACE_CONCERNS.filter((concern) =>
      concern.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  // Navigation categories - restructured to avoid sparse categories
  // New structure: ALL (12), Skin Type (4), Aging & Dullness (4), Complexion (5)
  const categories = [
    { id: "ALL", label: "All", label_fr: "Tous" },
    { id: "Skin Type", label: "Skin Type", label_fr: "Type de peau" },
    { id: "Aging & Dullness", label: "Aging & Dullness", label_fr: "Vieillissement et ternissement" },
    { id: "Complexion", label: "Complexion", label_fr: "Teint" },
  ];

  // Split categories for mobile 2-row layout
  const topRowTabs = categories.slice(0, 2); // ALL, Skin Type
  const bottomRowTabs = categories.slice(2); // Aging & Dullness, Complexion

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar Section */}
      <section className="pt-4 pb-2 md:pt-6 md:pb-3 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto flex justify-center">
          {/* Mobile: 2-row pill-style layout (matching nail-diagnosis pattern) */}
          <div className="md:hidden flex flex-col gap-2 w-full max-w-md">
            {/* First row: ALL, Anti-Aging, Hydration */}
            <div className="flex items-center justify-center gap-2">
              {topRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`
                    flex-1 min-w-0 px-3 py-3 rounded-full border-0 font-['Archivo'] text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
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
            {/* Second row: Radiance, Pores, Complexion */}
            <div className="flex items-center justify-center gap-2">
              {bottomRowTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`
                    flex-1 min-w-0 px-3 py-3 rounded-full border-0 font-['Archivo'] text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap text-center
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

          {/* Desktop: Single row (matching nail-diagnosis pattern) */}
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

      {/* Main Title */}
      <div className="py-2 md:py-3 px-2 sm:px-4 md:px-8">
        <div className="max-w-[1800px] mx-auto text-center">
          <h1 className="font-['Archivo'] text-[46px] md:text-[42px] font-bold text-[#ae1932] uppercase tracking-[1px]">
            {t('FACE CONCERNS', 'PROBLÈMES DE VISAGE')}
          </h1>
        </div>
      </div>

      {/* Face Concerns Grid - Centered flex layout like nail-diagnosis */}
      <div className="pt-1 md:pt-2 px-2 sm:px-4 md:px-6 lg:px-6 xl:px-4 pb-12 md:pb-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 md:gap-x-8 md:gap-y-10">
            {filteredConcerns.map((concern) => (
              <Link
                key={concern.id}
                to={`/face-concern/${concern.id}`}
                className="flex flex-col items-center justify-start text-center cursor-pointer transition-opacity duration-200 group w-[calc(50%-8px)] sm:w-[calc(25%-18px)] md:w-[calc(20%-26px)] lg:w-[calc(16.66%-27px)]"
              >
                {/* Circular Image Container - 15% larger */}
                <div className="w-[184px] sm:w-[150px] md:w-[185px] lg:w-[210px] xl:w-[230px] aspect-square mb-3 md:mb-4 overflow-hidden rounded-full mx-auto">
                  <img
                    src={concern.image}
                    alt={concern.label}
                    className="w-full h-full object-cover transition-transform duration-200"
                    style={{ transform: "scale(1)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  />
                </div>

                {/* Label */}
                <p className="font-['Archivo'] text-[14px] sm:text-[13px] md:text-[14px] lg:text-[15px] font-medium uppercase text-center text-gray-800 leading-tight group-hover:text-[#ae1932] transition-colors mt-1">
                  {t(concern.label, concern.label_fr)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <MavalaCares />
    </div>
  );
}

