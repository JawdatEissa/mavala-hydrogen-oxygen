/**
 * Which SEO copy wins on a PDP: the repo, or Shopify admin?
 *
 * THE PROBLEM THIS SOLVES
 * ----------------------
 * The PDP meta functions used to read:
 *
 *     product.seo?.title?.trim() || bseo?.titleTag || titleTemplate(...)
 *
 * so a value typed into Shopify admin silently outranked the hand-tuned entry
 * in `app/data/bestseller-seo.js`. Those admin fields happen to be blank
 * today, and that is the *only* reason any of the 28 curated product overrides
 * render at all. Anyone filling in the SEO section of a product in Shopify —
 * which is a normal, unremarkable thing for a merchandiser to do — would have
 * wiped a keyword-aligned, character-verified, bilingual title with no error,
 * no warning, and no way to notice except by diffing SERPs weeks later.
 *
 * That risk is asymmetric. The reverse failure (someone edits Shopify and
 * nothing changes) is annoying but self-announcing: they look at the page,
 * see the old title, and ask why. So the repo wins by default.
 *
 * PRECEDENCE
 * ----------
 * English:
 *   1. `bseo.titleTag` / `bseo.metaDescription`  — curated, reviewed, in git
 *   2. Shopify admin `product.seo.*`             — for products with no entry
 *   3. Generated fallback
 *
 * French: Shopify is **never** consulted. `app/lib/context.js` pins the
 * Storefront API to `i18n: {language: 'EN'}` and the FR route re-exports the
 * English loader, so `product.seo.title` on a `/fr-ca/` page holds the
 * *English* string. The old code used it as the first choice for the French
 * title, which meant a single admin edit would have put English metadata on a
 * French page — a Bill 96 problem as much as an SEO one.
 *
 * THE ESCAPE HATCH
 * ----------------
 * Set `preferShopifySeo: true` on an entry in `bestseller-seo.js` to hand that
 * product back to Shopify admin. It is deliberately per-product and lives in
 * the repo, so handing over control is a reviewed change rather than a
 * side effect of someone filling in a form.
 *
 * Conflicts are logged in development (never in production) so that a value
 * being ignored is discoverable rather than mysterious.
 */

/**
 * Log once per handle+field when a Shopify value is being ignored.
 * Dev-only: this must never run on Oxygen.
 * @type {Set<string>}
 */
const warned = new Set();

function warnConflict(handle, field, ignored, used) {
  if (typeof process === 'undefined' || process.env?.NODE_ENV === 'production') {
    return;
  }
  const key = `${handle}:${field}`;
  if (warned.has(key)) return;
  warned.add(key);
  // eslint-disable-next-line no-console
  console.warn(
    `[product-seo] "${handle}" has a Shopify admin ${field} that is being ignored ` +
      `in favour of bestseller-seo.js.\n` +
      `  Shopify: ${JSON.stringify(String(ignored).slice(0, 80))}\n` +
      `  Using:   ${JSON.stringify(String(used).slice(0, 80))}\n` +
      `  To let Shopify win for this product, set preferShopifySeo: true on its ` +
      `bestseller-seo.js entry.`,
  );
}

const clean = (v) => (typeof v === 'string' && v.trim() ? v.trim() : '');

/**
 * Resolve the PDP `<title>` source string.
 *
 * Returns the raw string only — the caller decides whether to run it through
 * `titleTemplate()`, because curated titles already carry their own
 * "| Mavala Canada" suffix and must not be double-suffixed.
 *
 * @param {{
 *   product: {handle?: string; title?: string; seo?: {title?: string}} | null | undefined,
 *   bseo?: {titleTag?: string; frTitle?: string; preferShopifySeo?: boolean} | null,
 *   lang?: 'en' | 'fr',
 * }} args
 * @returns {{value: string, source: 'curated' | 'shopify' | 'fallback'}}
 */
export function resolveProductTitle({product, bseo, lang = 'en'}) {
  const handle = product?.handle || 'unknown';
  const shopify = clean(product?.seo?.title);

  if (lang === 'fr') {
    // Shopify's value here is English. Never usable as a French title.
    const curated = clean(bseo?.frTitle);
    if (curated) return {value: curated, source: 'curated'};
    return {value: '', source: 'fallback'};
  }

  const curated = clean(bseo?.titleTag);

  if (bseo?.preferShopifySeo && shopify) {
    return {value: shopify, source: 'shopify'};
  }
  if (curated) {
    if (shopify && shopify !== curated) warnConflict(handle, 'title', shopify, curated);
    return {value: curated, source: 'curated'};
  }
  if (shopify) return {value: shopify, source: 'shopify'};
  return {value: '', source: 'fallback'};
}

/**
 * Resolve the PDP meta description source string.
 *
 * Returns raw text/HTML; the caller still runs `stripHtml(value, 155)`.
 * Curated descriptions are already written to fit that window — verified in
 * `scripts/verify-stop-nail-biting-plan.cjs` and the July pass — so they
 * survive truncation intact.
 *
 * @param {{
 *   product: {handle?: string; seo?: {description?: string}} | null | undefined,
 *   bseo?: {metaDescription?: string; frDescription?: string; preferShopifySeo?: boolean} | null,
 *   lang?: 'en' | 'fr',
 * }} args
 * @returns {{value: string, source: 'curated' | 'shopify' | 'fallback'}}
 */
export function resolveProductDescription({product, bseo, lang = 'en'}) {
  const handle = product?.handle || 'unknown';
  const shopify = clean(product?.seo?.description);

  if (lang === 'fr') {
    const curated = clean(bseo?.frDescription);
    if (curated) return {value: curated, source: 'curated'};
    return {value: '', source: 'fallback'};
  }

  const curated = clean(bseo?.metaDescription);

  if (bseo?.preferShopifySeo && shopify) {
    return {value: shopify, source: 'shopify'};
  }
  if (curated) {
    if (shopify && shopify !== curated) {
      warnConflict(handle, 'description', shopify, curated);
    }
    return {value: curated, source: 'curated'};
  }
  if (shopify) return {value: shopify, source: 'shopify'};
  return {value: '', source: 'fallback'};
}
