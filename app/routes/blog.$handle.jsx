import {Link, useLoaderData} from 'react-router';
import blogData from '~/data/blogs.json';
import {
  getFeaturedImage,
  formatBlogDate,
  getLocalImagePath,
} from '~/lib/blog-types';
import {
  getBlogLangFromPath,
  localizeBlogPost,
  blogPostPath,
  blogIndexPath,
  translateBlogTag,
} from '~/lib/blog-i18n';
import {useT, useLocalePath} from '~/lib/useLocale';
import {getProductLink, getProductTitle} from '~/lib/product-mapping';
import {
  originFor,
  titleTemplate as seoTitleTemplateRaw,
  buildMeta as seoBuildMeta,
  articleJsonLd as seoArticleJsonLd,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
} from '~/lib/seo';

/**
 * Prefer a hand-written `seo_title` (concise, keyword-first, <=51 chars so the
 * rendered title stays under ~60). Fall back to title-casing the display title.
 * @param {string} raw
 * @param {string} [seoTitle]
 */
function seoBuildTitle(raw, seoTitle) {
  if (seoTitle) return seoTitleTemplateRaw(seoTitle);
  const t = raw.split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
  return seoTitleTemplateRaw(t);
}

/**
 * Absolute og:image, preferring the locally-hosted asset over the legacy
 * Squarespace CDN URL carried in the scraped metadata.
 * @param {Record<string, any>} blog
 * @param {string} origin
 */
function blogOgImage(blog, origin) {
  const local = blog.metadata?.og_image_path;
  if (local) return `${origin}${local}`;
  const fallback = blog.metadata?.featured_image;
  return fallback ? fallback.replace(/^http:\/\//, 'https://') : null;
}

/** @type {Route.MetaFunction} */
export const meta = ({data}) => {
  if (!data?.blog) {
    return [{title: 'Blog Post Not Found | MAVALA Switzerland'}];
  }

  const blog = data.blog;
  const origin = data.seoOrigin || 'https://mavala.ca';
  const title = seoBuildTitle(blog.metadata.title, blog.metadata.seo_title);
  const desc = blog.metadata.excerpt || '';
  const url = `${origin}/blog/${blog.slug}`;
  const ogImage = blogOgImage(blog, origin);

  return [
    ...seoBuildMeta({
      title,
      description: desc,
      url,
      enUrl: url,
      frUrl: `${origin}/fr-ca/blog/${blog.slug}`,
      lang: 'en',
      ogImage,
      ogType: 'article',
    }),
    {'script:ld+json': seoArticleJsonLd({
      title: blog.metadata.title,
      description: desc,
      image: ogImage,
      // schema.org requires ISO 8601 — the display string ("DECEMBER 29, 2025") is invalid
      datePublished: blog.metadata.date_iso,
      dateModified: blog.metadata.date_modified_iso || blog.metadata.date_iso,
      authorName: blog.metadata.author,
      keywords: blog.metadata.tags,
      inLanguage: 'en-CA',
      url,
    })},
    {'script:ld+json': seoBreadcrumbJsonLd([
      {name: 'Home', url: '/'},
      {name: 'Blog', url: '/blog'},
      {name: blog.metadata.title, url: `/blog/${blog.slug}`},
    ])},
  ];
};

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader({params, request}) {
  const handle = params.handle;
  const data = blogData;

  const rawBlog = data.blogs.find((b) => b.slug === handle);

  if (!rawBlog) {
    throw new Response('Not Found', {status: 404});
  }

  const lang = getBlogLangFromPath(new URL(request.url).pathname);
  const blog = localizeBlogPost(rawBlog, lang);
  const relatedPosts = data.blogs
    .filter((b) => b.slug !== handle)
    .slice(0, 3)
    .map((b) => localizeBlogPost(b, lang));

  return {blog, relatedPosts, seoOrigin: originFor(request), lang};
}

/**
 * @param {{ block: Record<string, unknown>; blogSlug: string }} props
 */
function ContentBlockRenderer({block, blogSlug}) {
  const type = String(block.type || '');
  switch (type) {
    case 'paragraph':
      return <ParagraphBlock block={block} />;
    case 'heading':
      return <HeadingBlock block={block} />;
    case 'image':
      return <ImageBlock block={block} blogSlug={blogSlug} />;
    case 'unordered_list':
    case 'ordered_list':
      return <ListBlock block={block} />;
    default:
      return null;
  }
}

/**
 * @param {{ block: Record<string, unknown> }} props
 */
function ParagraphBlock({block}) {
  const content = String(block.content || '');
  const html = String(block.html || content || '');
  const lower = content.toLowerCase();
  const isCaption =
    lower.startsWith('pic credit') ||
    lower.startsWith('photo credit') ||
    lower.startsWith('crédit photo') ||
    lower.startsWith('credit photo');

  if (isCaption) {
    return (
      <p
        className="blog-route-copy text-sm font-light text-gray-500 italic mb-8"
        dangerouslySetInnerHTML={{__html: formatLinks(html)}}
      />
    );
  }

  return (
    <p
      className="blog-route-copy text-sm md:text-base font-light text-gray-600 leading-relaxed mb-5"
      dangerouslySetInnerHTML={{__html: formatLinks(html)}}
    />
  );
}

/**
 * @param {{ block: Record<string, unknown> }} props
 */
function HeadingBlock({block}) {
  const content = String(block.content || '');
  const html = String(block.html || '');
  const level = Number(block.level) || 1;

  // Headings may carry inline product links (`html` differs from `content`).
  // Render markup only when it is actually present, otherwise plain text.
  const hasMarkup = html && html !== content && html.includes('<a ');
  const inner = hasMarkup
    ? {dangerouslySetInnerHTML: {__html: formatLinks(html)}}
    : {children: content};

  switch (level) {
    case 1:
      return (
        <h1
          className="blog-typography-h1 font-marcellus text-2xl md:text-3xl lg:text-4xl text-gray-900 mb-6 mt-12"
          {...inner}
        />
      );
    case 2:
      return (
        <h2
          className="blog-typography-h2 font-marcellus text-xl md:text-2xl lg:text-3xl text-gray-900 mb-5 mt-10"
          {...inner}
        />
      );
    case 3:
      return (
        <h3
          className="text-lg md:text-xl font-medium text-gray-800 mb-4 mt-8"
          {...inner}
        />
      );
    case 4:
      return (
        <h4
          className="text-base md:text-lg font-medium text-gray-800 mb-3 mt-6"
          {...inner}
        />
      );
    default:
      return (
        <h5 className="text-base font-medium text-gray-800 mb-2 mt-4" {...inner} />
      );
  }
}

/**
 * @param {{ block: Record<string, unknown>; blogSlug: string }} props
 */
function ImageBlock({block, blogSlug}) {
  const t = useT();
  const lp = useLocalePath();
  const localFile = block.local_file;
  const src = String(block.src || '');
  const alt = String(block.alt || '');
  const caption = String(block.caption || '');
  const dimensions = /** @type {{ width?: number; height?: number }} */ (
    block.dimensions || {}
  );

  const imageSrc = localFile ? getLocalImagePath(localFile, blogSlug) : src;

  const filename =
    (localFile && typeof localFile === 'object' && 'filename' in localFile
      ? String(/** @type {{ filename?: string }} */ (localFile).filename)
      : '') || src.split('/').pop() || '';

  const rawProductLink = getProductLink(alt || undefined, filename);
  const productLink = rawProductLink ? lp(rawProductLink) : null;
  const productTitle = getProductTitle(alt || undefined, filename);

  const w = dimensions.width ?? 0;
  const h = dimensions.height ?? 0;
  const isSmallImage = w < 500 && h < 700;

  const altLower = alt.toLowerCase();
  const hasProductIndicators =
    alt &&
    (alt.includes('WHITE ORCHID') ||
      alt.includes('GENEVE') ||
      alt.includes('IZMIR') ||
      alt.includes('LOTUS') ||
      alt.includes('.png') ||
      alt.includes('.jpg') ||
      altLower.includes('mava') ||
      altLower.includes('nail') ||
      altLower.includes('cream') ||
      altLower.includes('serum'));

  const isProductImageBlock = (isSmallImage && hasProductIndicators) || productLink;

  if (isProductImageBlock) {
    const imageContent = (
      <figure className="my-4 inline-block mr-6 group">
        <div
          className={`relative overflow-hidden rounded-lg ${
            productLink ? 'cursor-pointer' : ''
          }`}
        >
          <img
            src={imageSrc}
            alt={alt || productTitle || ''}
            className={`h-auto max-h-[350px] w-auto transition-transform duration-300 ${
              productLink ? 'group-hover:scale-105' : ''
            }`}
            loading="lazy"
          />
          {productLink && (
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-gray-800 text-xs uppercase tracking-wider px-3 py-1.5 rounded-full">
                {t('View Product', 'Voir le produit')}
              </span>
            </div>
          )}
        </div>
        {alt && !alt.includes('.') && (
          <figcaption
            className={`mt-3 text-xs text-center uppercase tracking-wider ${
              productLink ? 'text-gray-700 font-medium' : 'text-gray-500'
            }`}
          >
            {alt}
          </figcaption>
        )}
      </figure>
    );

    if (productLink) {
      return (
        <Link to={productLink} className="inline-block">
          {imageContent}
        </Link>
      );
    }

    return imageContent;
  }

  const contentImage = (
    <figure className={`my-8 ${productLink ? 'group cursor-pointer' : ''}`}>
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={imageSrc}
          alt={alt}
          className={`w-full h-auto ${
            productLink
              ? 'group-hover:scale-[1.02] transition-transform duration-300'
              : ''
          }`}
          loading="lazy"
        />
        {productLink && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 flex items-end justify-start p-4">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/95 text-gray-800 text-xs uppercase tracking-wider px-4 py-2 rounded-lg shadow-sm">
              {t('Shop', 'Magasiner')} {productTitle || t('Product', 'Produit')} →
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm text-gray-500 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );

  if (productLink) {
    return <Link to={productLink} prefetch="intent">{contentImage}</Link>;
  }

  return contentImage;
}

/**
 * @param {{ block: Record<string, unknown> }} props
 */
function ListBlock({block}) {
  const type = String(block.type || '');
  const ListTag = type === 'ordered_list' ? 'ol' : 'ul';
  const listClass = type === 'ordered_list' ? 'list-decimal' : 'list-disc';
  const items = /** @type {{ text?: string; html?: string }[]} */ (
    Array.isArray(block.items) ? block.items : []
  );

  return (
    <ListTag
      className={`${listClass} pl-6 mb-6 space-y-2 text-base md:text-lg text-gray-700`}
    >
      {items.map((item, idx) => {
        const text = String(item.text || '');
        const html = String(item.html || '');
        // List items may carry inline product links in `html`; render that
        // markup when present so the links aren't silently dropped.
        const hasMarkup = html && html !== text && html.includes('<a ');
        return hasMarkup ? (
          <li
            key={idx}
            className="blog-list-item leading-relaxed"
            dangerouslySetInnerHTML={{__html: formatLinks(html)}}
          />
        ) : (
          <li key={idx} className="leading-relaxed">
            {text}
          </li>
        );
      })}
    </ListTag>
  );
}

/**
 * @param {string} html
 */
function formatLinks(html) {
  return html.replace(/<a /g, '<a class="text-[#E31837] hover:underline" ');
}

/**
 * @param {{ blog: import('~/lib/blog-types.js').BlogPost }} props
 */
function RelatedPostCard({blog, lang}) {
  const featuredImage = getFeaturedImage(blog);
  const title = blog.metadata.title
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  return (
    <Link
      to={blogPostPath(blog.slug, lang)}
      className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
      prefetch="intent"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={featuredImage}
          alt={blog.metadata.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h4 className="font-marcellus text-base text-gray-900 group-hover:text-[#E31837] transition-colors line-clamp-2 mb-2">
          {title}
        </h4>
        <span className="text-xs text-gray-400">
          {formatBlogDate(blog.metadata.date, lang)}
        </span>
      </div>
    </Link>
  );
}

export default function BlogPost() {
  const {blog, relatedPosts, seoOrigin, lang} = useLoaderData();
  const t = useT();
  const lp = useLocalePath();
  const shareUrl = `${seoOrigin || 'https://mavala.ca'}${blogPostPath(blog.slug, lang)}`;
  const primaryTag = blog.metadata.tags[0]
    ? translateBlogTag(blog.metadata.tags[0], lang)
    : t('NEWS', 'NOUVELLES');

  const blocks = [...blog.content_blocks].sort((a, b) => {
    const ao = typeof a.order === 'number' ? a.order : 0;
    const bo = typeof b.order === 'number' ? b.order : 0;
    return ao - bo;
  });

  return (
    <div className="min-h-screen bg-white">
      <header className="py-10 md:py-16 text-center border-b border-gray-100">
        <div className="container mx-auto px-4">
          <p className="blog-route-copy text-xs md:text-sm font-light uppercase tracking-[0.2em] text-gray-500 mb-4">
            {formatBlogDate(blog.metadata.date, lang).toUpperCase()}
          </p>

          <h1 className="blog-typography-h1 font-marcellus text-2xl md:text-3xl lg:text-4xl text-[#E31837] uppercase tracking-wide mb-4 max-w-5xl mx-auto leading-tight">
            {blog.metadata.title}
          </h1>

          <p className="blog-route-copy text-xs md:text-sm font-light uppercase tracking-[0.15em] text-gray-500">
            {primaryTag}
          </p>
        </div>
      </header>

      <article className="py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="article-content max-w-4xl lg:max-w-5xl mx-auto">
            {blocks.map((block, idx) => (
              <ContentBlockRenderer
                key={idx}
                block={block}
                blogSlug={blog.slug}
              />
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 max-w-4xl lg:max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-gray-500">
                {t('Tagged:', 'Étiquettes :')}
              </span>
              {blog.metadata.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs uppercase tracking-wider text-[#E31837] bg-[#E31837]/5 px-3 py-1.5 rounded-full"
                >
                  {translateBlogTag(tag, lang)}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-4xl lg:max-w-5xl mx-auto">
            <Link
              to={blogIndexPath(lang)}
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#E31837] transition-colors"
              prefetch="intent"
            >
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
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              {t('Back to Blog', 'Retour au blogue')}
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                {t('Share:', 'Partager :')}
              </span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shareUrl,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#E31837] transition-colors"
                aria-label="Share on Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
                </svg>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  shareUrl,
                )}&text=${encodeURIComponent(blog.metadata.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#E31837] transition-colors"
                aria-label="Share on Twitter"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.44 4.83c-.8.37-1.5.38-2.22.02.93-.56.98-.96 1.32-2.02-.88.52-1.86.9-2.9 1.1-.82-.88-2-1.43-3.3-1.43-2.5 0-4.55 2.04-4.55 4.54 0 .36.03.7.1 1.04-3.77-.2-7.12-2-9.36-4.75-.4.67-.6 1.45-.6 2.3 0 1.56.8 2.95 2 3.77-.74-.03-1.44-.23-2.05-.57v.06c0 2.2 1.56 4.03 3.64 4.44-.67.2-1.37.2-2.06.08.58 1.8 2.26 3.12 4.25 3.16C5.78 18.1 3.37 18.74 1 18.46c2 1.3 4.4 2.04 6.97 2.04 8.35 0 12.92-6.92 12.92-12.93 0-.2 0-.4-.02-.6.9-.63 1.96-1.22 2.56-2.14z" />
                </svg>
              </a>
              <a
                href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
                  shareUrl,
                )}&description=${encodeURIComponent(blog.metadata.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#E31837] transition-colors"
                aria-label="Share on Pinterest"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.14.5C5.86.5 2.7 5 2.7 8.75c0 2.27.86 4.3 2.7 5.05.3.12.57 0 .66-.33l.27-1.06c.1-.32.06-.44-.2-.73-.52-.62-.86-1.44-.86-2.6 0-3.33 2.5-6.32 6.5-6.32 3.55 0 5.5 2.17 5.5 5.07 0 3.8-1.7 7.02-4.2 7.02-1.37 0-2.4-1.14-2.07-2.54.4-1.68 1.16-3.48 1.16-4.7 0-1.07-.58-1.98-1.78-1.98-1.4 0-2.55 1.47-2.55 3.42 0 1.25.43 2.1.43 2.1l-1.7 7.2c-.5 2.13-.08 4.75-.04 5 .02.17.22.2.3.1.14-.18 1.82-2.26 2.4-4.33.16-.58.93-3.63.93-3.63.46.88 1.8 1.65 3.22 1.65 4.25 0 7.13-3.87 7.13-9.05C20.5 4.15 17.18.5 12.14.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="blog-typography-h2 font-marcellus text-2xl md:text-3xl text-gray-900">
                {t('Related Articles', 'Articles connexes')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {relatedPosts.map((post) => (
                <RelatedPostCard key={post.slug} blog={post} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-marcellus text-2xl md:text-3xl text-gray-900 mb-4">
            {t('Shop the Look', 'Magasinez le look')}
          </h3>
          <p className="blog-route-copy text-gray-600 font-light mb-8 max-w-xl mx-auto">
            {t(
              'Explore our range of Swiss beauty products for your nail care, skincare, and beauty routine.',
              'Explorez notre gamme de produits de beauté suisses pour vos soins des ongles, du visage et votre routine beauté.',
            )}
          </p>
          <Link
            to={lp('/nail-care')}
            className="inline-flex items-center justify-center gap-2 bg-[#E31837] text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-gray-900 transition-colors"
          >
            {t('Shop Products', 'Magasiner')}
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
          </Link>
        </div>
      </section>
    </div>
  );
}

/** @typedef {import('./+types/blog.$handle').Route} Route */
