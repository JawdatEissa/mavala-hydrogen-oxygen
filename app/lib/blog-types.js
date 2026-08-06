/**
 * Blog helpers — matches scraped `blogs.json` structure (Remix `blog-types.ts`).
 *
 * @typedef {{ original_url: string; local_path: string; filename: string; size_bytes?: number }} BlogImageFile
 * @typedef {Object} BlogPost
 * @property {string} slug
 * @property {{ title: string; date: string; tags: string[]; featured_image: string; excerpt: string }} metadata
 * @property {BlogImageFile | null} featured_image_local
 * @property {Array<Record<string, unknown>>} content_blocks
 *
 * @typedef {{ type: 'image'; src: string; alt: string; caption: string; local_file: BlogImageFile | null; dimensions: { width: number; height: number } }} BlogImageBlock
 * @typedef {{ type: 'paragraph' | 'heading'; content?: string }} BlogTextBlock
 */

/**
 * @param {BlogImageFile | null} localFile
 * @param {string} slug
 */
export function getLocalImagePath(localFile, slug) {
  if (!localFile) return '';
  return `/images/blog/${slug}/${localFile.filename}`;
}

/**
 * @param {BlogPost} blog
 */
export function getFeaturedImage(blog) {
  if (blog.featured_image_local) {
    return getLocalImagePath(blog.featured_image_local, blog.slug);
  }

  const images = blog.content_blocks.filter(
    (block) => block && block.type === 'image',
  );

  const heroImage = images.find((img) => {
    const dims = /** @type {BlogImageBlock} */ (img).dimensions;
    const width = dims?.width ?? 0;
    const height = dims?.height ?? 0;
    const isLargeEnough = width > 600 || height > 600;
    const isNotTooTall = height / width < 2;
    const alt = String((/** @type {BlogImageBlock} */ (img)).alt || '');
    const hasNoProductAlt =
      !alt ||
      (!alt.includes('ORCHID') &&
        !alt.includes('GENEVE') &&
        !alt.includes('IZMIR') &&
        !alt.includes('LOTUS'));
    return isLargeEnough && isNotTooTall && hasNoProductAlt;
  });

  const selectedImage = heroImage || images[0];
  const asImg = /** @type {BlogImageBlock | undefined} */ (selectedImage);

  if (asImg?.local_file) {
    return getLocalImagePath(asImg.local_file, blog.slug);
  }
  if (asImg?.src) {
    return asImg.src;
  }
  return blog.metadata.featured_image || '';
}

/**
 * @param {string} dateString
 * @param {'fr' | 'en'} [lang]
 */
export function formatBlogDate(dateString, lang = 'en') {
  if (dateString.includes('-')) {
    const date = new Date(dateString);
    return date.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-AU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  if (lang === 'fr') {
    return dateString;
  }
  return dateString
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * @param {BlogPost} blog
 */
export function getReadingTime(blog) {
  // Guide pages have their own route and render from a data module rather than
  // from scraped `content_blocks`, so counting blocks would report "1 min" for
  // a 1,900-word article. Those entries declare the figure explicitly.
  const declared = Number(blog.metadata?.reading_time_minutes);
  if (Number.isFinite(declared) && declared > 0) return declared;

  const wordsPerMinute = 200;
  const textBlocks = blog.content_blocks.filter(
    (block) =>
      block &&
      (block.type === 'paragraph' || block.type === 'heading'),
  );
  const totalWords = textBlocks.reduce((acc, block) => {
    const content = String(
      /** @type {BlogTextBlock} */ (block).content || '',
    );
    return acc + (content.split(/\s+/).filter(Boolean).length || 0);
  }, 0);
  return Math.max(1, Math.ceil(totalWords / wordsPerMinute));
}
