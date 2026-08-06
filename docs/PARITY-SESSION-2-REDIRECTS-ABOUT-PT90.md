# Parity session 2: Redirect routes, About page, pt-[90px] sweep

**Date:** 2026-04-05
**Branch:** `hydrogen-scaffold`
**Build status:** Passing (`npm run build` succeeds, trim script runs)
**Deploy:** Not deployed in this session — ready for `npm run deploy:preview` when desired.

**Companion docs:**
- [PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md](./PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md) — later: single `pt-[90px]` via PageLayout, bestseller gaps, deploy/docs index
- [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md) — master table, batches, per-route checklist
- [REMIX-TO-HYDROGEN-PARITY-PLAN.md](./REMIX-TO-HYDROGEN-PARITY-PLAN.md) — phased plan (Phases A–G)
- [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md) — route map and status
- [PARITY-SESSION-REPORT-OXYGEN-4338497.md](./PARITY-SESSION-REPORT-OXYGEN-4338497.md) — previous session context
- [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) — deploy loop reference

---

## 1. What was done

### 1.1 Redirect routes — 5 routes converted to 301s (Playbook §3.10)

Remix consolidates legacy category URLs with server-side 301 redirects. Hydrogen previously rendered full `CategoryHero` / `CategoryIntro` landing pages on these paths. Now they match Remix exactly:

| Route file | URL | Redirect target | Remix reference |
|------------|-----|-----------------|-----------------|
| `app/routes/skincare.jsx` | `/skincare` | → `/face-lips` (301) | `skincare.tsx` |
| `app/routes/eye-care.jsx` | `/eye-care` | → `/eye-beauty` (301) | `eye-care.tsx` |
| `app/routes/complexion.jsx` | `/complexion` | → `/face-lips` (301) | `complexion.tsx` |
| `app/routes/lips.jsx` | `/lips` | → `/face-lips` (301) | `lips.tsx` |
| `app/routes/accessories.jsx` | `/accessories` | → `/nail-care` (301) | `accessories.tsx` |

Each file is now ~6 lines: `import {redirect} from 'react-router'` + a loader returning `redirect('/target', 301)`. No default export component (server-only route).

### 1.2 About page — full parity (Playbook Batch B1)

**File:** `app/routes/about.jsx`
**Remix reference:** `legacy-reference/mavala-hydrogen/app/routes/about.tsx` (~231 lines)

Changes:
1. **Added `pt-[90px]`** to wrapper `<div>` — matches Remix top padding for fixed header clearance.
2. **Created `app/components/MavalaCares.jsx`** — new component ported 1:1 from Remix `app/components/MavalaCares.tsx`. Contains:
   - "MAVALA CARES" section with 3 cards (Ingredients, Packaging, Manufacturing)
   - 4 certification images from `/mavala-cares-images/` (Not Tested on Animals, Vegan, Natural Ingredients, FSC)
3. **Imported and inserted `<MavalaCares />`** between the intro section and product categories grid (matching Remix placement).

### 1.3 Trim script update

**File:** `scripts/trim-oxygen-client-assets.mjs`

Removed `mavala-cares-images` from `REMOVE_DIRS` so the 4 certification PNGs in `public/mavala-cares-images/` survive the post-build trim and deploy to Oxygen. Without this, the MavalaCares component images would 404 on Oxygen Preview.

Current `REMOVE_DIRS`:
```js
['images', 'diagnosis-tiles', 'skin-concerns']
```

### 1.4 where-to-buy.jsx + shipping-info.jsx — `pt-[90px]` added

Both pages were already content-identical to their Remix counterparts. Only change: wrapper `<div>` → `<div className="pt-[90px]">`.

### 1.5 collections.$handle.jsx — visual styling parity

**File:** `app/routes/collections.$handle.jsx`
**Remix reference:** `legacy-reference/mavala-hydrogen/app/routes/collections.$handle.tsx` (~170 lines)

The Hydrogen version uses the Shopify Storefront API (GraphQL + pagination) while Remix uses scraped JSON. The **data source is intentionally different** — this is correct for Hydrogen. Changes were purely visual:

- Wrapper: `<div className="min-h-screen bg-white pt-[90px] md:pt-[90px]">`
- Header section: `bg-gray-50 py-12 md:py-16` with Archivo font, uppercase tracking, product count
- Product grid wrapped in `container mx-auto px-4 py-12`

### 1.6 Systematic `pt-[90px]` sweep — 7 additional routes

The Remix reference applies `pt-[90px]` (or `min-h-screen bg-white pt-[90px]`) to every page that renders below the fixed header. Many Hydrogen routes were missing this, causing content to hide behind the header.

| Route file | Change |
|------------|--------|
| `app/routes/the-brand.jsx` | `<div>` → `<div className="pt-[90px]">` |
| `app/routes/face-concerns.jsx` | Added `pt-[90px]` to existing `min-h-screen bg-white` |
| `app/routes/face-concern.$slug.jsx` | Same |
| `app/routes/nail-diagnosis.jsx` | Same |
| `app/routes/nail-concern.$slug.jsx` | Same |
| `app/routes/_index.jsx` | `<div>` → `<div className="pt-[90px]">` |
| `app/routes/search.jsx` | `<div className="search">` → `<div className="search min-h-screen bg-white pt-[90px]">` |

---

## 2. Files changed (complete list)

| File | Type of change |
|------|---------------|
| `app/routes/skincare.jsx` | Rewritten → 301 redirect |
| `app/routes/eye-care.jsx` | Rewritten → 301 redirect |
| `app/routes/complexion.jsx` | Rewritten → 301 redirect |
| `app/routes/lips.jsx` | Rewritten → 301 redirect |
| `app/routes/accessories.jsx` | Rewritten → 301 redirect |
| `app/routes/about.jsx` | Added pt-[90px], MavalaCares import |
| `app/components/MavalaCares.jsx` | **New file** — ported from Remix |
| `scripts/trim-oxygen-client-assets.mjs` | Removed `mavala-cares-images` from REMOVE_DIRS |
| `app/routes/where-to-buy.jsx` | Added pt-[90px] |
| `app/routes/shipping-info.jsx` | Added pt-[90px] |
| `app/routes/collections.$handle.jsx` | Styled header, added pt-[90px] |
| `app/routes/the-brand.jsx` | Added pt-[90px] |
| `app/routes/face-concerns.jsx` | Added pt-[90px] |
| `app/routes/face-concern.$slug.jsx` | Added pt-[90px] |
| `app/routes/nail-diagnosis.jsx` | Added pt-[90px] |
| `app/routes/nail-concern.$slug.jsx` | Added pt-[90px] |
| `app/routes/_index.jsx` | Added pt-[90px] |
| `app/routes/search.jsx` | Added pt-[90px] + min-h-screen bg-white |

---

## 3. What was NOT done (remaining work)

### 3.1 Remaining batches from the Playbook (§4)

| Batch | Routes | Gap size | Notes |
|-------|--------|----------|-------|
| **B0 — CSP fix** | `entry.server.jsx`, `HeroVideo.jsx` | Small code change | YouTube iframe may still be blocked by CSP on Oxygen. Check `frame-src` in `createContentSecurityPolicy`. See [PARITY-SESSION-REPORT-OXYGEN-4338497.md §3.1](./PARITY-SESSION-REPORT-OXYGEN-4338497.md). |
| **B2 — Blog** | `blogs._index.jsx`, `blogs.$blogHandle._index.jsx`, `blogs.$blogHandle.$articleHandle.jsx`, `blog._index.jsx`, `blog.$handle.jsx` | Medium | Blog index and article pages need UI parity with Remix `blog._index.tsx` (~336 lines) and `blog.$handle.tsx` (~528 lines). Redirects already work. |
| **B3 — Cart & Search** | `cart.jsx`, `search.jsx` | Large | Cart: Remix ~477 lines with upsells vs Hydrogen ~127 lines. Search: Hydrogen is substantial (424 lines) but needs visual diff against Remix filters/empty states. |
| **B4 — PDP** | `products.$handle.jsx` | **~3000 lines** | Largest single route gap. Remix PDP has gallery, variant picker, tabs, JSON fallback enrichment, shade drawers, image scale adjustments. Plan sub-tasks: gallery component, variant selector, product tabs, JSON enrichment layer. |
| **B5 — Colour PLP** | `color.jsx` | ~770 lines | Entire shade ecosystem: `color_mapping_*.json`, `shade_colors.json`, `ShadeDrawer`, colour product cards. Currently a 28-line thin shell. |
| **B6 — Category PLPs** | `nail-care.jsx`, `face-lips.jsx`, `eye-beauty.jsx`, `hand-care.jsx`, `foot-care.jsx` | 180–412 lines each | Each Remix version has product grids sourced from scraped JSON, category filtering, hero images. Hydrogen versions are 27–33 line thin shells using `CategoryLanding`. |
| **B7 — The Brand** | `the-brand.jsx` | ~561 lines | Remix has a rich timeline, mission sections, detailed copy. Hydrogen uses `brand-page.json` data — verify data completeness vs Remix hardcoded content. |
| **B8 — Diagnosis** | `nail-diagnosis.jsx`, `face-concerns.jsx`, concern `$slug` routes, `SkinDiagnosis.jsx` | ~matched but verify | Lines are close but need visual comparison of quiz flows, animations, assets. Check trim script paths for `diagnosis/`, `face-concerns/`, `nail-concerns/` dirs. |
| **B9 — Legal** | `policies.$handle.jsx` | Large | Remix has dedicated `privacy-policy.tsx` (~541 lines) and `terms-and-conditions.tsx` (~674 lines) with custom copy. Hydrogen uses generic Shopify policy pages. |
| **B10 — Account** | `account.*` routes | Template vs branded | Hydrogen uses Customer Account API templates. Remix has branded login/register flows. |
| **collections.gifts.jsx** | Gift sets PLP | ~222 lines | Currently 27-line thin shell. Remix has full gift collection page with product grid. |

### 3.2 Systematic issues still open

1. **CSP for YouTube** — `HeroVideo` iframe may be blocked on Oxygen. Fix in `app/entry.server.jsx`.
2. **Home page data** — Bestsellers use hardcoded static data; Remix wires some to Storefront API.
3. **Category PLPs** — All 6 category routes are thin shells; the real product grids and data wiring from Remix are missing.
4. **`collections.gifts.jsx`** — Thin shell, needs full gift page from Remix.
5. **Search styling** — `pt-[90px]` added but the search UI is still Hydrogen template (generic), not styled to match Remix.
6. **Cart styling** — Not touched; Remix cart has ~350 more lines of UI.

---

## 4. Recommended next session order

**Priority 1 — B0 (CSP fix):** Quick, high-visibility win. Fix `entry.server.jsx` so YouTube hero renders on Oxygen.

**Priority 2 — B6 (Category PLPs):** Port `nail-care.jsx`, `face-lips.jsx`, `eye-beauty.jsx`, `hand-care.jsx`, `foot-care.jsx` from thin shells to full pages matching Remix. These are medium-sized (180–412 lines each) and high-traffic. Do 2–3 per session.

**Priority 3 — B5 (Color PLP):** The colour/shade ecosystem (`color.jsx` → Remix ~799 lines) is the most complex category page. Needs shade JSON data, `ShadeDrawer`, colour product cards. Dedicated session.

**Priority 4 — B4 (PDP):** Largest single effort. Break into sub-tasks.

---

## 5. Workflow for the next model

### Environment setup
- **Working directory:** `c:\Users\Incre\OneDrive\Desktop\courses\Mavala_Project\mavala-hydrogen-oxygen`
- **Remix reference (read-only):** `c:\Users\Incre\OneDrive\Desktop\courses\Mavala_Project\legacy-reference\mavala-hydrogen`
- **Branch:** `hydrogen-scaffold`
- **Build:** `npm run build` (includes prebuild image manifest + trim script)
- **Deploy:** `npm run deploy:preview` (commit first or use `--force`)

### Per-route workflow
1. Read the Hydrogen route file.
2. Read the matching Remix route file(s) from `legacy-reference/mavala-hydrogen/app/routes/`.
3. Compare: structure, styles, data sources, components, meta/SEO.
4. Apply changes in Hydrogen to match Remix design — keep Hydrogen data patterns (Storefront API, `react-router`) but match visual output.
5. If Remix uses components that don't exist in Hydrogen, check if they need to be created in `app/components/`.
6. If new assets are referenced, check they exist in `public/` and are NOT in the trim script's `REMOVE_DIRS`.
7. Run `npm run build` to verify.
8. Commit scoped to the route(s) worked on.

### Key references
- **Route sizes and gaps:** [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md §3](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md)
- **Batch order:** [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md §4](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md)
- **Per-route checklist:** [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md §2](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md)
- **Trim script:** `scripts/trim-oxygen-client-assets.mjs` — current REMOVE_DIRS: `['images', 'diagnosis-tiles', 'skin-concerns']`
- **Deploy workflow:** [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md)
- **CSP context:** [PARITY-SESSION-REPORT-OXYGEN-4338497.md §3.1](./PARITY-SESSION-REPORT-OXYGEN-4338497.md)

---

## 6. Summary one-liner

**Session 2 achieved behavioural parity on 5 redirect routes, full design parity on the About page (including new MavalaCares component), and fixed the `pt-[90px]` header-clearance gap across 12 routes — build passes, ready for deploy or next batch.**
