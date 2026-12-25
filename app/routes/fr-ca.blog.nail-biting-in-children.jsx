/**
 * /fr-ca/blog/nail-biting-in-children — ongles rongés et succion du pouce chez l’enfant.
 *
 * French twin of `blog.nail-biting-in-children.jsx`, shipped the same day.
 * The content plan's rule is bilingual from the start: the nail-concern pages
 * are the cautionary tale, where shipping EN-only created an hreflang
 * workaround that stayed in place for months. The French copy is written in
 * French rather than translated, and the slug stays English so the EN and FR
 * URLs remain a matched pair for hreflang.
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

const PATH = CHILDREN_META.frPath;
const ALT_PATH = CHILDREN_META.path;
const LANG = 'fr';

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
        keywords: CHILDREN_META.tagsFr,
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
    // FAQPage is the point of this page for answer engines: the GSC data that
    // prompted it is dominated by question-shaped queries sitting at position
    // 1-3 with no clicks, which is Google AI Mode grounding an answer on us.
    {'script:ld+json': seoFaqJsonLd(CHILDREN_FAQS, 'fr')},
  ];
};

export default function NailBitingInChildrenFrRoute() {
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
        {label: 'Voir Mavala Stop', path: '/products/mavala-stop', primary: true},
        {label: 'Lire le plan 33 jours', path: '/blog/stop-nail-biting-plan'},
      ]}
    />
  );
}

// Note: ALT_PATH is exported for the sitemap/hreflang audit script in
// scripts/, which reads route files statically rather than importing them.
export const ALTERNATE_PATH = ALT_PATH;
