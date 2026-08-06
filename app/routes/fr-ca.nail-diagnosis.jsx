/**
 * Diagnostic des ongles en français — /fr-ca/nail-diagnosis
 *
 * Reuses the English component; French meta with self-canonical
 * and reciprocal hreflang.
 */
import {buildMeta, PROD_ORIGIN} from '~/lib/seo';

export {default} from './nail-diagnosis';

export const meta = () =>
  buildMeta({
    title: 'Diagnostic des ongles | Mavala Canada',
    description:
      "Plus de 65 ans d'expertise suisse en soins des ongles. Identifiez votre problème d'ongle et découvrez le traitement ciblé Mavala Canada. Livraison gratuite dès 74,99 $.",
    url: `${PROD_ORIGIN}/fr-ca/nail-diagnosis`,
    enUrl: `${PROD_ORIGIN}/nail-diagnosis`,
    frUrl: `${PROD_ORIGIN}/fr-ca/nail-diagnosis`,
    lang: 'fr',
  });
