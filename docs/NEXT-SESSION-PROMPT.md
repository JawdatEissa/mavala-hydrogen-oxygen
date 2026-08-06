# Starting prompt for the next conversation

Attach the Gemini research document, then paste everything below the line.

---

I'm working on SEO/AEO for **mavala.ca** — the official Canadian storefront for MAVALA Switzerland, built on Shopify Hydrogen + Oxygen. The repo is at `Mavala_Project/mavala-hydrogen-oxygen`.

I've attached a large keyword and blog research document produced by Gemini deep research. **Read it carefully, then tell me what we can realistically do with it to improve our reach and site performance.** Don't start editing code until we've agreed on a plan — the doc is big and I want to prioritise before we touch anything.

## What's already been done — don't redo it

Over three prior sessions we aligned the site against an **Amazon CA Sponsored Products search term report** (Jun 1 – Jul 21 2026; $18,012 spend / $67,949 sales / 2,561 orders / 26.5% ACOS benchmark). That work is finished and deployed to production as of 24 July 2026.

**Read these three docs first — they contain the full history, decisions and rationale:**

- `docs/SEO-KEYWORD-ALIGNMENT.md` — what changed and why, per priority tier
- `docs/SEO-LAUNCH-RUNBOOK.md` — deployment and measurement plan
- `docs/GSC-CHECKLIST.md` — post-deploy steps and the GSC baseline

Result: **61 of 64 paid keywords now land on their intended page — 97% of the order volume in that file.** The remaining 3 are ungrammatical Amazon strings deliberately left alone.

### Files that hold the SEO configuration

| File | What it is |
|---|---|
| `app/data/bestseller-seo.js` | Per-product overrides for 27 products: `titleTag`, `metaDescription`, `schemaDescription`, `alternateNames`, `additionalProperties`, FR fields |
| `app/data/hero-product-faqs.js` | 78 bilingual FAQs across those products → feeds the visible accordion **and** FAQPage JSON-LD |
| `app/data/nail-concern-seo.js` | Meta for all 19 `/nail-concern/$slug` pages |
| `app/routes/nail-concern.$slug.jsx` | Concern page; `meta()` emits BreadcrumbList + FAQPage |
| `app/routes/[llms.txt].jsx` | `/llms.txt` — hero products, problem→product mapping, citable facts |
| `app/lib/seo.js` | `buildMeta()`, `productJsonLd()`, `faqJsonLd()`, `breadcrumbJsonLd()` |

## Business context you need

- **MAVALA Stop is the engine.** The nail-biting / thumb-sucking problem space carries the highest order volume by far — `nail biting deterrent for kids` (114 orders) and `thumb sucking prevention kids` (104) are the two biggest terms. Not the nail category generally.
- **Second cluster: the white nail pencil.** ~112 orders at 3.6–14.7% ACOS on the Nail White Crayon.
- **Double Lash is the efficient exception** — `mavala lash serum` runs at 3.1% ACOS. Its differentiator is being prostaglandin-free.
- Bilingual site: every EN page has a `/fr-ca/` equivalent. Quebec matters (Bill 96). `vernis anti ronge ongle` converts.
- 62 negative keywords exist. Notably `nail fungus` is negative in paid, but Mava-Med is a real SKU and `/nail-concern/nail-fungus` is indexable — that tension is intentional but unconfirmed.

## Gotchas that will bite you — please respect these

1. **Shopify's SEO fields override `bestseller-seo.js`.** In `products.$handle.jsx`: `product.seo?.title || bseo?.titleTag || ...`. They're blank today, which is the only reason any of this renders. Affects 27 products. Unresolved decision.
2. **`metaDescription` is truncated at 155 chars** by `stripHtml(desc, 155)`. Anything past that never renders. Always front-load the keyword and verify through the real function.
3. **Handle mismatches fail silently.** Three separate bugs were caused by config keyed to handles that don't exist (`mavala-scientifique` vs `mavala-scientifique-1`, `nailactan-cream` vs `nailactan-1`, `mava-flex-serum` vs `mava-flex-1`). Products vanished from `/llms.txt` and lost their FAQ schema with no error. **Verify every handle against `app/data/all-products.json` or the live site.**
4. **`node_modules` is a Windows install** — `npm run build` can't run in the Linux sandbox. Parse-check instead (sucrase is available and works). I run the build locally.
5. **The CDN serves stale HTML at bare URLs.** Always fetch with a cache-buster (`?cb=1`) when verifying live pages, or you'll see months-old markup.
6. **Don't force ungrammatical keywords into copy.** Amazon search strings are often broken English. Semantic coverage plus `alternateNames` is the right home for those.

## Current performance baseline (GSC, 3 months to 24 Jul 2026)

- 413 clicks · 15,700 impressions · 2.6% CTR · avg position 13.7
- **Every one of the top 8 queries is branded.** No non-branded terms at all.
- `mavala canada` — 185 impressions, 26.5% CTR (ranking well)
- `mavala` — 1,067 impressions, 3.2% CTR
- `mavala stop` — 581 impressions, **2.1% CTR** ← buried under mavala.com and Amazon; biggest single opportunity
- `mavala nail polish` 219 impr · `mavala lash serum` 111 · `mavala scientifique k+` 158

## Known content gaps — the research doc may address these

Ranked by my current view of value:

1. **A 33-day nail-biting plan page doesn't exist**, despite being referenced in product copy. Natural home for `stop nail biting` (18 orders, 32.2% ACOS), `nail biting deterrent`, `anti nail biting`. Top opportunity.
2. **No French concern pages.** `/nail-concern/$slug` is EN-only; hreflang currently self-references to avoid 404s.
3. **The pencil cluster has no supporting content** — one PDP serving 112 orders of demand.
4. **Blog is thin and off-topic** — 8 posts, mostly colour trends. Nothing on nail biting, nail repair, or any problem the products solve.
5. Concern page visible H1s still render as `SOFT NAIL?` — titles were fixed, headings weren't (deliberate; it's a design call).

## What I want from you

1. Read the attached research document properly before responding.
2. Tell me **what in it is actually worth acting on**, and what overlaps with or contradicts what we already did from the Amazon data. I'd rather hear "half of this is already covered" than have you pad the plan.
3. Flag anything that conflicts with the paid-side negatives or would cannibalise an existing page.
4. Propose a **prioritised plan** — grouped into phases, with an honest estimate of effort and expected impact for each.
5. Then wait for me to pick before you write anything.

Use the task list as you go, and ask me clarifying questions upfront if the doc leaves scope ambiguous.
