/**
 * /fr-ca/stop-nail-biting-plan — le plan 33 jours.
 *
 * Shipped at the same time as the English page, deliberately. The nail-concern
 * pages are the cautionary tale: shipping EN-only created an hreflang
 * workaround that is still in place months later.
 *
 * The French copy in ~/data/stop-nail-biting-plan is written in French, not
 * translated. The terms targeted are the ones Quebec users actually type
 * ("vernis amer", "stop ongles rongés", "comment arrêter de se ronger les
 * ongles"), not the more correct "vernis anti-ongles rongés" that nobody
 * searches.
 */
import {useLoaderData} from 'react-router';
import {StopNailBitingPlan} from '~/components/StopNailBitingPlan';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {
  PLAN_SEO,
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
} from '~/lib/seo';

const PATH = '/fr-ca/stop-nail-biting-plan';
const EN_PATH = '/stop-nail-biting-plan';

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

  return [
    ...seoBuildMeta({
      title: seo.title,
      description: seo.description,
      url,
      enUrl: `${origin}${EN_PATH}`,
      frUrl: url,
      lang: 'fr',
      ogType: seo.ogType,
    }),
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Soins des ongles', url: '/fr-ca/nail-care'},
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

/** @typedef {import('./+types/fr-ca.stop-nail-biting-plan').Route} Route */
