/**
 * /fr-ca/nail-concern/:slug — French concern pages, all 19.
 *
 * These pages were English-only for months. The English route's `hreflang`
 * self-referenced (`enUrl === frUrl`) purely so it would not point at a 404 —
 * a workaround documented in CONTENT-PLAN-2026-H2.md Phase 4b that effectively
 * told Google there was no French version. This route is the French half, and
 * the English route now points at it for real.
 *
 * The slug stays English so the EN and FR URLs remain a matched pair for
 * hreflang and so both share one entry in nail-concerns.json. Only the copy is
 * translated — same shape, same products, same order.
 *
 * All French copy lives in ~/data/nail-concern-fr. If a slug is ever missing
 * from that file the route 404s rather than rendering a half-English page:
 * a French URL serving English body copy is worse than no French URL, both for
 * a Quebec reader and under Bill 96.
 */
import {Link, useLoaderData} from 'react-router';
import nailConcernsData from '~/data/nail-concerns.json';
import {NAIL_CONCERN_FR} from '~/data/nail-concern-fr';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';
import {getFrTitle, getFrCategory} from '~/data/product-title-translations';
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
    throw new Response('Problème d’ongle introuvable', {status: 404});
  }

  const fr = NAIL_CONCERN_FR[slug];
  if (!fr) {
    // No French copy for this slug — 404 rather than serve English body text
    // under a /fr-ca/ URL. There is an assertion covering all 19 slugs.
    throw new Response('Version française non disponible', {status: 404});
  }

  const products = [];
  for (const p of concernData.products || []) {
    const productSlug = p.product_slug;
    const scraped = await findScrapedProductFlexible(productSlug, request);
    if (scraped) {
      products.push({...scraped, slug: productSlug});
    } else {
      products.push({
        url: `/fr-ca/products/${productSlug}`,
        slug: productSlug,
        title: p.name,
        price: '',
        images: p.src ? [p.src] : [],
        local_images: p.src ? [p.src] : [],
      });
    }
  }

  return {
    concern: {...concernData, products},
    fr,
  };
}

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  if (!data) {
    return [{title: 'Problème d’ongle introuvable'}];
  }

  const {concern, fr} = data;
  const path = `/fr-ca/nail-concern/${concern.slug}`;
  const url = `${PROD_ORIGIN}${path}`;
  const enUrl = `${PROD_ORIGIN}/nail-concern/${concern.slug}`;
  const ogImage = concern.main_image?.src || null;

  return [
    ...seoBuildMeta({
      title: fr.titleTag || seoTitleTemplate(fr.h1),
      description:
        fr.metaDescription ||
        seoStripHtml(fr.concern || '', 155) ||
        'Comprenez ce problème d’ongle et trouvez le soin MAVALA correspondant.',
      url,
      // Real reciprocity at last — this pair is no longer self-referencing.
      enUrl,
      frUrl: url,
      lang: 'fr',
      ogImage,
      ogType: 'article',
    }),
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Soins des ongles', url: '/fr-ca/nail-care'},
        {name: fr.h1, url: path},
      ]),
    },
    // Same reasoning as the English page: the page poses a problem and answers
    // it, and FAQPage is what makes that quotable by AI Overviews — in French,
    // which is the whole point of shipping this.
    ...(fr.concern && fr.solution
      ? [
          {
            'script:ld+json': {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage: 'fr-CA',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: `Quelles sont les causes des ${fr.h1.toLowerCase()} ?`,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: seoStripHtml(fr.concern, 1200),
                  },
                },
                {
                  '@type': 'Question',
                  name: `Comment traiter les ${fr.h1.toLowerCase()} ?`,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: seoStripHtml(fr.solution, 1200),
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
 * Concerns whose answer is the 12-week strengthening routine. Kept identical
 * to the English route on purpose — `nail-fungus` and `thick-inflexible-nail`
 * are deliberately absent.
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

export default function NailConcernPageFr() {
  const {concern, fr} = useLoaderData();

  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-[1000px] mx-auto">
          {concern.main_image ? (
            <div className="flex justify-center mb-8">
              <img
                src={concern.main_image.src}
                alt={fr.h1}
                width={200}
                height={200}
                className="max-w-[200px] object-contain"
                loading="eager"
                // Lowercase: React 18 drops the camelCase form, so the hint
                // never reaches the browser. See docs/STOP-NAIL-BITING-PLAN.md.
                fetchpriority="high"
              />
            </div>
          ) : null}

          {/* Mirrors the English heading style on purpose so the two language
              versions look like twins. `fr.h1` holds the clean sentence-case
              version, ready for whenever the English "stop shouting" design
              decision is made. */}
          <h1 className="font-['Archivo'] text-[28px] md:text-[36px] font-bold text-[#ae1932] uppercase text-center tracking-[1px] mb-12">
            {fr.name}
          </h1>

          <div className="mb-12">
            <h2 className="font-['Archivo'] text-[20px] md:text-[24px] font-bold text-gray-800 uppercase tracking-wide mb-6">
              LE PROBLÈME
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-relaxed text-gray-800">
              {fr.concern}
            </p>
          </div>

          <div className="mb-12">
            <h2 className="font-['Archivo'] text-[20px] md:text-[24px] font-bold text-gray-800 uppercase tracking-wide mb-8">
              LA SOLUTION
            </h2>

            {fr.solution ? (
              <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-relaxed text-gray-800 mb-10">
                {fr.solution}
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
                    'Produit';
                  // Prefer the hand-tuned French display title; fall back to
                  // the English one rather than showing the raw slug.
                  const title =
                    getFrTitle(product.slug) || formatPdpTitle(rawTitle);
                  const rawCategory =
                    Array.isArray(product.categories) &&
                    product.categories.length > 0
                      ? String(product.categories[0])
                      : '';
                  const category = rawCategory
                    ? getFrCategory(rawCategory) || rawCategory
                    : '';
                  const displayPrice =
                    (product.price_from && product.price_from.trim()) ||
                    (product.price &&
                      product.price.length < 20 &&
                      product.price) ||
                    '';
                  return (
                    <BestsellerCard
                      key={product.slug}
                      layout="grid"
                      to={`/fr-ca/products/${product.slug}`}
                      imageSrc={img}
                      imageAlt={title}
                      name={title}
                      category={category}
                      priceCurrent={displayPrice}
                      meta={getListingMeta(product)}
                      badgeText=""
                      showQuickAdd={false}
                    />
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* The concern page diagnoses; the plan page is the protocol. This
              link was deliberately omitted from the French guide until this
              route existed — pointing French readers at an English page is
              worse than not linking at all. */}
          {concern.slug === 'bitten-nail' ? (
            <div className="mt-12 bg-[#f6f3ef] p-6 md:p-8 rounded-lg">
              <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-900 mb-3">
                Le plan 33 jours
              </h2>
              <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700 mb-5">
                Savoir ce qu’est un ongle rongé est une chose ; arrêter en est
                une autre. Le protocole étape par étape — seize applications
                sur 33 jours, ce à quoi ressemble chaque semaine et quoi faire
                en cas de rechute — est détaillé sur sa propre page.
              </p>
              <Link
                to="/fr-ca/blog/stop-nail-biting-plan"
                className="inline-block px-6 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
              >
                Comment arrêter de se ronger les ongles
              </Link>
            </div>
          ) : null}

          {/* Même logique, autre grappe : ces quatre pages diagnostiquent un
              ongle fragile ou abîmé, et le plan 12 semaines est la routine.
              Volontairement absent de `thick-inflexible-nail`, dont la réponse
              est le Mava-Flex : l'envoyer vers un plan de durcissement serait
              exactement l'inverse de ce qu'il faut. */}
          {WEAK_NAIL_CONCERN_SLUGS.has(concern.slug) ? (
            <div className="mt-12 bg-[#f6f3ef] p-6 md:p-8 rounded-lg">
              <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-900 mb-3">
                Le plan 12 semaines
              </h2>
              <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700 mb-5">
                Savoir ce qu’est un ongle fragile est une chose ; le
                reconstruire en est une autre. La routine — où appliquer un
                durcisseur exactement, à quelle fréquence, avec quoi
                l’associer, et les quatre erreurs qui l’empêchent d’agir — est
                détaillée sur sa propre page.
              </p>
              <Link
                to="/fr-ca/blog/strengthen-weak-nails-plan"
                className="inline-block px-6 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
              >
                Fortifier des ongles mous et cassants
              </Link>
            </div>
          ) : null}

          {GROWTH_CONCERN_SLUGS.has(concern.slug) ? (
            <div className="mt-12 bg-[#f6f3ef] p-6 md:p-8 rounded-lg">
              <h2 className="font-['Archivo'] text-[18px] md:text-[20px] font-bold text-gray-900 mb-3">
                La cure du soir de 6 semaines
              </h2>
              <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700 mb-5">
                L’ongle se fabrique sous la cuticule, et tout ce qui la dépasse
                est de la matière terminée. La routine du soir qui agit sur la
                partie encore vivante — et les cinq causes mécaniques qui vous
                coûtent de la longueur — est détaillée sur sa propre page.
              </p>
              <Link
                to="/fr-ca/blog/nail-growth-plan"
                className="inline-block px-6 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
              >
                Pourquoi vos ongles ne poussent pas
              </Link>
            </div>
          ) : null}

          <div className="flex justify-center mt-12">
            <Link
              to="/fr-ca/nail-diagnosis"
              className="inline-block px-8 py-3 border border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
            >
              ← RETOUR À TOUS LES PROBLÈMES
            </Link>
          </div>
        </div>
      </section>

      <MavalaCares />
    </div>
  );
}

/** @typedef {import('./+types/fr-ca.nail-concern.$slug').Route} Route */
