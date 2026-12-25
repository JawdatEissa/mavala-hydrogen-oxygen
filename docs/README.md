# Documentation index (`docs/`)

Single map of Markdown in this repo. **Start here** when opening a new session.

## Mandatory after code changes (Preview on Shopify Admin)

**Shopify Admin → Hydrogen → Preview** only updates when a deployment finishes. Editing files locally (or pushing to GitHub without Oxygen CD) does **not** change what Admin lists.

1. `npm run build`
2. `git add` / `git commit`
3. `npm run deploy:preview` (uses `--build-command "npm run build"` so the trim script always runs)

Details: [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md).

## Parity & sessions (Remix reference → Hydrogen)

| Doc | Use |
|-----|-----|
| [REMIX-ROUTE-CLONE-MASTER-PROMPT.md](./REMIX-ROUTE-CLONE-MASTER-PROMPT.md) | **Single paste block** — full two-repo + Oxygen context + per-route clone workflow. |
| [REMIX-TO-HYDROGEN-PARITY-PLAN.md](./REMIX-TO-HYDROGEN-PARITY-PLAN.md) | Phased plan (do not rewrite history; append if updating). |
| [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md) | Route map, trim script notes. |
| [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md) | Per-route sizes, batches, checklists. |
| [PARITY-SESSION-2-REDIRECTS-ABOUT-PT90.md](./PARITY-SESSION-2-REDIRECTS-ABOUT-PT90.md) | Session 2: redirects, about, pt sweep. |
| [PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md](./PARITY-SESSION-3-LAYOUT-DEPLOY-DOCS.md) | Session 3: header/hero gap, bestseller gaps, docs index, deploy policy. |
| [PARITY-SESSION-4-PDP-ROUTE-SWEEP.md](./PARITY-SESSION-4-PDP-ROUTE-SWEEP.md) | Session 4: PDP rebuild (60/40 grid, gallery, ATC, tabs), full route audit. |
| [PARITY-SESSION-REPORT-OXYGEN-4338497.md](./PARITY-SESSION-REPORT-OXYGEN-4338497.md) | Historical: Preview deploy #4338497, CSP/hero QA notes. |

**Remix reference storefront (read-only):** sibling folder `legacy-reference/mavala-hydrogen/` (not this repo).

## Oxygen / Hydrogen operations

| Doc | Use |
|-----|-----|
| [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) | **Deploy loop** — CLI, dirty git, trim, failures. |
| [HYDROGEN-CLI-LOGIN-AND-LINK.md](./HYDROGEN-CLI-LOGIN-AND-LINK.md) | `shopify hydrogen login`, link, env pull. |
| [OXYGEN-SHOPIFY-ADMIN.md](./OXYGEN-SHOPIFY-ADMIN.md) | Admin: GitHub, env, OAuth parallel with Vercel. |
| [OXYGEN-SMOKE-TEST.md](./OXYGEN-SMOKE-TEST.md) | Post-deploy smoke checklist. |
| [CUSTOMER-ACCOUNT-OAUTH.md](./CUSTOMER-ACCOUNT-OAUTH.md) | Customer Account API URLs. |

## Quebec French (fr-CA)

| Doc | Use |
|-----|-----|
| [FR-CA-LOCALIZATION.md](./FR-CA-LOCALIZATION.md) | **Architecture, mistakes/lessons, translation playbook, SEO vs Google Ads** for `/fr-ca` bilingual storefront. |

## Migration strategy (living / long-form)

| Doc | Use |
|-----|-----|
| [HYDROGEN-OXYGEN-MIGRATION.md](./HYDROGEN-OXYGEN-MIGRATION.md) | **Canonical** living migration plan + revision log. |
| [PLANNING-PROMPT-HYDROGEN-MIGRATION.md](./PLANNING-PROMPT-HYDROGEN-MIGRATION.md) | Full context block to paste into a new AI chat. |
| [OXYGEN-HYDROGEN-PORT.md](./OXYGEN-HYDROGEN-PORT.md) | Short technical snapshot; defers detail to migration doc. |
| [FUTURE-VERCEL-TO-HYDROGEN-MIGRATION.md](./FUTURE-VERCEL-TO-HYDROGEN-MIGRATION.md) | SEO/DNS/strategy for eventual cutover. |

Repo identity / two-repo rule: [../OXYGEN-REPOSITORY.md](../OXYGEN-REPOSITORY.md).

## Promotions & discount landing

| Doc | Use |
|-----|-----|
| [DISCOUNT-LANDING-WELCOME10.md](./DISCOUNT-LANDING-WELCOME10.md) | **`/discount/:code`** auto-apply + confirmation banner (WELCOME10 Google Ads): pitfalls, cart API semantics, query-param notices, test plan. |

## Shopify integration & scripts

| Doc | Use |
|-----|-----|
| [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md) | Storefront, env, catalog concepts. |
| [SHOPIFY-CATALOG-SYNC-SCRIPTS.md](./SHOPIFY-CATALOG-SYNC-SCRIPTS.md) | Sync scripts overview. |
| [AMAZON-CAD-CATALOG-PRICES.md](./AMAZON-CAD-CATALOG-PRICES.md) | Amazon.ca CAD crawler → `all_products_new.json` list prices (mini colour universal + fuzzy match). |

## Performance

| Doc | Use |
|-----|-----|
| [PDP-NAVIGATION-PERFORMANCE.md](./PDP-NAVIGATION-PERFORMANCE.md) | **`/products/:handle`:** loader critical path, deferred `relatedProducts` + `Await`/`Suspense`, parallel `Promise.allSettled` card fetches, scrape/shade overlap; **cards → PDP:** `prefetch="intent"` on `BestsellerCard` / `ProductCard`. Table of routes/surfaces at top of that doc. |
| [BLOG-AND-BRAND-LINK-PREFETCH.md](./BLOG-AND-BRAND-LINK-PREFETCH.md) | **`/blog`**, **`/the-brand`**, **`/blogs/*`:** `prefetch="intent"` on key internal links (Header, home, about, search, post pages); when **not** to change loaders. |

## UI / product presentation (reference)

| Doc | Use |
|-----|-----|
| [CATEGORY-TAB-STOCK-FILTRATION.md](./CATEGORY-TAB-STOCK-FILTRATION.md) | **Category filtration bars:** archive OOS tabs, sort by in-stock count (`prepareCategoryTabs`); live on face-lips, eye-beauty, color (gift sets reverted); rollout checklist for hand/foot/nail care. |
| [MINI-COLOR-INVENTORY-AND-PDP.md](./MINI-COLOR-INVENTORY-AND-PDP.md) | **Mini Color / Cream Color’s:** shade + in-stock counts on `/color`, PDP in-stock swatches & drawer order, **regenerate JSON** after restock (`audit-mini-color-shade-availability.mjs`). |
| [PRODUCT-CARD-IMAGE-ADJUSTMENTS.md](./PRODUCT-CARD-IMAGE-ADJUSTMENTS.md) | Product card image tuning. |
| [IMAGE-POSITIONING-SCIENTIFIQUE-K.md](./IMAGE-POSITIONING-SCIENTIFIQUE-K.md) | PDP image offsets. |
| [SHADE-COLLECTION-SECONDARY-IMAGES.md](./SHADE-COLLECTION-SECONDARY-IMAGES.md) | Shade imagery. |
| [SPLIT-PAGE-STICKY-LAYOUT.md](./SPLIT-PAGE-STICKY-LAYOUT.md) | Sticky split layouts. |

## SEO / indexing

| Doc | Use |
|-----|-----|
| [CRAWL-HYGIENE-404-410-REDIRECTS.md](./CRAWL-HYGIENE-404-410-REDIRECTS.md) | **Read before touching the retired-product lists or the sitemap routes.** Why discontinued PDPs return 410, how retired handles are pruned from the sitemap, and the legacy-URL 301 rules (`/all-products/…`, `/EN-CA/…`). Run `npm run test:crawl-hygiene`. |
| [SITEMAP-PRODUCTS-PARSING-FIX.md](./SITEMAP-PRODUCTS-PARSING-FIX.md) | The 2026-07-26 duplicate-namespace outage that made Google discover zero product URLs. |
| [SEO-LAUNCH-RUNBOOK.md](./SEO-LAUNCH-RUNBOOK.md) | Launch checklist. |
| [GSC-CHECKLIST.md](./GSC-CHECKLIST.md) | Post-deploy Search Console steps. |
| [CONTENT-PLAN-2026-H2.md](./CONTENT-PLAN-2026-H2.md) | The phased content plan. Partly superseded — read the two pass docs below alongside it. |
| [SEO-GEO-PASS-2026-09-04.md](./SEO-GEO-PASS-2026-09-04.md) | The diagnosis that retired "zero non-branded queries" and replaced it with CTR at fixed position. Also documents the AI Mode query fan-out on the Mavala Stop PDP. |
| [SEO-CONTENT-PASS-2026-09-19.md](./SEO-CONTENT-PASS-2026-09-19.md) | **Read before editing either September guide.** Ships Phase 2.1 and Phase 5; carries the keyword assignment for both clusters and the claims guards that `scripts/verify-september-guides*.cjs` enforce. |

## Security

| Doc | Use |
|-----|-----|
| [SECURITY-FIXES.md](./SECURITY-FIXES.md) | Issues found and resolved (GraphQL proxy removal, cross-isolate rate limiting). |

## Other

| Doc | Use |
|-----|-----|
| [AI_CHATBOT.md](./AI_CHATBOT.md) | Chatbot / knowledge (if used). |

## Root-level Markdown (not under `docs/`)

| File | Note |
|------|------|
| [../README.md](../README.md) | Repo entry + quick commands. |
| [../OXYGEN-REPOSITORY.md](../OXYGEN-REPOSITORY.md) | Why this repo exists vs Vercel Remix. |
| [../CLAUDE.md](../CLAUDE.md) | Agent notes for **this** Hydrogen repo. |
| [../QUICK_START_GUIDE.md](../QUICK_START_GUIDE.md), [../HERO_IMAGE_SETTINGS_GUIDE.md](../HERO_IMAGE_SETTINGS_GUIDE.md), [../SCREENSHOT_ANALYSIS.md](../SCREENSHOT_ANALYSIS.md), [../ALL_PRODUCTS_IMPLEMENTATION.md](../ALL_PRODUCTS_IMPLEMENTATION.md) | Older or topic-specific notes; prefer `docs/README.md` for navigation. |
| [../VERCEL_DEPLOYMENT_GUIDE.md](../VERCEL_DEPLOYMENT_GUIDE.md), [../VERCEL_OPTIMIZATION_GUIDE.md](../VERCEL_OPTIMIZATION_GUIDE.md), [../SHOP_WEBSITE_DOCUMENTATION.md](../SHOP_WEBSITE_DOCUMENTATION.md) | **Vercel / legacy** context for the sibling Remix production app; not the Oxygen deploy path. |

## `_backup_collections_all/README.md`

Backup / archive only; not part of the active deploy surface.
