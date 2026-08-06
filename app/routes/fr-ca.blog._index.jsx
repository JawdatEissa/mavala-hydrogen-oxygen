/**
 * Blogue en français — /fr-ca/blog
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './blog._index';

/** @type {import('./blog._index').Route.MetaFunction} */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || PROD_ORIGIN;
  const title =
    'Conseils beauté, soins des ongles et tutoriels | Blogue MAVALA Canada';
  const description =
    'Découvrez des conseils beauté, des astuces pour les ongles, des tutoriels manucure et des articles bien-être des experts MAVALA Suisse au Canada.';
  const url = `${origin}/fr-ca/blog`;
  const enUrl = `${origin}/blog`;

  return buildMeta({
    title,
    description,
    url,
    enUrl,
    frUrl: url,
    lang: 'fr',
  });
};
