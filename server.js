import * as serverBuild from 'virtual:react-router/server-build';
import {createRequestHandler, storefrontRedirect} from '@shopify/hydrogen';
import {createHydrogenRouterContext} from '~/lib/context';
import {resolveLegacyUrl} from '~/lib/legacy-urls';

/**
 * Export a fetch handler in module format.
 */
export default {
  /**
   * @param {Request} request
   * @param {Env} env
   * @param {ExecutionContext} executionContext
   * @return {Promise<Response>}
   */
  async fetch(request, env, executionContext) {
    try {
      const hydrogenContext = await createHydrogenRouterContext(
        request,
        env,
        executionContext,
      );

      /**
       * Create a Hydrogen request handler that internally
       * delegates to React Router for routing and rendering.
       */
      const handleRequest = createRequestHandler({
        build: serverBuild,
        mode: process.env.NODE_ENV,
        getLoadContext: () => hydrogenContext,
      });

      const response = await handleRequest(request);

      if (hydrogenContext.session.isPending) {
        response.headers.append(
          'Set-Cookie',
          await hydrogenContext.session.commit(),
        );
      }

      if (response.status === 404) {
        /**
         * Two-stage 404 resolution, in priority order.
         *
         * 1. Shopify's own URL-redirect table. Merchandisers manage it in the
         *    admin, so it is human-curated and wins. If no entry matches,
         *    `storefrontRedirect` passes the 404 straight through.
         */
        const shopifyRedirect = await storefrontRedirect({
          request,
          response,
          storefront: hydrogenContext.storefront,
        });

        if (shopifyRedirect.status !== 404) return shopifyRedirect;

        /**
         * 2. Legacy URL shapes inherited from the pre-Hydrogen site
         *    (`/all-products/…`, `/EN-CA/…`, bare product handles). These are
         *    pattern rules, so they run only after the curated table has
         *    declined. See `~/lib/legacy-urls` for why each shape exists and
         *    why none of them can shadow a live route.
         */
        const legacyTarget = resolveLegacyUrl(request.url);
        if (legacyTarget) {
          return new Response(null, {
            status: 301,
            headers: {
              Location: legacyTarget,
              'Cache-Control': `max-age=${60 * 60 * 24 * 30}`,
            },
          });
        }

        return shopifyRedirect;
      }

      return response;
    } catch (error) {
      console.error(error);
      return new Response('An unexpected error occurred', {
        status: 500,
        headers: {'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'},
      });
    }
  },
};
