/**
 * La marque en français — /fr-ca/the-brand
 *
 * Reuses the English brand page component; French meta for SEO/hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './the-brand';

/** @type {import('./the-brand').Route.MetaFunction} */
export const meta = () => {
  const origin = PROD_ORIGIN;
  const thumbnailUrl = `${origin}/MAVALA_GROUP.jpg`;

  return [
    ...buildMeta({
      title:
        'La marque | MAVALA Canada — Héritage beauté suisse depuis 1959',
      description:
        'Découvrez l\u2019histoire de MAVALA Canada : l\u2019héritage, la mission et l\u2019engagement de MAVALA Suisse depuis 1959. Laboratoire genevois indépendant, sans cruauté, disponible partout au Canada.',
      url: `${origin}/fr-ca/the-brand`,
      enUrl: `${origin}/the-brand`,
      frUrl: `${origin}/fr-ca/the-brand`,
      lang: 'fr',
      ogImage: thumbnailUrl,
    }),
  ];
};
