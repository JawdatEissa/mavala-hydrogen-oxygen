/**
 * /blog/strengthen-weak-nails-plan — the 12-week weak-nail plan.
 *
 * Phase 6 of docs/CONTENT-PLAN-2026-H2.md, built to the pattern Phase 1
 * established. It keeps its own route rather than rendering through
 * `blog.$handle.jsx` because the generic blog renderer only emits BlogPosting +
 * BreadcrumbList — this page needs HowTo and FAQPage, and its numbered protocol
 * and FAQ accordion are not expressible as the scraped paragraph/heading/image
 * blocks that renderer understands.
 *
 * Route precedence: `/blog/strengthen-weak-nails-plan` is a static path, so
 * React Router ranks it above the dynamic `/blog/:handle`. Same arrangement as
 * the 33-day plan, which has been live under /blog/ since 2026-08-06.
 *
 * It is also listed in `blogs.json` (metadata only, no content_blocks) so the
 * index, related posts and the sitemap pick it up for free. Nothing ever
 * renders those empty blocks, because this route shadows the dynamic one.
 *
 * No legacy redirect route exists for this page and none should be created —
 * unlike the 33-day plan it has only ever been served from this URL.
 */
import {useLoaderData} from 'react-router';
import {StrengthenWeakNailsPlan} from '~/components/StrengthenWeakNailsPlan';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {
  WEAK_NAILS_SEO,
  WEAK_NAILS_META,
  WEAK_NAILS_ANSWER,
  WEAK_NAILS_STEPS,
  WEAK_NAILS_FAQS,
  WEAK_NAILS_PRODUCT_HANDLES,
} from '~/data/strengthen-weak-nails-plan';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  howToJsonLd as seoHowToJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = WEAK_NAILS_META.path;
const FR_PATH = WEAK_NAILS_META.frPath;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of WEAK_NAILS_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
    // Silently skipping a missing handle is what caused three separate bugs in
    // July. Handles here are verified against all-products.json by
    // scripts/verify-strengthen-weak-nails-plan.cjs; if one ever stops
    // resolving the product simply does not render rather than throwing.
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
  const seo = WEAK_NAILS_SEO.en;
  const ogImage = `${origin}${WEAK_NAILS_META.image}`;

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
      // A blog article that contains a how-to, so it carries both types.
      // BlogPosting gives it the date and author signals every other post has;
      // HowTo is what makes the routine itself eligible for rich results.
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: WEAK_NAILS_META.datePublished,
        dateModified: WEAK_NAILS_META.dateModified,
        authorName: WEAK_NAILS_META.author,
        keywords: WEAK_NAILS_META.tags,
        inLanguage: 'en-CA',
        url,
      }),
    },
    {
      // The trail must match the URL or Google ignores it.
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Blog', url: '/blog'},
        {name: 'How to Strengthen Weak Nails', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'How to strengthen weak nails in 12 weeks',
        description: WEAK_NAILS_ANSWER.en,
        url,
        totalTime: 'P12W',
        supply: [
          'MAVALA Scientifique K+ nail hardener',
          'Nail polish remover',
          'Emery board',
          'Nutritive nail cream',
        ],
        steps: WEAK_NAILS_STEPS.en,
        lang: 'en',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(WEAK_NAILS_FAQS, 'en')},
  ];
};

export default function StrengthenWeakNailsPlanRoute() {
  const {products} = useLoaderData();
  return <StrengthenWeakNailsPlan lang="en" products={products} />;
}

/** @typedef {import('./+types/blog.strengthen-weak-nails-plan').Route} Route */
