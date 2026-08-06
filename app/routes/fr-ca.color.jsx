/**
 * Vernis à ongles en français — /fr-ca/color
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './color';

/** @type {import('./color').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Vernis à ongles Mavala Canada | Mini Color 100+ teintes suisses',
    description:
      'Magasinez les vernis à ongles Mini Color de Mavala Canada : formule respirante, 13-free et végane. Plus de 100 teintes dans l\u2019iconique format suisse de 5 ml. Livraison gratuite dès 74,99 $.',
    url: `${PROD_ORIGIN}/fr-ca/color`,
    enUrl: `${PROD_ORIGIN}/color`,
    frUrl: `${PROD_ORIGIN}/fr-ca/color`,
    lang: 'fr',
  });
