# Plan: Remix → Hydrogen parity (`mavala-hydrogen` → `mavala-hydrogen-oxygen`)

Use this document as the briefing for implementation work. Adjust scope if you want a smaller first milestone.

---

## 1. Goal and definition of done

**Goal:** The Oxygen Preview (and eventually Production) storefront should **match the Remix storefront** in **layout, typography, colors, navigation, key marketing pages, and critical commerce flows**, within practical limits (Hydrogen / React Router 7 patterns, Shopify APIs).

**“Done enough” for a first release (suggested):**

- Global chrome matches Remix: **header, footer, mobile nav, logo, main menus, cart entry, search entry, account entry**.
- **Home** matches Remix structure and hero / sections (or an agreed subset).
- **PDP / collections / cart / checkout handoff / search** behave like Remix for the same data (Hydrogen-native implementations are fine if UX matches).
- **No accidental 404s** for assets referenced by ported pages.
- **Deploy** still succeeds: asset strategy respects **Oxygen upload limits** (trim script and/or CDN).

**Out of scope until later (unless explicitly required):** internal admin tools, one-off scripts, non-storefront apps, pixel-perfect match on every edge case.

---

## 2. Current state (snapshot)

| Area | Remix (`mavala-hydrogen`) | Hydrogen (`mavala-hydrogen-oxygen`) |
|------|---------------------------|-------------------------------------|
| Framework | Remix | Hydrogen + React Router 7 |
| Styling | Tailwind + custom components | Default Hydrogen `reset.css` / `app.css` |
| Routes | Many custom routes (e.g. color, concerns, diagnosis, content) | Scaffold: home, collections, products, cart, account, blogs, policies, search |
| Assets | Large `public/` usage | **`scripts/trim-oxygen-client-assets.mjs`** removes heavy dirs from `dist/client` for deploy; reconcile when pages need them |
| Branding | Full logotype / brand paths | Temporary **favicon** in header until real logo is wired |
| PDP fallback | (per project setup) | `public/data/all_products_new.json` + server `fetch` |

---

## 3. Phases

### Phase A — Inventory and mapping (½–1 day)

1. **Route map** — List all Remix `app/routes/*` with purpose (marketing, API, app-only). Tag **must-ship**, **later**, **drop on Hydrogen**.
2. **Layout / design tokens** — From Remix: colors, fonts, spacing, breakpoints, header/footer structure; note Tailwind config and global CSS entry points.
3. **Dependencies** — Remix-only libraries vs Hydrogen equivalents (`@shopify/hydrogen`, Customer Account API, etc.).
4. **Asset audit** — For each high-traffic page, list image paths under `public/` and whether they are currently **trimmed** from Oxygen client output.

**Deliverable:** One table: `Remix route → Hydrogen route file → status → asset notes`.

---

### Phase B — Design system on Hydrogen (1–2 days)

1. Add **Tailwind** (or the same CSS approach as Remix): PostCSS, `tailwind.config`, content globs for `app/**/*.jsx` (and `.tsx` if introduced).
2. Port **global styles**: base layer, fonts, CSS variables if Remix uses them.
3. Port **shell components**: Header (logo, menus, utilities), Footer, mobile menu / drawer; reuse Hydrogen primitives (`Link`, `Image`, cart) where helpful.
4. Replace temporary header logo with **real brand asset** (`public/brand/...` or Vite import) and ensure deploy includes it (update trim script if needed).

**Deliverable:** Hydrogen pages using the new layout read as on-brand before every route is ported.

---

### Phase C — Home and global parity (1–2 days)

1. Port **home** route from Remix: sections, copy, CTAs, featured collections/products.
2. Align **metadata / SEO** (titles, OG) with Remix for home.
3. **Images:** either stop trimming required folders in `trim-oxygen-client-assets.mjs`, or host large sets on **Shopify Files / CDN** and use URLs (preferred long-term for Oxygen scale).

**Deliverable:** Preview home visually aligned with Remix home.

---

### Phase D — Core commerce routes (priority order)

1. Collections index & collection PLP — layout, filters (if any), pagination.
2. PDP — gallery, variants, price, ATC, supporting blocks; keep Storefront + scraped JSON fallback as needed.
3. Cart & checkout — cart UX vs Remix; checkout URL generation.
4. Search — predictive + results vs Remix.

**Deliverable:** Shopper flows equivalent to Remix for core paths.

---

### Phase E — Secondary marketing / content routes (batched by traffic)

For each Remix route (e.g. color, nail/face concerns, diagnosis, marketing pages, custom blog):

1. Add `app/routes/...` in Hydrogen (React Router 7 conventions).
2. Port loader logic (Remix `loader` → RR `loader`; `context.storefront`, local JSON, etc.).
3. Port UI components.
4. Fix **assets** (un-trim paths or CDN).
5. Add **redirects** if public URLs must stay identical to Remix.

**Deliverable:** Route checklist with completion status.

---

### Phase F — Customer account & auth

1. Map Remix customer auth to Hydrogen **Customer Account API** (`/account/*`, OAuth in Shopify Admin).
2. Align sign-in, orders, addresses, profile UX with Remix where possible.
3. Document **OAuth redirect URLs** for Preview vs Production.

---

### Phase G — Hardening

1. Lighthouse / accessibility spot-check vs Remix.
2. On-brand **404 / 500** routes.
3. **Analytics** parity (pixels, Shopify analytics).
4. Smoke test: home → PLP → PDP → cart → checkout start.

---

## 4. Technical decisions to lock early

1. **CSS:** Tailwind on Hydrogen vs CSS modules — **recommend Tailwind** if Remix already uses it (faster port).
2. **Assets:** Anything referenced by **shipped** routes must be in **non-trimmed `public/`** or on **CDN**. Treat `trim-oxygen-client-assets.mjs` as a **deny list** that must stay in sync with routes.
3. **URL compatibility:** If Remix URLs are live, plan **redirects** (loaders or Shopify/Oxygen redirects).
4. **Environments:** `SESSION_SECRET`, Storefront token, customer account URLs for Preview vs Production.

---

## 5. First sprint (suggested for “next chat”)

1. Add Tailwind + base config aligned with Remix.
2. Port **Header + Footer + mobile nav** + real **logo**.
3. Update **trim script** to keep `public/brand/` (and any paths the home page needs).
4. Port **home** layout and above-the-fold.
5. Run `npm run build` and `npm run deploy:preview`; compare Preview vs Remix side-by-side.

---

## 6. Files likely to change often

- `app/root.jsx`, `app/components/PageLayout.jsx`, `Header.jsx`, `Footer.jsx`
- `app/styles/*`, `tailwind.config.*`, `postcss.config.*` (when added)
- `app/routes/_index.*` (or current home route)
- `scripts/trim-oxygen-client-assets.mjs`
- `vite.config.js` (Tailwind / PostCSS if required)
- **Reference:** `../legacy-reference/mavala-hydrogen/app/**/*`

---

## 7. Deploy commands (this repo)

- **Build (includes prebuild + trim):** `npm run build`
- **Preview deploy:** `npm run deploy:preview`  
  (`shopify hydrogen deploy --path . --preview --build-command "npm run build"`)

Commit a clean tree before deploy (or use `--force` only when intentional).

---

## 8. Prompt to start the next session

Paste something like:

> Execute **REMIX-TO-HYDROGEN-PARITY-PLAN.md**: start with **Phase B** and the **first sprint** (Tailwind, header/footer/logo, trim script updates, home page). Work in `mavala-hydrogen-oxygen`; reference UI and logic in `legacy-reference/mavala-hydrogen`. Deploy with `npm run deploy:preview` after commits.

---

## Revision log

| Date | Note |
|------|------|
| 2026-04-04 | Initial plan authored from migration context (Oxygen deploy + trim script + scaffold vs Remix). |
| 2026-04-06 | Session 4: PDP rebuilt (60/40 grid, gallery, premium ATC, tabs, typography, share). Full route audit completed. See `PARITY-SESSION-4-PDP-ROUTE-SWEEP.md`. PDP status changed from "Aligned" to "Rebuilt". Cart and search marked as UI styling gaps. |
