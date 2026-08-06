# Amazon.ca (CAD) reference prices for bundled catalog JSON

Category and search grids read list prices from [`app/data/all_products_new.json`](../app/data/all_products_new.json) (`ProductCard` uses `price_from` / `price`). To keep those amounts aligned with **Amazon.ca** list prices in **Canadian dollars** (shown as `$` on Amazon), we periodically apply a crawler export to the JSON.

## Source files

| File | Role |
|------|--------|
| [`docs/data/amazon-cad-crawler-2026-04-27.json`](./data/amazon-cad-crawler-2026-04-27.json) | Archived Amazon crawler dataset (copy of the export used for the run). |
| [`docs/data/amazon-cad-price-apply-log.txt`](./data/amazon-cad-price-apply-log.txt) | Last run: per-slug `from $X.XX` and any slugs that had **no** matching Amazon row (previous JSON prices left unchanged). |

Replace the crawler JSON when you receive a new export; point the script at it with `--from-json path`.

## How matching works

1. **Nail colour / mini colour “shade” families**  
   All catalog products that represent **5 ml mini colour** family pages (categories **Nail Colour** or **Nail Polish Collections**, 5 ml sizing, and not a remover/base/top/stripper type product) get a **single universal CAD price**: the **median** price of Amazon rows that look like **Mini Color** / **Nail Lacquer** 5 ml colour SKUs (excludes removers, thinners, top/base coats, gel effect, etc.). For the 2026-04-27 run that median was **$13.99** CAD.

2. **Other products**  
   Fuzzy match by **slug**: keywords derived from the handle are scored against each Amazon `title`. Rows are dropped if the title looks like a different hero SKU (e.g. **Nailactan** in the title when the slug is not `nailactan-*`). For multi-word slugs, **every** significant token must appear in the title (so `bb-cream` does not match “Cuticle Cream”). The best remaining row with a strong enough score wins; a few slugs use **`SLUG_CAD_OVERRIDES`** in [`scripts/catalog/apply-amazon-cad-prices.mjs`](../../scripts/catalog/apply-amazon-cad-prices.mjs) when Amazon has ambiguous listings (Scientifique K+ vs original, MAVALA STOP, Correcteur, etc.).

3. **Unmatched slugs**  
   If no row passes the filters and scores high enough, and there is no override, that product’s **existing** `price` / `price_from` in JSON is **not** changed. The latest run lists them under **Unmatched** in [`docs/data/amazon-cad-price-apply-log.txt`](./data/amazon-cad-price-apply-log.txt). Add an override in the script or refresh the Amazon dataset and re-run.

4. **Shopify shade SKUs** (`mavala-shade-*`)  
   Individual mini shades in Shopify are **not** rows in `all_products_new.json`. They inherit pricing in Admin; use your usual inventory/price tools. The **universal mini colour** CAD value above is the same number applied to all shade **family** cards in JSON for consistency with Amazon’s per-bottle colour price.

## Regenerate JSON from a new dataset

From repo root `mavala-hydrogen-oxygen/`:

```bash
# Preview
node scripts/catalog/apply-amazon-cad-prices.mjs --dry-run

# Apply (writes app/data + public/data all_products_new.json)
node scripts/catalog/apply-amazon-cad-prices.mjs --write
```

Custom input path:

```bash
node scripts/catalog/apply-amazon-cad-prices.mjs --write --from-json path/to/dataset.json
```

After changing JSON, deploy the storefront; for **live checkout** prices, Shopify Admin remains the source of truth—use [`SHOPIFY-CATALOG-SYNC-SCRIPTS.md`](./SHOPIFY-CATALOG-SYNC-SCRIPTS.md) or Admin if Storefront prices must match.

## Related

- [SHOPIFY-CATALOG-SYNC-SCRIPTS.md](./SHOPIFY-CATALOG-SYNC-SCRIPTS.md) — pushing prices from JSON into Shopify via Admin API.  
- [MINI-COLOR-INVENTORY-AND-PDP.md](./MINI-COLOR-INVENTORY-AND-PDP.md) — mini colour families and shade inventory snapshots.
