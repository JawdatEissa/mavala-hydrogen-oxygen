# SEO / AEO launch runbook

**Companion to:** [SEO-KEYWORD-ALIGNMENT.md](SEO-KEYWORD-ALIGNMENT.md)
**Written:** 2026-07-24

What to do, in order, to get the Priority 1–3 work live and measurable. Nothing below has been done for you — all of it needs a human with credentials.

---

## Before you deploy — 3 blockers

### 1. Run the build locally

```bash
cd mavala-hydrogen-oxygen
npm run build
```

I could not run this. `node_modules` in the shared workspace was installed on Windows, so the Linux sandbox cannot execute the toolchain. All 9 touched files parse cleanly under a JSX-aware parser, and every data structure was executed against real functions — but **a passing parse is not a passing build.** Do not skip this.

### 2. Decide the Shopify SEO field precedence

This is the one that will silently undo the work. In `app/routes/products.$handle.jsx`:

```js
const title = product.seo?.title?.trim() || bseo?.titleTag || seoTitleTemplate(product.title);
```

Shopify's admin SEO fields **beat** `bestseller-seo.js`. They are blank today, which is the only reason any of this renders. It now affects **27 products**.

Pick one:

- **(a) Flip the precedence** so the repo wins. One-line change, makes the repo the single source of truth. Right answer if nobody edits SEO in the Shopify admin.
- **(b) Leave it and document the rule** — "never fill SEO title/description in Shopify for these 27 handles." Right answer if merchandising needs the override, but it *will* be forgotten eventually.

I did not change this unilaterally because it alters behaviour your team may be relying on.

### 3. Spot-check three pages after deploy

Fetch with a cache-busting query string (`?cb=1`), because the CDN will serve you a stale copy otherwise — see the caching issue below.

| URL | Expect to see |
|---|---|
| `/products/mavala-stop?cb=1` | Title starts `Nail Biting Deterrent for Kids & Adults` |
| `/products/cuticle-remover?cb=1` | Title `MAVALA Cuticle Remover — Softens Overgrown Cuticles \| Canada`, FAQ accordion present |
| `/nail-concern/soft-nail?cb=1` | Title `Nail Hardener for Soft, Bending Nails \| Mavala Canada`, not `SOFT NAIL?` |

---

## Investigate the CDN caching problem — possibly urgent

When I fetched `https://mavala.ca/products/mavala-stop` with no query string, I got a **months-old render**: old `og:site_name`, no GTM container, no `og:locale`, free-shipping threshold `$75` instead of `$74.99`. Adding `?cb=…` returned the current page immediately.

That means some layer is serving a very old cached HTML copy at the bare canonical URL — the exact URL Googlebot and every AI crawler requests.

**If Googlebot is being served that stale copy, none of this work will be seen, no matter how correct it is.** Check before you spend time on anything else below:

1. Google Search Console → URL Inspection → `https://mavala.ca/products/mavala-stop` → **View crawled page**. Compare the HTML to what you see live.
2. Review `Cache-Control` / `s-maxage` on PDP responses in the Oxygen config.
3. If the cache is stale, purge it after deploying.

This is listed above the sitemap work deliberately. A sitemap resubmission is pointless if the crawler gets a stale document.

---

## After deploy — search console

### Sitemap: no action needed

`/sitemap.xml` already indexes the Shopify sitemaps plus `/sitemap/custom.xml`, and the custom sitemap already emits all 19 `/nail-concern/` paths. I verified this. **You do not need to submit a new sitemap** — if `sitemap.xml` is already submitted in GSC, Google will re-crawl it on its own schedule.

Only resubmit if GSC shows the sitemap as errored or last-read more than a couple of weeks ago.

### Request indexing on the pages that changed most

GSC → URL Inspection → **Request Indexing**. There is a rough daily quota, so do them in this order over a few days:

**Day 1 — biggest change, biggest volume**

1. `/products/mavala-stop`
2. `/products/nail-white-crayon`
3. `/products/mavala-scientifique-k`
4. `/color`  ← retitled, 29 orders of branded demand
5. `/nail-care`  ← retitled

**Day 2 — pages that had no SEO at all before**

6. `/products/cuticle-remover`
7. `/products/cuticle-cream`
8. `/products/thinner-for-nail-polish`
9. `/products/french-manicure-kit`
10. `/products/nailactan-1`  ← retitled away from "cuticle cream"

**Day 3 — concern pages carrying the research generics**

11. `/nail-concern/soft-nail`
12. `/nail-concern/damaged-brittle-nail`
13. `/nail-concern/splitting-breaking-nail`
14. `/nail-concern/bitten-nail`
15. `/nail-concern/overgrown-cuticles`

### Validate the structured data

Two products carry new schema fields (`alternateName` as an array, `schemaDescription`), and 19 concern pages emit FAQPage for the first time. Run each through:

- **Rich Results Test** — https://search.google.com/test/rich-results
- **Schema Markup Validator** — https://validator.schema.org

Check at minimum: `/products/mavala-stop`, `/products/cuticle-remover`, `/nail-concern/soft-nail`.

Watch for: FAQPage rich results are no longer shown for most commercial sites in Google's SERP, but the markup is still read by AI Overviews and assistants. Valid-with-warnings is fine; errors are not.

### Confirm llms.txt

Fetch `https://mavala.ca/llms.txt` after deploy. It should be ~8 KB and list 11 hero products. Before this work it listed 5, because three handles were wrong and being silently dropped.

---

## Google Ads — what to change

Everything below is your call, not mine; I have no access to the account and these are inferences from the Amazon data in the file.

### Landing pages — do this first

The keyword file's read-me says to point nail-biting terms at the Mavala Stop page and lash terms at Double Lash. That is right, but now incomplete. Suggested mapping:

| Ad group | Landing page |
|---|---|
| MAVALA STOP (nail biting / thumb sucking) | `/products/mavala-stop` |
| Brand — MAVALA | `/` |
| `mavala nail polish`, `mavala nail` | `/color` |
| `mavala nail care` | `/nail-care` |
| Pencil cluster | `/products/nail-white-crayon` |
| `cuticle remover` | `/products/cuticle-remover` |
| `nail polish thinner` | `/products/thinner-for-nail-polish` |
| `french manicure kit` | `/products/french-manicure-kit` |
| **`nail hardener`, `nail strengthener`, `nail repair for damaged nails`** | **`/nail-concern/soft-nail`, `/nail-concern/splitting-breaking-nail`, `/nail-concern/damaged-brittle-nail`** |

That last row is the substantive change. Those three terms run at 57.4%, 31.3% and 33.6% ACOS on Amazon — well above your 26.5% benchmark. They are research queries. Sending them to a page that explains the problem before recommending a product should convert better than a PDP; the concern pages now have the SEO and schema to support that.

### Impression share check at one week

The file sets a flat $0.50 max CPC deliberately, and warns that competitive generics may not serve at that bid. After a week, check impression share on `nail hardener` and `nail strengthener`. If a Priority 1 term shows zero impressions with a *below-bid* diagnostic, raise **that term individually** — do not lift the cap across the board.

### Negatives

Load all 62 from the `Negatives` sheet before you turn the campaign on, not after. The "zero orders" half of that list represents ~$500 of Amazon spend that produced nothing.

**One thing to confirm first:** `nail fungus` and `fungus` are on the negative list, but you sell Mava-Med for onychomycosis and there is now an indexable `/nail-concern/nail-fungus` page. Blocking the term in paid while ranking for it organically is a coherent strategy — free traffic, no wasted spend — but make sure that is a decision rather than an accident.

---

## What to measure, and when

Organic SEO changes do not show up quickly. Set expectations accordingly.

| When | What to look at |
|---|---|
| **Days 1–3** | Deploy verified, cache issue resolved, structured data validating, `llms.txt` correct |
| **Weeks 1–2** | GSC → Performance → filter by page. Impressions on the retitled pages should move before clicks do. Ads impression share reviewed at day 7 |
| **Weeks 4–6** | Position changes on the target queries. This is the earliest a title/description rewrite realistically shows |
| **Weeks 8–12** | Whether the concern pages are capturing the research generics, and whether PDP conversion improved once research traffic moved off them |

Useful GSC queries to watch, grouped by the work that targeted them:

- **Nail-biting cluster:** nail biting deterrent, nail biting deterrent for kids, thumb sucking prevention, bitter nail polish
- **Pencil cluster:** white nail pencil, nail whitening pencil, white pencil for nails
- **Branded category:** mavala nail polish, mavala nail care, mavala nail hardener
- **New pages:** cuticle remover, nail polish thinner, french manicure kit
- **AEO proxy:** track branded impressions on `mavala stop` — assistant citations tend to show up as branded search lift rather than as direct referrals

### Answer-engine spot checks

There is no analytics for this yet, so check it by hand every few weeks. Ask ChatGPT, Perplexity and Google AI Overviews things like:

- "how do I stop my daughter biting her nails"
- "what's the best nail biting deterrent"
- "is there a lash serum without prostaglandins"
- "how do I get a french manicure without polish"

You are looking for MAVALA to be named and mavala.ca to be cited. That is what `llms.txt`, the FAQPage schema and the `schemaDescription` fields were built for.

---

## Content work worth doing next, ranked

1. **The 33-day nail biting plan page.** Already referenced in product copy and previously promised in `llms.txt`, but does not exist. Natural destination for `stop nail biting` (18 orders), `nail biting deterrent`, `anti nail biting`, `bitter nail polish` — all how-to queries with nowhere to land. Highest value item on this list.
2. **French concern pages.** `/nail-concern/$slug` is English-only; the route currently sets `frUrl === enUrl` to avoid pointing hreflang at a 404. `vernis anti ronge ongle` converts at 16 orders, so French research intent is real and unserved.
3. **The pencil cluster deserves its own content.** 112 orders at 3.6–14.7% ACOS is the second-largest cluster you have and it is currently served by one PDP. A "french manicure without polish" guide would capture the research half.
4. **Clean up the dead `metaDescription` tails.** Everything past ~155 characters is discarded on all 27 entries — the trailing "Free shipping over $74.99" has never once been served.
5. **Pull a longer Amazon window.** The file's own caveat: 7 weeks, and the source returned exactly 16,384 rows (2^14), which suggests truncation. A longer pull would firm up the 1–2 order terms and probably surface long-tail that is missing entirely.
