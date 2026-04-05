# Mavala — Shopify Hydrogen (Oxygen)

Shopify **Hydrogen** storefront for Mavala, targeting **Oxygen** Preview/Production.  
**Remix reference** (design parity): sibling folder `mavala-hydrogen` (Vercel production) — do not confuse the two repos.

## Commands

```bash
npm install
npm run dev              # local dev (Shopify CLI)
npm run build            # prebuild manifest + hydrogen build + trim (required before deploy)
npm run deploy:preview   # build on Shopify + upload Preview (see docs)
npm run lint
```

## Documentation

**→ [docs/README.md](docs/README.md)** — full index of parity docs, migration plan, deploy workflow, and root-level legacy notes.

Deploy loop (why Admin may look “stale”): **[docs/OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](docs/OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md)** — after code changes: **build → commit → `npm run deploy:preview`**.

## Repo role

See [OXYGEN-REPOSITORY.md](OXYGEN-REPOSITORY.md) for why this repo is separate from Vercel `mavala-hydrogen`.

## Brand / stack

- Tailwind: `tailwind.config.js` — `font-sans` = Archivo; Marcellus available as `font-marcellus`.
- Global styles: `app/styles/mavala-tailwind.css`, `app/styles/app.css`.
