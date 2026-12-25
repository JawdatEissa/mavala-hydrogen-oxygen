/**
 * /blog/nail-biting-in-children — nail biting and thumb sucking in children, by age.
 *
 * Built 2026-09-04 from the GSC pass on /products/mavala-stop. The kids
 * cluster is 67 queries and 353 impressions at an average position of 4.2 —
 * strong rankings, 1.70% CTR — and the thumb-sucking cluster is 64
 * impressions at position 12.8 with zero clicks, because nothing on the site
 * is about thumb sucking. A parent asking whether this is safe for a two year
 * old does not want a product page; this is the page they wanted.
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
  CHILDREN_SEO,
  CHILDREN_META,
  CHILDREN_ANSWER,
  CHILDREN_CONTENT,
  CHILDREN_FAQS,
  CHILDREN_PRODUCT_HANDLES,
} from '~/data/nail-biting-children';
import {
  originFor,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  articleJsonLd as seoArticleJsonLd,
} from '~/lib/seo';

const PATH = CHILDREN_META.path;
const ALT_PATH = CHILDREN_META.frPath;
const LANG = 'en';

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of CHILDREN_PRODUCT_HANDLES) {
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
  const seo = CHILDREN_SEO[LANG];
  const ogImage = `${origin}${CHILDREN_META.image}`;
  const enUrl = `${origin}${CHILDREN_META.path}`;
  const frUrl = `${origin}${CHILDREN_META.frPath}`;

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
        datePublished: CHILDREN_META.datePublished,
        dateModified: CHILDREN_META.dateModified,
        authorName: CHILDREN_META.author,
        keywords: CHILDREN_META.tags,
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
    {'script:ld+json': seoFaqJsonLd(CHILDREN_FAQS, 'en')},
  ];
};

export default function NailBitingInChildrenRoute() {
  const {products} = useLoaderData();
  const content = {...CHILDREN_CONTENT[LANG], answer: CHILDREN_ANSWER[LANG]};

  return (
    <GuideArticle
      lang={LANG}
      content={content}
      meta={CHILDREN_META}
      seo={CHILDREN_SEO[LANG]}
      faqs={CHILDREN_FAQS}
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
