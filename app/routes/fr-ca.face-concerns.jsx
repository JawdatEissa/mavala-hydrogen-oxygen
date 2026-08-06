/**
 * Préoccupations du visage en français — /fr-ca/face-concerns
 *
 * Reuses the English component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {default} from './face-concerns';

export const meta = () =>
  buildMeta({
    title: 'Préoccupations du visage | Mavala Suisse',
    description:
      'Identifiez votre préoccupation cutanée et trouvez le soin visage Mavala adapté. Produits suisses de qualité pour rides, teint terne, peau déshydratée et plus.',
    url: `${PROD_ORIGIN}/fr-ca/face-concerns`,
    enUrl: `${PROD_ORIGIN}/face-concerns`,
    frUrl: `${PROD_ORIGIN}/fr-ca/face-concerns`,
    lang: 'fr',
  });
