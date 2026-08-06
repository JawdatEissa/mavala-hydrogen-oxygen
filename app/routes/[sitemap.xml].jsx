import {getSitemapIndex} from '@shopify/hydrogen';
import {PROD_ORIGIN, originFor} from '~/lib/seo';

/**
 * Sitemap index. Appends our custom sitemap to Hydrogen's generated index.
 *
 * The append is a string replace on the closing tag. If Hydrogen ever changes
 * that markup the replace silently no-ops and /sitemap/custom.xml — 80 URLs,
 * including all 19 nail-concern and 12 face-concern pages — quietly drops out
 * of the index with no error anywhere.
 *
 * That is the same silent-failure class that took the product sitemaps offline
 * (see the note in `sitemap.$type.$page[.xml].jsx`), so the anchor is asserted
 * rather than assumed.
 *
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

  if (!body.includes('</sitemapindex>')) {
    console.error(
      '[sitemap] sitemap index is missing the </sitemapindex> anchor — ' +
        '/sitemap/custom.xml was NOT added to the index. Check the Hydrogen ' +
        'getSitemapIndex() output format.',
    );
  }

  const injected = body.replace(
    '</sitemapindex>',
    `${customSitemapEntry}\n</sitemapindex>`,
  );

  return new Response(injected, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
    },
  });
}

/** @typedef {import('./+types/[sitemap.xml]').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
