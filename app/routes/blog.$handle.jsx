import {redirect} from 'react-router';

/**
 * Legacy `/blog/:handle` article URLs → `/blogs/:blog/:article`.
 *
 * **Blog handle (the `:blog` segment)** — find it in Shopify:
 * - **Admin:** Settings → Apps and sales channels → **Online Store** → open store → **Blog posts**;
 *   each blog shows its URL. On the storefront, open that blog: path is `/blogs/YOUR_HANDLE`.
 * - **Storefront:** Visit `/blogs` on the live shop; each blog link is `/blogs/<handle>/...`.
 * - **API:** Storefront `blogs { nodes { handle title } }` (same as Hydrogen `blogs._index`).
 *
 * Set `PUBLIC_BLOG_HANDLE` in `.env` / Oxygen (e.g. `shopify hydrogen env pull`) if not `news`.
 */
export function loader({params, context}) {
  const handle = params.handle;
  if (!handle) throw new Response('Not found', {status: 404});
  const blogHandle =
    (context.env.PUBLIC_BLOG_HANDLE && String(context.env.PUBLIC_BLOG_HANDLE).trim()) ||
    'news';
  return redirect(`/blogs/${blogHandle}/${handle}`);
}

/** @typedef {import('./+types/blog.$handle').Route} Route */
