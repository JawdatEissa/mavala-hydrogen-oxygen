/**
 * /fr-ca/blog/prostaglandin-free-lash-serum — le guide des sérums à cils.
 *
 * French twin of `blog.prostaglandin-free-lash-serum.jsx`. Shipped at the same
 * time as the English page, deliberately: the nail-concern pages are the
 * cautionary tale, where shipping EN-only created an hreflang workaround that
 * stayed in place for months.
 *
 * The French copy in ~/data/prostaglandin-free-lash-serum is written in French,
 * not translated. Terms targeted: "sérum cils sans prostaglandine", "sérum
 * pousse cils", "sérum cils effets secondaires", "sérum cils danger". The
 * Health Canada citation matters more in French than in English — Quebec buyers
 * of imported serums are exactly the audience for it.
 *
 * The slug stays English so the EN and FR URLs remain a matched pair for
 * hreflang, which is the convention the first three guides set.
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

const PATH = LASH_META.frPath;
const EN_PATH = LASH_META.path;

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({request}) {
  const products = [];
  for (const handle of LASH_PRODUCT_HANDLES) {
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
  const seo = LASH_SEO.fr;
  const ogImage = `${origin}${LASH_META.image}`;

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
        datePublished: LASH_META.datePublished,
        dateModified: LASH_META.dateModified,
        authorName: LASH_META.author,
        keywords: LASH_META.tagsFr,
        inLanguage: 'fr-CA',
        url,
      }),
    },
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Blogue', url: '/fr-ca/blog'},
        {name: 'Sérums à cils sans prostaglandine', url: PATH},
      ]),
    },
    {
      'script:ld+json': seoHowToJsonLd({
        name: 'Comment utiliser un sérum à cils — la routine de 8 semaines',
        description: LASH_ANSWER.fr,
        url,
        totalTime: 'P8W',
        supply: [
          'Sérum à cils sans prostaglandine MAVALA Double-Lash',
          'Démaquillant pour les yeux',
        ],
        steps: LASH_STEPS.fr,
        lang: 'fr',
      }),
    },
    {'script:ld+json': seoFaqJsonLd(LASH_FAQS, 'fr')},
  ];
};

export default function SerumCilsSansProstaglandineRoute() {
  const {products} = useLoaderData();
  return <ProstaglandinFreeLashSerum lang="fr" products={products} />;
}

/** @typedef {import('./+types/fr-ca.blog.prostaglandin-free-lash-serum').Route} Route */
