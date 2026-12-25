/**
 * Splat route — everything no other route matched.
 *
 * This deliberately does NOT resolve legacy URLs. The 404 it throws is a
 * signal, not a verdict: `server.js` intercepts every 404 and runs two more
 * resolution steps in priority order.
 *
 *   1. `storefrontRedirect()` — Shopify's own URL-redirect table, managed by
 *      merchandisers in the admin. Human-curated, so it wins.
 *   2. `resolveLegacyUrl()` — our pattern rules for `/all-products/…`,
 *      `/EN-CA/…` and bare product handles.
 *
 * Doing step 2 here instead would silently override any admin redirect a
 * merchandiser set up for the same path, which is the wrong precedence and
 * would be very hard to debug from the Shopify side.
 *
 * The `noindex` header is belt-and-braces: Google does not index 404s anyway,
 * but it also covers a soft-404 misread and keeps the URL out of the
 * "Crawled — currently not indexed" bucket.
 *
 * @param {Route.LoaderArgs}
 */
export async function loader({request}) {
  throw new Response(`${new URL(request.url).pathname} not found`, {
    status: 404,
    headers: {'X-Robots-Tag': 'noindex, nofollow'},
  });
}

export default function CatchAllPage() {
  return null;
}

/** @typedef {import('./+types/$').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
