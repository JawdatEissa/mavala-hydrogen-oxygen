# Customer Account API — OAuth redirects

Hydrogen uses Shopify **Customer Account API** (`/account/*`, `account_.login`, `account_.authorize`, `account_.logout`).

## Shopify Admin

1. **Customer accounts**: ensure **New customer accounts** (or compatible) are enabled for the shop.
2. **App / Headless channel**: add the Hydrogen storefront client and note the **Client ID**.
3. **Redirect URLs** (Customer account / OAuth settings — exact UI varies by Shopify version):

- **Preview (Oxygen preview URL):**  
  `https://<your-preview-host>/account/authorize`  
  (and any callback path your deployment uses for the authorize route.)

- **Production:**  
  `https://<your-production-domain>/account/authorize`

Also allow the **logout** and **login** entry URLs your theme uses if Shopify lists them separately.

## Environment

Set in `.env` / Oxygen variables (names match `env.d.ts` / Hydrogen template):

- `PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID`
- `PUBLIC_CUSTOMER_ACCOUNT_API_URL` (region-specific Customer Account API host)
- `SHOPIFY_SHOP_ID` (digits-only shop ID for account URLs)

## Parity with Remix

Remix used classic storefront `/login`, `/logout`, and session cookies. Hydrogen uses **OAuth** and `/account` routes; the header **SIGN IN** points to `/account` and **Sign out** posts to `/account/logout`.
