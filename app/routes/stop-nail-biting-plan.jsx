/**
 * /stop-nail-biting-plan — the 33-day plan.
 *
 * A first-class page, not a blog post. Blog URLs signal "article"; this is a
 * protocol people are meant to follow, and the Mavala Stop PDP has been
 * promising it in product copy for a long time without it existing.
 * See docs/CONTENT-PLAN-2026-H2.md, Phase 1.
 *
 * Schema: HowTo + FAQPage + BreadcrumbList. HowTo is the point — a dated
 * multi-step protocol is exactly what it is for, and this category barely
 * uses it.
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

const PATH = '/stop-nail-biting-plan';
const FR_PATH = '/fr-ca/stop-nail-biting-plan';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of PLAN_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
    // Silently skipping a missing handle is what caused three separate bugs in
    // July. Handles here are verified against all-products.json; if one ever
    // stops resolving the product simply does not render rather than throwing.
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
  const seo = PLAN_SEO.en;

  return [
    ...seoBuildMeta({
      title: seo.title,
      description: seo.description,
      url,
      enUrl: url,
      frUrl: `${origin}${FR_PATH}`,
      lang: 'en',
      ogType: seo.ogType,
    }),
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Nail Care', url: '/nail-care'},
        {name: 'How to Stop Nail Biting', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'How to stop nail biting in 33 days',
        description: PLAN_ANSWER.en,
        url,
        totalTime: 'P33D',
        supply: ['Mavala Stop bitter nail polish', 'Nail polish remover'],
        steps: PLAN_STEPS.en,
        lang: 'en',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(PLAN_FAQS, 'en')},
  ];
};

export default function StopNailBitingPlanRoute() {
  const {products} = useLoaderData();
  return <StopNailBitingPlan lang="en" products={products} />;
}

/** @typedef {import('./+types/stop-nail-biting-plan').Route} Route */
