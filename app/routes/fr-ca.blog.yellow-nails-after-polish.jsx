/**
 * /fr-ca/blog/yellow-nails-after-polish — pourquoi les ongles jaunissent sous
 * le vernis, et ce qui les blanchit vraiment.
 *
 * French twin of `blog.yellow-nails-after-polish.jsx`, shipped the same day.
 * Written in French rather than translated; the slug stays English so the EN
 * and FR URLs remain a matched pair for hreflang.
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

const PATH = YELLOW_META.frPath;
const ALT_PATH = YELLOW_META.path;
const LANG = 'fr';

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
        keywords: YELLOW_META.tagsFr,
        inLanguage: 'fr-CA',
        url,
      }),
    },
    {
      // The trail has to match the URL or Google drops the breadcrumb.
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Blogue', url: '/fr-ca/blog'},
        {name: seo.h1, url: PATH},
      ]),
    },
    // FAQPage is the point of this page for answer engines. "Why are my nails
    // yellow", "is it fungus", "how long to grow out" and "does whitening
    // work" are all question-shaped, and the honest answers below are written
    // to survive being quoted without the page around them.
    {'script:ld+json': seoFaqJsonLd(YELLOW_FAQS, 'fr')},
  ];
};

export default function YellowNailsAfterPolishFrRoute() {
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
          label: 'Voir MAVA-WHITE',
          path: '/products/mava-white',
          primary: true,
        },
        {
          label: 'Lire le plan 12 semaines',
          path: '/blog/strengthen-weak-nails-plan',
        },
      ]}
    />
  );
}

// Note: ALT_PATH is exported for the sitemap/hreflang audit script in
// scripts/, which reads route files statically rather than importing them.
export const ALTERNATE_PATH = ALT_PATH;
