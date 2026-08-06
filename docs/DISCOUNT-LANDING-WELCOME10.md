# Discount landing URLs — WELCOME10 playbook (Hydrogen / Oxygen)

How we built the Google Ads landing flow for **`/discount/WELCOME10`**: auto-apply the code, redirect to the homepage, and show a one-shot confirmation banner. Includes every pitfall we hit in production and how to implement the next promo correctly the first time.

**Reference implementation:** June 2026 session (WELCOME10 — 10% off, $49.99 CAD minimum, all customers, code-based discount in Shopify Admin).

---

## 1. Goal (what “done” looks like)

When a visitor opens:

```text
https://www.mavala.ca/discount/WELCOME10
```

(or `mavala.ca/discount/WELCOME10`, which canonicalizes to www)

1. **Discount is saved on the cart** via the Storefront API (guest or logged-in).
2. **User is redirected** to `/` (or `?redirect=` target).
3. **A dismissible banner** confirms success: *“✓ Your 10% welcome discount is applied — it'll show at checkout on orders over $49.99 CAD.”*
4. Banner **does not reappear on refresh** (one-shot notice).
5. Banner **scrolls away** with page content (not fixed under the header).
6. Works on **desktop and mobile**, including first visit / incognito.

Checkout is **Shopify-hosted** (`cart.checkoutUrl`). The Hydrogen app does not render checkout UI; it only attaches the code to the cart and reassures the visitor on the storefront.

---

## 2. Final architecture (correct approach)

### Flow

```mermaid
sequenceDiagram
  participant Browser
  participant DiscountRoute as /discount/:code loader
  participant StorefrontAPI as Storefront Cart API
  participant Home as / (PageLayout)
  participant Banner as DiscountNoticeBanner

  Browser->>DiscountRoute: GET /discount/WELCOME10
  DiscountRoute->>StorefrontAPI: cart.get()
  alt No cart cookie
    DiscountRoute->>StorefrontAPI: cart.create({ discountCodes: [code] })
  else Existing cart
    DiscountRoute->>StorefrontAPI: cart.updateDiscountCodes([code])
    Note over DiscountRoute,StorefrontAPI: On errors → retry cart.create
  end
  StorefrontAPI-->>DiscountRoute: cart + warnings
  DiscountRoute-->>Browser: 303 → /?welcome=applied + Set-Cookie (cart)
  Browser->>Home: GET /?welcome=applied
  Home->>Banner: render inside PageLayout
  Banner->>Banner: capture ?welcome, show banner
  Banner->>Browser: replace URL → / (strip param)
```

### Files

| File | Role |
|------|------|
| [`app/routes/discount.$code.jsx`](../app/routes/discount.$code.jsx) | Apply code to cart; redirect with `?welcome=applied\|unavailable`; set cart cookie |
| [`app/components/DiscountNoticeBanner.jsx`](../app/components/DiscountNoticeBanner.jsx) | Read `?welcome` once; show banner; strip param client-side |
| [`app/root.jsx`](../app/root.jsx) | Mount `<DiscountNoticeBanner />` **inside** `<PageLayout>` (first child) |
| [`server.js`](../server.js) | Uses `headers.append('Set-Cookie', …)` when session is pending (do not overwrite cart cookie) |

### Notice transport: URL query param (not session)

**Use `?welcome=applied|unavailable`**, not `session.flash()` or `session.set()`.

Reason: `mavala.ca` → `www.mavala.ca` canonical redirects break session cookies scoped to the apex host. The cart cookie (Hydrogen) survives; the **notice** cookie did not. Query params survive redirects.

Banner reads the param with `useSearchParams()`, stores the value in React state on mount, then `replace: true` removes the param so refresh/bookmark does not re-show the banner.

### Cart apply logic

```js
// Pseudocode — see discount.$code.jsx for full implementation
let notice = 'applied'; // default optimistic

if (existingCart?.id) {
  result = await cart.updateDiscountCodes([code]);
  if (result?.errors?.length) {
    result = await cart.create({ discountCodes: [code] }); // stale cart fallback
  }
} else {
  result = await cart.create({ discountCodes: [code] });
}

// Only downgrade notice for truly invalid codes
if (warnings include DISCOUNT_NOT_FOUND | DISCOUNT_CURRENTLY_INACTIVE) {
  notice = 'unavailable';
}
// Do NOT treat cart errors, applicable:false, or usage limits as "unavailable"
```

### Banner placement & scroll behavior

- **Wrong:** `fixed top-[90px]` sibling of `<PageLayout>` → banner floats while header scrolls away.
- **Right:** First child inside `<PageLayout>` with normal document flow (`w-full`, no `fixed`) → banner scrolls with `<main>` content.

---

## 3. Step-by-step journey (what we tried and what broke)

This is the actual debugging order from the WELCOME10 session. Use it to recognize symptoms quickly.

| Step | What we built | Symptom | Root cause |
|------|---------------|---------|------------|
| **1** | Original plan: `cart.updateDiscountCodes`, check `applicable: true`, `session.flash('discountNotice')` | Incognito: **“That offer isn't available right now.”** | Empty cart + minimum order → Shopify returns `applicable: false` even when code is saved |
| **2** | Lenient check: code on cart + ignore conditional warnings | Still **unavailable** banner | Same `applicable: false` logic; code sometimes not in `cart.discountCodes` on empty cart |
| **3** | `cart.create({ discountCodes })` when no cart; default `notice = 'applied'` | Manual checkout works; auto-apply still flaky on first visit | `updateDiscountCodes` alone does not create a guest cart reliably |
| **4** | Session fixes: `session.set` instead of `flash`, root `session.unset`, `AppSession.flash` → `isPending`, `server.js` `append` Set-Cookie | Banner still wrong or missing | Session cookie lost on apex→www redirect; flash commit timing fragile |
| **5** | **Query param** `?welcome=applied` + client strip | `www`: discount works, **no banner**; apex: wrong banner | Confirmed: notice must not rely on session across domains |
| **6** | Query param + scroll fix (banner inside PageLayout) | Desktop ✅; mobile still **unavailable** | Mobile had **stale cart cookie**; `updateDiscountCodes` returned errors → we treated errors as failure |
| **7** | **Final:** retry `cart.create` on update errors; only `DISCOUNT_NOT_FOUND` / `DISCOUNT_CURRENTLY_INACTIVE` → unavailable | Desktop + mobile ✅ | Stale cart + over-strict error handling |

---

## 4. Common mistakes & pitfalls

### A. Shopify Admin vs Storefront API semantics

| Mistake | Why it fails | Correct mental model |
|---------|--------------|----------------------|
| Treating `discountCodes[].applicable: false` as “code rejected” | Minimum purchase, empty cart, product rules → `applicable: false` while code is **still attached** | Banner = “code accepted”; checkout shows discount when conditions met |
| Requiring code to appear in `cart.discountCodes` | Some valid codes are not echoed on empty/small carts | Default to success unless Shopify says code **does not exist** or is **inactive** |
| Showing “unavailable” on `DISCOUNT_USAGE_LIMIT_REACHED` etc. | Code may still work at hosted checkout for this visitor | For **known-valid** campaign codes, prefer optimistic banner; log warnings server-side |

**WELCOME10 Admin settings (confirmed working):** Active, code-based, 10% off order, minimum $49.99 CAD, all customers.

### B. Cart creation on first visit

| Mistake | Symptom |
|---------|---------|
| Only calling `cart.updateDiscountCodes([code])` | Code not on cart in incognito; manual entry at checkout works **after** add-to-cart created a cart |
| Not retrying after stale cart | Mobile (or returning visitors) show unavailable; desktop incognito works |

**Fix:** No cart → `cart.create({ discountCodes: [code] })`. Update errors → retry `cart.create`.

### C. Session flash for cross-request notices

| Mistake | Symptom |
|---------|---------|
| `session.flash()` without `isPending` / commit on write path | Notice never reaches next request |
| Root loader reads flash but never commits session | Flash not cleared; inconsistent reads ([React Router session docs](https://reactrouter.com/explanation/sessions-and-cookies)) |
| Session notice on `mavala.ca` then redirect to `www.mavala.ca` | Discount applies (cart cookie OK); **banner missing or wrong** |

**Fix:** Use **`?welcome=` query param** for one-shot storefront notices that must survive domain redirects.

### D. Cookie header overwrite

| Mistake | Location |
|---------|----------|
| `response.headers.set('Set-Cookie', sessionCommit)` | [`server.js`](../server.js) — overwrites cart `Set-Cookie` from loader |

**Fix:** `headers.append('Set-Cookie', …)` (already in this repo).

### E. Banner UX

| Mistake | Symptom |
|---------|---------|
| `position: fixed` below header | Banner stays on screen when user scrolls; header hides |
| Not stripping `?welcome` after read | Refresh re-shows banner |

### F. Deploy & testing traps

| Mistake | Symptom |
|---------|---------|
| Testing production before deploy | “Still broken” after local fix — old bundle on Oxygen |
| Agent/CI deploy without `--environment` / non-interactive shell | Deploy fails: “Failed to prompt: Select an environment” |
| Testing only desktop incognito | Misses stale-cart path common on phones with prior visits |

**Always:** `npm run build` → deploy via **`npm run deploy:preview`** in an **interactive** terminal → test **both** apex and www, **desktop + mobile**, **incognito + normal** profile.

---

## 5. How to implement the next discount correctly (first time)

### Shopify Admin checklist

1. Create **Discount code** (not automatic unless you intend otherwise).
2. Note: **minimum purchase**, **customer eligibility**, **one use per customer**, **combines with** settings.
3. Copy exact code string (case-insensitive in URL, but keep consistent in ads).
4. Test manual apply at **hosted checkout** once before wiring Hydrogen.

### Hydrogen checklist

1. **Route:** Reuse [`app/routes/discount.$code.jsx`](../app/routes/discount.$code.jsx) — `/discount/YOURCODE` works generically.
2. **Cart:** `cart.create` if no cart; `updateDiscountCodes` + **fallback create** if update errors.
3. **Notice:** Redirect with `?welcome=applied` (or a dedicated param per campaign if copy differs).
4. **Success default:** `notice = 'applied'`; only set `unavailable` for `DISCOUNT_NOT_FOUND` / `DISCOUNT_CURRENTLY_INACTIVE`.
5. **Banner copy:** Update `COPY` in [`DiscountNoticeBanner.jsx`](../app/components/DiscountNoticeBanner.jsx) or parameterize by code if multiple campaigns share the component.
6. **Layout:** Keep banner inside `<PageLayout>`, document flow (not fixed).
7. **Google Ads final URL:** Prefer canonical host, e.g. `https://www.mavala.ca/discount/YOURCODE`.
8. **Optional redirect:** `/discount/CODE?redirect=/collections/gifts`

### Suggested banner copy pattern

```text
✓ Your {percent}% {campaign name} is applied — it'll show at checkout on orders over ${min} CAD.
```

Match legal/commerce rules in Admin (minimum, exclusions) in the banner text.

### Logging (keep in loader)

The route logs `[discount]` warnings/errors to Oxygen logs. When debugging production:

- `updateDiscountCodes errors, retrying with cart.create`
- `Code invalid:` + warnings JSON

---

## 6. Test plan (run before calling a promo “live”)

| # | Scenario | Expected |
|---|----------|----------|
| 1 | Desktop incognito → `/discount/WELCOME10` | Green banner; URL becomes `/` (no `welcome` param); cart shows code in drawer when opened |
| 2 | Mobile incognito (or clear site data) | Same as desktop |
| 3 | Mobile **with** old cart cookie (repeat visit) | Still green banner; code on cart |
| 4 | `mavala.ca/discount/WELCOME10` | Redirect chain OK; banner shows on www |
| 5 | `www.mavala.ca/discount/WELCOME10` | Green banner |
| 6 | Refresh after banner | Banner **gone** |
| 7 | Add items ≥ $49.99 → checkout | Discount applied at Shopify checkout |
| 8 | Invalid code `/discount/NOTREAL` | “That offer isn't available right now.” (optional) |
| 9 | Scroll down | Banner scrolls away with content |
| 10 | Logged-in customer | Same behavior as guest |

---

## 7. Extending for future promos (WELCOME10 + follow-up codes)

From the original business plan (not all implemented in this session):

- **WELCOME10** — acquisition / Google Ads (this doc).
- **Second-purchase code** — post-checkout email; mutually exclusive with welcome; enforce once-per-payment-method in Shopify Admin.
- **Do not** broadcast welcome code site-wide; keep it on ad/campaign URLs only.

When adding a **second** landing code:

1. Reuse the same `/discount/:code` route.
2. Either share `DiscountNoticeBanner` with code-specific copy via query (`?welcome=applied&code=WELCOME10`) or add a small map `{ WELCOME10: '...', LOYAL5: '...' }`.
3. Do **not** reintroduce session-based notices for ad landing flows.

---

## 8. Quick reference — invalid vs “applied anyway”

**Set `?welcome=unavailable` only when warnings include:**

- `DISCOUNT_NOT_FOUND`
- `DISCOUNT_CURRENTLY_INACTIVE`

**Keep `?welcome=applied` (log only) for:**

- `applicable: false` (minimum not met)
- Cart mutation errors after successful retry
- `DISCOUNT_USAGE_LIMIT_REACHED` / customer limit (unless product requirement is strict “show failure”)
- Network exceptions in try/catch
- Code missing from `cart.discountCodes` in API response

---

## 9. Related docs

| Doc | Use |
|-----|-----|
| [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) | Deploy after every storefront change |
| [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md) | Storefront API / cart concepts |
| [FR-CA-LOCALIZATION.md](./FR-CA-LOCALIZATION.md) | If French banner copy or `/fr-ca/discount/...` is needed later |

---

## 10. Revision log

| Date | Change |
|------|--------|
| Jun 2026 | Initial playbook from WELCOME10 Google Ads landing implementation and production debugging (session → query param, cart fallback, mobile stale cart, scroll behavior). |
