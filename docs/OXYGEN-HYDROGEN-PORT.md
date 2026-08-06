# Remix → Hydrogen (Oxygen) — short technical snapshot

**Canonical long-form plan + revision log:** [HYDROGEN-OXYGEN-MIGRATION.md](./HYDROGEN-OXYGEN-MIGRATION.md)  
**Doc index:** [README.md](./README.md)

## Stack (branch `hydrogen-scaffold`)

- Shopify **Hydrogen** `2026.1.x`, **React Router 7**, `shopify hydrogen build` / `deploy`.
- Parity reference: sibling repo **`mavala-hydrogen`** (Remix on Vercel) — read-only for design and behaviour.

## Local checks

```bash
npm install
npm run build   # includes prebuild manifest + trim script
```

## Deploy Preview

See [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) — after code changes, **commit then `npm run deploy:preview`** so Admin reflects the new build.

## OAuth / Admin

Parallel Customer Account URLs for Vercel vs Oxygen: [OXYGEN-SHOPIFY-ADMIN.md](./OXYGEN-SHOPIFY-ADMIN.md), [CUSTOMER-ACCOUNT-OAUTH.md](./CUSTOMER-ACCOUNT-OAUTH.md).

CLI link / env: [HYDROGEN-CLI-LOGIN-AND-LINK.md](./HYDROGEN-CLI-LOGIN-AND-LINK.md).
