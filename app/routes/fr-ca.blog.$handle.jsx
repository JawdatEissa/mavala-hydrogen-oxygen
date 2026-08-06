/**
 * Article de blogue en français — /fr-ca/blog/:handle
 */
import blogData from '~/data/blogs.json';
import {BLOG_TRANSLATIONS} from '~/data/blog-translations';
import {localizeBlogPost} from '~/lib/blog-i18n';
import {
  PROD_ORIGIN,
  titleTemplate as seoTitleTemplateRaw,
  buildMeta as seoBuildMeta,
  articleJsonLd as seoArticleJsonLd,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
} from '~/lib/seo';

export {loader, default} from './blog.$handle';

/**
 * Prefer the hand-written French `seoTitle`. The generic title-caser is only a
 * fallback: it capitalises every word, which is wrong in French
 * ("Couleur Pantone de l’année" → "Couleur Pantone De L’année").
 * @param {string} raw
 * @param {string} [seoTitle]
 */
function seoBuildTitle(raw, seoTitle) {
  if (seoTitle) return seoTitleTemplateRaw(seoTitle);
  const t = raw
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
  return seoTitleTemplateRaw(t);
}

/** @type {import('./blog.$handle').Route.MetaFunction} */
export const meta = ({data, params}) => {
  const handle = params.handle;
  const rawBlog = blogData.blogs.find((b) => b.slug === handle);
  if (!rawBlog) {
    return [{title: 'Article introuvable | MAVALA Canada'}];
  }

  const blog = localizeBlogPost(rawBlog, 'fr');
  const origin = data?.seoOrigin || PROD_ORIGIN;
  const title = seoBuildTitle(
    blog.metadata.title,
    BLOG_TRANSLATIONS[handle]?.seoTitle,
  );
  const desc =
    blog.metadata.excerpt ||
    BLOG_TRANSLATIONS[handle]?.excerpt ||
    '';
  const url = `${origin}/fr-ca/blog/${blog.slug}`;
  const enUrl = `${origin}/blog/${blog.slug}`;
  // Locally-hosted asset instead of the legacy Squarespace CDN URL.
  const ogImage = blog.metadata.og_image_path
    ? `${origin}${blog.metadata.og_image_path}`
    : blog.metadata.featured_image || null;

  return [
    ...seoBuildMeta({
      title,
      description: desc,
      url,
      enUrl,
      frUrl: url,
      lang: 'fr',
      ogImage,
      ogType: 'article',
    }),
    {
      'script:ld+json': seoArticleJsonLd({
        title: blog.metadata.title,
        description: desc,
        image: ogImage,
        // ISO 8601 — the display string ("29 DÉC. 2025") is not valid schema.org
        datePublished: blog.metadata.date_iso,
        dateModified: blog.metadata.date_modified_iso || blog.metadata.date_iso,
        authorName: blog.metadata.author,
        keywords: blog.metadata.tags,
        inLanguage: 'fr-CA',
        url,
      }),
    },
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: '/fr-ca'},
        {name: 'Blogue', url: '/fr-ca/blog'},
        {name: blog.metadata.title, url: `/fr-ca/blog/${blog.slug}`},
      ]),
    },
  ];
};
