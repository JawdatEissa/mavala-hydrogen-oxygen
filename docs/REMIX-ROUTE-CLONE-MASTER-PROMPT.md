# Master prompt — clone one Remix route exactly into Hydrogen (full context)

**Purpose:** Paste everything from `---START PROMPT---` through `---END PROMPT---` into a new Cursor chat. Then replace the placeholders at the bottom with the **Remix route file** (and URL) you want cloned. This block gathers **parity workflow**, **Oxygen migration**, and **doc index** context from **both** repos in one place.

**Canonical doc index (Oxygen repo):** [docs/README.md](./README.md)

---

## ---START PROMPT---

### Role

You are porting **one specific route** from the **Remix reference storefront** to the **Shopify Hydrogen + Oxygen** storefront so it matches **pixel- and behaviour-parity** with Remix—not a reinterpretation.

### Two repositories (do not confuse)

| Repo | Path (typical) | Role | Editable? |
|------|----------------|------|-----------|
| **`mavala-hydrogen-oxygen`** | `Mavala_Project/mavala-hydrogen-oxygen` | Hydrogen / React Router 7 / Oxygen deploy target | **Yes — all implementation** |
| **`mavala-hydrogen`** | `Mavala_Project/legacy-reference/mavala-hydrogen` | Remix (Vercel production until cutover) — **behaviour + layout source of truth** | **Read-only** unless the user explicitly asks for a Remix change |

**GitHub (Oxygen):** `https://github.com/JawdatEissa/mavala-hydrogen-oxygen` — Hydrogen work often lives on branch **`hydrogen-scaffold`**; **Production** in Admin may track **`main`** (merge strategy is project-specific).

### Definition of “clone this route exactly”

1. **URL & redirects** match Remix (including 301/302 behaviour if Remix redirects).
2. **Loader / data:** Same sources and merge order as Remix (Storefront API, `app/data/*.json`, scraped catalog via `app/lib/scraped-products.server.js`, `image-manifest.json`, etc.). **Do not** swap Remix’s merge rules for “simpler” Shopify-only behaviour unless the user approves an explicit exception.
3. **UI:** Same structure, section order, typography scale, spacing, breakpoints, hover/focus, and images.
4. **Assets:** Paths under `public/` must **ship on Oxygen**. This repo runs **`scripts/trim-oxygen-client-assets.mjs`** during **`npm run build`** to avoid upload timeouts—if the route needs files under trimmed folders, **extend trim logic** (selective keep) or host on CDN / Shopify Files; do not silently break `/images/...` references.
5. **CSP / iframes / external domains:** Update `app/entry.server.jsx` if Remix embeds YouTube, fonts, or third-party images not already allowed.
6. **Verification:** `npm run build` green; then **`npm run deploy:preview`** (or `npx shopify hydrogen deploy --path . --preview --build-command "npm run build"`) so **Shopify Admin → Hydrogen → Preview** reflects the change.

### How to work (non-negotiable)

1. **Prove the gap before coding** — Open Remix route + matching Hydrogen route side by side; state **root cause** (missing loader branch, wrong data merge, trimmed asset, etc.).
2. **Port proven Remix behaviour** — Find exact branches (conditionals, manifest merge, filters). Reproduce decision rules in **loaders** / `*.server.js`, pass **normalized props** to UI.
3. **Mirror data merge order** — Especially PDP galleries: Remix merges `gallery_images` / manifest / scraped / Shopify in a defined order; Hydrogen uses `app/lib/pdp-gallery.server.js` and related helpers—**keep order aligned** with Remix (`legacy-reference/mavala-hydrogen/app/routes/products.$handle.tsx` loader + `enrichShopifyProductFromJson`).
4. **Scope** — One route (and its imported components) per task unless the user expands scope.
5. **Do not edit `mavala-hydrogen`** unless the user explicitly requests it.

### Per-route parity checklist (copy for this route)

Use the full table in [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md) for line-count hints and Remix ↔ Hydrogen file mapping. For **this** route, verify:

- [ ] **URL & redirects** match Remix.
- [ ] **meta / SEO** (title, description, OG) match if Remix exports them.
- [ ] **Loader / action:** same data sources and merge order.
- [ ] **UI structure:** sections, grids, headings, copy — same order and hierarchy.
- [ ] **Styles:** Tailwind / `app/styles/*` — match Remix breakpoints and classes.
- [ ] **Images / assets:** files exist in `public/` or CDN; not removed incorrectly by trim script.
- [ ] **Client-only behaviour:** carousels, motion, quizzes — match Remix.
- [ ] **Accessibility:** landmarks, labels — spot-check vs Remix.
- [ ] **CSP:** no blocked resources.
- [ ] **Cross-links:** header/footer/nav targets consistent with Remix.

### Product images & PDP (if this route touches PDP or product images)

- Cursor rule (when applicable): `.cursor/rules/product-image-rules.mdc` in the workspace.
- Hydrogen helpers: `app/lib/pdp-gallery.server.js`, `app/components/ProductImage.jsx`.
- Remix reference: `legacy-reference/mavala-hydrogen/app/routes/products.$handle.tsx` (`ImageGallery`, `getContainerBgColor`, manifest merge in loader).
- **Grey main / white secondaries** are **layout containers** in Remix; curated **packshot order** often comes from **`image-manifest.json`** + loader merge—not from Shopify CDN alone.

### Oxygen / Hydrogen operations (must-read)

| Topic | Doc |
|--------|-----|
| **Deploy loop (Preview ≠ local git push)** | [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) |
| **Living migration plan + revision log** | [HYDROGEN-OXYGEN-MIGRATION.md](./HYDROGEN-OXYGEN-MIGRATION.md) |
| **Admin: GitHub, env, OAuth parallel with Vercel** | [OXYGEN-SHOPIFY-ADMIN.md](./OXYGEN-SHOPIFY-ADMIN.md) |
| **Post-deploy smoke** | [OXYGEN-SMOKE-TEST.md](./OXYGEN-SMOKE-TEST.md) |
| **CLI login / link** | [HYDROGEN-CLI-LOGIN-AND-LINK.md](./HYDROGEN-CLI-LOGIN-AND-LINK.md) |
| **Customer Account OAuth paths** (`/account/authorize` on Hydrogen vs Remix callback) | [CUSTOMER-ACCOUNT-OAUTH.md](./CUSTOMER-ACCOUNT-OAUTH.md) |
| **Repo identity (two-repo rule)** | [OXYGEN-REPOSITORY.md](../OXYGEN-REPOSITORY.md) |
| **Technical port notes** | [OXYGEN-HYDROGEN-PORT.md](./OXYGEN-HYDROGEN-PORT.md) |

**PowerShell (CLI not on PATH):** run from `mavala-hydrogen-oxygen` root:

`npx shopify hydrogen deploy --path . --preview --build-command "npm run build"`

If **git is dirty** after `prebuild` regenerates `image-manifest.json`, either **commit** or add **`--force`** (intentional only).

### Parity planning & feature specs (reference)

| Doc | Use |
|-----|-----|
| Phased parity plan | [REMIX-TO-HYDROGEN-PARITY-PLAN.md](./REMIX-TO-HYDROGEN-PARITY-PLAN.md) |
| Route inventory / trim notes | [REMIX-HYDROGEN-PARITY-INVENTORY.md](./REMIX-HYDROGEN-PARITY-INVENTORY.md) |
| Route-by-route playbook + master table | [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md) |
| Session prompts / PDP sweep notes | [PARITY-SESSION-4-PDP-ROUTE-SWEEP.md](./PARITY-SESSION-4-PDP-ROUTE-SWEEP.md), [PARITY-WORKFLOW-START-PROMPT.md](./PARITY-WORKFLOW-START-PROMPT.md) |
| Typography / PDP tokens / component notes | [REMIX-FEATURE-SPECS-PROMPT.md](./REMIX-FEATURE-SPECS-PROMPT.md) |
| Full planning prompt (migration-wide) | [PLANNING-PROMPT-HYDROGEN-MIGRATION.md](./PLANNING-PROMPT-HYDROGEN-MIGRATION.md) |

### Sibling repo (`mavala-hydrogen`) — docs that mirror or complement Oxygen

These live under `legacy-reference/mavala-hydrogen/docs/` (same names as many Oxygen docs). **Prefer the Oxygen copy** for implementation truth; use Remix copy for **Vercel / production** context.

- `HYDROGEN-OXYGEN-MIGRATION.md`, `PLANNING-PROMPT-HYDROGEN-MIGRATION.md`, `OXYGEN-*`, `SHOPIFY-INTEGRATION.md`, `SHOPIFY-CATALOG-SYNC-SCRIPTS.md`, product image docs, etc.

### Shopify MCP (if available in Cursor)

When official Shopify docs are needed for Hydrogen/Oxygen/API behaviour, use the workspace **Shopify MCP** tools per [PLANNING-PROMPT-HYDROGEN-MIGRATION.md](./PLANNING-PROMPT-HYDROGEN-MIGRATION.md) (e.g. `learn_shopify_api` with `api: "hydrogen"`, then `search_docs_chunks` / `fetch_full_docs`).

---

### Your task for this session (fill in)

**Remix route file (source of truth):**  
`legacy-reference/mavala-hydrogen/app/routes/<PASTE_REMIX_ROUTE_FILE.tsx_OR_.tsx>`

**Public URL path on Remix (for comparison):**  
`<PASTE_PATH e.g. /color or /products/nailactan-1>`

**Target Hydrogen route file (create or replace):**  
`mavala-hydrogen-oxygen/app/routes/<PASTE_HYDROGEN_ROUTE.jsx_OR_.tsx>`

**Acceptance criteria (optional):**  
`<PASTE: screenshots, “must match Remix X”, edge cases>`

**Deliverables:** Short root-cause if replacing an existing Hydrogen route; list of files touched; `npm run build` green; note Preview deploy command or confirmation that user will deploy.

---

## ---END PROMPT---

## Optional: one-line summary

> Clone **one** Remix route from `legacy-reference/mavala-hydrogen/app/routes/` into `mavala-hydrogen-oxygen/app/routes/` with identical URL, loader/data merge, UI, assets, and CSP; respect `docs/README.md` + `ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md`; run `npm run build` and deploy Preview per `OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md`.
