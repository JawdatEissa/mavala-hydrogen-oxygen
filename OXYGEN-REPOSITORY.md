# Oxygen / Hydrogen migration workspace

This directory is a **separate Git repository**, created **2026-04-04** as a **snapshot** of the production Remix storefront (`mavala-hydrogen`). It exists so **Shopify Hydrogen → Oxygen** (GitHub CI/CD) can target **this repo only**, without changing the **original** repo that deploys to **Vercel**.

## Rules

- **Production storefront on Vercel** stays tied to **`mavala-hydrogen`** (sibling folder), not this repo.
- Connect **Shopify Admin → Sales channels → Hydrogen → Connect GitHub** to **this** repository (and a dedicated branch if Shopify allows).
- Do **not** add this repo as a second remote on `mavala-hydrogen` if that would confuse your workflow; keep two folders, two remotes.

## Push to GitHub (you run once)

1. Create an **empty** repository on GitHub (e.g. `mavala-hydrogen-oxygen`), **without** README/license (avoid merge conflicts).
2. From **this** folder:

```bash
git remote add origin https://github.com/YOUR_ORG/mavala-hydrogen-oxygen.git
git branch -M main
git push -u origin main
```

Or with GitHub CLI (if logged in):

```bash
gh repo create mavala-hydrogen-oxygen --private --source=. --remote=origin --push
```

## Docs

- [docs/HYDROGEN-OXYGEN-MIGRATION.md](docs/HYDROGEN-OXYGEN-MIGRATION.md) — living migration plan (keep in sync with `mavala-hydrogen/docs/` copy when you edit).
- [docs/OXYGEN-SHOPIFY-ADMIN.md](docs/OXYGEN-SHOPIFY-ADMIN.md) — Shopify Admin: connect GitHub, Oxygen env, OAuth (parallel with Vercel).
- [docs/OXYGEN-SMOKE-TEST.md](docs/OXYGEN-SMOKE-TEST.md) — post-deploy smoke checklist.
- [docs/OXYGEN-HYDROGEN-PORT.md](docs/OXYGEN-HYDROGEN-PORT.md) — Remix vs Hydrogen / Oxygen build.
- [docs/PLANNING-PROMPT-HYDROGEN-MIGRATION.md](docs/PLANNING-PROMPT-HYDROGEN-MIGRATION.md) — full context prompt for new sessions (copy into new chat).

## Build (Hydrogen branch)

On **`hydrogen-scaffold`**: `npm install`, then `npm run build` (`shopify hydrogen build`). Link CLI from this folder: `npm run shopify:link -- --storefront "Mavala"` (interactive).

## Secrets

Copy **`.env.example` → `.env.local`** locally. **Never** commit `.env.local`. Configure the same variables on **Oxygen** when Shopify exposes them (or run `npm run shopify:env` after `shopify:link`).
