/**
 * /blog/yellow-nails-after-polish — why nails go yellow under polish.
 *
 * September 2026 pass. Two reasons this page exists:
 *
 *  - Seasonal. The stain is invisible until the polish comes off, and a
 *    summer of coral and red comes off in September. The demand is annual
 *    and the site had nothing for it.
 *  - Phase 5 of docs/CONTENT-PLAN-2026-H2.md has no content whatsoever.
 *    `nail-white-crayon` carries 112 orders on one PDP with nothing behind
 *    it, and `mava-white` has no supporting page either. The plan's post 5.2
 *    exists to separate the pencil from the whitener, two products buyers
 *    confuse; this page does that inside a question far more people type.
 *
 * The cannibalisation guardrail matters here more than on the nail-biting
 * cluster, because two concern pages already hold yellow-nail intent:
 * `/nail-concern/yellow-stained-dull-nail` and
 * `/nail-concern/lightly-stained-or-yellow-nail` own the diagnosis, the PDP
 * owns the commercial term, and this page owns cause and remedy. See the
 * header of `~/data/yellow-nails-after-polish` for the full assignment.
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
  YELLOW_SEO,
  YELLOW_META,
  YELLOW_ANSWER,
  YELLOW_CONTENT,
  YELLOW_FAQS,
  YELLOW_PRODUCT_HANDLES,
} from '~/data/yellow-nails-after-polish';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = YELLOW_META.path;
const ALT_PATH = YELLOW_META.frPath;
const LANG = 'en';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of YELLOW_PRODUCT_HANDLES) {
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
  const seo = YELLOW_SEO[LANG];
  const ogImage = `${origin}${YELLOW_META.image}`;
  const enUrl = `${origin}${YELLOW_META.path}`;
  const frUrl = `${origin}${YELLOW_META.frPath}`;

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
        datePublished: YELLOW_META.datePublished,
        dateModified: YELLOW_META.dateModified,
        authorName: YELLOW_META.author,
        keywords: YELLOW_META.tags,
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
    // FAQPage is the point of this page for answer engines. "Why are my nails
    // yellow", "is it fungus", "how long to grow out" and "does whitening
    // work" are all question-shaped, and the honest answers below are written
    // to survive being quoted without the page around them.
    {'script:ld+json': seoFaqJsonLd(YELLOW_FAQS, 'en')},
  ];
};

export default function YellowNailsAfterPolishRoute() {
  const {products} = useLoaderData();
  const content = {...YELLOW_CONTENT[LANG], answer: YELLOW_ANSWER[LANG]};

  return (
    <GuideArticle
      lang={LANG}
      content={content}
      meta={YELLOW_META}
      seo={YELLOW_SEO[LANG]}
      faqs={YELLOW_FAQS}
      products={products}
      ctas={[
        {
          label: 'Shop MAVA-WHITE',
          path: '/products/mava-white',
          primary: true,
        },
        {
          label: 'Read the 12-week plan for weak nails',
          path: '/blog/strengthen-weak-nails-plan',
        },
      ]}
    />
  );
}

// Note: ALT_PATH is exported for the sitemap/hreflang audit script in
// scripts/, which reads route files statically rather than importing them.
export const ALTERNATE_PATH = ALT_PATH;
