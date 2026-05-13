# Blog & brand navigation — `prefetch="intent"`

Complements [PDP-NAVIGATION-PERFORMANCE.md](./PDP-NAVIGATION-PERFORMANCE.md) with the same **client** pattern (React Router warms the route module + loader on hover/focus) for content routes that are **static or single-query**, where **loader** optimization has low ROI.

## Routes covered

| URL pattern | File(s) | Loader notes |
|-------------|----------|--------------|
| `/the-brand` | `app/routes/the-brand.jsx` | Static JSON + hero URL; already minimal work. |
| `/blog` | `app/routes/blog._index.jsx` | `blogs.json` in the bundle. |
| `/blog/:handle` | `app/routes/blog.$handle.jsx` | Looks up one post in JSON + small `relatedPosts` slice. |
| `/blogs/*` (Shopify template) | `app/routes/blogs._index.jsx`, `blogs.$blogHandle._index.jsx`, `blogs.$blogHandle.$articleHandle.jsx` | One Storefront query per view; `blogs._index` already prefetched blog list links. |

**Why we did not defer loaders here:** The journal/blog JSON routes do not add extra network round-trips in the loader. The Shopify `blogs` routes are already a **single** critical `storefront.query` (template pattern). Deferring would only help if we split “above the fold” vs “below the fold” into two queries, which is a larger product change.

## Where `prefetch="intent"` was added

- **Global nav:** `app/components/Header.jsx` — BLOG, THE BRAND, SEARCH (desktop + mobile).
- **Blog listing:** `blog._index.jsx` — featured post, grid cards, CTAs to `/the-brand` and `/all-products`.
- **Blog post:** `blog.$handle.jsx` — related posts, “Back to Blog,” product links in content images.
- **Home:** `_index.jsx` — latest blog cards, “Visit the blog.”
- **About / search / brand:** `about.jsx`, `search.jsx`, `the-brand.jsx` — internal links to brand, about, products carousel, and search footer links.

`blogs.$blogHandle._index.jsx` **ArticleItem** links to articles: `prefetch="intent"` (aligned with `blogs._index.jsx`, which already prefetched blog list links).

## How to verify

- DevTools → Network: hover a “THE BRAND” or “VISIT THE BLOG” (or a `/blog/...` card); confirm the destination route and loader are requested before click.
- `npm run build` should pass.
