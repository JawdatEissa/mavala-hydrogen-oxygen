/**
 * Coffrets cadeaux en français — /fr-ca/collections/gifts
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './collections.gifts';

/** @type {import('./collections.gifts').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Coffrets cadeaux | Mavala Canada — Ensembles beauté suisses',
    description:
      'Découvrez les coffrets cadeaux beauté suisses Mavala pour toutes les occasions : Saint-Valentin, fête des mères, Noël et toute l\u2019année. Livraison gratuite dès 74,99 $.',
    url: `${PROD_ORIGIN}/fr-ca/collections/gifts`,
    enUrl: `${PROD_ORIGIN}/collections/gifts`,
    frUrl: `${PROD_ORIGIN}/fr-ca/collections/gifts`,
    lang: 'fr',
  });
