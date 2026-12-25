/**
 * /blog/prostaglandin-free-lash-serum — the lash serum ingredient guide.
 *
 * Phase 3 of docs/CONTENT-PLAN-2026-H2.md, built to the pattern the first three
 * guides established. It keeps its own route rather than rendering through
 * `blog.$handle.jsx` because the generic blog renderer only emits BlogPosting +
 * BreadcrumbList — this page needs HowTo and FAQPage, and its numbered routine,
 * evidence split and FAQ accordion are not expressible as the scraped
 * paragraph/heading/image blocks that renderer understands.
 *
 * Route precedence: `/blog/prostaglandin-free-lash-serum` is a static path, so
 * React Router ranks it above the dynamic `/blog/:handle`.
 *
 * Also listed in `blogs.json` (metadata only, no content_blocks) so the index,
 * related posts and the sitemap pick it up for free. Nothing renders those
 * empty blocks, because this route shadows the dynamic one.
 *
 * ⚠️ Before editing the copy, read the Phase 3 non-negotiables at the top of
 * ~/data/prostaglandin-free-lash-serum. This is the one cluster in the plan
 * with real legal exposure: the interesting content is about an ingredient
 * class other companies use, and it stays about the chemistry.
 */
import {useLoaderData} from 'react-router';
import {ProstaglandinFreeLashSerum} from '~/components/ProstaglandinFreeLashSerum';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {
  LASH_SEO,
  LASH_META,
  LASH_ANSWER,
  LASH_STEPS,
  LASH_FAQS,
  LASH_PRODUCT_HANDLES,
} from '~/data/prostaglandin-free-lash-serum';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  howToJsonLd as seoHowToJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = LASH_META.path;
const FR_PATH = LASH_META.frPath;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of LASH_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
    // Silently skipping a missing handle is what caused three separate bugs in
    // July. Handles here are verified against all-products.json by
    // scripts/verify-lash-serum-guide.cjs; if one ever stops resolving the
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
  const seo = LASH_SEO.en;
  const ogImage = `${origin}${LASH_META.image}`;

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
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: LASH_META.datePublished,
        dateModified: LASH_META.dateModified,
        authorName: LASH_META.author,
        keywords: LASH_META.tags,
        inLanguage: 'en-CA',
        url,
      }),
    },
    {
      // The trail must match the URL or Google ignores it.
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Blog', url: '/blog'},
        {name: 'Prostaglandin-Free Lash Serums', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'How to use a lash serum — the 8-week routine',
        description: LASH_ANSWER.en,
        url,
        totalTime: 'P8W',
        supply: [
          'MAVALA Double-Lash prostaglandin-free lash serum',
          'Eye make-up remover',
        ],
        steps: LASH_STEPS.en,
        lang: 'en',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(LASH_FAQS, 'en')},
  ];
};

export default function ProstaglandinFreeLashSerumRoute() {
  const {products} = useLoaderData();
  return <ProstaglandinFreeLashSerum lang="en" products={products} />;
}

/** @typedef {import('./+types/blog.prostaglandin-free-lash-serum').Route} Route */
