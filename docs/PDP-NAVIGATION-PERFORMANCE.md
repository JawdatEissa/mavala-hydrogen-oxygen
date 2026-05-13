# PDP navigation performance (2026)

Reference for the work that made product detail page (PDP) navigations (e.g. home BEST SELLERS → `/products/...`) feel faster and return the main shell sooner.

## Routes and entry points optimized (summary)

| What | File(s) | How |
|------|---------|-----|
| **Product detail route** | [`app/routes/products.$handle.jsx`](../app/routes/products.$handle.jsx) | **(A)** Shorten the **awaited** loader work: `PRODUCT_QUERY`, scraped enrichment, `buildPdpGallery`, shade data for nail polish, etc. stay on the critical path. **(B)** **Remove** the Shopify `productRecommendations` query and the per-handle `PRODUCT_BY_HANDLE_CARD_QUERY` round from that path. **(C)** Return **`relatedProducts` as an unawaited `Promise`** from the loader; the client streams it with `<Await>` + `<Suspense>`. **(D)** Inside the deferred `loadRelatedProductsRow`, run card fetches with **`Promise.allSettled`** (parallel, stable order) instead of a serial loop. **(E)** **Overlap** I/O: start `findScrapedProductFlexible` as a promise, run sync `buildPdpShadeDataForHandle` while it is in flight, then await scrape and `buildPdpGallery` (gallery still depends on scraped data). |
| **Links that navigate to the PDP** | [`app/components/BestsellerCard.jsx`](../app/components/BestsellerCard.jsx), [`app/components/ProductCard.jsx`](../app/components/ProductCard.jsx) | Add **`prefetch="intent"`** on the product `<Link>` (same idea as existing [`ProductItem.jsx`](../app/components/ProductItem.jsx)) so React Router can prefetch the **route module + loader** on hover/focus before the user clicks. |
| **PDP product option links (same route)** | [`app/components/ProductForm.jsx`](../app/components/ProductForm.jsx) | `prefetch="intent"` on variant/option `<Link>`s (same `/products/...` route, different options) to warm navigation on intent. |

**URL(s):** All of the above serves **`/products/:handle`** (Shopify products, localized handles, and scraped-only fallbacks that still use this route).

**Not changed for this pass:** Other routes (e.g. `collections.$handle`, `blogs/*`, `pages.$handle`) use the stock Hydrogen **deferred** loader pattern from the template where applicable; that is separate from this PDP-focused latency work unless we extend the same checklist there.

## Problem

The PDP route loader was doing too much on the **critical path** before the first paint: main `PRODUCT_QUERY`, scraped enrichment and gallery, **then** the Shopify **recommendations** query, **then** up to five **sequential** `PRODUCT_BY_HANDLE_CARD_QUERY` calls for the “You might also like” row. List cards also used plain `<Link>` without prefetch, so nothing warmed until click.

## What we changed (three passes)

### 1. Link prefetch (`prefetch="intent"`)

- **Files:** `app/components/BestsellerCard.jsx`, `app/components/ProductCard.jsx`
- **Behavior:** Match `app/components/ProductItem.jsx` — React Router prefetches the destination route (loader + module) on hover / focus intent, so click often hits warm cache.
- **Public UI:** Unchanged; only a `Link` prop.

### 2. Parallel related product fetches

- **File:** `app/routes/products.$handle.jsx` (inside the deferred worker described below)
- **Behavior:** Replaced a sequential `for` loop of card queries with `Promise.allSettled` over the same handle list. Failed handles are skipped; successful products stay in **stable order** (same as iterating by index and pushing when fulfilled).
- **Why:** One parallel round of Storefront RTT instead of up to five serial waits.

### 3. Deferred “You may also like” (recommendations + card row)

- **File:** `app/routes/products.$handle.jsx`
- **Server:** `loadCriticalData` no longer runs recommendations or related-card fetches. It only keeps what the PDP shell needs: `PRODUCT_QUERY`, scraped/gallery, shade data, etc.
- **Server:** A separate async `loadRelatedProductsRow` runs the recommendations query, handle selection, `Promise.allSettled` fetches, and `cardImageUrl` mapping. The **loader** returns `relatedProducts` as an **unawaited** `Promise` (React Router 7 does not require a `defer()` helper; raw promises in loader data are fine).
- **Scraped-only fallback:** When there is no Shopify `product`, the loader still attaches `relatedProducts: Promise.resolve([])` so the route shape stays consistent where needed.
- **Client:** `ShopifyProductView` wraps `YouMightAlsoLikeSection` in `<Suspense fallback={null}>` and `<Await resolve={relatedProducts}>` (same pattern as the cart in `app/components/CartDrawer.jsx` and the root `cart` promise in `app/root.jsx`).

### Bonus: overlap scrape and shade in critical path

- **File:** `app/routes/products.$handle.jsx` (`loadCriticalData` for real Shopify products)
- **Pattern:** `const scrapedPromise = findScrapedProductFlexible(...);` then **sync** `buildPdpShadeDataForHandle(handle)` so shade work runs while the scrape I/O is in flight; then `await scrapedPromise` and `buildPdpGallery(...)`.
- **Note:** `buildPdpGallery` still depends on `scraped`; it is not parallelized with `find` beyond this overlap.

## Files touched

| Area        | Path |
|------------|------|
| List cards | `app/components/BestsellerCard.jsx`, `app/components/ProductCard.jsx` |
| PDP route  | `app/routes/products.$handle.jsx` |

No new dependencies.

## How to verify quickly

- **Prefetch:** DevTools → Network; hover a bestseller or grid card, confirm early loader / chunk activity before click.
- **Deferred row:** Open a PDP; main content should render first; “You might also like” may pop in slightly later with `fallback={null}`.
- **Build:** `npm run build` (Hydrogen + trim script) should pass.

## Related code pointers

- Related row logic: `loadRelatedProductsRow` in `products.$handle.jsx`.
- Loader merge: `export async function loader` in the same file.
- `Await` + `Suspense` usage: same file (`ShopifyProductView`), and reference `CartDrawer.jsx` for the pattern.

## PDP typography density (Remix parity)

All product pages use the `.product-page` scope in [`app/styles/app.css`](../app/styles/app.css) (`--pp-*` tokens and unlayered rules for `.product-page-title`, `.product-page-volume`, `.product-page-description`, `.product-page-feature`, etc.). Tuning there rolls out to both Shopify and scraped PDPs.

- **Title (H1):** **32px** / line-height **1.25** — same as Remix `legacy-reference/mavala-hydrogen/app/styles/tailwind.css` `--pp-title-size`. Do not scale with `--product-page-title-scale` (Remix keeps that var for other context but the PDP title uses the full 32px).
- **Volume + main description (burgundy block):** Remix `tailwind.css` tokens — **14px** each, line-height **1.65**; features **16px** (`--pp-feature-size`). **Layout:** Remix wraps *only* the split row in `max-w-[2000px] mx-auto px-4 md:px-8` (see `legacy-reference/mavala-hydrogen/.../products.$handle.tsx`); Hydrogen matches that with a **div** in [`app/routes/products.$handle.jsx`](../app/routes/products.$handle.jsx) (`px-0 md:px-8` so the mobile gallery can stay full-bleed). `.product-page-split` uses **`minmax(0, 3fr) minmax(0, 2fr)`** and **`gap: 2rem`**. Sticky buy column: **`pr-4 lg:pl-6 lg:pr-8`**.
- **UI details:** `FeatureBullets` bars aligned with the shade-product row (narrow bar + tighter vertical rhythm); `ProductForm` quantity label and primary **ADD** label nudged down for a cleaner hierarchy.
