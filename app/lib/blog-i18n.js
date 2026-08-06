import {
  BLOG_TRANSLATIONS,
  BLOG_TAG_TRANSLATIONS,
} from '~/data/blog-translations';

const FR_PREFIX = '/fr-ca';

/** @type {Record<string, {default?: {content_blocks?: unknown[]}}>} */
const frContentModules = import.meta.glob('../data/blog-content-fr/*.json', {
  eager: true,
});

/**
 * @param {string} pathname
 * @returns {'fr' | 'en'}
 */
export function getBlogLangFromPath(pathname) {
  return pathname === FR_PREFIX || pathname.startsWith(`${FR_PREFIX}/`)
    ? 'fr'
    : 'en';
}

/**
 * @param {string} slug
 * @param {'fr' | 'en'} lang
 */
export function blogPostPath(slug, lang) {
  return lang === 'fr' ? `${FR_PREFIX}/blog/${slug}` : `/blog/${slug}`;
}

/**
 * @param {string} lang
 */
export function blogIndexPath(lang) {
  return lang === 'fr' ? `${FR_PREFIX}/blog` : '/blog';
}

/**
 * @param {string} slug
 * @returns {unknown[] | null}
 */
function getFrContentBlocks(slug) {
  const key = `../data/blog-content-fr/${slug}.json`;
  const mod = frContentModules[key];
  const data = mod?.default ?? mod;
  return data?.content_blocks ?? null;
}

/**
 * @param {import('./blog-types').BlogPost} blog
 * @param {'fr' | 'en'} lang
 * @returns {import('./blog-types').BlogPost}
 */
export function localizeBlogPost(blog, lang) {
  if (lang !== 'fr') return blog;

  const tr = BLOG_TRANSLATIONS[blog.slug];
  const frBlocks = getFrContentBlocks(blog.slug);

  return {
    ...blog,
    metadata: {
      ...blog.metadata,
      title: tr?.title ?? blog.metadata.title,
      excerpt: tr?.excerpt ?? blog.metadata.excerpt,
      date: tr?.date ?? blog.metadata.date,
    },
    content_blocks: frBlocks ?? blog.content_blocks,
  };
}

/**
 * @param {import('./blog-types').BlogPost[]} blogs
 * @param {'fr' | 'en'} lang
 */
export function localizeBlogPosts(blogs, lang) {
  return blogs.map((blog) => localizeBlogPost(blog, lang));
}

/**
 * @param {string} tag
 * @param {'fr' | 'en'} lang
 */
export function translateBlogTag(tag, lang) {
  if (lang !== 'fr') return tag;
  return BLOG_TAG_TRANSLATIONS[tag] ?? tag;
}
