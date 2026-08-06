# Parity session 3: Header offset, bestseller spacing, documentation, deploy policy

**Date:** 2026-04-05  
**Branch:** `hydrogen-scaffold`  
**Build:** `npm run build` passes.

## 1. Problem: double header offset (gap above hero)

**Cause:** [`PageLayout.jsx`](../app/components/PageLayout.jsx) applies `pt-[90px]` on `<main>`, and many routes also wrapped content in `pt-[90px]`, stacking ~180px under the fixed header.

**Remix reference:** [`legacy-reference/mavala-hydrogen/app/root.tsx`](../../legacy-reference/mavala-hydrogen/app/root.tsx) uses `<main>{children}</main>` with **no** padding; each route supplies `pt-[90px]` once. Hydrogen centralizes offset on `<main>`, so routes must not repeat it.

**Change:** Removed redundant `pt-[90px]` from route wrappers: `_index.jsx`, `nail-care.jsx`, `face-lips.jsx`, `eye-beauty.jsx`, `search.jsx`, `nail-concern.$slug.jsx`, `nail-diagnosis.jsx`, `face-concern.$slug.jsx`, `face-concerns.jsx`, `the-brand.jsx`, `collections.$handle.jsx`, `shipping-info.jsx`, `where-to-buy.jsx`, `about.jsx`. Single offset remains on `PageLayout` `<main>`.

## 2. Best sellers horizontal spacing

**Remix:** [`_index.tsx`](../../legacy-reference/mavala-hydrogen/app/routes/_index.tsx) uses `gap-1.5 md:gap-2` on the flex row; each [`BestsellerCard`](../../legacy-reference/mavala-hydrogen/app/components/BestsellerCard.tsx) is a `flex-shrink-0` link with lane widths, grey tile `w-[98%] mx-auto`, text block aligned the same.

**Follow-up (row alignment):** Wrapper lanes with `items-stretch` + full-width grey tiles made adjacent greys read as one block and allowed cross-axis stretch quirks. Reverted to Remix-shaped structure: widths + `snap-*` on [`BestsellerCard`](../app/components/BestsellerCard.jsx) `Link`, tile/text `w-[98%] mx-auto`, row gap matches Remix `gap-1.5 md:gap-2` ([`_index.tsx`](../../legacy-reference/mavala-hydrogen/app/routes/_index.tsx)).

**Reference layout (price baseline):** Row uses `items-stretch`; each card `Link` is `h-full flex flex-col` with a `flex-1` block for title/category and a `shrink-0` price row so sale prices align across cards like the design reference. [`BestsellerBadge`](../app/components/BestsellerBadge.jsx) matches Remix pixel values (`top-1` mobile, `md:top-2`, `8.5px` label, `#e4e4e4` border).

## 3. Fonts

No code change required for this session: Archivo + Marcellus load via Google Fonts in [`app/root.jsx`](../app/root.jsx) `links()`; `tailwind.config.js` sets `font-sans` to Archivo; bestseller tokens use `--bs-font-family: 'Archivo', sans-serif` in [`app/styles/mavala-tailwind.css`](../app/styles/mavala-tailwind.css).

## 4. Deploy policy (why Admin lagged behind local work)

**Observation:** Shopify Admin **Hydrogen → Preview** lists **deployments**, not uncommitted disk state. A docs-only or stale commit can appear as the “latest” deployment until `npm run deploy:preview` runs after a **feature** commit.

**Policy for agents / sessions:** After substantive storefront edits: **`npm run build` → commit → `npm run deploy:preview`**. Documented in [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) and [docs/README.md](./README.md).

**Note:** True “automatic” deploy on every save is not provided by the CLI; options are manual deploy, GitHub → Oxygen CD, or a CI job. Until CD is wired, Preview updates require an explicit deploy step.

## 5. Documentation consolidation

- Added **[docs/README.md](./README.md)** — canonical index of all Markdown, mandatory deploy loop, and pointers to root-level legacy files (Vercel guides) without deleting them.
- Updated **[OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md)** — agent mandatory workflow section.
- Updated **[README.md](../README.md)** — accurate Hydrogen/Oxygen repo entry.
- Updated **[CLAUDE.md](../CLAUDE.md)** — describes this repo as Hydrogen on Oxygen, not Remix-on-Vercel.
- Updated **[OXYGEN-REPOSITORY.md](../OXYGEN-REPOSITORY.md)** — points to `docs/README.md`.
- Trimmed duplicate “current state” narrative in **[OXYGEN-HYDROGEN-PORT.md](./OXYGEN-HYDROGEN-PORT.md)** in favour of pointers to the migration doc.

## 6. Files touched (session 3 doc + layout/docs commits)

- `app/components/PageLayout.jsx` — unchanged in this write-up; still the single `pt-[90px]` source.
- Route files listed in §1, `_index.jsx` gap classes, `app/data/image-manifest.json` (prebuild churn).
- `docs/README.md`, `docs/PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md`, `docs/OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md`, `docs/OXYGEN-HYDROGEN-PORT.md`, `README.md`, `CLAUDE.md`, `OXYGEN-REPOSITORY.md`.

## 7. Hero video gutters (Hydrogen `reset.css`)

**Symptom:** White band above the hero iframe and left/right margins on desktop.

**Cause:** Default Hydrogen [`app/styles/reset.css`](../app/styles/reset.css) had `body > main { margin: 0 1rem 1rem 1rem; }` and global `section { padding: 1rem 0; md: 2rem }`. `HeroVideo` wraps in `<section>`, so it inherited vertical padding; main had horizontal inset.

**Fix:** `main` is full-bleed (`margin: 0; width: 100%; max-width: none`); global `section` padding set to `0` so marketing sections rely on Tailwind.

## 8. Summary

**Fixed double top padding; widened bestseller carousel gaps; indexed and de-duplicated doc navigation; recorded that Preview only updates after `shopify hydrogen deploy` (or CD), not after local edits alone; fixed full-bleed hero by overriding template `reset.css` main/section rules.**
