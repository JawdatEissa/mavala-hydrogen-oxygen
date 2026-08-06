# Inventory Multi-Variant Follow-up (TODO)

> **Status:** Deferred — to be revisited once the correct Shopify variant structure for each affected product is confirmed.
> **Created:** 2026-04-29

---

## 1. Context

On **2026-04-29** the inventory sync script (`npm run sync:inventory`, see [`scripts/sync-mavala-inventory.ts`](../scripts/sync-mavala-inventory.ts)) was run against `mavala-shades-qty.csv` and `mavala-non-nail-polish-qty.csv`.

Final result of that run:

```
93 updated | 14 skipped | 0 errored | 0 dry-runs printed
```

The **14 skipped rows** all came from the same root cause: each affected product currently has only **one variant in Shopify** (titled `"Default Title"`), but the CSV expects **multiple option-labelled variants** (e.g. `100ML` / `50ML`, `Jar` / `Tube`, etc.). The variant-matching logic in `sync-mavala-inventory.ts` therefore reported `variant not found` for every one of these rows.

These products do appear to be sold as multi-variant in real life (per [`docs/data/mavala_PUSH_READY.csv`](data/mavala_PUSH_READY.csv) and the warehouse inventory), but the Shopify catalog does not yet reflect that.

---

## 2. Skipped rows (grouped by option type)

### Size
| slug | variant | qty |
|------|---------|-----|
| `blue-nail-polish-remover` | `100ML` | 9 |
| `blue-nail-polish-remover` | `50ML` | 12 |
| `crystal-nail-polish-remover` | `100ML` | 7 |
| `crystal-nail-polish-remover` | `50ML` | 13 |

### Form / Packaging
| slug | variant | qty |
|------|---------|-----|
| `nailactan-1` | `Jar` | 89 |
| `nailactan-1` | `Tube` | 71 |

### Flavour
| slug | variant | qty |
|------|---------|-----|
| `tinted-lip-balm` | `Berry` | 16 |
| `tinted-lip-balm` | `Candy` | 5 |
| `tinted-lip-balm` | `Peach` | 1 |
| `tinted-lip-balm` | `Vanilla` | 19 |

### Color
| slug | variant | qty |
|------|---------|-----|
| `vl-mascara-waterproof` | `Bleu Minuit (Midnight Blue)` | 29 |
| `vl-mascara-waterproof` | `Brun (Brown)` | 12 |
| `vl-mascara-waterproof` | `Noir (Black)` | 14 |
| `vl-mascara-waterproof` | `Prune` | 4 |

**Total:** 5 products / 14 CSV rows.

---

## 3. What needs to be decided before resuming

Before adding variants in Shopify, confirm for each product:

1. **Real variant structure** — Are the values listed above the actual sizes/flavors/colors sold? (Some may be inaccurate; the original message that flagged this was “those variants are wrong”.)
2. **Option name** in Shopify — `Size`, `Flavour`, `Color`, `Form`, etc.
3. **Pricing per variant** — Should each variant share the same price as the existing single-variant product, or should each variant have its own price (e.g. 100ML normally costs more than 50ML)?
4. **SKU per variant** — Optional, but recommended for warehouse matching. Currently no SKUs are set for these products in the codebase.

---

## 4. Steps to complete this task once decisions are made

1. **Update CSV if needed** — If any variant label is wrong, fix it in [`scripts/data/mavala-non-nail-polish-qty.csv`](../scripts/data/mavala-non-nail-polish-qty.csv) so it matches what will exist in Shopify. Remove rows that no longer apply.
2. **Add variants to Shopify** — Either:
    - Manually in **Shopify Admin → Products → [product] → Variants**, or
    - Programmatically via a one-shot Admin GraphQL script (`productSet` is already used elsewhere in this repo: see [`scripts/sync-catalog-to-shopify.mjs`](../scripts/sync-catalog-to-shopify.mjs)).
3. **Re-run the inventory sync:**
    ```bash
    npm run sync:inventory -- --dry-run
    npm run sync:inventory
    ```
    The existing matcher in [`scripts/sync-mavala-inventory.ts`](../scripts/sync-mavala-inventory.ts) does case-insensitive matching and a fuzzy fallback that strips parenthetical suffixes (so `Bleu Minuit (Midnight Blue)` will match a Shopify option value of `Bleu Minuit`). It should resolve all 14 rows once the variants exist.
4. **Re-audit shades** — Not strictly affected, but to keep state fresh:
    ```bash
    npm run inventory:audit-shades
    ```
5. **Verify on storefront** — Confirm the multi-variant selector renders correctly on each PDP. The Hydrogen `ProductForm` component already handles multi-option products with no code changes (see [`app/components/ProductForm.jsx`](../app/components/ProductForm.jsx) — `productOptions.map(...)` block).

---

## 5. References

- Sync script: [`scripts/sync-mavala-inventory.ts`](../scripts/sync-mavala-inventory.ts)
- Source CSV: [`scripts/data/mavala-non-nail-polish-qty.csv`](../scripts/data/mavala-non-nail-polish-qty.csv)
- Catalog reference (variant labels + single product price): [`docs/data/mavala_PUSH_READY.csv`](data/mavala_PUSH_READY.csv)
- Existing `productSet` mutation pattern: [`scripts/sync-catalog-to-shopify.mjs`](../scripts/sync-catalog-to-shopify.mjs)
- Admin client used by all sync scripts: [`scripts/inventory/lib/admin-client.mjs`](../scripts/inventory/lib/admin-client.mjs)
- Last sync output: 2026-04-29 — 93 updated / 14 skipped / 0 errored.
