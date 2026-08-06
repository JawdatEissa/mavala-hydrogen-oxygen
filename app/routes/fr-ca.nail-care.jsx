/**
 * Soins des ongles en français — /fr-ca/nail-care
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang (was previously re-exporting the EN meta,
 * which pointed the canonical at the English URL).
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './nail-care';

/** @type {import('./nail-care').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Soins des ongles Mavala Canada | Traitements suisses pour ongles',
    description:
      'Magasinez les soins des ongles Mavala Canada : durcisseur Scientifique K+, soins des cuticules, camouflage et traitements pénétrants du laboratoire suisse fondé en 1959. Livraison gratuite dès 74,99 $.',
    url: `${PROD_ORIGIN}/fr-ca/nail-care`,
    enUrl: `${PROD_ORIGIN}/nail-care`,
    frUrl: `${PROD_ORIGIN}/fr-ca/nail-care`,
    lang: 'fr',
  });
