/**
 * 301: /stop-nail-biting-plan → /blog/stop-nail-biting-plan
 *
 * The guide shipped at this URL and was live and crawlable before it moved
 * under /blog/. Deleting the route would have turned a working, indexed page
 * into a 404 and thrown away whatever crawl equity it had built — so it stays
 * as a permanent redirect instead.
 *
 * 301 (not 302) is deliberate: it is a permanent move, and it tells Google to
 * transfer signals to the new URL and drop the old one from the index.
 *
 * Do not delete this file. Old URLs live forever in bookmarks, in shared
 * links, and in Google's index long after the page has moved.
 */
import {redirect} from 'react-router';
import {PLAN_META} from '~/data/stop-nail-biting-plan';

export async function loader({request}) {
  const url = new URL(request.url);
  // Preserve any query string (utm_*, ?cb=1 cache-busters, ad tracking).
  return redirect(`${PLAN_META.path}${url.search}`, 301);
}

/** Redirect-only route: the loader always throws before render. */
export default function StopNailBitingPlanLegacyRedirect() {
  return null;
}

/** @typedef {import('./+types/stop-nail-biting-plan').Route} Route */
