import {PROD_ORIGIN, originFor} from '~/lib/seo';
import nailConcerns from '~/data/nail-concerns.json';
import faceConcerns from '~/data/face-concerns.json';
import blogData from '~/data/blogs.json';

/**
 * Custom sitemap for first-party Hydrogen routes that are NOT managed by
 * Shopify (and therefore missing from getSitemapIndex / getSitemap).
 *
 * @param {Route.LoaderArgs}
 */
export function loader({request}) {
  const origin = originFor(request);
  const now = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    {path: '/', priority: '1.0', changefreq: 'weekly'},
    {path: '/about', priority: '0.8', changefreq: 'monthly'},
    {path: '/the-brand', priority: '0.8', changefreq: 'monthly'},
    {path: '/nail-care', priority: '0.8', changefreq: 'weekly'},
    {path: '/color', priority: '0.8', changefreq: 'weekly'},
    {path: '/hand-care', priority: '0.7', changefreq: 'monthly'},
    {path: '/foot-care', priority: '0.7', changefreq: 'monthly'},
    {path: '/eye-beauty', priority: '0.7', changefreq: 'monthly'},
    {path: '/eye-care', priority: '0.7', changefreq: 'monthly'},
    {path: '/face-lips', priority: '0.7', changefreq: 'monthly'},
    {path: '/skincare', priority: '0.7', changefreq: 'monthly'},
    {path: '/complexion', priority: '0.6', changefreq: 'monthly'},
    {path: '/lips', priority: '0.6', changefreq: 'monthly'},
    {path: '/accessories', priority: '0.6', changefreq: 'monthly'},
    {path: '/collections/gifts', priority: '0.7', changefreq: 'monthly'},
    {path: '/nail-diagnosis', priority: '0.7', changefreq: 'monthly'},
    {path: '/face-concerns', priority: '0.7', changefreq: 'monthly'},
    {path: '/diagnosis', priority: '0.6', changefreq: 'monthly'},
    {path: '/blog', priority: '0.7', changefreq: 'weekly'},
    {path: '/video/brand-story', priority: '0.6', changefreq: 'monthly'},
    {path: '/video/heritage', priority: '0.6', changefreq: 'monthly'},
    {path: '/where-to-buy', priority: '0.6', changefreq: 'monthly'},
    {path: '/shipping-info', priority: '0.5', changefreq: 'monthly'},
    {path: '/privacy-policy', priority: '0.3', changefreq: 'yearly'},
    {path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly'},
  ];

  const nailConcernRoutes = nailConcerns.map((c) => ({
    path: `/nail-concern/${c.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
  }));

  const faceConcernRoutes = faceConcerns.map((c) => ({
    path: `/face-concern/${c.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
  }));

  const blogRoutes = (blogData.blogs || []).map((b) => ({
    path: `/blog/${b.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
  }));

  const allRoutes = [
    ...staticRoutes,
    ...nailConcernRoutes,
    ...faceConcernRoutes,
    ...blogRoutes,
  ];

  const urls = allRoutes
    .map(
      (r) =>
        `  <url>
    <loc>${origin}${r.path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
    },
  });
}
