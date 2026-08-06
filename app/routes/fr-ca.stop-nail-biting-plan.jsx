/**
 * 301: /fr-ca/stop-nail-biting-plan → /fr-ca/blog/stop-nail-biting-plan
 *
 * French twin of the redirect in `stop-nail-biting-plan.jsx`. Same reasoning:
 * the URL was live and crawlable before the move, so it redirects rather than
 * 404s. Do not delete.
 */
import {redirect} from 'react-router';
import {PLAN_META} from '~/data/stop-nail-biting-plan';

export async function loader({request}) {
  const url = new URL(request.url);
  return redirect(`${PLAN_META.frPath}${url.search}`, 301);
}

/** Redirect-only route: the loader always throws before render. */
export default function PlanArreterRongerOnglesLegacyRedirect() {
  return null;
}

/** @typedef {import('./+types/fr-ca.stop-nail-biting-plan').Route} Route */
