/**
 * French PDP: /fr-ca/products/:handle
 *
 * Serves a self-canonical French URL so Google indexes a genuine fr-CA
 * page for every product (real <title> / <meta> in French, lang="fr-CA",
 * FAQPage JSON-LD in French — the biggest AEO lever for Quebec searchers).
 *
 * The loader is shared with the English PDP so all product data, pricing,
 * variant selection, and gallery are identical. Only the meta function
 * (and, progressively, on-page copy fields from *_fr fields in the scraped
 * data) differ.
 *
 * When the full French-language PDP component is ready, replace the
 * `default` re-export below with a French-specific component that reads
 * title_fr / main_description_fr / how_to_use_fr from loaderData.
 */
import {
  originFor,
  buildMeta,
  frUrlFor,
  enUrlFor,
  titleTemplate as seoTitleTemplate,
  stripHtml as seoStripHtml,
  productJsonLd as seoProductJsonLd,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  categoryPathForProductType,
} from '~/lib/seo';
import {BESTSELLER_SEO} from '~/data/bestseller-seo';
import {
  resolveProductTitle,
  resolveProductDescription,
} from '~/lib/product-seo';
import {HERO_PRODUCT_FAQS} from '~/data/hero-product-faqs';
import {getFrTitle, getFrCategory} from '~/data/product-title-translations';

// Reuse the English loader and component — only meta differs for v1.
export {loader, default} from './products.$handle';

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';

  // ── Scraped-product fallback ──────────────────────────────────────────────
  if (data?.scrapedProduct) {
    const p = data.scrapedProduct;
    const rawTitle = p.title_fr || p.title || 'Produit';
    const title = seoTitleTemplate(rawTitle);
    const desc =
      seoStripHtml(p.main_description_fr || p.main_description || p.tagline_fr || p.tagline || '', 155) ||
      `Achetez ${rawTitle} de MAVALA Suisse. Soins des ongles, des mains et des yeux fabriqués en Suisse.`;
    const slug = p.slug ?? '';
    const frUrl = `${origin}/fr-ca/products/${slug}`;
    const enUrl = `${origin}/products/${slug}`;
    return [
      ...buildMeta({title, description: desc, url: frUrl, enUrl, frUrl, lang: 'fr', ogType: 'product'}),
    ];
  }

  // ── Shopify product ───────────────────────────────────────────────────────
  const product = data?.product;
  if (!product) return [{title: 'Produit | MAVALA Suisse'}];

  const bseo = BESTSELLER_SEO[product.handle];
  const scraped = data?.scrapedEnrichment;

  // French title: hand-tuned frTitle, then the translation map, then the
  // product title. Shopify's `product.seo.title` is deliberately NOT in this
  // chain — context.js pins the Storefront API to language: 'EN', so that
  // field holds English copy. It used to be the first choice here, which meant
  // one admin edit would have put an English title on a French page.
  // See app/lib/product-seo.js.
  const frDisplayTitle =
    bseo?.frTitle || getFrTitle(product.handle) || product.title;
  const title =
    resolveProductTitle({product, bseo, lang: 'fr'}).value ||
    seoTitleTemplate(frDisplayTitle);

  // French description: hand-tuned frDescription, then scraped FR copy. Same
  // reasoning — the Shopify field is English and never belongs here.
  const desc =
    resolveProductDescription({product, bseo, lang: 'fr'}).value ||
    seoStripHtml(
      scraped?.main_description_fr ||
        scraped?.main_description ||
        scraped?.tagline_fr ||
        scraped?.tagline ||
        product.descriptionHtml ||
        product.description ||
        '',
      155,
    ) ||
    `Achetez ${frDisplayTitle} de MAVALA Suisse. Soins des ongles, des mains et des yeux fabriqués en Suisse depuis 1959.`;

  const frUrl = `${origin}/fr-ca/products/${product.handle}`;
  const enUrl = `${origin}/products/${product.handle}`;
  const ogImage =
    product.images?.edges?.[0]?.node?.url || product.featuredImage?.url || null;

  const tags = [
    ...buildMeta({
      title,
      description: desc,
      url: frUrl,
      enUrl,
      frUrl,
      lang: 'fr',
      ogImage,
      ogType: 'product',
    }),
    {
      'script:ld+json': seoProductJsonLd({
        product: {
          ...product,
          // Override title to French for the JSON-LD name field when available.
          title: bseo?.frTitle
            ? bseo.frTitle.replace(/\s*[—|]\s*.*/g, '').trim()
            : getFrTitle(product.handle) || product.title,
        },
        url: frUrl,
        category: bseo?.category,
        seoOverrides: bseo,
        lang: 'fr-CA',
      }),
    },
    {
      'script:ld+json': seoBreadcrumbJsonLd([
        {name: 'Accueil', url: `${origin}/fr-ca`},
        ...(categoryPathForProductType(product.productType)
          ? [{
              name: getFrCategory(product.productType) || product.productType,
              url: `${origin}/fr-ca${categoryPathForProductType(product.productType)}`,
            }]
          : []),
        {
          name: bseo?.frTitle
            ? bseo.frTitle.replace(/\s*[—|]\s*.*/g, '').trim()
            : getFrTitle(product.handle) || product.title,
          url: frUrl,
        },
      ]),
    },
  ];

  // FAQPage JSON-LD in French — primary AEO lever for Quebec AI overviews.
  const heroFaqs = HERO_PRODUCT_FAQS[product.handle];
  if (heroFaqs?.length) {
    const faqLd = seoFaqJsonLd(heroFaqs, 'fr');
    if (faqLd) tags.push({'script:ld+json': faqLd});
  }

  return tags;
};

/** @typedef {any} Route */
