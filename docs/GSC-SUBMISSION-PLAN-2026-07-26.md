# Which pages to submit to Google Search Console

**Date:** 2026-07-26
**For:** the deploy that follows today's two SEO passes
**Supersedes for this deploy:** the Step 3 list in [`GSC-CHECKLIST.md`](GSC-CHECKLIST.md) (that list was for the 24 July deploy)

---

> ## ⚠️ Read this first — an earlier instruction in this doc has been reversed
>
> This plan originally said **"do not resubmit the sitemap."** That was correct when written and is **now wrong.**
>
> Both product sitemaps were serving invalid XML and Google had discovered **zero** product URLs from them. Root cause found and fixed the same day — see [`SITEMAP-PRODUCTS-PARSING-FIX.md`](SITEMAP-PRODUCTS-PARSING-FIX.md).
>
> **Resubmit `sitemap/products/1.xml` and `sitemap/products/2.xml` after deploying, before working through the URL list below.** Details in [Step 0](#step-0--resubmit-the-product-sitemaps-first).

---

## The short answer

**Step 0, then 23 URLs over three days.** Google's "Request Indexing" quota is roughly 10–12 URLs per property per day, and it resets daily. Trying to do all 23 in one sitting means the last ones silently fail.

**The custom sitemap does not need resubmitting.** `/sitemap/custom.xml` is healthy — verified at exactly 80 URLs, matching what GSC reports. Only the two product sitemaps were broken.

---

## Step 0 — resubmit the product sitemaps first

Do this before any URL submissions. A working sitemap does the heavy lifting for the whole catalogue; manual submission only covers the ~23 pages you can afford to queue.

1. **Verify the fix is live.** Open `https://mavala.ca/sitemap/products/1.xml?cb=1` in a browser — Chrome and Firefox both parse XML natively, so a malformed document shows an explicit error. Line 2 should contain `xmlns:xhtml` exactly **once**.
2. **GSC → Sitemaps**, resubmit:
   ```
   sitemap/products/1.xml
   sitemap/products/2.xml
   ```
3. **Check back in 2–3 days.** "Discovered URLs" must move from **0** to the real product count. **That number is the confirmation, not the status** — the other sitemaps read "Success" for weeks while these two sat at zero.

---

## First, the thing that decides everything else

Before submitting anything, check whether Google can even see the new markup. **If the CDN is serving stale HTML, every request-indexing call you make will re-index the old page** and you will have burned three days of quota confirming that nothing changed.

1. GSC → paste `https://mavala.ca/products/mava-med` into **Inspect any URL**
2. Click **TEST LIVE URL** (not "View crawled page" — you want what Google fetches *right now*)
3. Click **VIEW TESTED PAGE** → **HTML** tab
4. Ctrl+F for `Nail fungus treatment`

- **Found** → good, proceed.
- **Not found** → the CDN is serving cached HTML. Stop. Submitting is pointless until that clears. This is the known stale-cache issue in the runbook — check Oxygen `Cache-Control` on PDPs before going further.

---

## Day 1 — the pages that changed most, and the one that never existed

| # | URL | Why it is first |
|---|---|---|
| 1 | `https://mavala.ca/products/mava-med` | **Highest priority on the whole list.** Went from no SEO config at all to a full entry: new title, meta, schemaDescription, 10 alternateNames, and a brand-new FAQ block. It has never been crawled with proper markup, so Google has no reason to revisit it on its own. |
| 2 | `https://mavala.ca/nail-concern/nail-fungus` | Title and meta rewritten from deliberately-conservative to actively targeting `how to treat toenail fungus early`. Pairs with #1 — submit them together so Google sees the cluster. |
| 3 | `https://mavala.ca/products/double-lash` | Extensions and oil-free claims added, schema rewritten, 3 new FAQs. Your most efficient product (3.1% ACOS). |
| 4 | `https://mavala.ca/products/mavala-stop` | 3 new FAQs (19 total), onychophagia framing, invisible/no-fumes properties. Highest order volume in the account and worst CTR gap (2.1% on 581 impressions). |
| 5 | `https://mavala.ca/products/mavala-stop-pen` | New FAQ block — previously emitted no FAQPage schema at all. |
| 6 | `https://mavala.ca/products/double-brow` | New schemaDescription, alternateNames, 2 new FAQs, meta rewritten to lead with `without hormones`. |
| 7 | `https://mavala.ca/products/mavaderma` | New FAQ block + new schema + meta now leads with `nail growth stimulator oil`. |
| 8 | `https://mavala.ca/products/mava-strong` | New schema, new alternateNames, meta rewritten. |
| 9 | `https://mavala.ca/products/mava-flex-1` | Same. Note the handle — it is `mava-flex-1`, not `mava-flex`. |
| 10 | `https://mavala.ca/products/nailactan-1` | Expanded alternateNames and FAQ; pairs with the Cuticle Cream cluster. |

> **Do NOT submit `/llms.txt`.** An earlier version of this plan listed it here — that was wrong.
>
> `/llms.txt` is a plain text file for AI assistants (ChatGPT, Claude, Perplexity), not a rankable page. Google does not index `.txt` files, "URL is unknown to Google" is the correct state for it, and Request Indexing will usually just return *"Oops! Something went wrong"* on non-HTML files. It wastes a slot.
>
> What matters for that file is that **AI crawlers** can reach it, and they can — `robots.txt` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot and others, and nothing disallows `/llms.txt`. Nothing to fix.
>
> Same logic applies to `robots.txt` itself: never submit it.

---

## Day 2 — new FAQ blocks and rewritten meta

These six PDPs previously rendered **no FAQ accordion and emitted no FAQPage JSON-LD whatsoever.** They now do. That is the single biggest structured-data change in this deploy.

| # | URL | Why |
|---|---|---|
| 11 | `https://mavala.ca/products/mava-white` | New FAQ block + routes yellowed-nail intent correctly |
| 12 | `https://mavala.ca/products/gel-finish-top-coat` | New FAQ block, schema, meta leads with `gel effect top coat with no UV lamp` |
| 13 | `https://mavala.ca/products/mavadry` | New FAQ block + **factual correction** (was described as a spray; it is a brush-on) |
| 14 | `https://mavala.ca/products/mavala-002-protective-base-coat` | New FAQ block, schema, meta leads with `non-yellowing base coat` |
| 15 | `https://mavala.ca/products/mavala-scientifique-k` | 2 new FAQs incl. post-acrylic repair; expanded alternateNames |
| 16 | `https://mavala.ca/products/cuticle-cream` | New FAQ on torn cuticles; expanded alternateNames |
| 17 | `https://mavala.ca/products/colorfix` | New alternateNames, meta rewritten |
| 18 | `https://mavala.ca/products/ridge-filler` | New alternateNames, meta leads with `base coat for ridged nails` |
| 19 | `https://mavala.ca/products/hydra-base-coat` | New alternateNames — now owns `moisturizing base coat` |

---

## Day 3 — concern pages

Eleven of the nineteen concern pages had meta and `primaryTerms` rewritten. These four are the ones where the change is substantial enough to be worth a slot; the rest will be picked up by ordinary recrawl.

| # | URL | Why |
|---|---|---|
| 20 | `https://mavala.ca/nail-concern/bitten-nail` | Title now leads with `How to Stop Nail Biting (Onychophagia)` — largest informational cluster you have |
| 21 | `https://mavala.ca/nail-concern/damaged-brittle-nail` | Now targets `how to fix damaged nails after acrylics` |
| 22 | `https://mavala.ca/nail-concern/slow-growing-nail` | Now targets `how to make nails grow faster` |
| 23 | `https://mavala.ca/nail-concern/overgrown-cuticles` | Now targets `how to push back cuticles safely` |

**Skip these** — changed, but not enough to spend quota on: `soft-nail`, `splitting-breaking-nail`, `dry-nail`, `thick-inflexible-nail`, `lightly-ridged-nail`, `yellow-stained-dull-nail`, `nail-with-longitudinal-grooves`.

---

## What about the French pages?

**Do not submit them individually.** There are ~30 affected `/fr-ca/` URLs and you would burn three more days of quota on pages that Google will find anyway.

Here is why they do not need it: French PDPs are the *same* URL structure served under `/fr-ca/`, they are declared as `hreflang` alternates in the sitemap, and every FAQ you added today has complete FR fields — so when Google recrawls the English page it discovers the French one through the alternate link. Submitting the EN page effectively queues both.

**One exception worth a single slot on Day 3 if you have room:**

```
https://mavala.ca/fr-ca/products/mavala-stop
```

`vernis anti ronge ongle` converts on the paid side and this page has the most French FAQ content on the site (19 bilingual entries). Worth confirming it is indexed with the new markup.

> ⚠️ **Known gap, not fixable by submission:** `/nail-concern/$slug` has no French route at all — all 19 pages are English-only, and `hreflang` self-references to avoid 404s. No amount of GSC submission fixes that; it needs the route built. Scoped as Phase 4b in [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md).

---

## Structured data validation — do this the same day

Request Indexing tells Google to *look*. The Rich Results Test tells you whether what it finds is **valid**. If your JSON-LD has an error, indexing it faster just means being wrong faster.

Open https://search.google.com/test/rich-results and test these four:

```
https://mavala.ca/products/mava-med          → expect Product, BreadcrumbList, FAQPage
https://mavala.ca/products/double-lash       → expect Product, BreadcrumbList, FAQPage
https://mavala.ca/products/mavadry           → expect Product, BreadcrumbList, FAQPage  ← new FAQPage, most likely to surprise
https://mavala.ca/nail-concern/nail-fungus   → expect BreadcrumbList, FAQPage
```

Warnings are fine and normal (Google warns about optional fields like `aggregateRating`). **Errors are not** — send me the exact error text if any appear.

The one to watch is **Mavadry**, because it is a brand-new FAQPage on a page that never had one. If the accordion renders but the schema does not appear in the test, that is a route-level issue, not a data issue.

---

## Do NOT do these

| | Why |
|---|---|
| **Resubmit `/sitemap/custom.xml`** | Healthy — verified at 80 URLs, matching GSC exactly. *(The two **product** sitemaps are the exception; see [Step 0](#step-0--resubmit-the-product-sitemaps-first).)* |
| **Submit all 19 concern pages** | Eight of them barely changed. You will exhaust quota on pages with nothing new to say. |
| **Submit the 8 existing blog posts** | Unchanged today. |
| **Use the URL Removals tool** | Nothing here needs removing. It is a destructive tool and easy to misfire. |
| **Request indexing twice for the same URL** | It does not speed anything up and it wastes a slot. One request per URL, then wait. |
| **Submit `/llms.txt` or `/robots.txt`** | Neither is a rankable page. Google does not index `.txt` files and Request Indexing usually errors on them. |
| **Panic at "Oops! Something went wrong"** | Google's error, not yours. Usually rate limiting or a non-HTML URL. Wait and retry tomorrow. |
| **Check daily and conclude it failed** | Realistically 3–14 days to recrawl, 4–12 weeks for ranking movement. |

---

## When to look, and at what

| When | Where | What you are looking for |
|---|---|---|
| **Day 3–5** | URL Inspection on the Day 1 URLs | Status "URL is on Google", and the new title visible in the crawled HTML |
| **Week 2** | Performance → 28 days → **Pages** | Impressions appearing on `/products/mava-med` — it starts from near zero, so any movement is signal |
| **Week 4** | Enhancements → **FAQ** (if present) | Valid FAQ items rising. You went from 15 to 21 pages emitting FAQPage schema |
| **Week 6–8** | Performance → Queries → filter **Doesn't contain `mavala`** | Non-branded queries appearing **at all** |
| **Week 8–12** | Same filter | Whether they are converting to clicks |

**The one filter that matters.** Performance → Queries → filter icon → *Queries* → *Doesn't contain* → `mavala`.

Today that view is essentially empty — all eight of your top queries are branded. That is the actual problem this entire body of work exists to solve. Clicks and average position are noise until that view has entries in it.

---

## Realistic expectations

Two of these pages should move first, and for different reasons:

- **`/products/mava-med`** — it is starting from nothing. There is no ranking to defend and no cannibalisation to unwind. If the fungal cluster works at all, this is where it shows up soonest.
- **`/products/mavala-stop`** — this is the CTR play, not a ranking play. 581 impressions at 2.1% CTR means you are already on the page and being skipped. Better titles and richer snippets move CTR faster than they move position, so watch the CTR column, not the position column.

Everything else is a slower compounding play, and the concern pages in particular will take the longest because they are competing for informational queries against content sites with far more history.
