# Remix → Hydrogen route & asset inventory

Reference: [REMIX-TO-HYDROGEN-PARITY-PLAN.md](./REMIX-TO-HYDROGEN-PARITY-PLAN.md). Source: `mavala-hydrogen`; target: `mavala-hydrogen-oxygen`.

## Trim script (`scripts/trim-oxygen-client-assets.mjs`)

Removed from `dist/client` after build (see `scripts/trim-oxygen-client-assets.mjs`): `images/`, `mavala-cares-images/`, `diagnosis-tiles/`, `skin-concerns/`. **`diagnosis/`, `face-concerns/`, `nail-concerns/`, `quiz/` are kept** when present under `public/`. Root-level files and `brand/` are **not** trimmed. Routes that need trimmed folders must use CDN or remove that dirname from `REMOVE_DIRS`.

**Deep-dive:** [PARITY-SESSION-REPORT-OXYGEN-4338497.md](./PARITY-SESSION-REPORT-OXYGEN-4338497.md), [ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md](./ROUTE-BY-ROUTE-PARITY-PLAYBOOK.md). **Deploy:** [OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md](./OXYGEN-PREVIEW-DEPLOY-WORKFLOW.md).

## Route map

| Remix route | Purpose | Hydrogen target | Status | Asset / notes |
|-------------|---------|-----------------|--------|----------------|
| `_index.tsx` | Home | `app/routes/_index.jsx` | Done | `/bestseller*.png`, `/blog*.jpg`, `/shop-*.png`, `/Mavadry-Banner.png`, `/Double-Brow_Card_Banner.png`, `/brand/*`, YouTube hero |
| `cart.tsx` | Cart | `cart.jsx`, `cart.$lines.jsx` | Gap (UI styling) | Cart mutations complete; page UX is minimal scaffold vs Remix. |
| `products.$handle.tsx` | PDP | `products.$handle.jsx` | **Rebuilt** (Session 4) | 60/40 grid, gallery, premium ATC, tabs. JSON fallback styled. Shade logic not ported (Shopify variants). |
| `collections.$handle.tsx` | PLP | `collections.$handle.jsx` | Aligned | — |
| `search.tsx` | Search | `search.jsx` | Gap (UI styling) | Search works; UI shell is thin vs Remix branded layout. |
| `blog._index.tsx` | Blog index | `blogs._index.jsx` | Redirect | `/blog` → `/blogs` |
| `blog.$handle.tsx` | Article | `blogs.$blogHandle.$articleHandle.jsx` | Redirect | `/blog/:h` → `/blogs/news/:h` (adjust `news` if store differs) |
| `login.tsx` / `sign-in.tsx` | Auth | `account_.login.jsx` | Parity | `/account` entry |
| `logout.tsx` | Logout | `account_.logout.jsx` | Parity | POST `/account/logout` |
| `join.tsx` | Register | Customer Account | Later | — |
| `auth.customer.callback.tsx` | OAuth | `account_.authorize.jsx` | Scaffold | Document redirect URLs |
| `api.chat.tsx` | API | — | Drop | Out of scope |
| `about.tsx` | Marketing | `about.jsx` | Ported | — |
| `the-brand.tsx` | Marketing | `the-brand.jsx` | Ported | `brand-mission-*.jpg` |
| `where-to-buy.tsx` | Marketing | `where-to-buy.jsx` | Ported | `where-to-buy-hero.png` |
| `privacy-policy.tsx` | Legal | `policies.$handle` or page | Ported | Prefer `/policies/privacy-policy` links in footer |
| `terms-and-conditions.tsx` | Legal | `policies.$handle` or page | Ported | — |
| `shipping-info.tsx` | Legal | `shipping-info.jsx` | Ported | — |
| `nail-care.tsx` | Category | `nail-care.jsx` | Ported | `nail-care-hero.jpg` |
| `color.tsx` | Category | `color.jsx` | Ported | `color-hero.jpg` / png |
| `eye-beauty.tsx` | Category | `eye-beauty.jsx` | Ported | `eye-beauty-hero.jpg` |
| `face-lips.tsx` | Category | `face-lips.jsx` | Ported | — |
| `hand-care.tsx` | Category | `hand-care.jsx` | Ported | `hand-care-hero.jpg` |
| `foot-care.tsx` | Category | `foot-care.jsx` | Ported | `foot-care-hero.jpg` |
| `skincare.tsx` | Category | `skincare.jsx` | Ported | `skincare-hero.jpg` |
| `eye-care.tsx` | Category | `eye-care.jsx` | Ported | — |
| `complexion.tsx` | Category | `complexion.jsx` | Ported | — |
| `lips.tsx` | Category | `lips.jsx` | Ported | — |
| `accessories.tsx` | Category | `accessories.jsx` | Ported | — |
| `collections.gifts.tsx` | Collection | `collections.gifts.jsx` | Ported | `gift-sets-hero.png` |
| `nail-diagnosis.tsx` | Quiz | `nail-diagnosis.jsx` | Ported | `diagnosis/` trimmed — copy icons to `public/diagnosis` only if kept off trim list |
| `face-concerns.tsx` | Quiz | `face-concerns.jsx` | Ported | `face-concerns/` trimmed |
| `diagnosis.tsx` | Hub | `diagnosis.jsx` | Ported | — |
| `nail-concern.$slug.tsx` | Dynamic | `nail-concern.$slug.jsx` | Ported | `nail-concerns/` trimmed |
| `face-concern.$slug.tsx` | Dynamic | `face-concern.$slug.jsx` | Ported | `face-concerns/` trimmed |
| `*.backup.tsx` | — | — | Drop | — |

## Dependencies (Remix-only → Hydrogen)

| Remix | Oxygen |
|-------|--------|
| `@remix-run/*` | `react-router`, `@shopify/hydrogen` |
| `@vercel/remix` | Not used |
| `@supabase/supabase-js` | Not ported (no Supabase routes in storefront table) |
| `framer-motion` | Added when porting diagnosis / animated components |
| `openai` | Chat API only — drop |

## Design tokens

Shared `tailwind.config.js` (colors, Archivo/Marcellus, container). Global layers in `app/styles/mavala-tailwind.css` (from Remix `tailwind.css`). Google Fonts linked from `root.jsx`.
