# SEO / AEO alignment against the Amazon CA keyword data — Priorities 1–3

**Date:** 2026-07-24
**Final state: 61 / 64 keywords land on their intended page — 97% of the order volume in the file.**
**Source:** `MAVALA_Google_Ads_Keywords.xlsx` — Amazon Sponsored Products search term report, Canada, 1 Jun – 21 Jul 2026. Benchmark: $18,012 spend / $67,949 sales / 2,561 orders / 26.5% ACOS.
**Scope:** Priority 1 only (39 keywords: `Brand - MAVALA` and `MAVALA STOP` ad groups). Priority 2 and 3 are listed as a backlog at the end.

---

## Why this pass was needed

The keyword file's own read-me states the finding: *the engine of the account is not the nail category generally, it is the nail-biting / thumb-sucking problem space.* The site was already well optimised for the **brand**, but not for the **problem**.

Measured before any edits — how many Priority 1 keywords appeared as an exact phrase anywhere in the SEO source (`bestseller-seo.js`, `hero-product-faqs.js`, `llms.txt`, `product-knowledge.json`, the PDP route, the homepage, `home-bestsellers.server.js`):

| | Before | After |
|---|---|---|
| **Priority 1** | 12 / 39 | **33 / 39** |
| Priority 2 | 13 / 15 | 14 / 15 |
| Priority 3 | 10 / 10 | 10 / 10 |

The two highest-order terms in the entire account — `nail biting deterrent for kids` (114 orders) and `thumb sucking prevention kids` (104 orders) — appeared **nowhere on the site**. Neither did `mavala nail hardener`, the highest-click branded term (433 clicks / 66 orders).

---

## Bugs found and fixed

These were live defects, not optimisation opportunities.

### 1. `/llms.txt` was silently dropping three hero products

`app/routes/[llms.txt].jsx` verifies each hero handle against the Storefront API and drops any it cannot resolve — with no error. Three handles did not exist:

| Handle in code | Real handle |
|---|---|
| `mavala-scientifique` | `mavala-scientifique-1` |
| `nailactan-cream` | `nailactan-1` |
| `mava-flex-serum` | `mava-flex-1` |

Confirmed by fetching `https://mavala.ca/llms.txt` — the live file listed only 5 of 8 heroes. Fixed, and the list expanded to 11 verified products.

### 2. Two products were rendering with no FAQ accordion and no FAQPage schema

`hero-product-faqs.js` used the same three non-existent handles as keys. `nailactan-1` had already been patched separately, but `mavala-scientifique-1` and `mava-flex-1` were still getting nothing — the FAQ content existed in the file but the lookup never matched.

Fixed with an explicit alias map at the bottom of the file rather than a rename, so any other code still referencing the old keys keeps working. The alias only applies when the live handle has no block of its own, so it cannot shadow real data.

### 3. `metaDescription` past ~155 characters never renders

The PDP meta function runs `stripHtml(rawDesc, 155)`. Every `metaDescription` in `bestseller-seo.js` is 200–250 characters, so roughly the last third is discarded — including the trailing "Free shipping on orders $74.99 and above" on all 23 entries, which has never once been served.

Not changed, because it is house style and the truncation is graceful. But all new copy in this pass **front-loads the target keyword into the first 155 characters**, and each one was verified against the real `stripHtml` output. Worth cleaning up the dead tails in a later pass.

---

## Changes by file

### `app/data/bestseller-seo.js`

Seven products rewritten. Titles kept to 59–68 characters.

| Handle | New title | Target term (Amazon orders) |
|---|---|---|
| `mavala-stop` | Nail Biting Deterrent for Kids & Adults — MAVALA Stop \| Canada | nail biting deterrent for kids (114) |
| `mavala-stop-pen` | MAVALA Stop Pen — Anti Nail Biting Pen for Kids & Adults \| Canada | anti nail biting, stop thumb sucking for toddler |
| `mavala-scientifique-k` | MAVALA Nail Hardener — Scientifique K+ for Weak Nails \| Canada | mavala nail hardener (66) |
| `mavala-scientifique-1` | MAVALA Scientifique — The Original Nail Hardener Since 1959 \| Canada | mavala scientifique (5) |
| `nailactan-1` | MAVALA Cuticle Cream & Nail Cream — Nailactan 15ml \| Canada | mavala cuticle cream (9 @ **1.8% ACOS**) |
| `nail-white-crayon` | MAVALA White Crayon Pencil — White Nail Pencil \| Buy in Canada | mavala white crayon pencil (11 @ **1.4% ACOS**) + the P2 pencil cluster |
| `double-lash` | MAVALA Eyelash Serum — Double-Lash Lash Serum \| Buy in Canada | mavala lash serum (3.1% ACOS), mavala eyelash serum (8.0%) |

**Deliberate anti-cannibalisation call:** `mavala nail hardener` is assigned to Scientifique K+ only. The original Scientifique was re-pointed at `mavala scientifique` so the two pages do not compete for the same query.

Two new fields were added to the config, both consumed by the Product JSON-LD:

- **`schemaDescription`** — a self-contained factual paragraph describing what the product is and who it is for. Answer engines quote the schema `description`; previously that field carried Shopify merchandising copy, which does not use the words buyers search.
- **`alternateNames`** — the category labels people use instead of the brand name.

**French:** `mavala-stop` frTitle/frDescription rewritten around `vernis anti ronge ongle` (16 orders, 33.7% ACOS) — the previous copy used "vernis anti-ongles rongés", which is better French but is not what people type.

### `app/lib/seo.js` — `productJsonLd()`

- `description` now honours `seoOverrides.schemaDescription`, falling back to the Shopify description exactly as before.
- `alternateName` now emits an array (French name + descriptive aliases), de-duplicated. Emits a bare string when there is only one value, so nothing changes for the 16 products that have no `alternateNames`.

### `app/data/hero-product-faqs.js`

Twelve FAQs added, each phrased the way buyers actually search rather than paraphrased. These feed both the visible accordion and the FAQPage JSON-LD — the strongest single AEO lever on the site.

- **Mavala Stop** (10 → 16): best nail biting deterrent for kids; nail biting deterrent for adults; bitter nail polish vs medication; nail polish to stop thumb / finger sucking; thumb sucking for a toddler (with the under-3 caveat stated plainly); wearing polish over it.
- **Nail White Crayon** (6 → 8): how to apply a white nail pencil under your nail tips; white crayon pencil vs nail whitening pencil (routes yellowed-nail intent to Mava-White).
- **Nailactan** (5 → 6): cuticle cream or nail cream.
- **Double-Lash** (4 → 5): what makes a MAVALA lash serum different — the prostaglandin-free distinction, stated as a fact an LLM can cite.
- **Scientifique K+** (4 → 6): which hardener to choose; hardener vs strengthener.

All entries include EN and FR, so `faqJsonLd(qas, 'fr')` emits the full set on `/fr-ca/` too. Verified: 16 EN and 16 FR entities on the Mavala Stop PDP.

### `app/routes/[llms.txt].jsx`

- Hero list corrected and expanded from 8 (5 rendering) to 11, each with a factual, citable tagline instead of a four-word fragment.
- New **"Which MAVALA product solves which problem"** section — maps a described problem to the product, so an assistant can answer "my daughter bites her nails, what do I buy" without inferring.
- New **"Facts worth citing"** section — founding, Bitrex, the under-3 caveat, prostaglandin-free claim, shipping threshold, bilingual coverage.

File grew from ~2.4 KB to 7.9 KB. Loader verified end to end.

---

## A judgement call worth flagging

Six Priority 1 terms are still not present verbatim:

`mavala stop thumb sucking kids` · `bitter nail polish for kids thumb sucking` · `finger sucking prevention kids` · `mavala stop thumb sucking` · `nail bitter polish nail biting kids` · `anti thumb sucking for kids`

These are ungrammatical Amazon search strings. Forcing them word-for-word into page copy reads as keyword stuffing to both Google and answer engines, and risks more than the traffic is worth. All six are covered **semantically** — the concepts, the age guidance, and the product mapping are all on the page. The defensible ones were added to `alternateNames`, where a list of alternate labels is expected.

---

## Known fragility — please read

In `products.$handle.jsx` the meta precedence is:

```js
const title = product.seo?.title?.trim() || bseo?.titleTag || seoTitleTemplate(product.title);
```

**Shopify's SEO fields win over `bestseller-seo.js`.** These fields are currently blank on the affected products, which is the only reason any of this work renders. If someone fills in the SEO title or description in the Shopify admin for one of these seven products, that product's optimisation silently reverts with no error anywhere.

Two options, both fine — this was left as-is rather than changed unilaterally:

1. Leave the code alone and treat "do not fill Shopify SEO fields for bestsellers" as a documented rule.
2. Flip the precedence so `bseo` wins, making the repo the single source of truth.

---

## Verification performed

- All four modified files parse cleanly (`seo.js`, `[llms.txt].jsx`, `bestseller-seo.js`, `hero-product-faqs.js`).
- `productJsonLd()` executed against a mock Mavala Stop product: valid `Offer`, 18 `additionalProperty` entries, 6 `alternateName` values, correct `description`.
- `faqJsonLd()` returns 16 EN and 16 FR entities for Mavala Stop.
- FAQ alias fix confirmed: `mavala-scientifique-1` and `mava-flex-1` now resolve to 4 FAQs each (previously 0).
- `[llms.txt]` loader executed with a mocked storefront: 200, 7,910 bytes, all 11 heroes present.
- Every rewritten `metaDescription` checked through the real `stripHtml(desc, 155)` to confirm the target keyword survives truncation.
- Keyword coverage re-measured with the same script used for the baseline.

`npm run build` was **not** run — `node_modules` in this workspace was installed on Windows, so the Linux toolchain cannot execute it. Please run `npm run build` locally before deploying.

---

---
---

# Priority 2

**Coverage: 15 / 15 keywords land on their intended page.**

The P1 measurement counted a keyword as covered if it appeared anywhere in the SEO source. That was too generous — it could not tell the difference between a term being on the right page and being mentioned in passing somewhere else. P2 was measured with a stricter test: **does the keyword appear on the specific page it is meant to rank?** Every P2 term now passes it.

## A P1 mistake this pass corrected

Nailactan was given the title *"MAVALA Cuticle Cream & Nail Cream"* in P1, targeting `mavala cuticle cream` (9 orders @ 1.8% ACOS).

That was wrong. There is a **separate SKU literally named Cuticle Cream** at `/products/cuticle-cream` ($27.95), which had no SEO configuration at all. Two pages were about to compete for the same phrase, and the weaker-titled one was the product actually named after it.

Corrected:

| Page | Now targets |
|---|---|
| `cuticle-cream` | `mavala cuticle cream` — it treats the skin around the nail |
| `nailactan-1` | `nail repair for damaged nails` (16 orders), `nail repair` (6) — it treats the nail plate and matrix |

The Nailactan FAQ added in P1 was rewritten from *"Is Nailactan a MAVALA cuticle cream or a nail cream?"* (which claimed the term) to *"What is the difference between Nailactan and MAVALA Cuticle Cream?"* (which disambiguates and routes). The phrase still appears in that answer, deliberately — a disambiguating mention helps both pages; a competing title does not.

## Four products had no SEO configuration at all

`cuticle-cream`, `cuticle-remover`, `thinner-for-nail-polish` and `french-manicure-kit` were falling back to the generic `{Title} | MAVALA` pattern with raw Shopify copy as the meta description, no FAQ accordion, and no enriched Product schema. Verified live: `/products/cuticle-remover` was serving `<title>Cuticle Remover | MAVALA</title>`.

All four now have full entries — title, description, `schemaDescription`, `alternateNames`, `additionalProperties` — plus 4 FAQs each.

| Handle | New title | Target (orders / ACOS) |
|---|---|---|
| `cuticle-cream` | MAVALA Cuticle Cream — Softens Dry, Split Cuticles \| Canada | mavala cuticle cream (9 / **1.8%**) |
| `cuticle-remover` | MAVALA Cuticle Remover — Softens Overgrown Cuticles \| Canada | cuticle remover (12 / 24.4%) |
| `thinner-for-nail-polish` | MAVALA Nail Polish Thinner — Revives Thick Polish \| Canada | nail polish thinner (15 / **5.2%**) |
| `french-manicure-kit` | MAVALA French Manicure Kit — Nail Polish Kit & Guides \| Canada | french manicure kit (7 / 41%) |

`nail polish thinner` is worth calling out: 15 orders at 5.2% ACOS, one of the most efficient non-branded terms in the entire account, on a page that had never been touched.

## The pencil cluster

`white nail pencil` (42 orders) · `white nail pencil under your nail tips` (23) · `nail whitening pencil under nails` (23) · `nail pencil` (13) · `white pencil for nails` (11) — **112 orders at 3.6–14.7% ACOS**, the second-largest cluster in the account after nail biting.

P1 put the branded phrase in the title. P2 finished the job on `nail-white-crayon`: 8 `alternateNames`, 11 `additionalProperties`, and 8 FAQs including how to apply it under the nail tips and how it differs from a whitening *treatment*. The "Not a treatment" property deliberately routes yellowed-nail intent to Mava-White instead of overclaiming.

## Research-intent generics moved off PDPs

`nail hardener` (57.4% ACOS), `nail strengthener` (31.3%), `french manicure kit` (41%) all run well above the 26.5% Amazon benchmark. The keyword file's own caveat explains why: *"Google carries more research intent, so expect lower conversion rates and plan landing pages accordingly."* Someone searching "nail hardener" is diagnosing a problem, not picking a SKU.

You already had the right infrastructure — 19 `/nail-concern/$slug` pages with genuinely good written content and correct product links. They just had no SEO. The route was emitting:

```html
<title>SOFT NAIL? | Mavala Switzerland</title>
<meta description="{the full untruncated concern paragraph}">
```

No canonical, no Open Graph, no hreflang, no structured data of any kind.

**New file `app/data/nail-concern-seo.js`** — per-slug overrides for 8 concerns:

| Slug | Title | Target |
|---|---|---|
| `soft-nail` | Nail Hardener for Soft, Bending Nails | nail hardener (14 / 57.4%) |
| `splitting-breaking-nail` | Nail Strengthener for Splitting, Breaking Nails | nail strengthener (9 / 31.3%) |
| `damaged-brittle-nail` | Nail Repair for Damaged, Brittle Nails | nail repair for damaged nails (16 / 33.6%) |
| `overgrown-cuticles` | Overgrown Cuticles — How to Remove Them Safely | cuticle remover (research variant) |
| `bitten-nail` | How to Stop Biting Your Nails — What Works | P1 nail-biting research intent |
| `dry-nail`, `thin-nail`, `yellow-stained-dull-nail` | supporting pages | secondary |

**`app/routes/nail-concern.$slug.jsx` meta rewritten** to use `buildMeta()` like the rest of the site — canonical, Open Graph, Twitter, `og:locale` — plus `BreadcrumbList` and, most importantly, **`FAQPage` JSON-LD built from the concern/solution pair the page already contains**. The page states a problem and answers it; marking that up is what makes it quotable by AI Overviews and assistants, which is the entire reason this traffic was routed here.

The 11 unconfigured concerns still benefit: the fallback now title-cases the name and strips the trailing question mark (`SOFT NAIL?` → `Soft nail`), truncates the description to 155, and still emits both schema blocks. Verified on `white-or-white-spotted-nail`.

## Verification performed (P2)

- All 7 touched files parse via sucrase with JSX enabled, including the two large route files.
- New product entries render correctly through the real `stripHtml(desc, 155)`; every target keyword survives truncation. Titles 58–62 characters.
- Config audited for stray keys against the set `productJsonLd` actually consumes — **none found** (one was introduced and removed during this pass).
- Concern route `meta()` executed against real concern data for 4 slugs: correct titles, `BreadcrumbList` + `FAQPage` emitted, 23 tags each, fallback path confirmed working.
- Page-level coverage measured per keyword against its intended landing page: **15/15**.
- Cannibalisation fix confirmed: `nail repair for damaged nails` present on Nailactan and absent from Cuticle Cream.

`npm run build` still not run — `node_modules` here is a Windows install. Please build locally before deploying.

---
---

# Priority 3

**Coverage: 10 / 10. No new keyword work was required.**

Priority 3 is the *phrase-match* tier of terms Priority 1 and 2 already own — `mavala`, `mavala stop`, `nail biting deterrent`, `white nail pencil`, `nail hardener`, `mavala lash serum` and so on. Exact versus phrase is a Google Ads bidding distinction; it has no on-page equivalent. Every P3 term already landed on its intended page before this pass began.

So P3 was spent on two things the earlier passes had exposed instead.

## A measurement error in the P1 report, corrected

P1 and P2 were scored with different tests, and the P1 number was too generous. The P1 test asked *"does this keyword appear anywhere in the SEO source?"* — which counted a term as covered if it appeared on any page at all. Re-running P1 under the stricter per-page test used for P2 dropped it from a claimed 33/39 to an actual **29/39**.

Four of those newly-visible gaps were worth fixing, and were:

| Keyword | Orders | Problem | Fix |
|---|---|---|---|
| `mavala nail polish` | 29 | `/color` title read *"Mavala **Canada** Nail Polish"* — the word Canada sat between the two words that matter | Retitled `MAVALA Nail Polish \| Mini Color — 100+ Swiss Shades \| Canada` |
| `mavala nail` | 23 | same cause, both category pages | Fixed by the two retitles below |
| `mavala nail care` | 3 | `/nail-care` title read *"Mavala **Canada** Nail Care"* | Retitled `MAVALA Nail Care \| Swiss Nail Treatments in Canada \| Since 1959` |
| `nail biting deterrent adult` | 33 | page said "for adults", never "adult" | Added an explicit `Suitable for adults` property |
| `thumb sucking nail polish` | 20 | absent | Added to the Stop page's "Also known as" |
| `anti nail biting for kids` | 13 | absent | Added a `Suitable for children` property |
| `mavala stop thumb sucking` | 8 | absent | FAQ rephrased to *"Does MAVALA Stop thumb sucking as well as nail biting?"* — natural sentence, exact phrase |

That is ~110 orders of demand that the looser P1 test had reported as handled when it was not. **Two category pages were losing branded traffic to a single stray word in the title.**

## All 19 nail-concern pages now configured

P2 configured 8. The remaining 11 are now filled in, so every concern page ships with a proper title, a truncated description, breadcrumbs and FAQPage schema instead of `LIGHTLY RIDGED NAIL? | Mavala Switzerland`.

Only one is a keyword target — `slow-growing-nail` carries the growth half of `nail hardener extra strong and growth`. The rest are indexable pages that were simply shipping badly.

`nail-fungus` was written deliberately conservatively. It points toward a confirmed diagnosis rather than making treatment claims — see the note in the backlog about the tension between that page and the negative keyword list.

## A dangling claim removed

Product copy, two FAQs and `/llms.txt` all referenced a *"33-day treatment plan"* — and **no such page exists anywhere on the site**. `llms.txt` was the worst offender, telling assistants outright that "MAVALA publishes a 33-day treatment plan", which invites a citation to a URL that cannot be produced.

Rather than delete the fact — the 33-day course is real and useful — the copy now *states the protocol* instead of pointing at a page: a fresh coat every two days, roughly sixteen applications, previous coat removed each time, with the note that stopping early is the most common reason it fails. That is self-contained and quotable.

**Building the actual page is the highest-value content opportunity left.** `stop nail biting` (18 orders, 32.2% ACOS), `nail biting deterrent`, `anti nail biting` and `bitter nail polish` are all how-to queries with no dedicated destination.

## Final coverage

| Tier | Keywords on target | Order volume covered |
|---|---|---|
| Priority 1 | 36 / 39 | 909 / 950 |
| Priority 2 | 15 / 15 | 209 / 209 |
| Priority 3 | 10 / 10 | 196 / 196 |
| **Total** | **61 / 64** | **1,314 / 1,355 (97%)** |

The three remaining gaps — `mavala stop thumb sucking kids`, `bitter nail polish for kids thumb sucking`, `nail bitter polish nail biting kids` — are ungrammatical Amazon strings that cannot be written into a sentence without it reading as stuffing. All three are covered semantically. Priority 4 is the broad-match discovery tier of the same terms and needs no separate on-page work.

## Verification performed (P3)

- All 9 touched files parse via sucrase with JSX enabled.
- `nail-concern-seo.js` audited against `nail-concerns.json`: **19/19 configured**, no orphan keys, no title over 70 characters.
- Mavala Stop Product JSON-LD: 11 `alternateName`, 20 `additionalProperty`, valid Offer at 24.49.
- FAQPage: 16 EN / 16 FR entities on Mavala Stop. 78 FAQs across the 27 configured products.
- `/llms.txt` loader: 200, 8,129 bytes, all heroes resolving.
- Confirmed `sitemap.custom[.xml].jsx` already emits all 19 `/nail-concern/` paths — no sitemap change needed.

---

## Remaining backlog

### Worth doing next
- **Fill in the remaining 11 nail-concern pages** in `nail-concern-seo.js`. The infrastructure is now in place; each one is a few lines.
- **French concern pages don't exist.** `nail-concern.$slug.jsx` currently sets `frUrl === enUrl` to avoid pointing hreflang at a 404. Given `vernis anti ronge ongle` converts at 16 orders, French research pages are a real gap.
- **Clean up the dead `metaDescription` tails.** Everything past ~155 characters is discarded on all 27 entries.
- **Decide the Shopify SEO field precedence** (see the fragility note in the P1 section above). This now affects 27 products rather than 7.

### Cross-cutting
- The 62 negative keywords are an ads-side task, but the "zero orders" list (`nail fungus`, `gel polish`, `press on`, `acrylic`) is a useful signal for what **not** to write content about. Note the tension: you sell Mava-Med for nail mycosis, but every fungus term is a negative — worth confirming that is intentional before anyone writes fungus content.
- The bare-URL fetch of `/products/mavala-stop` returned a months-old cached render (old `og:site_name`, no GTM, no `og:locale`, `$75` instead of `$74.99`); a cache-busted fetch returned the current page. Worth checking CDN cache-control on PDPs, since Googlebot may be served the same stale copy — which would mean none of this work is being seen.
