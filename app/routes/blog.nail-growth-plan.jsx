/**
 * /blog/nail-growth-plan — the 6-week nail growth routine.
 *
 * Third guide in the series (see docs/CONTENT-PLAN-2026-H2.md), built to the
 * pattern Phase 1 established. It keeps its own route rather than rendering
 * through `blog.$handle.jsx` because the generic blog renderer only emits
 * BlogPosting + BreadcrumbList — this page needs HowTo and FAQPage, and its
 * numbered routine and FAQ accordion are not expressible as the scraped
 * paragraph/heading/image blocks that renderer understands.
 *
 * Route precedence: `/blog/nail-growth-plan` is a static path, so React Router
 * ranks it above the dynamic `/blog/:handle`. Same arrangement as the other two
 * guides, both live.
 *
 * It is also listed in `blogs.json` (metadata only, no content_blocks) so the
 * index, related posts and the sitemap pick it up for free. Nothing ever
 * renders those empty blocks, because this route shadows the dynamic one.
 *
 * No legacy redirect route exists for this page and none should be created —
 * it has only ever been served from this URL.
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

const PATH = NAIL_GROWTH_META.path;
const FR_PATH = NAIL_GROWTH_META.frPath;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of NAIL_GROWTH_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
    // Silently skipping a missing handle is what caused three separate bugs in
    // July. Handles here are verified against all-products.json by
    // scripts/verify-nail-growth-plan.cjs; if one ever stops resolving the
    // product simply does not render rather than throwing.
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
  const seo = NAIL_GROWTH_SEO.en;
  const ogImage = `${origin}${NAIL_GROWTH_META.image}`;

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
      // A blog article containing a how-to, so it carries both types.
      // BlogPosting gives it the date and author signals every other post has;
      // HowTo is what makes the routine itself eligible for rich results.
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: NAIL_GROWTH_META.datePublished,
        dateModified: NAIL_GROWTH_META.dateModified,
        authorName: NAIL_GROWTH_META.author,
        keywords: NAIL_GROWTH_META.tags,
        inLanguage: 'en-CA',
        url,
      }),
    },
    {
      // The trail must match the URL or Google ignores it.
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Blog', url: '/blog'},
        {name: 'Why Your Nails Aren’t Growing', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'The 6-week night routine for nail growth',
        description: NAIL_GROWTH_ANSWER.en,
        url,
        totalTime: 'P6W',
        supply: [
          'MAVALA Nailactan nutritive nail cream',
          'Emery board',
          'Household gloves',
        ],
        steps: NAIL_GROWTH_STEPS.en,
        lang: 'en',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(NAIL_GROWTH_FAQS, 'en')},
  ];
};

export default function NailGrowthPlanRoute() {
  const {products} = useLoaderData();
  return <NailGrowthPlan lang="en" products={products} />;
}

/** @typedef {import('./+types/blog.nail-growth-plan').Route} Route */
