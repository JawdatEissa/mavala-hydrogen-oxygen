/**
 * /blog/why-do-i-bite-my-nails — the behaviour, not the nail.
 *
 * Phase 2.1 of docs/CONTENT-PLAN-2026-H2.md ("The Psychology of Nail Biting:
 * Why It Is a Reflex, Not a Choice") — the last unshipped piece of the
 * nail-biting pillar, and the pillar is the cluster that demonstrably works:
 * the 2026-09-04 GSC pass recorded 302 non-brand queries on the Mavala Stop
 * PDP alone, against zero in July.
 *
 * That same pass surfaced the query set this page is for, sitting on a
 * product page that structurally cannot answer it: "is nail biting a sign of
 * ocd", "anxiety biting nails", "why do i bite my nails", "nail biting
 * medicine". A PDP is the wrong destination for a why question.
 *
 * This is the fourth nail-biting page, so the cannibalisation guardrail is
 * tighter than it was for the third. The split, in one line: the concern page
 * describes the nail, this page describes the person, the plan page gives the
 * protocol, and the comparison page evaluates products. The full assignment
 * is in the header of `~/data/why-do-i-bite-my-nails`.
 *
 * It keeps its own route rather than rendering through `blog.$handle.jsx`
 * because the generic blog renderer only emits BlogPosting + BreadcrumbList,
 * and this page needs FAQPage as well. Route precedence: this is a static
 * path, so React Router ranks it above the dynamic `/blog/:handle` — the same
 * arrangement as the five guides already live.
 *
 * It is also listed in `blogs.json` (metadata only, no content_blocks) so the
 * blog index, the related-post cards and the sitemap pick it up for free.
 * Nothing ever renders those empty blocks, because this route shadows the
 * dynamic one.
 *
 * No legacy redirect exists for this URL and none should be created — it has
 * only ever been served from here.
 */
import {useLoaderData} from 'react-router';
import {GuideArticle} from '~/components/GuideArticle';
import {findScrapedProductFlexible} from '~/lib/scraped-products.server';
import {
  WHYBITE_SEO,
  WHYBITE_META,
  WHYBITE_ANSWER,
  WHYBITE_CONTENT,
  WHYBITE_FAQS,
  WHYBITE_PRODUCT_HANDLES,
} from '~/data/why-do-i-bite-my-nails';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = WHYBITE_META.path;
const ALT_PATH = WHYBITE_META.frPath;
const LANG = 'en';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of WHYBITE_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
    // A handle that stops resolving makes the card disappear rather than
    // throwing the route — three silent failures in July came from config
    // keyed to handles that did not exist.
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
  const seo = WHYBITE_SEO[LANG];
  const ogImage = `${origin}${WHYBITE_META.image}`;
  const enUrl = `${origin}${WHYBITE_META.path}`;
  const frUrl = `${origin}${WHYBITE_META.frPath}`;

  return [
    ...seoBuildMeta({
      title: seo.title,
      description: seo.description,
      url,
      enUrl,
      frUrl,
      lang: LANG,
      ogType: seo.ogType,
      ogImage,
    }),
    {
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: WHYBITE_META.datePublished,
        dateModified: WHYBITE_META.dateModified,
        authorName: WHYBITE_META.author,
        keywords: WHYBITE_META.tags,
        inLanguage: 'en-CA',
        url,
      }),
    },
    {
      // The trail has to match the URL or Google drops the breadcrumb.
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Home', url: '/'},
        {name: 'Blog', url: '/blog'},
        {name: seo.h1, url: PATH},
      ]),
    },
    // FAQPage is the point of this page for answer engines. Every query this
    // page targets is question-shaped, and the 09-04 pass showed that shape
    // already ranking at position 1-3 on the PDP with zero clicks, which is
    // AI Mode grounding an answer on us. The answers are written to survive
    // being quoted without the page around them.
    {'script:ld+json': seoFaqJsonLd(WHYBITE_FAQS, 'en')},
  ];
};

export default function WhyDoIBiteMyNailsRoute() {
  const {products} = useLoaderData();
  const content = {...WHYBITE_CONTENT[LANG], answer: WHYBITE_ANSWER[LANG]};

  return (
    <GuideArticle
      lang={LANG}
      content={content}
      meta={WHYBITE_META}
      seo={WHYBITE_SEO[LANG]}
      faqs={WHYBITE_FAQS}
      products={products}
      ctas={[
        {
          label: 'Read the 33-day plan',
          path: '/blog/stop-nail-biting-plan',
          primary: true,
        },
        {label: 'Shop Mavala Stop', path: '/products/mavala-stop'},
      ]}
    />
  );
}

// Note: ALT_PATH is exported for the sitemap/hreflang audit script in
// scripts/, which reads route files statically rather than importing them.
export const ALTERNATE_PATH = ALT_PATH;
