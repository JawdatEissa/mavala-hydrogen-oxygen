# Google Ads conversion tracking

Account: **eissa@vanirmerchants.ca** · Ads ID **AW-18178096420** · Google Tag **GT-PZMLVMDT**

## Storefront (Hydrogen / Oxygen)

Site-wide gtag is in `app/root.jsx`:

- Loads `gtag.js` with **GT-PZMLVMDT**
- Configures **GT-PZMLVMDT**, **G-3NG1XVZG4H** (GA4), and **AW-18178096420** (Google Ads)

Constants live in `app/lib/googleAds.js`. Hydrogen analytics events are forwarded in `app/components/GtagAnalytics.jsx`.

Outbound clicks use `TrackedOutboundLink` → `trackOutboundClickConversion()`.

## Purchase conversion (Shopify Customer Events pixel)

**Already in production** in Shopify Admin as custom pixel `Google Ads Purchase Conversion`.

Canonical copy in repo: [`scripts/shopify-custom-pixel-google-ads-purchase.js`](../scripts/shopify-custom-pixel-google-ads-purchase.js)

Checkout runs on Shopify’s domain — Hydrogen does not render the thank-you page.

### Google Tag on checkout (GT-PZMLVMDT)

The pixel loads **GT-PZMLVMDT** (same as `app/root.jsx` on the storefront), then configures **AW-18178096420** for the conversion. Without `GT-PZMLVMDT`, purchase conversions may still reach Google Ads, but Vanir’s Google Tag / tag diagnostics will not show checkout under that container.

**Update Shopify Admin** if your live pixel still loads `gtag/js?id=AW-…` only — paste the current [`scripts/shopify-custom-pixel-google-ads-purchase.js`](../scripts/shopify-custom-pixel-google-ads-purchase.js).

### What the pixel includes

| Feature | Updated script (use this) | Old live pixel |
|--------|---------------------------|----------------|
| Google Tag loader | `GT-PZMLVMDT` | `AW-18178096420` only |
| Dynamic value / currency / order id | Yes | Yes |
| Enhanced Conversions (`user_data`) | Yes — normalized, empty fields dropped | Basic (raw values, may send undefined) |
| `allow_enhanced_conversions: true` | Yes | No |
| Sandbox fix (`allow_interest_groups: false`) | Yes | Yes |
| `new_customer` | Yes | Optional |

## Enhanced Conversions (Google Tag method)

Google Ads → Goals → Conversions → Settings → Enhanced conversions: **ON**, data source **Google Tag** (confirmed Jul 2026).

Auto-detection cannot work here: the pixel runs in Shopify's sandboxed iframe with no
access to the thank-you page DOM. The manual `gtag('set', 'user_data', …)` snippet in
the pixel is therefore **required** — it must run before `gtag('event', 'conversion', …)`.

The updated script:

- Sends **unhashed** values (Google normalizes + SHA256-hashes them server-side).
- Normalizes email (trim/lowercase) and phone to **E.164** (`+1…`, using the billing
  country for 10-digit CA/US numbers). Malformed phones are omitted, not sent.
- Omits any empty/undefined field entirely (Google rejects blank keys).
- Falls back `billingAddress → shippingAddress` (express checkouts may omit billing).
- Only sends `address` when Google's minimum is met: first name + last name +
  postal code + country. Street/city/region ride along as extra match keys.
- Sets `allow_enhanced_conversions: true` on the `AW-` config so the sandboxed tag
  collects `user_data` even if it fails to fetch the account-level setting.

### Why "Enhanced conversions has no recent data" can appear while conversions record

1. **Live Admin pixel is stale** — the pixel in Shopify Admin is a manual paste; if it
   predates the `user_data` block (or the hardened version), conversions fire but carry
   no match data. Re-paste the repo script after every change.
2. **Diagnostic lag** — the EC diagnostic needs up to **72 hours** of received data and
   is unreliable at low conversion volume (a handful/day). Verify at the network level
   instead (below).
3. **Empty fields** — the old script could send `undefined` email/phone on some
   checkouts (express pay, guest without billing address). Fixed by the hardened script.
4. **Consent** — with consent mode active, `ad_user_data` denied strips user_data from
   the ping for that visitor. Only affects non-consenting sessions.

### Verify EC at the network level (definitive test)

1. Place a test order; on the thank-you page open DevTools → Network.
2. Filter for `googleadservices` / `pagead/conversion` (requests originate from the
   sandbox iframe but still appear in the Network panel).
3. The conversion request for `AW-18178096420/WeodCI6Bp7UcEKT6_ttD` must include
   hashed match params: `em=` (email) and/or `pn=` (phone) — long hex/`tv.1~em…` values.
4. If `em`/`pn` are present, EC is working — ignore the diagnostic until it catches up
   (up to 72 h). If absent, the live pixel doesn't match the repo script.

Google Ads-side check: Goals → Conversions → *Purchase - Code* → Diagnostics →
Enhanced conversions tab (allow ~3 days after the first `em=`-carrying conversion).

### Conversion labels

Same Ads account **AW-18178096420**, different conversion actions:

| Label | Source |
|-------|--------|
| `Ih21CMmamMAcEKT6_ttD` | **“Purchase - Code” — LIVE** (deployed Admin pixel, verified Jul 2026) |
| `WeodCI6Bp7UcEKT6_ttD` | Legacy — was in older repo docs, never the live action |
| `Z1p7CPvuu70cEKT6_ttD` | Vanir email — “Google Shopping App Purchase” |

The old live pixel also had a **trailing space** in `send_to`
(`'AW-…/Ih21CMmamMAcEKT6_ttD '`) — Google tolerated it, but it is fixed in the
repo script.

In Google Ads → Goals → Conversions, confirm which action you optimize toward. If Vanir’s Shopping App action must fire separately, duplicate the pixel or add a second `gtag('event', 'conversion', …)` with that `send_to` — do not swap labels blindly.

### Optional: `new_customer`

Google’s email suggests `new_customer: true/false`. Production pixel can include:

```javascript
if (typeof order.customer?.isFirstOrder === 'boolean') {
  conversion.new_customer = order.customer.isFirstOrder;
}
```

(Already in the repo script; add to Admin pixel if you use new-customer bidding.)

### Verify

1. Test order → thank-you page.
2. Shopify Admin → Customer events → pixel → Test / Pixel Helper.
3. Google Ads → Goals → Conversions → Tag diagnostics.

Ensure the conversion action uses **“Use different values for each conversion”**.

## Conversion actions

| Action | send_to | Where |
|--------|---------|-------|
| Purchase - Code (production) | `AW-18178096420/Ih21CMmamMAcEKT6_ttD` | Shopify Customer Events pixel |
| Google Shopping App Purchase (Vanir email) | `AW-18178096420/Z1p7CPvuu70cEKT6_ttD` | Only if that action is required in Ads |
| Outbound click | `AW-18178096420/TrS9CKul-rYcEKT6_ttD` | `TrackedOutboundLink` on storefront |
