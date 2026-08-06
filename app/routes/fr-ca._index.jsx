/**
 * French homepage (/fr-ca).
 *
 * Reuses the English homepage loader and component wholesale — the content
 * is the same visual page. The only difference is the meta function, which
 * emits Quebec French <title>, <meta name="description">, hreflang, and
 * og:locale so that Google indexes and serves the French snippet to fr-CA
 * searchers.
 *
 * When the on-page copy (Hero text, bestseller cards, etc.) is fully
 * translated, replace the default export with a French-specific component.
 */
import {originFor, buildMeta, frUrlFor, enUrlFor} from '~/lib/seo';

// Re-use the English homepage loader and component — only meta differs.
export {loader, default} from './_index';

/**
 * @type {import('./_index').Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  const title =
    'MAVALA | Boutique officielle de soins des ongles suisses au Canada | Depuis 1959';
  const description =
    'MAVALA Canada — la boutique officielle canadienne de MAVALA Suisse. Soins des ongles, vernis à ongles, soins des mains et des yeux fabriqués en Suisse depuis 1959. Livraison gratuite dès 74,99 $.';
  const thumbnailUrl = `${origin}/brand-mission-1.jpg`;
  const frPath = '/fr-ca';
  const frUrl = `${origin}${frPath}`;
  const enUrl = origin; // /

  return [
    ...buildMeta({
      title,
      description,
      url: frUrl,
      enUrl,
      frUrl,
      lang: 'fr',
      ogImage: thumbnailUrl,
    }),
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: frUrl,
        inLanguage: 'fr-CA',
        isPartOf: {'@id': `${origin}/#website`},
      },
    },
  ];
};
