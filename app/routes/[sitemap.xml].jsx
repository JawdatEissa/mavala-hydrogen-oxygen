import {getSitemapIndex} from '@shopify/hydrogen';
import {PROD_ORIGIN, originFor} from '~/lib/seo';

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context: {storefront}}) {
  const response = await getSitemapIndex({
    storefront,
    request,
  });

  const origin = originFor(request);
  const customSitemapEntry = `<sitemap><loc>${origin}/sitemap/custom.xml</loc></sitemap>`;

  const body = await response.text();
  const injected = body.replace(
    '</sitemapindex>',
    `${customSitemapEntry}\n</sitemapindex>`,
  );

  return new Response(injected, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
      'xml-charset': 'utf-8',
    },
  });
}

/** @typedef {import('./+types/[sitemap.xml]').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
