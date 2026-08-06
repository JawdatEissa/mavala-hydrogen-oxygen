import {useLocation} from 'react-router';

const FR_PREFIX = '/fr-ca';

/**
 * Returns 'fr' when the current route is under /fr-ca, otherwise 'en'.
 */
export function useLocale() {
  const {pathname} = useLocation();
  return pathname === FR_PREFIX || pathname.startsWith(`${FR_PREFIX}/`)
    ? 'fr'
    : 'en';
}

/**
 * Returns a translator function: t(enString, frString) → the right one.
 */
export function useT() {
  const lang = useLocale();
  return (en, fr) => (lang === 'fr' ? fr : en);
}

/**
 * Prefix a path with /fr-ca when on a French page.
 * Useful for internal links that should stay in-locale.
 */
export function useLocalePath() {
  const lang = useLocale();
  return (path) => (lang === 'fr' ? `${FR_PREFIX}${path}` : path);
}
