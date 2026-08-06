# Search & PLP parity: unavailable / out-of-stock listings

## Problem (2026)

1. **Mini Color / hidden families vs merch list**  
   On `/color`, collection cards use `isMiniColorCardDisabled()` (`~/lib/mini-color-unavailable.js`), which includes:
   - handles in `HIDDEN_COLLECTION_CATEGORY_HANDLES` (e.g. `bio-colors`, `tandem`, …), and
   - any family in `perCollection` with `zeroStock: true` (audit-driven; includes classics, hidden tab families, and extra `color_mapping_*` families like `charming`).

   Note: `oosCollectionHandles` in the same JSON is only the classics + `*-shades` subset; **`isMiniColorCardDisabled` uses all of `perCollection` zero-stock rows**, not that array alone.

   **Search** and any grid using only `ProductCard` previously considered:
   - JSON / Storefront `out_of_stock`, and
   - `isListingForcedOutOfStock` (static merch set in `listing-merch.js`).

   So a product like **Bio Colors** (`bio-colors`) could be non-clickable and “unavailable” on `/color` (hidden family) but still look **in stock** in **search** and category PLPs that use `ProductCard`, because it was not on the merch list.

2. **Lip-Shine Lipstick** (`lip-shine`) was already correct in many cases because it appears on the merch-forced list and/or `out_of_stock` in data — illustrating that two different mechanisms existed side by side.

## Fix (implemented)

- `isProductListingOutOfStock(product)` in `app/lib/listing-merch.js` now **starts** with `isMiniColorCardDisabled(slug)`, then merch list, then `out_of_stock` — one definition shared with **sorting** (`sortProductsInStockFirst`) and **ProductCard**.
- `app/components/ProductCard.jsx` uses `isProductListingOutOfStock(product)` for both the **“Out of Stock”** chip and the **non-linked** (blocked) state, aligned with `/color` CollectionCard behavior.

## UI quirk: grey frame on some OOS cards (search)

**Symptom:** On the search results grid, some blocked cards (e.g. Bio Colors) showed a faint **grey box** around the card; others (e.g. Lip-Shine) did not, even though both were OOS.

**Likely causes:** (1) The image panel used **`group-hover:shadow-[…]`**; hover on one card made the lift shadow read like a border while the neighbor stayed flat. (2) Residual **outline** / **ring** on the non-link blocked wrapper vs `<Link>`.

**Status:** In `ProductCard`, **hover shadow is skipped when the listing is unavailable** (`merchBlocked`), and the blocked wrapper uses **`border-0 outline-none ring-0`** so OOS cards stay visually aligned with in-stock cards (except chip + opacity).

## Search: hide unavailable rows (implemented)

The `/search` page filters matches with **`!isProductListingOutOfStock(p)`** after text match (`app/routes/search.jsx`, `filterSearchResultsByQuery`). Hidden Mini Color families, merch-forced OOS, and JSON `out_of_stock` **do not appear** in the grid or in **Analytics.SearchView** payloads for committed queries.

### Themed collections (Chili & Spice, Eclectic, Select, …) vs `/color`

Scraped products with category **Nail Polish Collections** are marketing “family” PDPs. **Search** uses the full scraped list; **`/color`** only shows products in fixed slug groups (classics, hidden **Collections** tab, `*-shades`, nail-care extras). Many themed collections exist in JSON but **never** appear under a filter tab. If `mini-color-collection-availability.json` has **no** `perCollection.<slug>` audit row, listing logic treats them as unavailable for search until a snapshot exists (see `isNailPolishCollectionPageWithoutSnapshot` in `listing-merch.js`). Classics like **Cream Color’s** use category **Nail Colour**, not this rule.

When catalog JSON, `mini-color-collection-availability.json`, or `listing-merch.js` is updated so a product is **no longer** listing-unavailable, it **automatically** appears in search again — no separate allowlist.

## Optional follow-ups

- **Storefront** collection routes (`collections.$handle` / Shopify `ProductItem`) are a different stack; PLP sort / ProductCard rules do not apply there unless added separately.
