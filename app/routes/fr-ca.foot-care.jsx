/**
 * Soins des pieds en français — /fr-ca/foot-care
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './foot-care';

/** @type {import('./foot-care').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Soins des pieds Mavala Canada | Produits suisses pour les pieds',
    description:
      'Magasinez les soins des pieds Mavala Canada : produits suisses pour des pieds doux, lisses et frais. Exfoliants, crèmes et traitements du laboratoire genevois. Livraison gratuite dès 74,99 $.',
    url: `${PROD_ORIGIN}/fr-ca/foot-care`,
    enUrl: `${PROD_ORIGIN}/foot-care`,
    frUrl: `${PROD_ORIGIN}/fr-ca/foot-care`,
    lang: 'fr',
  });
