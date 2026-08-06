import {Link, useLoaderData} from 'react-router';
import {useState} from 'react';
import blogData from '~/data/blogs.json';
import {
  getFeaturedImage,
  formatBlogDate,
  getReadingTime,
} from '~/lib/blog-types';
import {
  getBlogLangFromPath,
  localizeBlogPosts,
  blogPostPath,
  translateBlogTag,
} from '~/lib/blog-i18n';
import {useT, useLocalePath} from '~/lib/useLocale';
import {
  originFor,
  buildMeta as seoBuildMeta,
} from '~/lib/seo';

/** @type {Route.MetaFunction} */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  const title = 'Beauty Tips, Nail Care Advice & Tutorials | Mavala Canada Blog';
  const description =
    'Discover beauty tips, nail care advice, manicure tutorials, and skincare insights from Mavala Switzerland experts in Canada.';
  const url = `${origin}/blog`;

  return seoBuildMeta({
    title,
    description,
    url,
    enUrl: url,
    frUrl: `${origin}/fr-ca/blog`,
  });
};

/**
 * @param {import('~/lib/blog-types.js').BlogPost[]} blogs
 */
function getAllTags(blogs) {
  const tagSet = new Set();
  blogs.forEach((blog) => {
    blog.metadata.tags.forEach((tag) => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

export async function loader({request}) {
  const lang = getBlogLangFromPath(new URL(request.url).pathname);
  return {
    blogs: localizeBlogPosts(blogData.blogs, lang),
    seoOrigin: originFor(request),
    lang,
  };
}

export default function BlogIndex() {
  const {blogs, lang} = useLoaderData();
  const t = useT();
  const lp = useLocalePath();
  const [selectedTag, setSelectedTag] = useState(null);

  const featuredBlog = blogs[0];
  const otherBlogs = blogs.slice(1);

  const filteredBlogs = selectedTag
    ? otherBlogs.filter((blog) =>
        blog.metadata.tags.some(
          (tag) => tag.toLowerCase() === selectedTag.toLowerCase(),
        ),
      )
    : otherBlogs;

  const allTags = getAllTags(blogs);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative bg-gradient-to-b from-gray-50 to-white">
        {/* `PageLayout` already adds main.pt-[90px] for the fixed header. Remix blog uses
            pt-104/112 on the *page* only (no main padding) + pt-6/8 here. Match Remix’s
            distance to the overline: 104+24=128, 112+32=144; minus 90 = 38px / 54px. */}
        <div className="mx-auto px-6 md:px-10 lg:px-16 max-w-[1800px] pt-[38px] md:pt-[54px] pb-12 md:pb-16">
          <div className="text-center mb-10 md:mb-14 flex flex-col items-center">
            <p className="blog-hero-overline text-sm md:text-lg font-light uppercase tracking-[0.3em] text-[#E31837] mb-3 md:mb-4 mt-0 pl-[0.3em] translate-x-[0em] md:-translate-x-[0.5em]">
              {t('The Mavala Journal', 'Le journal MAVALA')}
            </p>
            <h1 className="blog-hero-title font-['Archivo'] text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-semibold text-gray-900 mb-4 md:mb-5 mt-0 translate-x-[0em] md:translate-x-[0em]">
              {t('Beauty & Wellness', 'Beauté et bien-être')}
            </h1>
            <div className="flex items-center justify-center gap-2 md:gap-3 mb-4 md:mb-5 translate-x-[0.5em] md:-translate-x-[1.7em]">
              <div className="w-8 md:w-12 h-px bg-[#E31837]/30" />
              <div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-[#E31837]" />
              <div className="w-8 md:w-12 h-px bg-[#E31837]/30" />
            </div>
            <p className="blog-hero-description text-base md:text-xl text-gray-600 max-w-2xl leading-relaxed font-light px-4 md:px-0 mt-0 mb-0 translate-x-[0em] md:translate-x-[0em]">
              {t(
                'Expert tips, tutorials, and insights from Mavala Switzerland',
                'Conseils d\u2019experts, tutoriels et inspirations de MAVALA Suisse',
              )}
            </p>
          </div>

          {featuredBlog && (
            <Link
              to={blogPostPath(featuredBlog.slug, lang)}
              className="group block max-w-[1400px] mx-auto"
              prefetch="intent"
            >
              <div className="grid md:grid-cols-2 gap-6 md:gap-12 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
                <div className="relative aspect-[4/3] md:aspect-[4/5] overflow-hidden">
                  <img
                    src={getFeaturedImage(featuredBlog)}
                    alt={featuredBlog.metadata.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-[#E31837] text-white text-[10px] font-light uppercase tracking-widest px-3 py-1.5 rounded-full">
                      {t('Latest', 'Nouveau')}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredBlog.metadata.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-light uppercase tracking-wider text-[#E31837] bg-[#E31837]/5 px-2 py-1 rounded"
                      >
                        {translateBlogTag(tag, lang)}
                      </span>
                    ))}
                  </div>

                  <h2 className="blog-typography-h2 font-marcellus text-xl md:text-2xl lg:text-3xl text-gray-900 mb-4 group-hover:text-[#E31837] transition-colors leading-tight">
                    {featuredBlog.metadata.title
                      .split(' ')
                      .map(
                        (word) =>
                          word.charAt(0).toUpperCase() +
                          word.slice(1).toLowerCase(),
                      )
                      .join(' ')}
                  </h2>

                  <p className="blog-route-copy text-gray-600 text-sm md:text-base font-light leading-relaxed mb-6 line-clamp-3">
                    {featuredBlog.metadata.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-light text-gray-500">
                    <span>{formatBlogDate(featuredBlog.metadata.date, lang)}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span>
                      {getReadingTime(featuredBlog)}{' '}
                      {t('min read', 'min de lecture')}
                    </span>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#E31837] group-hover:gap-3 transition-all">
                      {t('Read Article', 'Lire l\u2019article')}
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      <section className="border-b border-gray-100">
        <div className="mx-auto px-4 md:px-10 lg:px-16 max-w-[1800px] py-3 md:py-5">
          <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`cursor-pointer px-3 md:px-5 py-1.5 md:py-2 text-[10px] md:text-xs uppercase tracking-wider rounded-full transition-all ${
                selectedTag === null
                  ? 'bg-[#E31837] text-white hover:ring-2 hover:ring-white/35'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:ring-2 hover:ring-[#E31837]/25'
              }`}
            >
              {t('All', 'Tous')}
            </button>
            {allTags.slice(0, 14).map((tag) => (
              <button
                type="button"
                key={tag}
                onClick={() =>
                  setSelectedTag(selectedTag === tag ? null : tag)
                }
                className={`cursor-pointer px-3 md:px-5 py-1.5 md:py-2 text-[10px] md:text-xs uppercase tracking-wider rounded-full transition-all ${
                  selectedTag === tag
                    ? 'bg-[#E31837] text-white hover:ring-2 hover:ring-white/35'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:ring-2 hover:ring-[#E31837]/25'
                }`}
              >
                {translateBlogTag(tag, lang)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto px-6 md:px-10 lg:px-16 max-w-[1800px]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="blog-typography-h2 font-marcellus text-xl md:text-2xl text-gray-900">
              {selectedTag
                ? t(
                    `Posts tagged "${selectedTag}"`,
                    `Articles avec l\u2019étiquette « ${translateBlogTag(selectedTag, lang)} »`,
                  )
                : t('More Articles', 'Plus d\u2019articles')}
            </h2>
            <span className="text-xs font-light text-gray-400">
              {filteredBlogs.length}{' '}
              {filteredBlogs.length === 1
                ? t('post', 'article')
                : t('posts', 'articles')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} lang={lang} />
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-16">
              <p className="blog-route-copy text-gray-500 font-light mb-4">
                {t(
                  'No posts found with this tag.',
                  'Aucun article trouvé avec cette étiquette.',
                )}
              </p>
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className="text-[#E31837] text-sm font-medium hover:underline"
              >
                {t('View all posts', 'Voir tous les articles')}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-marcellus text-2xl md:text-3xl text-gray-900 mb-4">
              {t('Stay Beautiful', 'Restez belle')}
            </h3>
            <p className="blog-route-copy text-gray-600 font-light mb-8">
              {t(
                'Subscribe to receive the latest beauty tips, tutorials, and product news from Mavala Switzerland.',
                'Recevez les derniers conseils beauté, tutoriels et nouveautés de MAVALA Suisse.',
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to={lp('/the-brand')}
                className="inline-flex items-center justify-center gap-2 bg-[#E31837] text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-gray-900 transition-colors"
                prefetch="intent"
              >
                {t('Discover Mavala', 'Découvrir MAVALA')}
              </Link>
              <Link
                to={lp('/nail-care')}
                className="inline-flex items-center justify-center gap-2 border border-gray-900 text-gray-900 px-8 py-3 text-sm uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors"
                prefetch="intent"
              >
                {t('Shop Products', 'Magasiner')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * @param {{ blog: import('~/lib/blog-types.js').BlogPost }} props
 */
function BlogCard({blog, lang}) {
  const featuredImage = getFeaturedImage(blog);

  const tagLabel = (tag) => translateBlogTag(tag, lang);

  return (
    <Link
      to={blogPostPath(blog.slug, lang)}
      className="group block"
      prefetch="intent"
    >
      <div className="relative aspect-[4/3] md:aspect-square overflow-hidden rounded-xl bg-gray-100 mb-5">
        <img
          src={featuredImage}
          alt={blog.metadata.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

        <div className="absolute bottom-4 right-4">
          <span className="bg-white/95 text-gray-600 text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-lg">
            {getReadingTime(blog)} min
          </span>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 mb-3">
          {blog.metadata.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-light uppercase tracking-wider text-[#E31837]"
            >
              {tagLabel(tag)}
            </span>
          ))}
        </div>

        <h3 className="font-marcellus text-lg md:text-xl text-gray-900 group-hover:text-[#E31837] transition-colors leading-tight mb-3">
          {blog.metadata.title
            .split(' ')
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
            )
            .join(' ')}
        </h3>

        <p className="blog-route-copy text-sm md:text-base font-light text-gray-500 line-clamp-2 mb-3">
          {blog.metadata.excerpt}
        </p>

        <span className="text-xs font-light text-gray-400">
          {formatBlogDate(blog.metadata.date, lang)}
        </span>
      </div>
    </Link>
  );
}

/** @typedef {import('./+types/blog._index').Route} Route */
