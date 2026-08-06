

1. **Archive** tabs that are not worth showing (explicit list or 0 in-stock).
2. **Sort** remaining tabs by how many in-stock items they contain (highest first).
3. **Keep data** in JSON / slug lists so tabs and products can be restored without re-scraping.
4. **Within each tab**, in-stock products still appear before out-of-stock ones (existing `sortProductsInStockFirst` behavior).

---

## Shared helper

**File:** `app/lib/category-tabs.js`

### `prepareCategoryTabs(tabs, routeKey, options?)`

| Step | Behavior |
|------|----------|
| Sort products | Each tab’s `products` array → `sortProductsInStockFirst` from `~/lib/listing-merch` |
| Count in-stock | Default: `countInStockProducts` → `!isProductListingOutOfStock(p)` |
| Filter | Drop tabs in `ARCHIVED_CATEGORY_TAB_IDS[routeKey]`; drop empty product lists; optionally drop 0 in-stock tabs (`hideZeroStockTabs`) |
| Sort tabs | Descending by `inStockCount`; ties keep original tab order |

### Options

| Option | Use |
|--------|-----|
| `hideZeroStockTabs: true` | Auto-hide tabs with zero in-stock items (gift sets, color accessory tabs). No manual archive list needed. |
| `countInStock` | Custom counter (required for `/color` shade families — see below). |

### Archive registries

**`ARCHIVED_CATEGORY_TAB_IDS`** — tab `id` strings per route:

```js
{
  'face-lips': ['complexion', 'anti-age'],
  'eye-beauty': ['eye-make-up', 'eyebrows', 'eye-lids'],
  color: ["Mini Color's Collection", 'Mini Bio'],
}
```

**`ARCHIVED_COLOR_FAMILY_SLUGS`** — product slugs hidden from the Mini Color’s grid on `/color` (not whole tabs):

```js
['the-basics', 'blue-shades', 'yellow-shades', 'brown-shades']
```

To **restore** a tab or family: remove its id/slug from the relevant list. No page JSON edits required.

---

## Stock rules

### Default (face-lips, eye-beauty, gifts)

Uses `isProductListingOutOfStock` from `~/lib/listing-merch`:

- Merch forced OOS list (`LISTING_FORCED_OUT_OF_STOCK_HANDLES`)
- Shopify `out_of_stock` on scraped product
- Mini Color collection rules (not used on these routes)

### `/color` (custom)

**Tab bar:** `prepareCategoryTabs(..., 'color', { hideZeroStockTabs: true, countInStock })`

**Per-product in grid:** `isColorPageProductInStock` in `app/routes/color.jsx`:

| Product type | In stock when |
|--------------|---------------|
| Shade families (`CLASSICS_SLUGS`, `SHADES_SLUGS`, collection handles) | Not `isMiniColorCardDisabled(slug)` and not `isListingForcedOutOfStock(slug)` |
| Base coat, top coat, remover, etc. | `!isProductListingOutOfStock(product)` |

**Archived families** are filtered out of the active tab’s product list via `ARCHIVED_COLOR_FAMILY_SLUGS`.

**Active tab fallback:** If the selected tab was archived/hidden, UI falls back to the first visible tab (`effectiveActiveTab` / `effectiveActiveTabId` pattern).

---

## Per-route summary

### `/face-lips` · `app/routes/face-lips.jsx`

- **Route key:** `face-lips`
- **Data:** `app/data/face-lips-page.json` (unchanged)
- **Archived tabs:** Complexion, Anti-Age (all products OOS)

| Tab (after) | In stock (approx.) |
|-------------|-------------------|
| Pores | 4/4 |
| Lips | 3/7 |
| Hydration | 3/5 |
| Vitality | 3/6 |
| Clean | 2/3 |

Default tab: **Pores** (most in-stock).

---

### `/eye-beauty` · `app/routes/eye-beauty.jsx`

- **Route key:** `eye-beauty`
- **Data:** `app/data/eye-beauty-page.json` (unchanged)
- **Archived tabs:** Eye Make-Up, Eyebrows, Eyelids (0 in-stock each)

| Tab (after) | In stock |
|-------------|----------|
| Eye Care | 4/4 |
| Eye Lashes | 2/3 |
| Accessories | 1/7 |

Default tab: **Eye Care**.

---

### `/color` · `app/routes/color.jsx`

- **Route key:** `color`
- **Archived tabs:** Collections, Mini Bio
- **Archived shade families:** The Basics, Blue/Yellow/Brown Shades

| Tab (after) | In stock (items) |
|-------------|------------------|
| Mini Color’s | ~14 families |
| Base Coat | 2 |
| Polish Dryer | 2 |
| Remover | 2+ |
| Top Coat | 1 |

Default tab: **Mini Color’s**.

See also [MINI-COLOR-INVENTORY-AND-PDP.md](./MINI-COLOR-INVENTORY-AND-PDP.md) for shade-level inventory JSON.

---

### `/collections/gifts` · `app/routes/collections.gifts.jsx`

**Reverted (June 2026).** Gift sets still use the original 7-tab bar (All, Valentine’s, For Him, Mother’s Day, All Year, Christmas, Pink October) with no `prepareCategoryTabs` filtering. Re-apply using the rollout checklist below if needed later.

---

## Routes not yet updated

Same pattern can be applied to:

| Route | File | Notes |
|-------|------|-------|
| `/hand-care` | `app/routes/hand-care.jsx` | 2 tabs today |
| `/foot-care` | `app/routes/foot-care.jsx` | Multiple tabs |
| `/nail-care` | `app/routes/nail-care.jsx` | Different layout; check for tab bar |

### Rollout checklist

1. Build tab array with stable `id` per section.
2. Attach `products` per tab (from loader or `useMemo`).
3. Call `prepareCategoryTabs(tabs, '<route-key>', options?)`.
4. Replace raw tab list in JSX with returned array.
5. Add `effectiveActiveTabId` fallback if using `useState` for selection.
6. Add explicit archives to `ARCHIVED_CATEGORY_TAB_IDS` **or** use `hideZeroStockTabs: true` for seasonal/dynamic cases.
7. `npm run build` → commit → `npm run deploy:preview`.

**Example (standard category page):**

```jsx
import {prepareCategoryTabs} from '~/lib/category-tabs';

const visibleTabs = useMemo(() => {
  const tabs = [/* { id, label, title, products }, ... */];
  return prepareCategoryTabs(tabs, 'hand-care');
}, [sections, t]);

const effectiveActiveTabId =
  visibleTabs.find((t) => t.id === activeTabId)?.id ??
  visibleTabs[0]?.id;
```

---

## Related code

| File | Role |
|------|------|
| `app/lib/category-tabs.js` | Tab archive lists + `prepareCategoryTabs` |
| `app/lib/listing-merch.js` | `isProductListingOutOfStock`, `sortProductsInStockFirst`, forced OOS handles |
| `app/lib/mini-color-unavailable.js` | `isMiniColorCardDisabled` for Mini Color families |
| `app/components/CategoryPageTemplate.jsx` | `CategoryProductSection` also sorts products in-stock first |
| `app/data/mini-color-collection-availability.json` | Per-family shade stock for `/color` cards |

---

## QA

After changes:

1. Open each route — confirm tab count and order match expectations.
2. Default selected tab should be the first in the sorted visible list.
3. Mobile two-row tab layout: empty second row is OK when ≤4 tabs remain.
4. `/fr-ca/*` mirrors EN routes via re-exports — no separate changes needed.
5. Deploy preview and verify on Oxygen, not only local dev.

---

## Revision log

| Date | Change |
|------|--------|
| 2026-06 | Initial rollout: `category-tabs.js`; face-lips, eye-beauty, color, collections/gifts |
| 2026-06 | Reverted collections/gifts only — occasion tabs restored |
