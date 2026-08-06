# Route-by-route parity playbook (Remix → Hydrogen)

**Purpose:** List **every** route file in `mavala-hydrogen-oxygen`, size it, map it to **Remix** (`legacy-reference/mavala-hydrogen/app/routes/`), and give a **repeatable checklist** so you (or another model) can clone **design + behaviour** deliberately—often **one route or a small batch per session**.

**Companion:** [PARITY-SESSION-REPORT-OXYGEN-4338497.md](./PARITY-SESSION-REPORT-OXYGEN-4338497.md) (what deployed, why the home still looks wrong). **Preview deploy steps:** [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md).

---

## 1. How to use this doc

1. Pick a **batch** (§4) or a single **row** from the master table (§3).
2. Open **side by side:** Hydrogen file + matching Remix file(s).
3. Run through **§2 checklist** for that route.
4. `npm run build` locally; fix CSP/assets if iframes or static files break on Oxygen.
5. Commit scoped to that route; optional `npm run deploy:preview` when you want a hosted check.

### 1.1 Suggested model usage (when you switch LLMs)

| Hydrogen size (lines) | Remix counterpart | Suggestion |
|----------------------|-------------------|------------|
| **XS–S** (< 100) | Often thin shell while Remix is huge | Use a **capable** model: the work is *expanding* Hydrogen to match Remix, not summarizing. |
| **M** (100–199) | Mixed | **Default** model; verify loaders + UI against Remix. |
| **L** (200–349) | Often still larger in Remix | **Capable** model; **one route per session** if Remix > 400 lines. |
| **XL** (350+) | e.g. `products`, `search` | **Capable** model; **only** this route + its components in one session. |

Line counts below are **non-blank line counts** from the repo at authoring time; rerun:

`node -e "console.log(require('fs').readFileSync('app/routes/FILENAME','utf8').split(/\r?\n/).length)"`

---

## 2. Per-route parity checklist (copy for each route)

- [ ] **URL & redirects** match Remix (including trailing slashes if relevant).
- [ ] **meta / SEO:** title, description, OG if Remix has them.
- [ ] **Loader / action:** same data sources (Storefront API, JSON files, scraped products server module).
- [ ] **UI structure:** sections, grids, headings, copy — match order and hierarchy.
- [ ] **Styles:** Tailwind classes and any custom CSS; breakpoints; hover/focus.
- [ ] **Images / assets:** paths exist under `public/` or CDN; not removed by `trim-oxygen-client-assets.mjs` unless duplicated elsewhere.
- [ ] **Client-only behaviour:** carousels, quizzes, `framer-motion` — match Remix.
- [ ] **Accessibility:** landmarks, labels, keyboard — spot-check vs Remix.
- [ ] **CSP:** no blocked frames/scripts (YouTube, widgets).
- [ ] **Cross-links:** header/footer/nav point to same targets as Remix.

---

## 3. Master table — Hydrogen `app/routes/*`

**Columns:** File → URL pattern (React Router v7 flat routes) → Lines → **Size** → Remix reference → Δ lines (Remix − Hydrogen, approximate) → Notes

### 3.1 Home & blog compatibility

| File | URL | Lines | Size | Remix reference | Δ | Notes |
|------|-----|------:|------|-----------------|----|-------|
| `_index.jsx` | `/` | 476 | L | `_index.tsx` (~555) | +79 Remix | **Hero iframe + CSP**; bestseller data static; diff entire file. |
| `blog._index.jsx` | `/blog` | 11 | XS | `blog._index.tsx` (~336) | +325 Remix | Redirect to `/blogs`; full blog index UI still in Remix. |
| `blog.$handle.jsx` | `/blog/:handle` | 24 | XS | `blog.$handle.tsx` (~528) | +504 Remix | Redirect to `/blogs/:blog/:handle`; set `PUBLIC_BLOG_HANDLE`. |
| `blogs._index.jsx` | `/blogs` | 121 | M | `blog._index.tsx` | | Hydrogen-native blog list; compare UX to Remix blog home. |
| `blogs.$blogHandle._index.jsx` | `/blogs/:blogHandle` | 187 | M | (partial) `blog._index` | | Article listing per blog. |
| `blogs.$blogHandle.$articleHandle.jsx` | `/blogs/:blogHandle/:articleHandle` | 141 | M | `blog.$handle.tsx` | | Article page; compare layout/body rendering. |

### 3.2 Commerce core

| File | URL | Lines | Size | Remix reference | Δ | Notes |
|------|-----|------:|------|-----------------|----|-------|
| `products.$handle.jsx` | `/products/:handle` | 310 | L | `products.$handle.tsx` (~3312) | **~3000** | **Largest gap.** Remix PDP is enormous; Hydrogen is template + extensions. |
| `collections._index.jsx` | `/collections` | 142 | M | (theme / Remix nav) | | PLP index. |
| `collections.all.jsx` | `/collections/all` | (minimal) | — | Retired: **301 → `/#shop-by-category`**. Old grid removed April 2026. |
| `collections.$handle.jsx` | `/collections/:handle` | 173 | M | `collections.$handle.tsx` (~170) | ≈ | Close in size — good candidate for strict diff. |
| `collections.gifts.jsx` | `/collections/gifts` | 27 | XS | `collections.gifts.tsx` (~249) | +222 Remix | Thin marketing wrapper vs rich Remix page. |
| `cart.jsx` | `/cart` | 127 | M | `cart.tsx` (~477) | +350 Remix | Cart UX may differ (lines, upsells). |
| `cart.$lines.jsx` | `/cart/:lines` | 74 | S | (Remix cart) | | Deep-link cart. |
| `search.jsx` | `/search` | 424 | XL | `search.tsx` (~326) | | Hydrogen search is substantial; still diff filters/empty states. |
| `discount.$code.jsx` | `/discount/:code` | 52 | S | — | | Hydrogen utility route. |

### 3.3 Account & auth (Customer Account API)

| File | URL | Lines | Size | Remix reference | Notes |
|------|-----|------:|------|-----------------|-------|
| `account.jsx` | `/account` layout | 98 | S | `login.tsx` / `sign-in.tsx` | Layout wrapper. |
| `account._index.jsx` | `/account` | 8 | XS | | Entry redirect. |
| `account_.login.jsx` | `/account/login` | 22 | XS | `login.tsx` (~352), `sign-in.tsx` | Remix login flows larger. |
| `account_.logout.jsx` | `/account/logout` | 19 | XS | `logout.tsx` | |
| `account_.authorize.jsx` | `/account/authorize` | 10 | XS | `auth.customer.callback.tsx` | OAuth callback. |
| `account.profile.jsx` | `/account/profile` | 149 | M | — | Hydrogen template. |
| `account.orders._index.jsx` | `/account/orders` | 239 | L | — | |
| `account.orders.$id.jsx` | `/account/orders/:id` | 222 | L | — | |
| `account.addresses.jsx` | `/account/addresses` | 528 | XL | — | Largest account route. |
| `account.$.jsx` | `/account/*` | 15 | XS | | Catch-all. |
| `join.tsx` (Remix only) | — | — | — | `join.tsx` (~111) | **No dedicated Hydrogen join route** in table — confirm product decision. |

### 3.4 Policies & pages

| File | URL | Lines | Size | Remix reference | Δ | Notes |
|------|-----|------:|------|-----------------|----|-------|
| `policies._index.jsx` | `/policies` | 77 | S | — | | |
| `policies.$handle.jsx` | `/policies/:handle` | 104 | M | `privacy-policy.tsx` (~541), `terms-and-conditions.tsx` (~674) | Huge Remix | Legal pages may be custom in Remix; align copy/sections. |
| `pages.$handle.jsx` | `/pages/:handle` | 100 | M | — | | Shopify Pages. |

### 3.5 Marketing — “thin shell” category landings (Remix often 10× larger)

| File | URL | Lines | Size | Remix file (lines) | Notes |
|------|-----|------:|------|--------------------|-------|
| `nail-care.jsx` | `/nail-care` | 33 | XS | `nail-care.tsx` (~412) | **Major** — Remix PLP + scraped data. |
| `color.jsx` | `/color` | 28 | XS | `color.tsx` (~799) | **Major** — shade system + JSON mappings in Remix. |
| `eye-beauty.jsx` | `/eye-beauty` | ~200 | XS | `eye-beauty.tsx` (~209) | Parity: tabs + `CategoryProductSection`; ship `public/eye-beauty-hero.jpg`. |
| `face-lips.jsx` | `/face-lips` | 33 | XS | `face-lips.tsx` (~337) | |
| `hand-care.jsx` | `/hand-care` | 27 | XS | `hand-care.tsx` (~180) | |
| `foot-care.jsx` | `/foot-care` | 27 | XS | `foot-care.tsx` (~189) | |
| `skincare.jsx` | `/skincare` | 30 | XS | `skincare.tsx` (redirect) | **Mismatch:** Remix **301 → `/face-lips`**. Hydrogen renders a landing — replace with `redirect` if SEO should match. |
| `eye-care.jsx` | `/eye-care` | ~7 | XS | `eye-care.tsx` (redirect) | **Parity:** **301 → `/eye-beauty`** (same as Remix). |
| `complexion.jsx` | `/complexion` | 20 | XS | `complexion.tsx` (redirect) | **Mismatch:** Remix **301 → `/face-lips`**. Hydrogen renders intro only. |
| `lips.jsx` | `/lips` | 20 | XS | `lips.tsx` (redirect) | **Mismatch:** Remix **301 → `/face-lips`**. Hydrogen renders intro only. |
| `accessories.jsx` | `/accessories` | 23 | XS | `accessories.tsx` (redirect) | **Mismatch:** Remix **301 → `/nail-care`**. Hydrogen renders intro only. |
| `collections.gifts.jsx` | `/collections/gifts` | 27 | XS | `collections.gifts.tsx` (~249) | Listed again for emphasis. |

### 3.6 Marketing — content-heavy (medium / large)

| File | URL | Lines | Size | Remix reference | Δ | Notes |
|------|-----|------:|------|-----------------|----|-------|
| `about.jsx` | `/about` | 220 | L | `about.tsx` (~231) | ≈ | Good candidate for line-by-line parity. |
| `the-brand.jsx` | `/the-brand` | 178 | M | `the-brand.tsx` (~739) | +561 Remix | Remix much richer (timeline, assets). |
| `where-to-buy.jsx` | `/where-to-buy` | 307 | L | `where-to-buy.tsx` (~305) | ≈ | Similar size — strict diff. |
| `shipping-info.jsx` | `/shipping-info` | 252 | L | `shipping-info.tsx` (~251) | ≈ | Strict diff. |

### 3.7 Diagnosis & concerns

| File | URL | Lines | Size | Remix reference | Notes |
|------|-----|------:|------|-----------------|-------|
| `diagnosis.jsx` | `/diagnosis` | 22 | XS | `diagnosis.tsx` (~28) | Wrapper around `SkinDiagnosis`. |
| `nail-diagnosis.jsx` | `/nail-diagnosis` | 303 | L | `nail-diagnosis.tsx` (~305) | Quiz — compare steps, assets, results. |
| `face-concerns.jsx` | `/face-concerns` | 235 | L | `face-concerns.tsx` (~237) | |
| `nail-concern.$slug.jsx` | `/nail-concern/:slug` | 127 | M | `nail-concern.$slug.tsx` (~144) | |
| `face-concern.$slug.jsx` | `/face-concern/:slug` | 137 | M | `face-concern.$slug.tsx` (~147) | |
| `SkinDiagnosis.jsx` | (component) | — | — | Remix equivalent components | Large client bundle — verify CSP + assets. |

### 3.8 API, SEO, catch-all (infrastructure)

| File | URL | Lines | Size | Remix reference | Notes |
|------|-----|------:|------|-----------------|-------|
| `api.$version.[graphql.json].jsx` | Storefront API proxy | 19 | XS | — | Hydrogen template. |
| `[sitemap.xml].jsx` | `/sitemap.xml` | 19 | XS | — | |
| `sitemap.$type.$page[.xml].jsx` | Sitemap chunks | 25 | XS | — | |
| `[robots.txt].jsx` | `/robots.txt` | 87 | S | — | |
| `$.jsx` | 404 | 16 | XS | — | |

### 3.9 Remix routes with no direct Hydrogen file

| Remix file | Purpose | Hydrogen mapping / gap |
|------------|---------|-------------------------|
| `api.chat.tsx` (~1864) | OpenAI chat | **Out of scope** for storefront parity unless explicitly required. |
| `join.tsx` | Registration | Customer Account **join** flow — verify if handled by Shopify hosted pages only. |
| `login.tsx` / `sign-in.tsx` | Auth UI | Mapped to `account_.login.jsx` + Customer Account; UX may differ. |
| `privacy-policy.tsx` | Legal | Prefer `/policies/privacy-policy` or dedicated page — compare to `policies.$handle`. |
| `terms-and-conditions.tsx` | Legal | Same. |
| `*.backup.tsx` | — | Ignore. |

### 3.10 Redirect-only routes in Remix (behaviour parity)

Remix consolidates some URLs with **server redirects**. Hydrogen currently serves **extra marketing pages** on the same paths. Decide product-by-product whether to **match Remix** (redirect) or **keep Hydrogen landings** (intentional SEO/content).

| Path | Remix behaviour | Hydrogen today |
|------|-----------------|----------------|
| `/skincare` | 301 → `/face-lips` | Full `CategoryLanding` |
| `/complexion` | 301 → `/face-lips` | `CategoryIntro` only |
| `/lips` | 301 → `/face-lips` | `CategoryIntro` only |
| `/eye-care` | 301 → `/eye-beauty` | **301 → `/eye-beauty`** (matches Remix) |
| `/accessories` | 301 → `/nail-care` | `CategoryIntro` only |

---

## 4. Suggested batches (order of attack)

Use **one batch per session** unless everything is XS.

| Batch | Routes | Rationale |
|-------|--------|-----------|
| **B0 — Unblock home** | `_index.jsx` + `entry.server.jsx` (CSP) + `HeroVideo.jsx` | Fixes grey hero if CSP; quick win for first impression. |
| **B1 — Near parity by size** | `about`, `where-to-buy`, `shipping-info`, `collections.$handle` | Remix and Hydrogen line counts similar → fastest true clones. |
| **B2 — Blog** | `blogs.*`, `blog.*` redirects | Align blog index + article with Remix `blog._index` / `blog.$handle`. |
| **B3 — Cart & search** | `cart.jsx`, `search.jsx` | High traffic; large behaviour surface. |
| **B4 — PDP** | `products.$handle.jsx` | **Largest single effort** — plan sub-tasks (gallery, variants, tabs, JSON fallbacks). |
| **B5 — Colour PLP** | `color.jsx` + Remix `color.tsx` + `app/data/color_mapping_*.json` | Entire shade ecosystem. |
| **B6 — Other category PLPs** | `nail-care`, `face-lips`, `eye-beauty`, … | Each may pull `scraped-products`, `BestsellerBadge`, etc. |
| **B7 — Brand story** | `the-brand.jsx` | Remix much longer — dedicated session. |
| **B8 — Diagnosis** | `nail-diagnosis`, `face-concerns`, concern `$slug`, `SkinDiagnosis` | Quizzes + assets + trim script paths. |
| **B9 — Legal** | `policies.$handle`, footer links | Match long Remix legal pages if required. |
| **B10 — Account** | `account.*` | Template vs brand UX. |

---

## 5. Line-count snapshot (Remix, for comparison)

Remix `app/routes/*.tsx` (representative):

| Remix file | Lines |
|------------|------:|
| `products.$handle.tsx` | ~3312 |
| `api.chat.tsx` | ~1864 |
| `color.tsx` | ~799 |
| `the-brand.tsx` | ~739 |
| `terms-and-conditions.tsx` | ~674 |
| `_index.tsx` | ~555 |
| `privacy-policy.tsx` | ~541 |
| `cart.tsx` | ~477 |
| `blog.$handle.tsx` | ~528 |
| `nail-care.tsx` | ~412 |
| `face-lips.tsx` | ~337 |
| `blog._index.tsx` | ~336 |
| `search.tsx` | ~326 |
| `where-to-buy.tsx` | ~305 |
| `nail-diagnosis.tsx` | ~305 |
| `shipping-info.tsx` | ~251 |
| `face-concerns.tsx` | ~237 |
| `about.tsx` | ~231 |
| `collections.gifts.tsx` | ~249 |
| `collections.$handle.tsx` | ~170 |
| … | … |

---

## 6. Keeping the inventory doc honest

When a route reaches **true** parity, update [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md) **Status** column and trim-script notes so future deploys do not drop required assets.

---

*Last updated: written for Oxygen preview #4338497 / `hydrogen-scaffold` parity follow-up.*
