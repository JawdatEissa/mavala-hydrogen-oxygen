/**
 * /fr-ca/blog/nail-growth-plan — la cure de 6 semaines.
 *
 * French twin of `blog.nail-growth-plan.jsx`. Shipped at the same time as the
 * English page, deliberately: the nail-concern pages are the cautionary tale,
 * where shipping EN-only created an hreflang workaround that stayed in place
 * for months.
 *
 * The French copy in ~/data/nail-growth-plan is written in French, not
 * translated. The terms targeted are the ones people actually type — "ongles
 * qui ne poussent pas", "faire pousser les ongles", "stries sur les ongles",
 * "crème nutritive ongles" — rather than the tidier clinical vocabulary nobody
 * searches. "Cure" is MAVALA's own word for the four-to-six week course and is
 * ordinary French for a treatment course, which is why it leads the title.
 *
 * The slug stays English so the EN and FR URLs remain a matched pair for
 * hreflang, which is the convention the first two guides set.
 */
import {useLoaderData} from 'react-router';
import {NailGrowthPlan} from '~/components/NailGrowthPlan';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {
  NAIL_GROWTH_SEO,
  NAIL_GROWTH_META,
  NAIL_GROWTH_ANSWER,
  NAIL_GROWTH_STEPS,
  NAIL_GROWTH_FAQS,
  NAIL_GROWTH_PRODUCT_HANDLES,
} from '~/data/nail-growth-plan';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  howToJsonLd as seoHowToJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = NAIL_GROWTH_META.frPath;
const EN_PATH = NAIL_GROWTH_META.path;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of NAIL_GROWTH_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
    if (scraped) products.push({...scraped, slug: handle});
  }
  return {products, seoOrigin: originFor(request)};
}

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  const url = `${origin}${PATH}`;
  const seo = NAIL_GROWTH_SEO.fr;
  const ogImage = `${origin}${NAIL_GROWTH_META.image}`;

  return [
    ...seoBuildMeta({
      title: seo.title,
      description: seo.description,
      url,
      enUrl: `${origin}${EN_PATH}`,
      frUrl: url,
      lang: 'fr',
      ogType: seo.ogType,
      ogImage,
    }),
    {
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: NAIL_GROWTH_META.datePublished,
        dateModified: NAIL_GROWTH_META.dateModified,
        authorName: NAIL_GROWTH_META.author,
        keywords: NAIL_GROWTH_META.tagsFr,
        inLanguage: 'fr-CA',
        url,
      }),
    },
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Blogue', url: '/fr-ca/blog'},
        {name: 'Ongles qui ne poussent pas', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'La cure du soir de 6 semaines pour la pousse des ongles',
        description: NAIL_GROWTH_ANSWER.fr,
        url,
        totalTime: 'P6W',
        supply: [
          'Crème nutritive MAVALA Nailactan',
          'Lime à ongles',
          'Gants de ménage',
        ],
        steps: NAIL_GROWTH_STEPS.fr,
        lang: 'fr',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(NAIL_GROWTH_FAQS, 'fr')},
  ];
};

export default function PlanPousseOnglesRoute() {
  const {products} = useLoaderData();
  return <NailGrowthPlan lang="fr" products={products} />;
}

/** @typedef {import('./+types/fr-ca.blog.nail-growth-plan').Route} Route */
