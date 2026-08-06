/**
 * Soins des mains en français — /fr-ca/hand-care
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './hand-care';

/** @type {import('./hand-care').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Soins des mains Mavala Canada | Crèmes et traitements suisses',
    description:
      'Magasinez les soins des mains Mavala Canada : programme suisse de soins pour réparer et protéger les mains. Crème prébiotique, soin de nuit et traitements pour des mains douces.',
    url: `${PROD_ORIGIN}/fr-ca/hand-care`,
    enUrl: `${PROD_ORIGIN}/hand-care`,
    frUrl: `${PROD_ORIGIN}/fr-ca/hand-care`,
    lang: 'fr',
  });
