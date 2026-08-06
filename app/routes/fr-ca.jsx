/**
 * Layout route for all /fr-ca/* pages.
 *
 * Responsibilities:
 *  - Set the mavala_lang=fr cookie so the language preference persists across
 *    navigations (read by the LanguageBanner and language toggle UI).
 *  - Render child routes without adding any wrapper UI. The <html lang="fr-CA">
 *    attribute is handled in root.jsx's Layout component via useLocation().
 *
 * Cookie spec: 1-year, SameSite=Lax, Path=/ so it covers every page and
 * survives navigation back to the English storefront.
 */
import {data} from 'react-router';
import {Outlet} from 'react-router';

const LANG_COOKIE =
  'mavala_lang=fr; Path=/; Max-Age=31536000; SameSite=Lax; Secure';

export async function loader({request}) {
  const cookie = request.headers.get('cookie') || '';
  const headers = new Headers();
  if (!cookie.includes('mavala_lang=fr')) {
    headers.set('Set-Cookie', LANG_COOKIE);
  }
  return data({locale: 'fr'}, {headers});
}

export default function FrCaLayout() {
  return <Outlet />;
}
