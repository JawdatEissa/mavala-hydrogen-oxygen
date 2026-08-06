import {originFor} from '~/lib/seo';
import nailConcerns from '~/data/nail-concerns.json';
import faceConcerns from '~/data/face-concerns.json';
import blogData from '~/data/blogs.json';

/**
 * Custom sitemap for first-party Hydrogen routes that are NOT managed by
 * Shopify (and therefore missing from getSitemapIndex / getSitemap).
 *
 * Only canonical, indexable URLs belong here.
 * Redirect-only routes (/skincare, /eye-care, /complexion, /lips,
 * /accessories, /collections/all) are intentionally excluded per
 * Google's sitemap guidelines.
 *
 * Google ignores <priority> and <changefreq>, so we omit them.
 * <lastmod> is only included when we have a real date (blog posts).
 *
 * hreflang alternates are declared via <xhtml:link> per the sitemap protocol
 * extension (https://developers.google.com/search/docs/specialty/international/localized-versions#sitemap).
 *
 * Pages with deployed French routes: /, /fr-ca  (and all products via the
 * Shopify sitemap). Static category/policy pages will gain /fr-ca alternates
 * when Phase 6 French routes are shipped.
 *
 * @param {Route.LoaderArgs}
 */
export function loader({request}) {
  const origin = originFor(request);

  /**
   * Build a <url> block with optional xhtml:link hreflang alternates.
   * @param {string} enPath  English root-relative path (e.g. "/about")
   * @param {string | null} [frPath] French root-relative path when a FR route exists
   * @param {string | null} [lastmod]
   */
  function urlBlock(enPath, frPath, lastmod) {
    const enLoc = `${origin}${enPath}`;
    const frLoc = frPath ? `${origin}${frPath}` : null;
    const locTag = `    <loc>${enLoc}</loc>`;
    const modTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';

    if (frLoc) {
      const alternates = [
        `    <xhtml:link rel="alternate" hreflang="en-CA" href="${enLoc}"/>`,
        `    <xhtml:link rel="alternate" hreflang="fr-CA" href="${frLoc}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${enLoc}"/>`,
      ].join('\n');
      return `  <url>\n${locTag}${modTag}\n${alternates}\n  </url>`;
    }

    return `  <url>\n${locTag}${modTag}\n  </url>`;
  }

  /**
   * Build a <url> block for a French-language route (self-canonical FR page).
   * @param {string} frPath
   * @param {string} enPath
   */
  function frUrlBlock(frPath, enPath) {
    const frLoc = `${origin}${frPath}`;
    const enLoc = `${origin}${enPath}`;
    return [
      `  <url>`,
      `    <loc>${frLoc}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="fr-CA" href="${frLoc}"/>`,
      `    <xhtml:link rel="alternate" hreflang="en-CA" href="${enLoc}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enLoc}"/>`,
      `  </url>`,
    ].join('\n');
  }

  // Pages that already have /fr-ca routes deployed.
  const homepageUrl = urlBlock('/', '/fr-ca');
  const homepageFrUrl = frUrlBlock('/fr-ca', '/');

  // Legal pages that have deployed French routes (Phase 6).
  const legalWithFrUrl = urlBlock('/shipping-info', '/fr-ca/shipping-info');
  const legalFrShipping = frUrlBlock('/fr-ca/shipping-info', '/shipping-info');
  const legalWithFrPrivacy = urlBlock('/privacy-policy', '/fr-ca/privacy-policy');
  const legalFrPrivacy = frUrlBlock('/fr-ca/privacy-policy', '/privacy-policy');
  const legalWithFrTerms = urlBlock('/terms-and-conditions', '/fr-ca/terms-and-conditions');
  const legalFrTerms = frUrlBlock('/fr-ca/terms-and-conditions', '/terms-and-conditions');

  // Category pages that now have /fr-ca routes.
  const categoryWithFr = [
    '/nail-care',
    '/color',
    '/hand-care',
    '/foot-care',
    '/eye-beauty',
    '/face-lips',
    '/collections/gifts',
  ];
  const categoryEnUrls = categoryWithFr.map((p) => urlBlock(p, `/fr-ca${p}`));
  const categoryFrUrls = categoryWithFr.map((p) => frUrlBlock(`/fr-ca${p}`, p));

  const brandWithFrUrl = urlBlock('/the-brand', '/fr-ca/the-brand');
  const brandFrUrl = frUrlBlock('/fr-ca/the-brand', '/the-brand');

  const blogIndexWithFrUrl = urlBlock('/blog', '/fr-ca/blog');
  const blogIndexFrUrl = frUrlBlock('/fr-ca/blog', '/blog');

  // NOTE: the 33-day plan guide is NOT listed separately here. It lives at
  // /blog/stop-nail-biting-plan and has an entry in blogs.json, so the blog
  // loop below already emits it with the right lastmod and hreflang. Adding it
  // again would put a duplicate <loc> in the sitemap.
  // Its old URLs (/stop-nail-biting-plan, /fr-ca/stop-nail-biting-plan) 301 to
  // the new ones and are deliberately absent — redirects never belong in a
  // sitemap.

  // Static pages without French routes yet.
  const staticPaths = [
    '/about',
    '/nail-diagnosis',
    '/face-concerns',
    '/diagnosis',
    '/video/brand-story',
    '/video/heritage',
    '/where-to-buy',
  ];

  // Nail concerns are bilingual as of 2026-08-06 — every slug has a /fr-ca/
  // twin, so each side declares the other. They used to be emitted with no
  // alternate at all, which matched the self-referencing hreflang on the page.
  const nailConcernUrls = nailConcerns.map((c) =>
    urlBlock(`/nail-concern/${c.slug}`, `/fr-ca/nail-concern/${c.slug}`),
  );
  const nailConcernFrUrls = nailConcerns.map((c) =>
    frUrlBlock(`/fr-ca/nail-concern/${c.slug}`, `/nail-concern/${c.slug}`),
  );

  // Face concerns remain English-only; no alternate is declared for them.
  const faceConcernPaths = faceConcerns.map((c) => `/face-concern/${c.slug}`);

  const staticUrls = [...staticPaths, ...faceConcernPaths].map((p) =>
    urlBlock(p, null),
  );

  const blogUrls = (blogData.blogs || []).map((b) => {
    // <lastmod> is the last *modification* date; fall back to the publish date.
    const lastmod = b.metadata?.date_modified_iso || b.metadata?.date_iso;
    return urlBlock(`/blog/${b.slug}`, `/fr-ca/blog/${b.slug}`, lastmod);
  });

  const blogFrUrls = (blogData.blogs || []).map((b) =>
    frUrlBlock(`/fr-ca/blog/${b.slug}`, `/blog/${b.slug}`),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[
  homepageUrl,
  homepageFrUrl,
  legalWithFrUrl,
  legalFrShipping,
  legalWithFrPrivacy,
  legalFrPrivacy,
  legalWithFrTerms,
  legalFrTerms,
  ...categoryEnUrls,
  ...categoryFrUrls,
  brandWithFrUrl,
  brandFrUrl,
  blogIndexWithFrUrl,
  blogIndexFrUrl,
  ...nailConcernUrls,
  ...nailConcernFrUrls,
  ...staticUrls,
  ...blogUrls,
  ...blogFrUrls,
].join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
    },
  });
}
