/**
 * /blog/stop-nail-biting-plan — the 33-day plan.
 *
 * Lives under /blog/ so it appears in the blog index and in related-post
 * cards, which is where readers look for it. It keeps its own route rather
 * than rendering through `blog.$handle.jsx` because the generic blog renderer
 * only emits Article + BreadcrumbList — this page needs HowTo and FAQPage,
 * and its numbered protocol and FAQ accordion are not expressible as the
 * scraped paragraph/heading/image blocks the generic renderer understands.
 *
 * Route precedence: `/blog/stop-nail-biting-plan` is a static path, so React
 * Router ranks it above the dynamic `/blog/:handle`. Verified against the
 * generated route config — both exist, and the static one wins.
 *
 * It is also listed in `blogs.json` (metadata only, no content_blocks) so the
 * index, related posts and the sitemap pick it up for free. Nothing ever
 * renders those empty blocks, because this route shadows the dynamic one.
 *
 * Previously served at /stop-nail-biting-plan, which now 301s here.
 * See docs/CONTENT-PLAN-2026-H2.md Phase 1 and docs/STOP-NAIL-BITING-PLAN.md.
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

const PATH = PLAN_META.path;
const FR_PATH = PLAN_META.frPath;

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
  const ogImage = `${origin}${PLAN_META.image}`;

  return [
    ...seoBuildMeta({
      title: seo.title,
      description: seo.description,
      url,
      enUrl: url,
      frUrl: `${origin}${FR_PATH}`,
      lang: 'en',
      ogType: seo.ogType,
      ogImage,
    }),
    {
      // It is a blog article that contains a how-to, so it carries both types.
      // BlogPosting gives it the date and author signals every other post has;
      // HowTo is what makes the protocol itself eligible for rich results.
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: PLAN_META.datePublished,
        dateModified: PLAN_META.dateModified,
        authorName: PLAN_META.author,
        keywords: PLAN_META.tags,
        inLanguage: 'en-CA',
        url,
      }),
    },
    {
      // Breadcrumb now reflects the real position in the site: it is a blog
      // article, so the trail must match the URL or Google ignores it.
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Blog', url: '/blog'},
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

/** @typedef {import('./+types/blog.stop-nail-biting-plan').Route} Route */
