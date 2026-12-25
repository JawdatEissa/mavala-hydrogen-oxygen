/**
 * /blog/do-bitter-nail-polishes-work — does a bitter nail polish actually work?
 *
 * Phase 2.2 of docs/CONTENT-PLAN-2026-H2.md, promoted on 2026-09-04 by the
 * GSC pass. "most bitter nail polish" is 141 impressions at position 12.5
 * with zero clicks — the largest non-brand term the site does not rank
 * properly for — and it is unwinnable from a PDP, because a product page
 * cannot answer a comparison query. Twelve more queries arrive here through
 * competitor brand names. Those visitors are comparing, and the plan's
 * guardrail applies: keep it honest, including where bitter polish does not
 * work, or it becomes a duplicate PDP that ranks for nothing.
 *
 * It keeps its own route rather than rendering through `blog.$handle.jsx`
 * because the generic blog renderer only emits BlogPosting + BreadcrumbList,
 * and this page needs FAQPage as well. Route precedence: this is a
 * static path, so React Router ranks it above the dynamic `/blog/:handle` —
 * the same arrangement as the three guides already live.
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
  BITTER_SEO,
  BITTER_META,
  BITTER_ANSWER,
  BITTER_CONTENT,
  BITTER_FAQS,
  BITTER_PRODUCT_HANDLES,
} from '~/data/do-bitter-polishes-work';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = BITTER_META.path;
const ALT_PATH = BITTER_META.frPath;
const LANG = 'en';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of BITTER_PRODUCT_HANDLES) {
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
  const seo = BITTER_SEO[LANG];
  const ogImage = `${origin}${BITTER_META.image}`;
  const enUrl = `${origin}${BITTER_META.path}`;
  const frUrl = `${origin}${BITTER_META.frPath}`;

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
        datePublished: BITTER_META.datePublished,
        dateModified: BITTER_META.dateModified,
        authorName: BITTER_META.author,
        keywords: BITTER_META.tags,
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
    // FAQPage is the point of this page for answer engines: the GSC data that
    // prompted it is dominated by question-shaped queries sitting at position
    // 1-3 with no clicks, which is Google AI Mode grounding an answer on us.
    {'script:ld+json': seoFaqJsonLd(BITTER_FAQS, 'en')},
  ];
};

export default function DoBitterPolishesWorkRoute() {
  const {products} = useLoaderData();
  const content = {...BITTER_CONTENT[LANG], answer: BITTER_ANSWER[LANG]};

  return (
    <GuideArticle
      lang={LANG}
      content={content}
      meta={BITTER_META}
      seo={BITTER_SEO[LANG]}
      faqs={BITTER_FAQS}
      products={products}
      ctas={[
        {label: 'Shop Mavala Stop', path: '/products/mavala-stop', primary: true},
        {label: 'Read the 33-day plan', path: '/blog/stop-nail-biting-plan'},
      ]}
    />
  );
}

// Note: ALT_PATH is exported for the sitemap/hreflang audit script in
// scripts/, which reads route files statically rather than importing them.
export const ALTERNATE_PATH = ALT_PATH;
