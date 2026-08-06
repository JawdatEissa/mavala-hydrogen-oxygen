/**
 * /fr-ca/blog/stop-nail-biting-plan — le plan 33 jours.
 *
 * French twin of `blog.stop-nail-biting-plan.jsx`. Shipped at the same time as
 * the English page, deliberately: the nail-concern pages are the cautionary
 * tale, where shipping EN-only created an hreflang workaround that is still in
 * place months later.
 *
 * The French copy in ~/data/stop-nail-biting-plan is written in French, not
 * translated. The terms targeted are the ones Quebec users actually type
 * ("vernis amer", "stop ongles rongés", "comment arrêter de se ronger les
 * ongles"), not the more correct "vernis anti-ongles rongés" that nobody
 * searches.
 *
 * The slug stays English so the EN and FR URLs stay a matched pair for
 * hreflang and so the one live inbound path keeps working. Previously served
 * at /fr-ca/stop-nail-biting-plan, which now 301s here.
 */
import {useLoaderData} from 'react-router';
import {StopNailBitingPlan} from '~/components/StopNailBitingPlan';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {
  PLAN_SEO,
  PLAN_META,
  PLAN_ANSWER,
  PLAN_STEPS,
  PLAN_FAQS,
  PLAN_PRODUCT_HANDLES,
} from '~/data/stop-nail-biting-plan';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  howToJsonLd as seoHowToJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = PLAN_META.frPath;
const EN_PATH = PLAN_META.path;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of PLAN_PRODUCT_HANDLES) {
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
  const seo = PLAN_SEO.fr;
  const ogImage = `${origin}${PLAN_META.image}`;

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
        datePublished: PLAN_META.datePublished,
        dateModified: PLAN_META.dateModified,
        authorName: PLAN_META.author,
        keywords: PLAN_META.tagsFr,
        inLanguage: 'fr-CA',
        url,
      }),
    },
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Blogue', url: '/fr-ca/blog'},
        {name: 'Arrêter de se ronger les ongles', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'Comment arrêter de se ronger les ongles en 33 jours',
        description: PLAN_ANSWER.fr,
        url,
        totalTime: 'P33D',
        supply: ['Mavala Stop, vernis amer', 'Dissolvant à vernis à ongles'],
        steps: PLAN_STEPS.fr,
        lang: 'fr',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(PLAN_FAQS, 'fr')},
  ];
};

export default function PlanArreterRongerOnglesRoute() {
  const {products} = useLoaderData();
  return <StopNailBitingPlan lang="fr" products={products} />;
}

/** @typedef {import('./+types/fr-ca.blog.stop-nail-biting-plan').Route} Route */
