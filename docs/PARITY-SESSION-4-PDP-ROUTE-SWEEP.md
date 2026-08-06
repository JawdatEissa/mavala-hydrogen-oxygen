# Parity session 4: PDP rebuild + full route-by-route audit

**Date:** 2026-04-06  
**Branch:** `hydrogen-scaffold`  
**Build:** `npm run build` passes.

## 1. Best Sellers verification (G1)

**Status: Confirmed — no regressions.**

Hydrogen `_index.jsx` Best Sellers section matches Remix in all critical areas:

- Row gap: `gap-1.5 md:gap-2`, padding `pl-10 pr-4 md:pl-16 md:pr-6`
- Card widths: `w-[65%] sm:w-[40%] md:w-[24%] lg:w-[23.5%]`, `shrink-0`, `snap-center`
- Grey tile: `w-[98%] mx-auto`, `bg-[#f5f5f5]`, `aspect-[4/5] md:aspect-square`
- Badge: `top-1 left-1 md:top-2 md:left-2`, `text-[8.5px]`, `border-[#e4e4e4]`
- Hydrogen adds `h-full min-h-0 min-w-0` on card Link + `items-stretch` on row for baseline price alignment (Session 3 enhancement, intentional).
- All bestseller images confirmed present in `public/`.

## 2. PDP rebuild (G2) — Remix-parity layout

**The largest change in this session.** Hydrogen PDP was ~310 lines of default scaffold; Remix PDP is ~3312 lines with a full premium layout.

### Files modified

| File | Change |
|------|--------|
| `app/routes/products.$handle.jsx` | Rewrote `ShopifyProductView` and `ScrapedProductFallback` with 60/40 grid, sticky right column, typography hierarchy, feature bullets, quantity selector, premium ATC, share row, and product tabs. Added `images(first: 10)` to GraphQL fragment. |
| `app/components/ProductImage.jsx` | Expanded from 26-line single image to full gallery: grey `bg-[#f5f5f5]` panel, desktop multi-image grid (`grid-cols-[60%_40%]`), mobile thumbnails strip, fullscreen lightbox with prev/next navigation. |
| `app/components/ProductForm.jsx` | Added quantity selector (segmented stepper: `−` / value / `+` with `border border-gray-300`), premium black ATC button (`bg-[#272724]` with `• ADD • price` pattern), sold-out state. |
| `app/components/ProductPrice.jsx` | Replaced generic markup with branded Archivo typography, sale price with strikethrough in `text-gray-400`. |
| `app/components/AddToCartButton.jsx` | Added `className` prop support so ProductForm can pass premium button styling. |
| `app/styles/app.css` | Replaced `.product` (scaffold 1fr/1fr grid) with `.product-page` (60/40 at `lg:`, max-width 2000px, responsive padding). |

### PDP layout structure (matches Remix)

```
┌──────────────────────────────────────────────────────────┐
│  LEFT (60%)                    │  RIGHT (40%, sticky)     │
│  ─────────────                 │  ───────────────         │
│  [Image Gallery Grid]          │  Title (.product-page-title)
│    - Grey bg-[#f5f5f5]         │  Volume (.product-page-volume)
│    - Multi-image: 60/40 sub-   │  Description (.product-page-description)
│      grid for 2+ extras        │  • Feature bullets (bar markers)
│    - Lightbox on click          │  ─────────────────────   │
│                                │  Price                    │
│  ─────────────────              │  Quantity [−|1|+]        │
│  Product details | Ingredients │  [• ADD • CA$XX.XX]      │
│  ═══════════════                │  Share                   │
│  [Tab content area]            │                           │
└──────────────────────────────────────────────────────────┘
```

### Typography tokens used (from `mavala-tailwind.css`)

| Element | CSS class | Properties |
|---------|-----------|------------|
| Title | `product-page-title` | `--pp-title-size`, weight 200, black |
| Volume | `product-page-volume` | `--pp-volume-size`, color `#9e1b32` |
| Description | `product-page-description` | `--pp-description-size`, color `#9e1b32` |
| Feature | `product-page-feature` | `--pp-feature-size`, weight 400, black |
| Tab text | `product-page-accordion-text` | `--pp-accordion-text-size`, line-height 1.6 |

### Scraped product fallback

ScrapedProductFallback now uses the same 60/40 grid, gallery component, typography hierarchy, and tab layout as ShopifyProductView. Archive notice is styled as a subtle `bg-gray-50` panel instead of bare text.

## 3. Route-by-route parity audit (G3)

### Near-parity routes (confirmed close)

| Route | H₂ lines | Remix lines | Status | Notes |
|-------|----------|-------------|--------|-------|
| `about.jsx` | 220 | ~231 | **Close** | Same sections, copy, classes. Only diff: Remix `pt-[90px]` (Hydrogen uses PageLayout). |
| `where-to-buy.jsx` | 307 | ~305 | **Close** | Same hero, stockists, contact. Only diff: Remix `pt-[90px]`. |
| `shipping-info.jsx` | 252 | ~251 | **Close** | Identical sections and classes. Only diff: Remix `pt-[90px]`. |
| `collections.$handle.jsx` | 173 | ~170 | **Close** | Same header styling. Different data sources (Storefront API vs scraped JSON). |
| `nail-diagnosis.jsx` | 303 | ~305 | **Close** | Same tabs, data, grid. Remix has `MavalaCares` component; uses `<a>` vs `Link`. |
| `face-concerns.jsx` | 235 | ~237 | **Close** | Same structure. Remix has `MavalaCares`; uses `<a>` vs `Link`. |

### Major-gap routes

| Route | H₂ lines | Remix lines | Status | Gap description |
|-------|----------|-------------|--------|-----------------|
| `products.$handle.jsx` | ~350 (new) | ~3312 | **Rebuilt** | 60/40 grid, gallery, ATC, tabs now match Remix. Shade-specific logic not ported (handled natively by Shopify variants). |
| `nail-care.jsx` | 374 | ~412 | **Close** | Full category hub with tabs and products. Minor gap only. |
| `face-lips.jsx` | 329 | ~337 | **Close** | Full category hub with skin concern block and tabs. |
| `color.jsx` | 28 | ~799 | **Major gap** | Thin shell (hero + intro + link). Remix has full shade ecosystem. Future session. |
| `the-brand.jsx` | 178 | ~739 | **Major gap** | JSON-driven sections exist but Remix is much richer with timeline/assets. Future session. |
| `cart.jsx` | 127 | ~477 | **Major gap** | Cart mutations complete; page-level UX/styling is minimal scaffold. Future session. |
| `search.jsx` | 424 | ~326 | **Different approach** | Heavy on GraphQL queries; UI shell is thin. Search works but lacks branded styling. Future session. |

### Redirect routes (all confirmed correct)

| Path | Redirects to | Status |
|------|-------------|--------|
| `/accessories` | `/nail-care` | 301 — matches Remix |
| `/lips` | `/face-lips` | 301 — matches Remix |
| `/complexion` | `/face-lips` | 301 — matches Remix |
| `/eye-care` | `/eye-beauty` | 301 — matches Remix |
| `/skincare` | `/face-lips` | 301 — matches Remix |

### Hydrogen-only routes (branding check)

| Route group | On-brand? | Notes |
|-------------|-----------|-------|
| `account.*` | Partial | Inherits Archivo via global `font-sans`; no explicit brand colors. Default Hydrogen layout. |
| `policies.*` | Partial | Inherited fonts; `policies.$handle` still uses `Hydrogen | ...` in meta title. |
| `pages.$handle` | Partial | Scaffold layout; inherits global styles but no branded wrapper. |
| Infrastructure (`sitemap`, `robots`, `api`) | N/A | Non-visual routes. |

## 4. Remaining work (prioritized)

1. **`color.jsx`** — Port shade ecosystem from Remix (largest remaining gap). Dedicated session.
2. **`the-brand.jsx`** — Expand with Remix timeline/asset sections. Dedicated session.
3. **`cart.jsx`** — Style cart page UX to match Remix (upsells, layout).
4. **`search.jsx`** — Brand the search UI (filters, empty states, result cards).
5. **Account / policies** — Add explicit Archivo + brand color classes; update meta titles.
6. **Blog routes** — Compare `blogs.*` layout with Remix `blog.*` for content styling.

## 5. Files touched (this session)

- `app/routes/products.$handle.jsx` — major rewrite
- `app/components/ProductImage.jsx` — gallery rebuild
- `app/components/ProductForm.jsx` — quantity selector + premium ATC
- `app/components/ProductPrice.jsx` — branded typography
- `app/components/AddToCartButton.jsx` — className prop
- `app/styles/app.css` — `.product-page` grid replacement
- `docs/PARITY-SESSION-4-PDP-ROUTE-SWEEP.md` — this file
- `docs/REMIX-HYDROGEN-PARITY-INVENTORY.md` — status updates
