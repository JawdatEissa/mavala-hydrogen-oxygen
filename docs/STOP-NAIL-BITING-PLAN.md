# The 33-day plan page — Phase 1 shipped

**Date:** 2026-08-06
**Plan:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) Phase 1
**Status:** Built and verified locally. **Not yet deployed** — see [What to do next](#what-to-do-next).

---

## What this fixes

The Mavala Stop `how_to_use` copy has been ending with this sentence for a long time:

> *"Follow our detailed stop nail biting treatment plan to stop biting your nails in 33 days!"*

There was no such page, and the sentence was not even a link. We were advertising a resource we did not have, on the highest-volume product in the account, to the most motivated segment of the audience. That is a conversion leak before it is an SEO problem.

It is now a link, and the page exists in both languages.

---

## What was built

| Path | File |
|---|---|
| `/stop-nail-biting-plan` | `app/routes/stop-nail-biting-plan.jsx` |
| `/fr-ca/stop-nail-biting-plan` | `app/routes/fr-ca.stop-nail-biting-plan.jsx` |
| Shared view | `app/components/StopNailBitingPlan.jsx` |
| All copy, EN + FR | `app/data/stop-nail-biting-plan.js` |
| `howToJsonLd()` | `app/lib/seo.js` — new builder |
| Regression check | `scripts/verify-stop-nail-biting-plan.cjs` |

**A first-class page, not a blog post.** Blog URLs signal "article"; this is a protocol people are meant to follow.

**EN and FR shipped together.** The nail-concern pages are the cautionary tale — shipping EN-only created an `hreflang` workaround that is still in place months later. The French is written in French, not translated: it targets `vernis amer` and `stop ongles rongés`, which are what people type, rather than the more correct `vernis anti-ongles rongés`, which nobody searches.

### Page structure

Roughly 2,100 words EN / 2,250 FR, all server-rendered. For scale, the existing 8 blog posts average 390 words.

1. Direct 3-sentence answer, before any preamble (the AEO rule — this is the quotable block)
2. Why willpower alone usually fails
3. The 33-day protocol — 7 steps, mirrored exactly by the `HowTo` JSON-LD
4. Week by week: week 1, weeks 2–3 (the quit point), week 4+
5. What to do when you slip — do **not** restart the count
6. Repairing the damage while you go → Scientifique K+, Nailactan, Cuticle Cream, Mavaderma
7. For parents: age-3 floor stated plainly, thumb-sucking variant
8. Seven FAQs, bilingual

### Schema

`HowTo` + `FAQPage` + `BreadcrumbList`, in both languages.

**`HowTo` is the point.** A dated multi-step protocol is exactly what the type is for, and almost nobody in this category emits it — one of the few structured-data slots that is not already contested. The steps array is the *same array* the page renders, so the schema cannot drift from the visible content.

### Internal linking

- **Mavala Stop PDP → plan.** The promise sentence is linkified in place (EN); the FR PDP gets the link appended, because `how_to_use_fr` never carried the sentence. Matched by phrase and scoped to `mavala-stop` / `mavala-stop-pen` — if the source copy is ever reworded the paragraph still renders, it just stops linking.
- **`/nail-concern/bitten-nail` → plan.** A callout block, EN only.
- **Plan → PDPs.** Descriptive anchors only (`a water-based nail hardener`), never "shop now".
- **Sitemap.** `/sitemap/custom.xml` goes 80 → 82 URLs with reciprocal `hreflang`.
- **`/llms.txt`.** New `## Guides` section plus two problem→product rows.
- **`FR_ROUTE_PATTERNS`** updated in both `LanguageToggle.jsx` and `LanguageBanner.jsx`, so the language toggle does not dump French users on the homepage.

---

## Cannibalisation guardrail

Three pages now sit on adjacent intent. The assignment, which must not drift:

| Page | Owns |
|---|---|
| `/products/mavala-stop` | Commercial and transactional — `nail biting deterrent for kids`, `bitter nail polish` |
| `/nail-concern/bitten-nail` | Diagnosis and definition — `onychophagia`, why nails get bitten |
| `/stop-nail-biting-plan` | **Protocol and process** — `how to stop nail biting`, `stop biting nails in 30 days` |

The FAQs on the plan page are deliberately *protocol* questions ("do I restart the 33 days?"). Product questions belong on the PDP; "what is onychophagia" belongs on the concern page.

---

## Verification

```
node scripts/verify-stop-nail-biting-plan.cjs
```

All checks pass. It asserts the things that fail *silently* in this repo:

- every product handle referenced actually resolves (the July bug class — three separate failures, no errors)
- `HowTo` / `FAQPage` / hreflang well-formed in both languages, hreflang pointing at real routes
- titles and meta descriptions inside the SERP truncation window — **the French title and description both overflowed on the first pass** (74 and 169 chars) and were rewritten; French runs 15–20% longer than English for the same meaning
- the custom sitemap still parses, declares `xmlns:xhtml` exactly once, and has no duplicate `<loc>`
- the PDP promise phrase still matches the source copy, so the link does not silently stop rendering

Separately confirmed by server-rendering both pages: exactly one `<h1>`, 8 `<h2>`s, and **all seven FAQ answers present in the SSR HTML** — the accordion uses CSS `hidden` rather than unmounting closed panels, so the whole page is crawlable.

Full `npm run build` was **not** run — `node_modules` is a Windows install. Parse-checked with sucrase instead. Build locally before deploying.

---

## What to do next

1. **Build and deploy.** `npm run build` locally, then deploy to Oxygen.
2. **Verify live with a cache-buster** — `https://mavala.ca/stop-nail-biting-plan?cb=1`. The CDN serves stale HTML at bare URLs.
3. **Rich Results Test** on both URLs. Expect `HowTo`, `FAQPage`, `BreadcrumbList`. Warnings fine, errors not.
4. **Request indexing in GSC** for both URLs, plus a recrawl of `/products/mavala-stop` and `/nail-concern/bitten-nail` so the new internal links are picked up.
5. **Do not resubmit the custom sitemap** unless GSC shows an error — it is healthy.

### The measure

From `GSC-CHECKLIST.md`, the baseline is **zero non-branded queries** in the top 8. The filter that matters: Performance → Queries → *Doesn't contain* → `mavala`.

Success for this page is `stop nail biting` or `how to stop nail biting` appearing in GSC **at all**. One is infinite improvement over none. Read at 30 days for indexation, 90 days for anything real.

---

## Still open

- **Phase 2** — the three nail-biting posts. They link into this page, so it had to exist first.
- **`/nail-concern/$slug` is still EN-only** (Phase 4b). The FR plan page deliberately does not link to it.
- **23 of 28 curated `metaDescription`s exceed 155 chars** and are truncated by `stripHtml()`. Not a bug — they front-load the keyword by design — but the tail is decorative, so do not put anything load-bearing there.

### Resolved since this doc was written (2026-08-06)

- ~~**Gotcha #1: Shopify SEO fields outrank `bestseller-seo.js`.**~~ Fixed — see [`SEO-PRECEDENCE-AND-BLOG-LINKS.md`](SEO-PRECEDENCE-AND-BLOG-LINKS.md).
- ~~**The existing 8 blog posts link to no hero product.**~~ Retrofitted, EN + FR — same doc.
