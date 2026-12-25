/**
 * /fr-ca/blog/strengthen-weak-nails-plan — le plan 12 semaines.
 *
 * French twin of `blog.strengthen-weak-nails-plan.jsx`. Shipped at the same
 * time as the English page, deliberately: the nail-concern pages are the
 * cautionary tale, where shipping EN-only created an hreflang workaround that
 * stayed in place for months.
 *
 * The French copy in ~/data/strengthen-weak-nails-plan is written in French,
 * not translated. The terms targeted are the ones people actually type —
 * "ongles cassants", "ongles mous", "ongles dédoublés", "durcisseur d'ongles" —
 * rather than the tidier clinical vocabulary nobody searches.
 *
 * The slug stays English so the EN and FR URLs remain a matched pair for
 * hreflang, which is the convention the 33-day plan set.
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

const PATH = WEAK_NAILS_META.frPath;
const EN_PATH = WEAK_NAILS_META.path;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of WEAK_NAILS_PRODUCT_HANDLES) {
    const scraped = await findScrapedProductFlexible(handle, request);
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
  const seo = WEAK_NAILS_SEO.fr;
  const ogImage = `${origin}${WEAK_NAILS_META.image}`;

  return [
    ...seoBuildMeta({
      title: seo.title,
      description: seo.description,
      url,
      enUrl: `${origin}${EN_PATH}`,
      frUrl: url,
      lang: 'fr',
      ogType: seo.ogType,
      ogImage,
    }),
    {
      'script:ld+json': seoArticleJsonLd({
        title: seo.h1,
        description: seo.description,
        image: ogImage,
        datePublished: WEAK_NAILS_META.datePublished,
        dateModified: WEAK_NAILS_META.dateModified,
        authorName: WEAK_NAILS_META.author,
        keywords: WEAK_NAILS_META.tagsFr,
        inLanguage: 'fr-CA',
        url,
      }),
    },
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Blogue', url: '/fr-ca/blog'},
        {name: 'Ongles mous et cassants', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'Comment fortifier des ongles mous et cassants en 12 semaines',
        description: WEAK_NAILS_ANSWER.fr,
        url,
        totalTime: 'P12W',
        supply: [
          "Durcisseur d'ongles MAVALA Scientifique K+",
          'Dissolvant à vernis à ongles',
          'Lime à ongles',
          'Crème nutritive pour les ongles',
        ],
        steps: WEAK_NAILS_STEPS.fr,
        lang: 'fr',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(WEAK_NAILS_FAQS, 'fr')},
  ];
};

export default function PlanOnglesFragilesRoute() {
  const {products} = useLoaderData();
  return <StrengthenWeakNailsPlan lang="fr" products={products} />;
}

/** @typedef {import('./+types/fr-ca.blog.strengthen-weak-nails-plan').Route} Route */
