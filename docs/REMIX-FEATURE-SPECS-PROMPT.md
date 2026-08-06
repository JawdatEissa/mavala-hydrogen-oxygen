# Next-Session Prompt — Mavala Hydrogen Oxygen: Feature Parity from Remix Specs

**Copy everything below the horizontal rule into a new Cursor chat for full context.**

---

## Role

You are implementing the **Mavala** storefront on **Shopify Hydrogen + Oxygen** (`mavala-hydrogen-oxygen`), achieving visual and functional parity with the reference **Remix** storefront (`mavala-hydrogen`, read-only). The Remix repo contains extensive documentation, specs, and battle-tested UI patterns that must be faithfully reproduced.

## Two repositories (do not confuse)

| Repo | Role | Editable? |
|------|------|-----------|
| **`mavala-hydrogen-oxygen`** | Hydrogen / Oxygen target | **Yes** — all code edits go here |
| **`mavala-hydrogen`** | Production Remix reference on Vercel | **Read-only** — reference for specs, layout, and assets only |

Local paths: `Mavala_Project/mavala-hydrogen-oxygen` and `Mavala_Project/legacy-reference/mavala-hydrogen`.

## What has been completed (Sessions 1–5)

1. **Homepage**: Hero video, mission section, Best Sellers carousel (with grey tiles, gaps, QUICK ADD buttons, bestseller badges, CSS-variable typography), Shop by Category, blog teasers, promos, VIEW ALL PRODUCTS link.
2. **Product Detail Page (PDP)**: 60/40 split grid, grey-bg main image gallery with white-bg secondary images (`object-cover`), sticky right column with title/volume/description/feature bullets/price/quantity selector/ATC button/share, horizontal tabs (Product details / Ingredients) below gallery, mobile-first responsive.
3. **Header**: Mavala logo, SHOP/DIAGNOSIS/BLOG left, THE BRAND/SEARCH/SIGN IN right, SHOP dropdown with categories.
4. **Static pages**: About, The Brand, Where to Buy, Shipping Info.
5. **Route audit**: All routes inventoried; cart, search, and collection pages flagged as needing UI styling.
6. **Build/deploy**: `npm run build` green, committed to `hydrogen-scaffold` branch.

## Feature Specifications from Remix Documentation

### 1. Brand Identity & Typography

| Token | Value |
|-------|-------|
| Primary red | `#E31837` |
| Dark red (buttons/borders) | `#9e1b32` |
| Tab active indicator | `#1a7eb8` (blue underline) |
| Font family | `Archivo` (used site-wide) |
| PDP title | 42px |
| PDP volume | 17px |
| PDP description | 17px |
| PDP feature bullets | 19px |
| PDP section headings | 17px |
| PDP accordion/tab text | 15px |
| ATC button text | 15px, letter-spacing 0.15em, uppercase |

### 2. Product Detail Page (PDP) — `products.$handle`

**Layout**: `grid lg:grid-cols-[60%_40%]`
- **Left column** (`product-content-scrollable`): Image gallery + horizontal tabs
- **Right column** (`product-info-sticky`): Title → Volume → Description excerpt → Feature bullets → Divider → Shade selector (for nail polish) → Quantity → ATC → Share

**Sticky right column CSS**:
```css
.product-info-sticky {
  position: sticky;
  top: 7rem;
  align-self: flex-start;
  max-height: calc(100vh - 8rem);
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #d1d5db transparent;
}
```

**ATC button** (Remix style):
- 2px border `#9e1b32`, transparent background, text `#9e1b32`
- On hover: `background-color: #9e1b32; color: white`
- Padding: `4rem × 1.1rem`, letter-spacing `0.15em`, uppercase
- **Current Hydrogen implementation**: Full-width black `bg-[#272724]` button with `• ADD • <price>` — decide if you want to match Remix exactly or keep the current premium black style.

**Image gallery** (`ImageGallery` component):
- Desktop: `grid-cols-[60%_40%] grid-rows-2 items-stretch gap-2`
- Main image: `row-span-2`, `bg-[#f5f5f5]`, `object-contain`, padding
- Secondary images: `bg-white`, `object-cover` (lifestyle), `h-full`
- Special grid products: `mavala-scientifique-1`, `mavala-scientifique-k`, `mavala-stop`, `nailactan-1`, all `-shades`/`-colors`
- **Critical rule**: `object-contain` for standalone product shots; `object-cover` only for lifestyle images
- **Bio-colors exception**: stays in special grid but uses `object-contain`
- Per-product adjustments: `imageScaleAdjustments` and `imageOffsetAdjustments` lookup objects keyed by slug

**Scientifique K+ third image**: `transform: scale(1.35) translateX(-20%)` in a flex-centered container with `overflow-hidden`

**Shade collections** (`-shades`/`-colors` slugs): secondary images use `object-cover object-top` with `maxHeight: 589px`

**Tabs**:
- "Product details" — shows How to Use, Safety Directions
- "Ingredients" — shows Key Ingredients, Full Ingredients
- Active tab: blue underline `#1a7eb8`

**"YOU MIGHT ALSO LIKE"** section: Horizontal row of product cards below the grid, with Quick Add buttons

### 3. Homepage — `_index`

**Sections (top to bottom)**:
1. Hero video
2. Mission statement
3. **Best Sellers** carousel (horizontal scroll, snap, arrows)
   - Cards: grey tile `bg-[#f5f5f5]` with BESTSELLERS badge → product name → category → compare/sale price → meta → **QUICK ADD** button
   - Quick Add: white bg + dark border, turns black on hover
   - Visible white gutters between grey tiles
4. Shop by Category (10 category tiles with images)
5. Promotional banners (VIEW POP WAVE COLORS, VIEW DOUBLE-BROW)
6. Blog teasers
7. **VIEW ALL PRODUCTS** button → `/collections/all`

### 4. Header Navigation

**Structure**: 3-column grid, 90px height, fixed/sticky
- **Left**: SHOP (with dropdown), DIAGNOSIS, BLOG
- **Center**: MAVALA SWITZERLAND logo (240px)
- **Right**: THE BRAND, SEARCH, SIGN IN + Bag count badge

**SHOP dropdown categories** (13 items):
ALL PRODUCTS, NAIL CARE, NAIL POLISH, MANICURE TOOLS, HAND CARE, FOOT CARE, EYE CARE, EYE BEAUTY, LIPS, SKIN CARE, COMPLEXION, HAIR & BODY, GIFT SETS

### 5. Collections / Shop Page — `collections.$handle` / `collections.all`

**Layout**:
- Banner image (MAVALA_GROUP.jpg, 60vh mobile / 70vh desktop)
- Sticky category navigation bar (19 categories)
- Results count ("201 products")
- Product grid: 5 columns desktop, 4 tablet, 2 mobile
- Gap: 4–6px horizontal, 8–12px vertical

**Product cards** (`ProductCard`):
- Image container (aspect-square, white bg)
- Product title (Archivo, uppercase, bold, gray-900)
- Price (Archivo, gray-700, "from $XX.XX" when applicable)
- Optional BESTSELLERS badge (via `isBestsellerSlug()`)
- Optional **Quick Add** button (`showQuickAdd` prop) — posts `handle` for server-side variant resolution
- Per-product scale/offset adjustments via `imageScaleAdjustments` / `imageOffsetAdjustments`

### 6. Color Page — `color`

- Consumes `color_mapping_*.json` files and `shade_colors.json`
- `ShadeDrawer` component for individual shade swatches
- `ColorProductCard` with same scale/offset adjustments as `ProductCard`
- Category hero images with customizable height/objectPosition

### 7. Cart & Checkout — `cart`

- Cart CRUD via Storefront API (`shopify-cart.server`)
- Cart ID in httpOnly cookie `mavala_shopify_cart_id`
- Action intents: `add`, `update` (quantity 0 = remove), `remove`, `checkout` (redirect to Shopify hosted checkout)
- Header bag count from root loader (updates via `useRevalidator()`)
- **Proceed to Checkout** → Shopify hosted checkout URL
- On successful add: "Added to bag." confirmation, header count updates

### 8. Customer Auth (OAuth)

- Shopify Customer Account API (OAuth 2.0 / OpenID, confidential server client)
- Routes: `/login`, `/join`, `/logout`, `/auth/customer/callback` (Remix) or `/account/authorize` (Hydrogen)
- Session cookie: `mavala_ca_sess` (httpOnly)
- Legacy fallback for classic email/password when OAuth env not set
- `/join` → quiz → customerCreate → metafields → redirect to login

### 9. AI Chatbot (RAG)

- Route: `api.chat`
- Flow: rate limit → semantic cache (Supabase) → embed (OpenAI text-embedding-3-small) → retrieve chunks (pgvector) → chat (GPT-4o / fallback GPT-4o-mini) → parse product handles → cache
- Floating widget with product recommendation cards
- Rate limit: 20 req/min; anonymous cap; logged-in bypasses
- Requires: `OPENAI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE`

### 10. Data Architecture

**Two-tier product data**:
1. **Shopify Storefront API** (primary) — queried by handle
2. **Bundled JSON catalog** (`all-products.json` + `image-manifest.json`) — fallback + enrichment

**PDP loader flow**:
1. Try Shopify by handle → map to `ScrapedProduct`
2. If JSON has same slug, merge via `enrichShopifyProductFromJson()`
3. If Storefront returns nothing → JSON-only fallback
4. Still nothing → 404

**Image manifest**: `image-manifest.json` maps product slugs and shade folders to local image paths under `public/`. Generated at build time by `scripts/generate-image-manifest.mjs`.

**Bestseller system**: `app/lib/bestsellers.ts` → `BESTSELLER_SLUGS` set + `isBestsellerSlug()` helper → `BestsellerBadge` component used across all product card components.

### 11. Category Pages (Nail Care, Hand Care, Eye Beauty, etc.)

Each uses `CategoryPageTemplate` with:
- `CategoryHero` (customizable height + objectPosition per page)
- `CategoryProductSection` (filtered product grid)
- Standard header offset `pt-[90px]`

### 12. Diagnosis / Quiz

- Route: `/diagnosis` or `/nail-diagnosis`
- Interactive skin/nail diagnosis quiz
- Creates Shopify customer on completion with quiz metafields

### 13. Blog

- `/blog` — listing page
- `/blog/:handle` — individual post
- Content from Shopify or bundled data

## Routes NOT yet ported to Hydrogen

| Route | Remix source | Priority | Notes |
|-------|-------------|----------|-------|
| `/collections/all` | `collections.$handle.tsx` | HIGH | Main shop page — banner, sticky category nav, 5-col product grid |
| `/collections/:handle` | `collections.$handle.tsx` | HIGH | Category-filtered collections |
| `/color` | `color.tsx` | MEDIUM | Shade collections with ShadeDrawer |
| `/diagnosis` | `diagnosis.tsx` | MEDIUM | Interactive quiz |
| `/join` | `join.tsx` | MEDIUM | Customer signup + quiz |
| `/login` | `login.tsx` | MEDIUM | OAuth + legacy fallback |
| `/api/chat` | `api.chat.tsx` | LOW | RAG chatbot endpoint |
| Chat widget | `components/chat/*` | LOW | Floating chat UI |

## Environment Variables (full list)

| Variable | Required | Purpose |
|----------|----------|---------|
| `PUBLIC_STORE_DOMAIN` | Yes | Shopify store domain |
| `PUBLIC_STOREFRONT_API_VERSION` | Yes | e.g. `2026-01` |
| `PUBLIC_STOREFRONT_API_TOKEN` | Yes | Storefront token |
| `PRIVATE_STOREFRONT_API_TOKEN` | Yes | Server-side Storefront token |
| `SHOPIFY_CLIENT_ID` | Yes | Admin client credentials |
| `SHOPIFY_CLIENT_SECRET` | Yes | Admin client credentials |
| `PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID` | For auth | Customer Account API |
| `CUSTOMER_ACCOUNT_API_CLIENT_SECRET` | For auth | Customer Account API |
| `SESSION_SECRET` | Yes | Cookie signing |
| `OPENAI_API_KEY` | For chat | AI chatbot |
| `SUPABASE_URL` | For chat | Vector store |
| `SUPABASE_ANON_KEY` | For chat | Vector store |
| `SUPABASE_SERVICE_ROLE` | For chat | Vector store |

## Key Remix Files to Reference

| File | What to learn from it |
|------|----------------------|
| `legacy-reference/mavala-hydrogen/CLAUDE.md` | Full architecture overview, data sources, auth, image rules |
| `legacy-reference/mavala-hydrogen/SHOP_WEBSITE_DOCUMENTATION.md` | Website structure, nav, routes, product display locations |
| `legacy-reference/mavala-hydrogen/docs/SPLIT-PAGE-STICKY-LAYOUT.md` | PDP split layout spec, typography, mobile behavior |
| `legacy-reference/mavala-hydrogen/docs/PRODUCT-CARD-IMAGE-ADJUSTMENTS.md` | Per-product scale/offset system |
| `legacy-reference/mavala-hydrogen/docs/SHADE-COLLECTION-SECONDARY-IMAGES.md` | Shade image layout rules |
| `legacy-reference/mavala-hydrogen/docs/IMAGE-POSITIONING-SCIENTIFIQUE-K.md` | CSS transform techniques |
| `legacy-reference/mavala-hydrogen/docs/SHOPIFY-INTEGRATION.md` | Cart, checkout, auth, quick add |
| `legacy-reference/mavala-hydrogen/docs/AI_CHATBOT.md` | RAG chatbot architecture |
| `legacy-reference/mavala-hydrogen/docs/SHOPIFY-CATALOG-SYNC-SCRIPTS.md` | Catalog/shade sync to Shopify |

## Workflow

After substantive UI changes:
1. `npm run build` (in `mavala-hydrogen-oxygen`)
2. Verify clean build
3. `git add -A && git commit`
4. `npm run deploy:preview` (when ready for Oxygen preview)

## Priority for next session

1. **Collections page** (`/collections/all` and `/collections/:handle`) — the main shop experience
2. **Cart page styling** — match Remix cart UI
3. **Search page styling** — match Remix search UI
4. **Quick Add functionality** — wire up actual cart add on bestseller cards and product cards
5. **Color page** — shade collections with ShadeDrawer

---

*End of prompt — paste everything above the first `---` into a new Cursor chat.*
