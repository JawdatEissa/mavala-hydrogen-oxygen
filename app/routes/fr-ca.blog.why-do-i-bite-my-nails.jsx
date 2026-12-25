/**
 * /fr-ca/blog/why-do-i-bite-my-nails — pourquoi on se ronge les ongles.
 *
 * French twin of `blog.why-do-i-bite-my-nails.jsx`, shipped the same day.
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

const PATH = WHYBITE_META.frPath;
const ALT_PATH = WHYBITE_META.path;
const LANG = 'fr';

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
        keywords: WHYBITE_META.tagsFr,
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
    // FAQPage is the point of this page for answer engines. Every query this
    // page targets is question-shaped, and the 09-04 pass showed that shape
    // already ranking at position 1-3 on the PDP with zero clicks, which is
    // AI Mode grounding an answer on us. The answers are written to survive
    // being quoted without the page around them.
    {'script:ld+json': seoFaqJsonLd(WHYBITE_FAQS, 'fr')},
  ];
};

export default function WhyDoIBiteMyNailsFrRoute() {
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
          label: 'Lire le plan 33 jours',
          path: '/blog/stop-nail-biting-plan',
          primary: true,
        },
        {label: 'Voir Mavala Stop', path: '/products/mavala-stop'},
      ]}
    />
  );
}

// Note: ALT_PATH is exported for the sitemap/hreflang audit script in
// scripts/, which reads route files statically rather than importing them.
export const ALTERNATE_PATH = ALT_PATH;
