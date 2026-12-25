# The 6-week nail growth plan — Nailactan

**Date:** 2026-08-26
**Plan:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) — third guide in the series
**Status:** Built and verified locally, images in place. **Not yet deployed** — `npm run build` has not been run.

| | URL |
|---|---|
| **English** | `/blog/nail-growth-plan` |
| **French** | `/fr-ca/blog/nail-growth-plan` |
| Legacy URLs | none — this page has only ever been served from these two paths |

---

## What this is

Third guide, same architecture as the first two: own route under `/blog/`, `HowTo` + `FAQPage` + `BlogPosting` + `BreadcrumbList`, bilingual from day one, ~2,600 words EN / 2,750 FR.

Nailactan was the last of the three Nail Repair heroes with no supporting content, and it sits on the single largest informational query in the category — some version of *"why aren't my nails growing"*. That query has enormous volume, near-zero commercial competition worth having, and an honest answer that almost nobody gives.

## The angle, and why it does not collide with the 12-week guide

The two guides split the nail in half, and the split is the reason both can exist:

| | 12-week guide | **This guide** |
|---|---|---|
| **Owns** | Strength | Growth |
| **Part of the nail** | The free edge — the oldest, most exposed end | The matrix — the living tissue under the cuticle |
| **Hero** | Scientifique K+ | Nailactan |
| **Mechanism** | Hardening what is already made | Nutrition for what is being made |
| **Query cluster** | `how to strengthen weak nails`, `nail hardener`, `nails peeling in layers` | `why aren't my nails growing`, `how fast do nails grow`, `vertical ridges on nails` |

Each links to the other as "the other half of this problem", and neither shares an FAQ question — the verifier asserts that across both guides *and* against the Nailactan, Mavaderma, Cuticle Cream and Ridge Filler PDPs.

**The premise the page is built on:** almost nobody's nails have stopped growing. Fingernails grow at a measured average of 3.47 mm a month whatever is applied to them, so "nails that won't grow" are nails being lost at the tip faster than they are gained at the root. That reframe is what dermatologists actually say, it is the only framing under which a nutritive cream makes sense rather than sounding like a growth serum, and it produces the differentiated section of the article — five *mechanical* causes of lost length, three of which the category never mentions because there is nothing to sell against them.

It also means the page can be completely honest about the one thing every competing article fudges: **nothing increases the growth rate.** Saying so plainly is what makes the rest credible, and the verifier now asserts that sentence is still present in both languages.

---

## Cannibalisation guardrail

| Page | Owns |
|---|---|
| `/products/nailactan-1` | Commercial — `nail repair for damaged nails`, `nutritive nail cream` |
| `/products/mavaderma` | Commercial — and the FAQ *"How do I make my nails grow faster?"*, a **product** answer |
| `/products/cuticle-cream` | Commercial — `mavala cuticle cream` |
| `/nail-concern/slow-growing-nail`, `/dry-nail`, `/lightly-ridged-nail`, `/nail-with-longitudinal-grooves` | Diagnosis — what the condition is |
| `/blog/strengthen-weak-nails-plan` | The free edge — strength, hardening |
| `/blog/nail-growth-plan` | **The matrix — process and timeline**: `why aren't my nails growing`, `how fast do nails grow`, `can you make nails grow faster`, `vertical ridges` |

> ⚠️ The Mavaderma PDP already carries *"How do I make my nails grow faster?"*. This page asks *"Can you actually speed nail growth up?"* — a different string and a different answer (the PDP answers with a product; the guide answers with the evidence). The verifier fails if any question string is duplicated.

The concern-page callouts are split the same way and **do not overlap**: `WEAK_NAIL_CONCERN_SLUGS` sends four concerns to the 12-week guide, `GROWTH_CONCERN_SLUGS` sends four different ones here, and the verifier asserts no slug appears in both. A concern page should send a reader to one guide, not offer them a choice of two.

---

## Keyword targeting

**Primary:** `why aren't my nails growing`
**Secondary:** `how fast do nails grow` · `can you make your nails grow faster` · `how to make nails grow` · `vertical ridges on nails` · `nail growth cream` · `nails not growing past a certain length` · `does biotin help nails grow` · `how long does it take for nails to grow out`

**French — written in French, not translated:** `ongles qui ne poussent pas` · `faire pousser les ongles` · `stries sur les ongles` · `crème nutritive ongles` · `ongles cassants`. *Cure* leads the French title because it is MAVALA's own word for the four-to-six week course and is ordinary French for a treatment course — it is also what people type.

Title and description are inside the SERP window in both languages: **59 / 143 EN, 58 / 145 FR.** The French description overflowed at 158 on the first pass and was cut — which is the third time in three guides that the French field has been the one to overflow, and exactly why it is checked rather than assumed.

---

## What was built

| Path | File |
|---|---|
| `/blog/nail-growth-plan` | `app/routes/blog.nail-growth-plan.jsx` |
| `/fr-ca/blog/nail-growth-plan` | `app/routes/fr-ca.blog.nail-growth-plan.jsx` |
| Shared view | `app/components/NailGrowthPlan.jsx` |
| All copy, EN + FR | `app/data/nail-growth-plan.js` |
| Regression check | `scripts/verify-nail-growth-plan.cjs` |
| Render + schema check | `scripts/verify-nail-growth-render.cjs` |

### Page structure

1. Direct answer — four sentences, before any preamble (the AEO rule)
2. Where a nail is actually made, and where you lose it
3. The 6-week night routine — 8 steps, mirrored exactly by the `HowTo` JSON-LD (`totalTime: P6W`)
4. What to expect, a fortnight at a time — weeks 1–2, 3–4, 5–6, and after
5. **Five things quietly costing you length** — the differentiated section
6. Root, tip, or losses — which one is your problem (6 products)
7. When slow growth is not about your routine
8. Eight FAQs, bilingual

### Section 7 is deliberately not a post-acrylic section

The obvious move was "how to recover after gel", and it was the wrong one — the 12-week guide already owns that case, and two *after acrylics* sections on one site is precisely the drift the content plan warns about. Section 7 instead covers ridges (lengthways vs across), growth interruptions, toenails running on a different clock, and when to stop treating it as a care problem at all. None of that exists anywhere else on the site, and *"vertical ridges on nails"* is a large query in its own right.

It also does something the category avoids: it tells the reader when to see a doctor. New ridges, colour change, shape change, separation from the nail bed, redness and swelling — named plainly, without alarm, because a nail care routine is not a diagnosis. The verifier asserts that passage is still there in both languages.

### Internal linking

- **PDP → guide.** `nailactan-1`, `nailactan-jar` and `mavaderma` via the existing `PDP_GUIDE_LINKS` map — which is now carrying its second cluster, so generalising it last week paid for itself.
- **Concern pages → guide.** `slow-growing-nail`, `dry-nail`, `lightly-ridged-nail` and `nail-with-longitudinal-grooves`, EN and FR, via a new `GROWTH_CONCERN_SLUGS` set.
- **Guide → PDPs.** Six descriptive anchors, grouped root / tip / losses. Never "shop now".
- **Guide ↔ guide.** Explicit "the other half of this problem" link to the 12-week guide, and back.
- **`/llms.txt`.** Guides section, three rows in the problem→product map, and four new citable facts — the growth rates, where a nail is made, the Nailactan cure protocol, and the cuticle-tool warning.
- **Sitemap.** Generated from `blogs.json` through the blog loop. No manual entry, which is what stops duplicate `<loc>` elements.
- **Ridge Filler** gets its first inbound link from anywhere on the site.

---

## Images

**Three, and the choice of the third was the substantive decision.**

| Slot | File | Used by |
|---|---|---|
| **Cover** | `nailactan-nail-cream-evening-routine.jpg` | `/blog` index card, article hero, `og:image`, `BlogPosting.image` |
| In-article, routine | `nailactan-nutritive-nail-cream-in-hand.jpg` | Sits with the 8-step routine — it is the application, at the nail root |
| In-article, after the week blocks | `nailactan-post-gel-nail-recovery.jpg` | The before/after graphic |

The first two are gallery shots 2 and 3 from the live Nailactan PDP (`public/images/nailactan-1/02.jpg`, `03.jpg`), resized to 1200 × 1200 and re-encoded as progressive JPEG — 135 KB and 139 KB, down from 3704 px and 3500 px originals. The evening scene is the cover because the guide is a *night* routine and the photograph is literally that; the application shot belongs with the steps because it shows the one thing people get wrong, which is treating the base of the nail rather than the tip.

### Why the before/after and not the ingredients graphic

You asked me to pick one of the two supplied graphics. **The before/after, and not by a small margin** — the ingredients one has a factual error that cannot be fixed by asking anybody.

**The ingredients graphic names "Keratin — Fortifies Nail Protein Structure" as an active. Nailactan does not contain keratin.** Checked against the published INCI list: the proteins in the formula are `Glycine soja protein` (soy) and `Soluble collagen`, and MAVALA's own key-ingredients copy names amino acids — glycine, tyrosine, cysteine, proline — rather than keratin. It is an easy mistake to inherit, because Scientifique K+ genuinely is a keratin story and is printed *Pro Keratin* on the bottle. On Nailactan it is simply wrong, and it would sit on the cover of an article contradicting the PDP one click away.

Two smaller things on the same graphic, if it gets re-rendered for Amazon:

- **"Panthenol — Deep Hydration to Nail Root"** is loose rather than wrong. The INCI has `Panthenyl triacetate`, a vitamin B5 derivative, not panthenol itself. *"Vitamin B5"* is the safe wording and matches MAVALA's own vitamin list.
- **"Free from Parabens, Formaldehyde, Toluene, Camphor"** is true per the INCI, but it is a *nail polish* free-from list on a cream — toluene and camphor are polish solvents that would never be in a moisturiser. MAVALA's own free-from statement for this SKU is formaldehyde, phthalates, SLS and paraben. Use that one.

> ⚠️ **Nailactan is not fragrance-free.** The INCI carries `Parfum` plus the declared allergens (limonene, citronellol, geraniol, coumarin, hydroxycitronellal, alpha-isomethyl ionone). Several other MAVALA SKUs *are* fragrance-free and it is a tempting line to copy across. The verifier now fails if the words appear anywhere in this page's copy. Nailactan is also **not** claimed vegan — the vegan confirmation covers Scientifique K+ only, and this INCI contains soluble collagen.

### The before/after, and how its claim is handled

The graphic says **"AFTER 2 WEEKS\* — Visible Nail Renewal — Stronger, smoother, healthier"**, footnoted *"\*Individual results may vary."*

That footnote is a disclaimer, not substantiation — it says results vary, not that the claim was tested. So the page does two things rather than one:

1. **Nothing in the text repeats the claim.** No percentage appears anywhere on this page, in either language, and the verifier fails if one is added. Unlike Scientifique K+, there is no in-use test on file for Nailactan.
2. **The caption draws the line the graphic does not**, in real text, in both languages:

   > *What changes first is condition, not length — surface smoothness, flexibility and shine, which are hydration returning to the plate. The damaged section still has to grow off the end, and no cream shortens that.*

That is both the honest reading and the article's own argument, so the figure reinforces the page instead of quietly contradicting it. The alt text describes the photograph and deliberately avoids the words *renewal* and *weeks*; alt text is a description of an image, not a second place to put a claim.

**Two asks for Marketing, in priority order:**

1. **Is there an in-use test behind the two-week claim?** If there is, it should be cited by number the way the Scientifique K+ one now is — *"in an in-use test, X% of panellists…"* — which is both stronger and safer than *"individual results may vary"*. If there is not, the honest re-render is *"Visibly better condition"* rather than *"Visible Nail Renewal"*: **renewal** is the one word that is biologically wrong, since a nail takes about six months to be replaced and two weeks cannot renew anything.
2. **Fix the Keratin panel** before that graphic goes anywhere. *"Amino acids — glycine, tyrosine, cysteine, proline"* is accurate, is MAVALA's own wording, and is a better story anyway.

### Swapping any of them

One line each. `NAIL_GROWTH_META.image` for the cover (update `coverAlt` in both languages in `NailGrowthPlan.jsx` at the same time); `NAIL_GROWTH_IMAGES.routine` / `.recovery` for the in-article figures. Either in-article slot accepts `null` and the component renders around it. `blogs.json` carries the cover path twice more, and the verifier asserts the three agree.

---

## Facts used, and where each came from

Every product claim is quoted from MAVALA's own copy in `all_products_new.json`. The external facts are cited:

| Fact | Source |
|---|---|
| Fingernails **3.47 mm/month**, toenails **1.62 mm/month** | Yaemsiri S, Hou N, Slining MM, He K. *Growth rate of human fingernails and toenails in healthy American young adults.* JEADV 2010;24(4):420-3 (n=22). Rounded to "about 3.5 mm a month" in the copy — the **same figure and rounding as the 12-week guide**, which the verifier checks across both files. |
| Everything past the cuticle is dead tissue and cannot be repaired | Bruce Robinson, MD, dermatologist, quoted by WebMD. Paraphrased, not quoted. |
| Vertical ridges are common, increase with age, are not dangerous; moisturise daily rather than filing them flat; mention new ridges to a provider | Cleveland Clinic. |
| Horizontal ridges (Beau's lines) mark an interruption in growth — illness, fever, chemotherapy, injury to the matrix | Cleveland Clinic. |
| A fingernail takes roughly six months to grow out completely | MAVALA's own copy, already used across `hero-product-faqs.js` and `/llms.txt`. Consistent with the growth rate above. |
| Biotin has some evidence for brittle nails specifically, but does not change the growth rate | Presented as a pharmacist conversation, not a MAVALA claim. The high-dose blood-test interference caveat is included because it is the practically useful part. |

---

## Verification

```
node scripts/verify-nail-growth-plan.cjs      # 131 checks — all passing
node scripts/verify-nail-growth-render.cjs    #  71 checks — all passing
```

Beyond the shared checks (handles resolve, schema well-formed, hreflang real, SERP windows, sitemap parses, images survive the build trimmer, no FAQ duplicated), this pair guards three things specific to this page:

**Cross-guide consistency.** The 3.47 / 1.62 / six-month figures are asserted to match the 12-week guide's. Two pages on one site disagreeing about how fast a nail grows is the kind of thing a reader finds and an assistant quotes.

**Ingredient facts.** No keratin presented as a Nailactan ingredient — but *"cells harden into keratin"* is biology and is allowed, so the check reads the sentence rather than the word. No fragrance-free claim. No vegan claim. The four amino acids MAVALA lists must actually appear. And the **source-copy guard**: the four-to-six week cure, *"massage nail and nail root"*, *"allow to act overnight"* and the kerato-balancing vitamin list are all asserted still present in the PDP data, so if merchandising rewrites it the guide fails loudly instead of quietly contradicting the product page.

**Claim shape.** No efficacy percentage anywhere, no "results in N weeks" phrasing, the before/after caption still carries its qualifier in text, and the sentence *"nothing sold in a shop changes that rate"* still present in both languages — because that sentence is the page's credibility and it is exactly the kind of line that gets softened in a later edit.

### One thing I fixed in the older verifiers

`verify-strengthen-weak-nails-plan.cjs` and `verify-stop-nail-biting-plan.cjs` both asserted their guide was the **featured (first) entry** on the blog index. Publishing this one broke both. That was a bad assertion twice over — a guide is not entitled to the top slot forever, and it would have broken again on guide #4. All three verifiers now assert the entry is *listed* (reporting its position for information) and rely on the separate newest-first ordering check, which is the property that actually mattered.

Full `npm run build` was **not** run — `node_modules` here is a Windows install. Parse-checked with sucrase and server-rendered in both languages instead. **Build locally before deploying.**

---

## What to do next

1. **Build and deploy.** `npm run build` locally, then Oxygen. Note this deploy also carries the pending Scientifique K+ amendments (vegan property, the 77% figure, the before/after figure) if those have not shipped yet.
2. **Verify with a cache-buster** — `https://mavala.ca/blog/nail-growth-plan?cb=1`. The CDN serves stale HTML at bare URLs.
3. **Check `/blog`** — the guide should be the featured "Latest" card at 11 min, with the 12-week guide second. Same on `/fr-ca/blog`, in French.
4. **Rich Results Test** on both URLs — `HowTo`, `FAQPage`, `BreadcrumbList`, `BlogPosting`. Use the Rich Results Test, not a page-source reader: markdown extractors drop `<script type="application/ld+json">` and will tell you there is no structured data.
5. **In GSC**, request indexing for the two new URLs, and a recrawl of `/products/nailactan-1`, `/products/nailactan-jar`, `/products/mavaderma` and the four edited concern pages so the new internal links are discovered.
6. **Do not resubmit the custom sitemap** unless GSC shows an error.

### The measure

Same as the other two, on a third cluster. Baseline from `GSC-CHECKLIST.md`: **zero non-branded queries** in the top 8; filter Performance → Queries → *Doesn't contain* → `mavala`.

Success here is any of `why arent my nails growing`, `how fast do nails grow`, `how to make nails grow` or `vertical ridges on nails` appearing at all. Read at 30 days for indexation, 90 for anything real.

Worth noting what is different about this cluster: the queries are **enormous and almost entirely non-commercial**, which means low conversion and high impressions. Judge it on impressions and on assisted conversions rather than on last-click revenue, or it will look like a failure while doing its job. It is also by far the best of the three for AI Overviews — *"how fast do nails grow"* is exactly the kind of question an answer engine answers with a number, and the page now supplies that number with a citation.

---

## Still open

- **The two-week claim and the Keratin panel** on the supplied graphics — see [Images](#images). Neither blocks this deploy.
- **`nailactan-jar` has no `bestseller-seo.js` entry**, so it falls back to the generic `{Title} | MAVALA` pattern with raw Shopify copy and no enriched schema — the same gap that P2 found on four other SKUs. It now has an inbound guide link pointing at an unoptimised page. Cheap to fix and worth doing.
- **Ridge Filler has no FAQ block and no `bestseller-seo.js` entry either.** `vertical ridges on nails` is a real query, this guide now sends traffic toward it, and the PDP is not set up to receive it.
- **Phase 2** (the three nail-biting posts) and **Phase 3** (the lash cluster) are still not started. With three guides live, the guide pattern is now well established enough that Phase 3 should reuse it rather than shipping short posts.
