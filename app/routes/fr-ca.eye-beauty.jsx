/**
 * Soins des yeux en français — /fr-ca/eye-beauty
 *
 * Reuses the English loader/component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {loader, default} from './eye-beauty';

/** @type {import('./eye-beauty').Route.MetaFunction} */
export const meta = () =>
  buildMeta({
    title: 'Soins des yeux Mavala Canada | Double-Lash, sérums et contour des yeux',
    description:
      'Magasinez les soins des yeux Mavala Canada : sérum Double-Lash testé en ophtalmologie, Double-Brow, soin contour des yeux et sérums pour cils sans prostaglandine. Fabriqué en Suisse depuis 1959.',
    url: `${PROD_ORIGIN}/fr-ca/eye-beauty`,
    enUrl: `${PROD_ORIGIN}/eye-beauty`,
    frUrl: `${PROD_ORIGIN}/fr-ca/eye-beauty`,
    lang: 'fr',
  });
