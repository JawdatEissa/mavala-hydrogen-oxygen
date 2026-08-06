# Mini Color inventory, `/color` cards, and shade PDPs (Cream Color’s and others)

This runbook covers how **shade counts**, **in-stock counts**, and **PDP behavior** work for Mini Color family products (for example **Cream Color’s** — Shopify handle `cream-colors`). Use it when you **replenish inventory** or change which shades exist in Shopify, so the storefront stays aligned without hunting through the codebase.

---

## What customers see (example: Cream Color’s)

Numbers are **not** typed by hand. They come from **generated data** plus **color mapping** files.

| Surface | What is shown |
|--------|----------------|
| **`/color` family card** (e.g. Cream Color’s) | Total shades from the product’s `color_mapping_*.json` (e.g. 52). **In-stock** count from a snapshot: `X Shade(s), N in-stock` (and price line meta like `N shades, M in-stock` when the snapshot has data). The **M** is how many `mavala-shade-*` SKUs in that family have **available** quantity at the **primary warehouse location** in Shopify. **Example copy** “52 shades, 4 in-stock” is illustrative; your store will show whatever the latest audit produced (e.g. 25 for Creams). |
| **Product PDP** (`/products/cream-colors`) | **Main Color** filters, then **In-stock shades** (up to 5 swatches): only SKUs that appear in the inventory snapshot, chosen to **mix light / mid / dark** when possible. **See all shades** opens the drawer with **all** catalog shades, **in-stock first**, then the rest. |

If a family has **zero** in-stock shades at the primary location, the **family card** can be treated as **out of stock** and blocked (see `isMiniColorCardDisabled` in `app/lib/mini-color-unavailable.js`).

---

## Source of truth and generated file

| Item | Role |
|------|------|
| `app/data/color_mapping_<handle>.json` | Catalog of shade **names** and groups for that family (e.g. `color_mapping_cream-colors.json`). Drives **total shade count** and PDP shade lists. |
| `app/data/mini-color-collection-availability.json` | **Generated.** Per-family `inStockHandles`, `inStockCount`, `perCollection.<slug>.zeroStock`, and `oosCollectionHandles` (classics + `*-shades` subset only). `isMiniColorCardDisabled` treats **any** `perCollection` row with `zeroStock: true` as unavailable — not only `oosCollectionHandles`. Read by `app/routes/color.jsx`, `app/lib/mini-color-unavailable.js`, and `app/routes/products.$handle.jsx`. |
| `scripts/inventory/audit-mini-color-shade-availability.mjs` | **Admin API** script: queries Shopify for `mavala-shade-*` products, reads inventory at **primary location** (`SHOPIFY_PRIMARY_LOCATION_ID` in `.env.local`), maps shades to families via `color_mapping_*.json` for **classics, hidden collections, and every other mapping file** in `app/data`, and rewrites the JSON above. |

**Important:** The storefront does **not** call Shopify for these counts on every page load; it uses the **committed JSON snapshot** for card labels and PDP in-stock logic. After you change inventory in Admin, **regenerate** that file so the site matches.

---

## When inventory or catalog changes (quick checklist)

Do this after replenishment, new shades, or location/stock adjustments that should be reflected on `/color` and shade PDPs.

1. **Confirm environment** (from repo root `mavala-hydrogen-oxygen/`):
   - `.env.local` has valid Admin credentials and `SHOPIFY_PRIMARY_LOCATION_ID` (see script header in `scripts/inventory/audit-mini-color-shade-availability.mjs`).

2. **Regenerate the snapshot:**
   ```bash
   node scripts/inventory/audit-mini-color-shade-availability.mjs
   ```
   - Use `node scripts/inventory/audit-mini-color-shade-availability.mjs --no-write` to only print results without overwriting the file.

3. **Commit the updated file:**
   - `app/data/mini-color-collection-availability.json`
   - Optional: note in the commit that inventory was refreshed (e.g. “Regenerate mini-color availability after restock”).

4. **Deploy** the Hydrogen app so production serves the new JSON (see [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) if you use Oxygen).

5. **Smoke-test** (at least for `cream-colors` if that’s what changed):
   - `/color` — card shows updated **in-stock** count and OOS state if the family went to zero.
   - `/products/cream-colors` — “In-stock shades” swatches and drawer order (in-stock first).

**New shade names in the paper/PDF catalog only:** update the relevant `app/data/color_mapping_<handle>.json` (and any related tooling your team uses), then re-run the **audit** so new SKUs are tied to the family. If a new `mavala-shade-*` product is missing in Shopify, the audit cannot count it.

---

## PDP behavior (Cream Color’s and any mapped family) — reference

Implemented in `app/routes/products.$handle.jsx` (and `app/components/ShadeDrawer.jsx` for the drawer).

| Feature | Behavior |
|--------|----------|
| In-stock snapshot present for `handle` | **In-stock shades** row: up to **5** swatches, **in-stock only**, diversified by **luminance** (light / mid / dark mix when multiple bands exist; otherwise evenly spaced by lightness). Heading uses **In-stock shades**. |
| No snapshot for that product | **Favorite Shades** style: up to 5 from the current **Main color** filter, still **diversified** by luminance. |
| **See all shades** | Opens **ShadeDrawer** with the full list from `color_mapping`; order is **all in-stock first**, then out-of-stock. Search and main-color chips inside the drawer work as before. |
| Luminance / diversity | Uses hex values from `app/data/shade_colors.json` (and name matching) to avoid showing five near-identical dark shades when stock allows variety. |

---

## File map (for developers)

| File | Purpose |
|------|---------|
| `app/routes/color.jsx` | Family tiles, `getShopifyInStockCountForFamily`, `ShadeCountIndicator` / meta lines. |
| `app/routes/products.$handle.jsx` | `favoriteShades` / `shadesOrderedForDrawer`, `pickDiversifiedFavoriteShades`, imports `mini-color-collection-availability.json`. |
| `app/components/ShadeDrawer.jsx` | Right-hand shade list; receives **pre-ordered** shade array from the route. |
| `app/lib/mini-color-unavailable.js` | Disables links / marks OOS for hidden collections + **zero in-stock** families. |
| `app/lib/hidden-collection-categories.js` | List of “Collections” tab handles that stay **view-only** (no PDP). |
| `scripts/inventory/audit-mini-color-shade-availability.mjs` | **Run** to refresh `mini-color-collection-availability.json`. |

---

## FAQ

**Why don’t the numbers match my spreadsheet?**  
The site counts **Shopify** availability at the **primary** location in the audit script, mapped through `mavala-shade-*` handles. Other locations or manual counts may differ.

**How often should we run the audit?**  
After any restock or catalog change you want reflected on the Mini Color experience, or on a **regular schedule** (e.g. weekly) if you prefer the JSON to track reality without ad-hoc runs.

**Is Cream Color’s special-cased?**  
No. **`cream-colors`** is one of several handles in `perCollection` in the JSON. The same pipeline applies to other Mini Color families included in the audit (classics, `*-shades`, and the hidden “Collections” family slugs listed in that script).
