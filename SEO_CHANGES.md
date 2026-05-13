# SEO & AEO Changes — Bestsellers + Homepage

All changes target mavala.ca (Shopify Hydrogen on Oxygen). Goal: rank above Amazon for branded queries, capture non-branded commercial-intent queries, and optimize for AI answer engines (ChatGPT, Perplexity, Google AI Overviews).

---

## Homepage (`app/routes/_index.jsx`)

| Change | Before | After |
|--------|--------|-------|
| `<title>` | `MAVALA Switzerland Canada — Swiss Nail, Hand & Eye Care Since 1959` | `Mavala Canada — Swiss Nail Care, Nail Polish & Eye Beauty Since 1959` |
| `<meta description>` | Generic brand copy | Buying-intent: mentions nail hardeners, nutritive creams, prostaglandin-free serums, 100+ nail polish shades, free shipping over $75 |
| Heading hierarchy | No `<h1>` — first heading was `<h2>` | `<h1>YOUR CARE. YOUR STYLE. SINCE 1959.</h1>` (proper hierarchy) |
| Category H2 | None | `<h2>Swiss Nail Care, Lash Care and Hand Care — Made in Geneva</h2>` |
| OG tags | `og:title` / `og:description` used old copy | Updated to match new buying-intent title/description |
| Twitter tags | Used old copy | Updated to match |

**File:** `app/routes/_index.jsx`

---

## Bestseller Product Pages (`app/routes/products.$handle.jsx`)

### Keyword-driven titles & meta descriptions

Created `app/data/bestseller-seo.js` — a per-handle config map that overrides the generic `{Product Name} | MAVALA Switzerland` pattern for the 6 bestsellers.

| Product | New `<title>` | New `<meta description>` |
|---------|---------------|--------------------------|
| Mavala Stop | `Bitter Nail Polish to Stop Nail Biting — Mavala Stop \| Mavala Canada` | Benefit-led: bitter, clear, dermatologically tested, safe for children 3+, Swiss-made since 1959 |
| Scientifique K+ | `Nail Hardener for Weak, Peeling Nails — Scientifique K+ \| Mavala Canada` | Swiss nail hardener, invisible water-based formula, made in Switzerland since 1959 |
| Nailactan | `Cuticle & Nail Cream for Damaged Nails — Nailactan \| Mavala Canada` | Rich nutritive cream, conditions cuticles, repairs dry brittle nails, 15 ml |
| Double Lash | `Prostaglandin-Free Eyelash Serum — Double Lash \| Mavala Canada` | No prostaglandin analogues, no iris discolouration risk, Swiss-made |
| Nail White Crayon | `White Nail Pencil for a No-Polish French Manicure — Mavala Canada` | Natural French manicure, no polish, no drying time, wax-based, 1.6 g |
| Double-Brow | `Prostaglandin-Free Eyebrow Serum for Fuller Brows — Double-Brow \| Mavala Canada` | Peptide-based, revives thin/over-plucked brows, no prostaglandin analogues, 4.5 ml |

**Files:** `app/data/bestseller-seo.js` (new), `app/routes/products.$handle.jsx`

### H1 overrides

Each bestseller now has a keyword-rich H1 (e.g. "Mavala Stop — Bitter Nail Polish to End Nail Biting") instead of the plain Shopify product title. Passed through the loader as `h1Override`.

**File:** `app/routes/products.$handle.jsx`

---

## Product JSON-LD Enrichment (`app/lib/seo.js`)

The `productJsonLd()` function now includes fields required for Google Shopping free listings (2025+):

| Field | Value |
|-------|-------|
| `offers.priceValidUntil` | End of current year (dynamic) |
| `offers.hasMerchantReturnPolicy` | 30-day return window, return by mail, links to `/terms-and-conditions` |
| `offers.shippingDetails` | Free shipping to CA, 1–3 day handling, 3–10 day transit |
| `offers.seller` | References `#organization` node |
| `gtin13` | From `variant.barcode` (when available in Shopify) |
| `category` | From bestseller config (Google product taxonomy path) |
| `offers.itemCondition` | `NewCondition` (now on both Offer and AggregateOffer) |

**Files:** `app/lib/seo.js`, `app/routes/products.$handle.jsx` (added `barcode` to `PRODUCT_VARIANT_FRAGMENT`)

---

## FAQ Data Fixes (`app/data/hero-product-faqs.js`)

| Change | Detail |
|--------|--------|
| Handle mismatch fix | Added `nailactan-1` key — the old `nailactan-cream` key never matched the Shopify handle, so FAQ accordion and FAQPage JSON-LD were silently missing |
| New FAQs: Nail White Crayon | 4 questions: how to use, wax vs polish comparison, longevity, travel-friendliness |
| New FAQs: Double-Brow | 4 questions: what it is, prostaglandin-free confirmation, results timeline, pairing with Double Lash |

All 6 bestsellers now have FAQ data → both visible accordion and FAQPage JSON-LD schema.

**File:** `app/data/hero-product-faqs.js`

---

## Global Technical SEO (`app/lib/seo.js`)

| Change | Detail |
|--------|--------|
| `og:locale` | Added `en_CA` to `buildMeta()` — emitted on every page |

**File:** `app/lib/seo.js`

---

## Bestseller Image Alt Text (`app/lib/home-bestsellers.server.js`)

Updated homepage bestseller carousel `imageAlt` from generic product names to descriptive text:

| Before | After |
|--------|-------|
| `Mavala Stop` | `Mavala Stop bitter nail polish to stop nail biting and thumb sucking` |
| `Scientifique K+` | `Scientifique K+ Swiss nail hardener for weak and peeling nails` |
| `Nailactan` | `Nailactan nutritive nail cream for damaged nails and dry cuticles` |
| `Double Lash` | `Mavala Double Lash prostaglandin-free eyelash growth serum` |
| `Nail White Crayon` | `Mavala Nail White Crayon for a natural French manicure without polish` |
| `Double Brow` | `Mavala Double-Brow prostaglandin-free eyebrow growth serum` |

**File:** `app/lib/home-bestsellers.server.js`

---

## PDP Layout: Breadcrumbs + FAQ Tab Integration

### Breadcrumb Gap Reduction (`app/components/Breadcrumbs.jsx`)

Reduced vertical padding around breadcrumbs to bring the product grid closer to the header. The breadcrumb nav previously used `py-3` (12px each side); now uses `pt-2 pb-0` to sit tighter against the product content below.

**Before:** ~28px total gap (breadcrumb padding + grid wrapper padding).
**After:** ~10px total gap. Product title and images start sooner on scroll.

**File:** `app/components/Breadcrumbs.jsx` — changed `py-3` to `pt-2 pb-0`
**File:** `app/routes/products.$handle.jsx` — changed grid wrapper `py-2 md:py-4` to `pt-1 pb-2 md:pt-2 md:pb-4`

### FAQ Moved Into Product Tabs (`app/routes/products.$handle.jsx`)

The FAQ accordion was previously a standalone full-width `<ProductFaq>` component rendered below the split grid, creating a large visual gap and pushing content down. It is now integrated as a third tab ("FAQs") alongside "Product details" and "Ingredients" in the left-side tab panel.

| Aspect | Before | After |
|--------|--------|-------|
| Visual position | Full-width section below the product grid | Third tab in the left-column tab panel |
| SEO impact | FAQPage JSON-LD in `<head>` + visible accordion | FAQPage JSON-LD in `<head>` unchanged; tab panels use CSS `hidden` (not conditional unmount) so all content is in SSR HTML |
| Tab rendering | Conditional (`{activeTab === 'x' ? ... : null}`) — only active tab in DOM | CSS-based (`hidden` class) — all panels always in DOM for SSR/crawlability |
| Breadcrumbs/title | Tab header refactored with shared `tabBtnClass` helper | Same visual styling |

**How to roll out to new products:**
1. Add FAQ data to `app/data/hero-product-faqs.js` keyed by the Shopify product handle
2. The "FAQs" tab automatically appears when data exists for that handle
3. FAQPage JSON-LD is also automatic (from the `meta` function in `products.$handle.jsx`)
4. No other file changes needed — the tab system reads from `HERO_PRODUCT_FAQS[handle]` at render time

**Files changed:**
- `app/routes/products.$handle.jsx` — removed `<ProductFaq>` import/usage; added `handle` prop to `ProductTabs`; added "FAQs" tab + `TabFaqItem` component; switched all tab panels to CSS `hidden`
- `app/components/Breadcrumbs.jsx` — tightened padding

---

## Blog Indexing Fix

### Blog Posts Added to Custom Sitemap (`app/routes/sitemap.custom[.xml].jsx`)

Individual blog post URLs (`/blog/{slug}`) were missing from all sitemaps. The custom sitemap only listed `/blog` (the index). Shopify's sitemap covers `/blogs/...` (CMS articles), not the custom `/blog/...` routes powered by `blogs.json`.

**Fix:** The custom sitemap now dynamically imports `blogs.json` and generates a `<url>` entry for each of the 8 blog posts.

**File:** `app/routes/sitemap.custom[.xml].jsx`

### mavala.com.au References Removed

All 815 references to `mavala.com.au` across data files were replaced with `mavala.ca`. This eliminates cross-domain duplicate content signals that may have been preventing Google from indexing the blog posts (and other content).

| File category | Count | Change |
|---------------|-------|--------|
| `app/data/*.json` (blogs, products, concerns, pages) | 617 | `mavala.com.au` → `mavala.ca` |
| `public/data/all_products_new.json` | 198 | Same replacement |
| `app/styles/mavala-tailwind.css` | 1 | Comment cleaned |
| Blog share buttons (`blog.$handle.jsx`) | 3 | Now uses `mavala.ca/blog/{slug}` from `seoOrigin` instead of `blog.url` from JSON |

**Files:** `app/data/*.json`, `public/data/all_products_new.json`, `app/routes/blog.$handle.jsx`, `app/styles/mavala-tailwind.css`

### Blog Listing Page Meta Fixed (`app/routes/blog._index.jsx`)

The `/blog` listing page was missing canonical URL, OG tags, and proper SEO meta. It only had a bare `title` and `description`. Now uses `buildMeta()` with:
- Canonical: `{origin}/blog`
- OG/Twitter tags
- Updated title: "Beauty Tips, Nail Care Advice & Tutorials | Mavala Canada Blog"
- Added "Canada" to description

**File:** `app/routes/blog._index.jsx`

---

## Files Changed (for rollback reference)

| File | Action |
|------|--------|
| `app/data/bestseller-seo.js` | **Created** — per-handle SEO config map |
| `app/routes/products.$handle.jsx` | Modified — meta overrides, H1 override, barcode in fragment |
| `app/data/hero-product-faqs.js` | Modified — nailactan-1 fix, nail-white-crayon + double-brow FAQs |
| `app/lib/seo.js` | Modified — productJsonLd enrichment, og:locale |
| `app/routes/_index.jsx` | Modified — H1/H2 hierarchy, title/description update |
| `app/lib/home-bestsellers.server.js` | Modified — descriptive image alt text |
| `SEO_CHANGES.md` | **Created** — this changelog |
