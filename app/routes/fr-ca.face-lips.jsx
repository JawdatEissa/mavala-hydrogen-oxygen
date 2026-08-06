/**
 * Visage et lèvres en français — /fr-ca/face-lips
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './face-lips';

/** @type {import('./face-lips').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Visage et lèvres Mavala Canada | Soins suisses et baumes à lèvres',
    description:
      'Magasinez les soins visage et lèvres Mavala Canada : soins de la peau suisses, baumes à lèvres, rouges à lèvres, sérums anti-âge et fonds de teint du laboratoire genevois. Livraison gratuite dès 74,99 $.',
    url: `${PROD_ORIGIN}/fr-ca/face-lips`,
    enUrl: `${PROD_ORIGIN}/face-lips`,
    frUrl: `${PROD_ORIGIN}/fr-ca/face-lips`,
    lang: 'fr',
  });
