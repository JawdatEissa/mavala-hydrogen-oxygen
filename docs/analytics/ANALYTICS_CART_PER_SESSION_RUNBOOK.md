# Mavala (mavala-hydrogen-oxygen) — Add-to-cart vs sessions analytics runbook

This is the full package: **Admin UI (Freeform exploration)**, **ShopifyQL to save or paste**, **Admin GraphQL `shopifyqlQuery` script** for repeat exports, **what Shopify actually measures**, and how this **Hydrogen** storefront ties in.

**Consent:** `Analytics.Provider` in `app/root.jsx` and Customer Privacy / cookie banner only control *measurement* when the shopper consents. Cart and checkout are separate. Do not use these tools to sidestep policy.

---

## 1) What you can and cannot get natively in Shopify

| Goal | In Shopify Admin analytics / ShopifyQL? |
|------|----------------------------------------|
| **Sessions** (online store visits) | Yes — `sessions` data model. |
| **“Sessions in which an item was added to cart”** (at least one add) | Yes — see Help Center: *Sessions with cart additions*; related rate is *Added to cart rate* = sessions with cart additions ÷ sessions. [Analytics data points (fields) reference](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/analytics-fields) |
| **“How many add-to-clicks or line items per session on average”** (event or quantity intensity) | **Not** as a single first-class, documented per-session *line count* in that glossary. Funnel metrics are session- and product–aggregated. For event-level or quantity-per-visit, use a separate pipeline (e.g. GA4, or internal logging with a clear privacy review). |
| **ShopifyQL in Admin** | [Documented for all merchants](https://shopify.dev/docs/apps/build/shopifyql/shopify-admin) — use the exploration editor. |
| **Custom “Customer events” / Web Pixel** `product_added_to_cart` on a **headless / Hydrogen** store | [Theme/Liquid “online store”](https://shopify.dev/docs/api/web-pixels-api/standard-events/product_added_to_cart) is the default environment; **headless** flows often do **not** get the same Customer Events / custom pixel fire without extra work. **Do not rely** on a theme-only custom pixel to interpret Hydrogen traffic. |

**Hydrogen in this repo:** `Analytics.Provider` + `CartAnalytics` (from `@shopify/hydrogen`) already publishes `product_added_to_cart` / `cart_updated` when the cart’s `id` and `updatedAt` change, comparing previous vs current lines. The cart fragment in `app/lib/fragments.js` includes `CartApiQuery` with `updatedAt` and `id`, as required. That flow feeds **Shopify’s** analytics *when* consent allows; it is separate from the Admin *Exploration* “sessions” tables but complements store reporting.

---

## 2) New exploration — Freeform UI (matches your screenshot)

You see **“Start by adding a metric”** with **Date: All time**, **Comparison: No comparison**, **Currency: CAD $** — that is the **Freeform** builder, not a blank SQL-only screen.

1. Set **Date** to a bounded range (e.g. **Last 30 days**), not “All time,” so you can validate numbers against other reports.
2. Under **Metrics**, click **+** and add (use search if needed):
   - **Sessions** (or “Online store sessions” if that’s the label)
   - **Sessions with cart additions** and/or **Added to cart rate**
   - Optionally: **Checkouts** / **Orders** if you want a funnel
3. After at least one metric, **Dimensions** unlocks. Add **Day** or **Week**.
4. Under **Visualization**, pick **Table** (inspect) or **Line** (trend).
5. **Save** the exploration as e.g. `Mavala – sessions and cart (CAD)`.

**Natural language bar:** you can also type: *“Sessions and sessions with cart additions by week, last 90 days”* and then refine the metrics in the right panel.

**If you have a “Query / ShopifyQL / code” or **⋯** menu** on that screen, open it to paste a query from `queries/sessions-funnel-cad.shoplifyql` below.

---

## 3) ShopifyQL — data source, fields, saved file

- **Data source (table name):** `sessions`
- **Typical metrics:** `sessions`, `add_to_carts`, `product_views`, `checkouts`, `orders` (see [About ShopifyQL](https://shopify.dev/docs/apps/build/shopifyql) funnel example)
- **Important:** In Shopify’s product documentation, *Added to cart rate* is built from **sessions with cart additions** and **sessions**, not from “line items per session.” Validate the meaning of `add_to_carts` in the editor for your shop by cross-checking **Added to cart rate** in default behaviour reports for the same dates.
- **Timezone (Canada):** use e.g. `America/Toronto` if that matches the store; align with **Settings** → store timezone for reporting.

The queries live in:

- `docs/analytics/queries/sessions-funnel-cad.shoplifyql`

Use **Save** on the exploration after the query runs.

---

## 4) Re-run the same report via API (automation & CSV exports)

1. In **Shopify admin**, create a **Custom app** (or use an existing app) with the **`read_reports`** scope ([`shopifyqlQuery`](https://shopify.dev/docs/api/admin-graphql/latest/queries/shopifyqlQuery) requires it).
2. Set environment variables and run the script in `scripts/run-shopifyql.mjs` (see script header).

This returns `tableData` / `parseErrors` the same as the in-admin editor.

**Troubleshooting `Unexpected token '<' ... is not valid JSON`:** the Admin API returned HTML (e.g. a login or storefront page) instead of JSON. That happens when:
- `SHOPIFY_SHOP` is a **public domain** (e.g. `mavala.ca`) — it must be **`your-store.myshopify.com`** (see **Settings → Domains** or your Hydrogen/CLI config for the myshopify hostname).
- `SHOPIFY_ADMIN_TOKEN` is not the **API access token** — it must be the `shpat_…` value from a Custom app with `read_reports`, not a `https://shopify.com/…` link.

**Troubleshooting `ACCESS_DENIED` for `shopifyqlQuery` / `read_reports`:** the custom app for that token is missing the **`read_reports`** Admin API scope (or scopes were not reapplied after you added it). In **Settings → Apps and sales channels → Develop apps → [your app] → Configuration**: enable **`read_reports`**, save, then use **Install app** again (or **Update** if Shopify prompts) so the running token is valid for those scopes. If the error also mentions **protected customer data** / **Level 2**, complete the app’s customer-data / compliance steps in the Partner or admin UI as [Shopify’s docs](https://shopify.dev/docs/apps/launch/protected-customer-data) require for `shopifyqlQuery` on some reports.

---

## 5) Files in this package

| File | Purpose |
|------|--------|
| `docs/analytics/ANALYTICS_CART_PER_SESSION_RUNBOOK.md` | This runbook |
| `docs/analytics/queries/sessions-funnel-cad.shoplifyql` | Copy-pastable ShopifyQL (CAD / Toronto-friendly) |
| `scripts/run-shopifyql.mjs` | Node script calling Admin GraphQL `shopifyqlQuery` |

---

## 6) Next best options if you need *event* or *line-item* depth

1. **GA4** (or similar) with consent — event-level add_to_cart and derived “adds per session” in the analytics tool, not in Shopify’s session glossary.
2. **Server-side** structured logs of cart `totalQuantity` deltas on `/cart` actions (narrow scope, privacy/security review) — *only* if product requires it; not a substitute for your privacy banner rules for marketing tags.

---

*Last updated for mavala-hydrogen-oxygen / Canada (mavala.ca) context, April 2026.*
