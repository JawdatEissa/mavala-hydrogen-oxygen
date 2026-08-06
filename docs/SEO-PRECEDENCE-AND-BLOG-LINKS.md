# SEO precedence fix + blog internal-link retrofit

**Date:** 2026-08-06
**Status:** Built and verified locally. **Not yet deployed.**
**Follows:** [`STOP-NAIL-BITING-PLAN.md`](STOP-NAIL-BITING-PLAN.md)

Two pieces of work, both closing items that had been sitting open since July.

---

# 1. Shopify SEO fields no longer outrank the repo

## The bug

Both PDP meta functions read:

```js
product.seo?.title?.trim() || bseo?.titleTag || titleTemplate(...)
```

A value typed into the SEO section of a product in Shopify admin silently outranked the hand-tuned entry in `bestseller-seo.js`. Those fields are blank today, and **that is the only reason any of the 28 curated product overrides render at all.**

Filling in a product's SEO fields is a normal, unremarkable thing for a merchandiser to do. Doing it would have wiped a keyword-aligned, character-verified, bilingual title with no error, no warning, and no way to notice except by diffing SERPs weeks later.

**The French route was worse.** `app/lib/context.js` pins the Storefront API to `i18n: {language: 'EN'}`, and `fr-ca.products.$handle.jsx` re-exports the English loader — so `product.seo.title` on a `/fr-ca/` page holds the **English** string. It was the *first* choice in the French title chain. One admin edit would have put English metadata on a French page, which is a Bill 96 problem before it is an SEO one.

## The fix

New resolver at `app/lib/product-seo.js`, used by both routes.

| | Precedence |
|---|---|
| **English** | curated `bestseller-seo.js` → Shopify admin → generated fallback |
| **French** | curated `frTitle` / `frDescription` → FR translation map / scraped FR copy → generated fallback. **Shopify is never consulted.** |

The risk is asymmetric, which is what decides the default. If the repo wins and someone edits Shopify, nothing changes — annoying, but self-announcing: they look at the page, see the old title, and ask why. If Shopify wins and someone edits it, months of tuned bilingual metadata disappear silently. So the repo wins.

### The escape hatch

```js
'some-handle': {
  preferShopifySeo: true,   // hand this product back to Shopify admin
  ...
}
```

Per-product, and it lives in the repo — so handing over control is a reviewed change rather than a side effect of someone filling in a form. It deliberately does **not** apply to French, where the Shopify value is the wrong language regardless.

Conflicts are logged in development (never in production), so a value being ignored is discoverable rather than mysterious:

```
[product-seo] "mavala-stop" has a Shopify admin title that is being ignored
in favour of bestseller-seo.js.
```

## Verification

```
node scripts/verify-product-seo-precedence.cjs
```

21 assertions, all passing — curated beats Shopify, the opt-out works both ways, uncurated products still use Shopify, French never returns the English string (including with `preferShopifySeo` set), and neither route has raw `product.seo?.title ||` precedence left in it.

---

# 2. Blog internal-link retrofit

## The problem

Across all 8 posts there were **zero** links to Mavala Stop, Nail White Crayon, Nailactan, Mava-Med, Mavaderma or Mava-Flex. The heaviest-linked destinations were Colorfix, emery boards and shade collections. The blog was routing attention away from the products that carry the order volume.

`power-of-pink` had **no internal links at all** — a true orphan.

## What was added

Only where the surrounding copy genuinely supports it. The content plan is explicit that shoehorned anchors and "shop now" links are worth close to nothing, and that rule was easier to respect than to break — most of these posts are about colour trends, and there is no honest way to link a nail-biting deterrent from a polka-dot manicure tutorial.

| Post | Added | Why it fits |
|---|---|---|
| `breaking-up-with-synthetic-nails` | `/stop-nail-biting-plan` | The post opens Step 1 with "Resist the urge to peel or pick!" — the plan addresses the habit while the nails grow out |
| | Mava-Strong | The post says nails will be "peeling or splitting"; that is the product for it |
| | Nailactan | Sits directly under the existing "Strengthening treatments" bullet |
| | Mavaderma | The post says nails take 3–6 months to grow out; this supports circulation at the root |
| `nail-trends` | Nail White Crayon | The "short, low-maintenance, minimalist" section *is* the crayon's use case: a French tip with no polish and no drying time |
| `a-manicure-for-me` | Nailactan | Extends the existing finishing-touch step |
| `power-of-pink` | `/nail-care` | See below |

**`power-of-pink` deliberately gets one restrained link.** It is a breast cancer awareness post, not a sales page. The only sentence where a link belongs is the existing *"Products are safe to use during cancer treatments"* — readers who wanted to find them had no route out of the post. It points at the category, not a SKU, and **adds no new claim**: the sentence already existed, it just became clickable.

Every edit was mirrored in `app/data/blog-content-fr/`, so EN and FR stay block-for-block identical.

### On the honest gap

**No post received a Mavala Stop link**, and that is the correct outcome rather than a shortfall. None of the eight is about nail biting. The single defensible bridge — the picking sentence in the post-acrylic recovery article — was used, and it points at the plan page rather than the PDP.

That gap is precisely the argument for Phase 2. Keyword configuration and internal linking can only move pages that already exist.

## Verification

```
node scripts/verify-blog-links.cjs
```

All **172** internal blog links resolve against the real product catalogue and the real route list — this had never been checked, and blog bodies are injected with `dangerouslySetInnerHTML`, so a link to a handle that does not exist renders happily and 404s only when a reader clicks it. Nothing in the build catches that. No post is an orphan.

> **Note on editing these files.** `blogs.json` and the FR content files are ASCII-escaped, 2-space JSON (`json.dumps(obj, indent=2, ensure_ascii=True)`). They round-trip exactly through that, so parse → edit → re-dump gives a diff containing only the real change. A naive raw-text find-and-replace silently misses any paragraph containing a non-ASCII character — which is most of them, and all of the French.

---

## Deploy checklist

1. `npm run build` locally — not runnable in the Linux sandbox (`node_modules` is a Windows install). All files parse-checked with sucrase.
2. Run all three verifiers.
3. Deploy, then spot-check `/products/mavala-stop?cb=1` still serves the curated title, and `/fr-ca/products/mavala-stop?cb=1` serves the French one.
4. In GSC, request a recrawl of the three edited posts so the new internal links are discovered.
