# Mavala inventory / catalog sync — handoff for matching a new stock sheet

Use this with the CSV export and the corrected warehouse sheet. Goal: list what is **in stock vs out of stock** in our catalog (`all_products_new.json` / site badges), align PDF reality to Shopify, then refresh JSON and deploy.

## What the export CSV is

- **File:** `scripts/inventory/exports/inventory-catalog-status-YYYY-MM-DD.csv` (regenerate with `npm run inventory:export-csv`).
- **Source of truth for the file:** `app/data/all_products_new.json` (and duplicate `public/data/all_products_new.json` — same content for client assets).
- **Columns:** `index`, `shopify_handle` (same as Shopify product handle / URL slug), `title`, `primary_category`, `categories`, `out_of_stock_json` (`true` / `false` / empty), `site_status` (`In stock` / `Out of stock` / `Unknown` if the flag is missing on that row).
- **Note:** `Unknown` means the JSON row never got `out_of_stock` from a sync. Treat as “needs handle match in Admin snapshot or manual check.”

## Environment (`.env.local`)

- `PUBLIC_STORE_DOMAIN` = `{shop}.myshopify.com` (not the custom domain only).
- `SHOPIFY_CLIENT_ID`, `SHOPIFY_CLIENT_SECRET`, `SHOPIFY_API_VERSION` (e.g. `2025-01`).
- `SHOPIFY_PRIMARY_LOCATION_ID` = `gid://shopify/Location/...` (inventory writes + snapshot levels).

## Phase 5 — authoritative warehouse CSV (gated, CAD)

- **File:** `scripts/inventory/exports/mavala_inventory_authoritative-YYYY-MM-DD.csv` (reconciled one-row-per–app-handle export; `price_cad` / `compare_at_price_cad` are **CAD**, not USD). Commit new dated files when the sheet is re-run; do not push **empty** `price_cad` rows to Shopify.
- **Filter (allowlists + review queue):** `npm run inventory:phase5-filter` → writes `scripts/inventory/actions/phase5-inventory-allowed.json`, `phase5-price-allowed.json`, `phase5-merchant-review-queue.json` (MEDIUM/LOW/NONE and blocklisted rows — **no** automated Admin writes).
- **Snapshot with HIGH backfill:** `npm run inventory:snapshot:authoritative` merges all **HIGH** `shopify_handle` values from the latest authoritative CSV into the same handle backfill as `in-stock.json` (so every HIGH row can appear in the snapshot for actions + price).
- **Build actions (inventory):** `npm run inventory:actions:authoritative` — same as `node scripts/inventory/build-actions.mjs --from-authoritative` (optional path; default = latest `mavala_inventory_authoritative-*.csv` in `exports/`). **Only** `match_confidence === HIGH` and not the default blocklist (`mava-clear`, `hydra-base-coat`) are considered; other products in Admin are **left unchanged**.
- **Apply prices (after inventory, optional):** `npm run inventory:prices:apply` (dry) / `npm run inventory:prices:apply:execute` — reads `phase5-price-allowed.json` and the latest `snapshot-*.json`; **requires** non-empty `price_cad` on the allowlist row.
- **Default blocklist** for automation is in `scripts/inventory/lib/authoritative-csv.mjs` (`DEFAULT_PHASE5_BLOCKLIST`); override with `--blocklist` on the filter or build-actions if needed.
- **Suggested run order (Phase 5):** `inventory:phase5-filter` → `inventory:check` → `inventory:snapshot:authoritative` → `inventory:actions:authoritative` → `inventory:apply` / `inventory:apply:execute` (and optional restock) → `inventory:snapshot:authoritative` again to verify → `inventory:prices:apply` / `inventory:prices:apply:execute` → `inventory:sync-json` → `npm run build` + deploy to Oxygen.

## Canonical “PDF / warehouse in stock” list in repo

- `scripts/inventory/in-stock.json` — array of rows with `expected_handle` (normalized to match Shopify handles). Curated from the Mavala PDF; **this must match the real sheet** after you reconcile with Opus. (Phase 5 can bypass this for **authoritative** runs via `--from-authoritative`.)
- `scripts/inventory/fetch-shopify-snapshot.mjs` — Admin API snapshot: products matching `mavala` + backfill from `in-stock.json` by handle, optionally plus **Phase 5** `--authoritative` backfill.

## End-to-end script flow (after `in-stock.json` is correct)

1. `npm run inventory:check` — token + Admin scopes + location id.
2. `npm run inventory:snapshot` — writes `scripts/inventory/snapshot-YYYY-MM-DD.json`.
3. `npm run inventory:actions` — writes `actions/to-mark-oos.json`, `to-mark-in-stock.json`, `unresolved-*.json`.
4. **Apply:**  
   - OOS only (default plan): `npm run inventory:apply` (dry) then `npm run inventory:apply:execute`.  
   - Restock **without** re-zeroing: `npm run inventory:restock:execute` (only `to-mark-in-stock.json`).  
   - Both OOS + restock: `npm run inventory:apply:execute -- --include-restock`.
5. `npm run inventory:snapshot` again — verify quantities.
6. `npm run inventory:sync-json` — updates `out_of_stock` on `app/data` and `public/data` `all_products_new.json` from the **latest** snapshot (for rows whose `slug` matches a product handle in the snapshot).
7. Commit JSON changes + **deploy** Hydrogen so production shows updated badges.

## Regenerate the CSV for Opus / spreadsheet matching

```bash
npm run inventory:export-csv
```

Optional custom path:

```bash
node scripts/inventory/export-catalog-stock-csv.mjs --out ./my-export.csv
```

## Problems we hit and how the code was fixed

| Issue | Cause | Fix |
|--------|--------|-----|
| Wrong domain / HTML instead of JSON | `PUBLIC_STORE_DOMAIN` typo or custom domain only | Use `shop.myshopify.com` for Admin. |
| Snapshot GraphQL `MAX_COST_EXCEEDED` | Query too heavy | `fetch-shopify-snapshot.mjs` uses smaller page sizes. |
| `read_locations` / `ACCESS_DENIED` in checks | Scopes / location name fields | `check-scopes.mjs` queries only `locations { id }` where possible. |
| `to-mark-in-stock` merge re-zeroed stock | `--include-restock` applied **OOS + restock** in one run | `apply-actions.mjs`: `--restock-only` = only `to-mark-in-stock.json`. |
| Collection showed **OOS** but PDP allowed add to cart | JSON flag from Admin snapshot; products with `tracksInventory: false` can show bogus qty | `sync-json-flag.mjs`: if `tracksInventory === false`, treat as available for badge. |
| Still wrong on live after JSON fix | Stale deploy or JSON vs Storefront | `nail-care` route: loader uses Storefront `Product.availableForSale` to override `out_of_stock` for that page so grid matches PDP. |

## UI behavior

- `out_of_stock` in JSON drives the black “Out of Stock” pill on `ProductCard` and category cards (`color.jsx`); bestseller chip can overlap—OOS moves to top-right when both apply.
- Bestseller list: `app/lib/bestsellers.js` — fixed slugs (e.g. `mavala-scientifique-k`, `nailactan-1`).

## Redoing the operation with the **correct** sheet

1. Opus (or you) updates **`scripts/inventory/in-stock.json`** so every in-stock Mavala line has the right `expected_handle` (match Shopify; watch `mavala-shade-*` and variant naming).
2. Re-run the pipeline: snapshot → actions → apply/restock as needed → snapshot → **sync-json** → export a **new** CSV for sanity check.
3. `npm run inventory:export-csv` for a fresh list to compare to the real sheet.
4. Build and deploy.

---

*Generated for project: `mavala-hydrogen-oxygen`.*
