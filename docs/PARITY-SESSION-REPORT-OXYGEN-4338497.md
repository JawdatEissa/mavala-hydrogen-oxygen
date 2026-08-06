# Parity session report: Oxygen preview #4338497

This document records **what shipped**, **how it was approached**, and **why the storefront still does not match the Remix reference pixel-for-pixel**. Use it with [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md) when continuing work.

**Deploy loop (CLI, logs, trim script):** [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md).

---

## 1. Deployment outcome

| Item | Detail |
|------|--------|
| **Deployment** | Shopify Hydrogen → **Preview** (Oxygen), deployment **#4338497** |
| **Status** | **Ready** (build + worker within limits; runtime logs show `200` on `/` and Storefront GraphQL) |
| **Triggering commit** | `6135f80` — `chore: regenerate image manifest` on branch `hydrogen-scaffold` |
| **Preview URL** | `https://01kne72t0r5sz41wmpq0ksn1s3-f6ac6655c2797ba22ee5.myshopify.dev` (URLs rotate with new previews) |
| **Production** | At time of writing, Admin showed **no production deployment** yet — only Preview history |

**Important distinction:** A **successful deploy** means the Hydrogen app **builds, uploads, and runs** on Oxygen. It does **not** mean Remix **design or behaviour parity** is complete.

---

## 2. What “parity work” actually did

The goal of the earlier sprint was **Remix → Hydrogen (Oxygen) parity** as described in [REMIX-TO-HYDROGEN-PARITY-PLAN.md](./REMIX-TO-HYDROGEN-PARITY-PLAN.md) and the inventory in [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md).

### 2.1 Approach (high level)

1. **Scaffold alignment** — Start from the Shopify Hydrogen template in `mavala-hydrogen-oxygen` (React Router 7, Storefront API, Customer Account API routes).
2. **Shell & design system** — Port Tailwind layers, fonts (Archivo / Marcellus), `Header`, `Footer`, `PageLayout` so navigation and chrome resemble Remix.
3. **Route coverage** — Add or adjust routes so URLs roughly match Remix (marketing, category landings, diagnosis flows, blog redirects).
4. **Homepage** — Port `_index` structure: `HeroVideo`, mission copy, promo banners, bestseller carousel, category grid, blog teaser block.
5. **Deploy constraints** — Keep `npm run build` (including `scripts/trim-oxygen-client-assets.mjs`) so `dist/client` stays small enough for Oxygen upload; commit; `npm run deploy:preview` until CLI succeeded.

### 2.2 What “ported” meant in practice

Many routes were implemented as **thin Hydrogen pages**: shared `CategoryLanding` (hero + intro + one CTA), loaders where needed, and static assets under `public/`. The Remix app often contains **hundreds to thousands of lines per route** (custom PLPs, shade systems, legal copy, blog UI, etc.).

So the correct mental model is:

- **Structural parity** — The URL exists; something renders; key links work toward collections/products.
- **Not literal clone** — Full UI, data wiring, animations, edge cases, and copy are **not** automatically equal to Remix until each route is worked deliberately.

The **homepage (`/`)** is the most visible example: JSX was largely copied from Remix, but **runtime behaviour on Oxygen** can still diverge (see §4).

---

## 3. Visual QA from preview screenshots (your attachments)

These observations match what you shared from the `.myshopify.dev` preview.

### 3.1 Hero: large grey area / “broken file” icon

- The home hero uses **`HeroVideo`**: a full-width **YouTube iframe** (`youtube-nocookie.com/embed/...`).
- On Oxygen, Hydrogen sets a **Content-Security-Policy** in `app/entry.server.jsx` via `createContentSecurityPolicy` from `@shopify/hydrogen`.
- If **`frame-src`** (or related directives) does not allow `https://www.youtube-nocookie.com` (and possibly `https://www.youtube.com`), the browser **blocks the iframe**, which often appears as an **empty grey box** or a **broken document** icon.

**Recommended verification:** In DevTools → Network / Console on the preview URL, confirm CSP violations for `frame-src`. **Fix direction:** extend CSP configuration so YouTube embed hosts are permitted (per current Hydrogen API for `createContentSecurityPolicy`).

### 3.2 Header / layout “sometimes missing” in scroll captures

Several crops show content **without** the sticky header. That can be **scroll position** (header fixed and scrolled off) or **layout/CSS** issues. Treat as a **per-page check** during route work (header offset, `main` padding, z-index).

### 3.3 Spacing and typography feel “off”

- Remix and Hydrogen both use Tailwind, but **class parity** and **global CSS order** (e.g. Preflight off, layer order) must be checked file-by-file.
- Bestseller strip: badges and buttons may not match Remix until `BestsellerCard` and surrounding sections are diffed against `legacy-reference/mavala-hydrogen/app/routes/_index.tsx`.

### 3.4 Blog strip: first row with images, lower row text-only (reported)

- In code, **all six** `blogPosts` entries in `app/routes/_index.jsx` include `image` paths under `public/` (e.g. `/blog-power-of-pink.jpg`), and those files are **tracked in git**.
- If the UI still shows **text-only** rows, check: **responsive grid** (how many columns at which breakpoint), **image load failures** (404 in Network tab), or **CSS** hiding overflow.

### 3.5 Footer blog area / spacing

- Footer blog teasers in Remix may differ in **layout** from the home page grid; compare `Footer` + `_index` blog sections to Remix components.

---

## 4. Technical factors that affected the outcome

| Factor | Effect |
|--------|--------|
| **`trim-oxygen-client-assets.mjs`** | After build, removes bulky folders under `dist/client` (`images`, `mavala-cares-images`, `diagnosis-tiles`, `skin-concerns`). Routes that still reference paths **only** in trimmed dirs will **404** on Oxygen unless assets are moved to **kept** paths or CDN. *Diagnosis / face / nail concern dirs were kept when trimming was relaxed — confirm any route still matches actual `REMOVE_DIRS`.* |
| **CSP** | Can break **YouTube hero**, **third-party scripts**, or **iframes** if domains are not allowlisted. |
| **Blog handle** | Legacy `/blog/:article` redirects to `/blogs/:blog/:article`. Set `PUBLIC_BLOG_HANDLE` in Oxygen env if the store blog is not `news` (see comments in `app/routes/blog.$handle.jsx`). |
| **Hardcoded vs live data** | Home bestsellers still use **static** EUR-style demo prices in `_index.jsx` while the live store may show **CAD** from APIs elsewhere — intentional mismatch until home is wired to Storefront like Remix does where applicable. |

---

## 5. Repository references

| Path | Role |
|------|------|
| `mavala-hydrogen-oxygen/` | **Target** Hydrogen app (this repo) |
| `legacy-reference/mavala-hydrogen/app/routes/` | **Remix reference** routes (primary comparison) |
| `docs/REMIX-TO-HYDROGEN-PARITY-PLAN.md` | Original phased plan |
| `docs/REMIX-HYDROGEN-PARITY-INVENTORY.md` | Route map snapshot (update as parity deepens) |
| `docs/ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md` | **Next:** exhaustive route list + size + checklists |

---

## 6. Summary one-liner

**Build #4338497 proved the Hydrogen app deploys and serves on Oxygen; marketing and shell routes exist but many are thin shells versus Remix, and the home hero likely fails CSP framing — so the preview looks “imperfect” compared to the reference site even though the pipeline is green.**
