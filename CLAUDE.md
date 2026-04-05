# Agent notes — `mavala-hydrogen-oxygen`

This repository is **Shopify Hydrogen** (React Router 7) for **Oxygen**, not the Remix-on-Vercel app. Parity reference: sibling **`mavala-hydrogen`** (read-only for UI/behaviour).

## After you change storefront code

1. `npm run build`
2. `git commit`
3. **`npm run deploy:preview`** — otherwise **Shopify Admin → Hydrogen → Preview** will not show your work (only deployments appear there).

See [docs/OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](docs/OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md) and [docs/README.md](docs/README.md).

## Doc map

[docs/README.md](docs/README.md) lists parity playbooks, migration plan, OAuth, trim script, and session reports.

## Shopify APIs

Use Storefront / Customer Account patterns from Hydrogen templates in this repo. For GraphQL shape questions, prefer official Shopify docs or MCP tools if configured — do not guess field names.

## Build

`npm run build` runs `scripts/trim-oxygen-client-assets.mjs` — keep new static assets off the trim `REMOVE_DIRS` list if routes need them on Oxygen.
