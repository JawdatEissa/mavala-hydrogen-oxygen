# The 33-day plan page — Phase 1 shipped

**Date:** 2026-08-06
**Plan:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) Phase 1
**Status:** Deployed, then **moved under `/blog/`** — see [The move](#the-move-2026-08-06).

| | URL |
|---|---|
| **English** | `/blog/stop-nail-biting-plan` |
| **French** | `/fr-ca/blog/stop-nail-biting-plan` |
| Old URLs | `/stop-nail-biting-plan` and `/fr-ca/stop-nail-biting-plan` — **301 to the above** |

---

## The move (2026-08-06)

The page originally shipped at `/stop-nail-biting-plan`, on the reasoning in the content plan that a protocol is a tool rather than an article. In practice people looked for it under `/blog/` — including the person who commissioned it — and a guide nobody can find is worth nothing. It now lives under `/blog/` and appears on the blog index.

**What the move required, beyond changing the path:**

| Concern | Handling |
|---|---|
| The old URL was **live and crawlable** | Both old paths stay as routes returning **301** (not 302 — permanent, so signals transfer and the old URL leaves the index). Query strings are preserved so `utm_*` and `?cb=1` survive. **Do not delete those two route files.** |
| Route collision with `/blog/:handle` | `/blog/stop-nail-biting-plan` is a static path, so React Router ranks it above the dynamic route. Verified against the generated route config, not assumed. |
| Keeping `HowTo` + `FAQPage` | The guide keeps its own route. The generic blog renderer only emits `BlogPosting` + `BreadcrumbList`, and the numbered protocol and FAQ accordion are not expressible as the scraped paragraph/heading/image blocks it understands. |
| Appearing on `/blog` | A metadata-only entry in `blogs.json` (empty `content_blocks`), inserted first so it becomes the featured "Latest" card. Nothing renders those empty blocks, because the static route shadows the dynamic one — so there is no duplicated prose to drift. |
| Reading time | `getReadingTime()` counted blocks, which would have reported **"1 min"** for a 1,900-word article. It now honours an explicit `metadata.reading_time_minutes`, which guide entries declare. |
| Breadcrumbs | Now `Home → Blog → …` in both languages. A breadcrumb trail that disagrees with the URL gets ignored. |
| Schema | Added `BlogPosting` alongside `HowTo` and `FAQPage`, so it carries the same date and author signals as every other post. |
| Sitemap | The manual entries were **removed** — `blogs.json` now generates the URL through the blog loop. Keeping both would have produced a duplicate `<loc>`. The legacy URLs are deliberately absent: redirects never belong in a sitemap. |
| French index card | `blog-translations.js` gained the FR title, excerpt and date, plus `GUIDE` and `NAIL BITING` tag translations. There is no `blog-content-fr` file, because the French body renders from its own route. |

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

## Images

| Slot | File | Used by |
|---|---|---|
| **Cover** | `mavala-stop-33-day-plan.jpg` | `/blog` index card, the article hero, `og:image`, `BlogPosting.image` |
| In-article, protocol | `applying-mavala-stop-in-mirror.jpg` | Sits with the 33-day protocol — it shows the application |
| In-article, repair | `mavala-stop-and-cuticle-care.jpg` | Sits with the repair section — the second product in frame is a cuticle care pen |

All live in `public/images/blog/stop-nail-biting-plan/`.

### Swapping the cover

One line — `PLAN_META.image` in `app/data/stop-nail-biting-plan.js`. Drop the new file into `public/images/blog/stop-nail-biting-plan/`, point that constant at it, and update `coverAlt` in both languages in `StopNailBitingPlan.jsx`. The index card, hero, OG card and schema all read the same constant.

> ⚠️ **The white pen in the repair shot is MAVAPEN cuticle oil, not the Mavala Stop Pen.** They are different products and the Stop Pen is referenced elsewhere on the page. Do not relabel it — there is an assertion guarding this.

### Why the card was broken on the first deploy

`scripts/trim-oxygen-client-assets.mjs` prunes `dist/client` after the build. Its blog keep-list was built from `featured_image_local.filename` and `content_blocks[].local_file.filename` — and a guide entry has neither, because the page renders from a data module. **The cover was deleted from the build.** Nothing errored; `/blog` just rendered alt text where the image should be.

It now keeps every file in `public/images/blog/<slug>/` for each slug in `blogs.json`. Blog folders hold a handful of images, so keeping them whole costs nothing and removes the whole class of failure for future guides.

### A related bug worth knowing

This project is on **React 18**, which does not recognise the camelCase `fetchPriority` prop — it warns and drops the attribute, so the priority hint never reaches the browser. The guide uses lowercase `fetchpriority`, which actually renders.

**Three older call sites still use the camelCase form and are silently no-ops:** `app/routes/nail-concern.$slug.jsx:153`, and two in `app/routes/nail-diagnosis.jsx`. Left alone because they are outside this change, but they are LCP hints that currently do nothing.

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
2. **Confirm the redirects return 301, not 404 or 302.** This is the one thing that must be right:
   ```
   curl -sI https://mavala.ca/stop-nail-biting-plan        | head -3
   curl -sI https://mavala.ca/fr-ca/stop-nail-biting-plan  | head -3
   ```
   Expect `301` and a `location:` header pointing at the `/blog/` URL.
3. **Verify the new URLs with a cache-buster** — `https://mavala.ca/blog/stop-nail-biting-plan?cb=1`. The CDN serves stale HTML at bare URLs.
4. **Check `/blog`** — the guide should be the featured "Latest" card, with a 10 min read time. Same on `/fr-ca/blog`, in French.
5. **Rich Results Test** on both new URLs. Expect `HowTo`, `FAQPage`, `BreadcrumbList`, `BlogPosting`. Warnings fine, errors not.
6. **In GSC**, request indexing for the two new URLs, and a recrawl of `/products/mavala-stop`, `/nail-concern/bitten-nail` and `/blog/breaking-up-with-synthetic-nails` so the updated internal links are discovered. Google will drop the old URLs on its own once it sees the 301s — no action needed there.
7. **Do not resubmit the custom sitemap** unless GSC shows an error — it is healthy.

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
