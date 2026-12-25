# September content pass — 19 September 2026

**Companion docs:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) (this pass ships its
Phase 2.1 and the useful half of Phase 5), [`SEO-GEO-PASS-2026-09-04.md`](SEO-GEO-PASS-2026-09-04.md)
(the diagnosis this builds on).

Two bilingual guides, EN + FR, shipped together.

| | |
|---|---|
| `/blog/why-do-i-bite-my-nails` + `/fr-ca/...` | Content plan **Phase 2.1**, the last unshipped piece of the nail-biting pillar |
| `/blog/yellow-nails-after-polish` + `/fr-ca/...` | Content plan **Phase 5**, folded into the September seasonal |

---

## Why these two, and not the others on the list

The plan's own sequencing put Phase 3 (lash) ahead of Phase 5 (pencil), and it was right to at
the time. Three things have changed since it was written.

**Phase 6 is already covered and should be struck.** The plan lists "How to Save Thin, Peeling
Nails After Acrylics" as post 6.1. `/blog/strengthen-weak-nails-plan` already carries "how to
recover after acrylics or gel" in its own excerpt, and `/blog/breaking-up-with-synthetic-nails`
is the same subject again. Writing 6.1 would be the third page on one intent. **Recommend
dropping 6.1 from the plan rather than scheduling it.**

**Phase 5 has the worst content-to-revenue ratio on the site.** 112 orders on `nail-white-crayon`
with a single PDP and nothing behind it, and `mava-white` in the same state. The plan's post 5.2
("White Nail Pencil vs Nail Whitening Treatment") exists because buyers confuse two products.
That is a real confusion, but nobody searches for the comparison — they search for the problem
that sends them to it. Folding 5.2 into "why are my nails yellow" gets the distinction in front
of the people who need it, inside a question with real volume.

**September is the month this question is asked.** The stain is invisible until the polish comes
off, and a summer of coral and red comes off in September. The seasonality is annual, so the page
appreciates rather than decaying.

**Phase 2.1 is cheap and the cluster it joins is the one that works.** The 09-04 pass recorded 302
non-brand queries on the Mavala Stop PDP against zero in July. That pass also logged the exact
query set 2.1 answers — `is nail biting a sign of ocd`, `anxiety biting nails`, `why do i bite my
nails`, `nail biting medicine` — landing on a product page that structurally cannot answer a
*why* question.

**Phase 3.3 (Double-Brow) was considered and deferred at the brand's request.** It remains the
strongest single unserved product gap: full PDP SEO configuration, zero supporting content.

---

## Keyword assignment — the guardrail, extended

The nail-biting cluster now has four pages and the whitening cluster has three. Both tables are
enforced by `scripts/verify-september-guides.cjs`, not just written down here.

### Nail biting

| Page | Owns |
|---|---|
| `/products/mavala-stop` | commercial — *bitter nail polish*, *nail biting deterrent for kids* |
| `/nail-concern/bitten-nail` | **the nail** — what a bitten nail is, the damage, onychophagia as a nail state |
| `/blog/stop-nail-biting-plan` | the protocol — *how to stop nail biting*, *in 30 days* |
| `/blog/nail-biting-in-children` | the parent's decision — *age*, *thumb sucking*, *is it safe for kids* |
| `/blog/do-bitter-nail-polishes-work` | evaluation — *does it work*, *most bitter*, *best deterrent* |
| **`/blog/why-do-i-bite-my-nails`** | **the person** — *why do i bite my nails*, *is it a sign of OCD*, *anxiety*, *what actually stops it* |

The 09-04 table gave the concern page "onychophagia, why nails are bitten", which reads as
overlapping the new page. The split that keeps them apart, and the one the verifier checks:
**the concern page describes the nail, this page describes the behaviour.** If a section of the
new page starts listing what bitten nails look like, it has drifted; if it starts giving the
33-day calendar, it has duplicated the plan page.

### Whitening and discolouration

| Page | Owns |
|---|---|
| `/nail-concern/yellow-stained-dull-nail` | diagnosis — what the condition is |
| `/nail-concern/lightly-stained-or-yellow-nail` | diagnosis, lighter presentation |
| `/products/mava-white` | commercial — *nail whitener* |
| **`/blog/yellow-nails-after-polish`** | **cause and remedy** — *why are my nails yellow after polish*, *how to get rid of yellow nails*, *does whitening work*, *white chalky patches*, *stain or fungus* |

---

## The editorial positions, and why they are load-bearing

Both pages follow the rule that made `do-bitter-nail-polishes-work` work: **the honest answer is
the rankable one.** In both cases the honest answer costs something.

### Yellow nails — the whitener is optical, and the page says so

MAVA-WHITE contains an **optical azurant**. It changes how the nail reflects light so the yellow
stops reading as yellow. It does **not** dissolve pigment out of keratin, and no cosmetic does.
The stain leaves when the stained keratin grows off the end of the finger, about six months for a
full fingernail.

Every competing page in this SERP — Marie Claire, L'Oréal, Healthline, and a long tail of salon
blogs — recommends lemon juice, baking soda, whitening toothpaste or hydrogen peroxide. Stating
plainly that the stain grows out, that abrasives make the *next* stain worse, and that our own
whitener is an optical correction, is the only position here that an answer engine can safely
quote. A page concluding "ours removes the stain" ranks nowhere and gets cited by nothing.

The page also does three things the category mostly does not:

- **Separates keratin granulation** — the chalky white patches after removing polish — from both
  yellow staining and fungus. It is the least serious of the three and the most often misread.
- **Triages out the medical cases** in their own card block: thickening, crumbling, lifting from
  the bed, unpolished nails affected, spread between nails. Nothing cosmetic treats a nail
  infection, and the failure mode is somebody spending three months whitening one.
- **Names buffing as the remedy that makes it worse.** Pigment concentrates in the fine scratches
  a buffer leaves, so the nail restains faster and deeper. This is the single most common home
  remedy for the problem.

### Why do I bite my nails — the anxiety story is mostly wrong

Almost everyone who bites their nails has been told it means they are anxious. The literature
does not support that as a general claim, and the page says so with the figures.

| Claim | Figure | Source |
|---|---|---|
| Prevalence, children ~10 to puberty | up to 45% | IJERPH 19(6):3392 |
| Prevalence, general population | 20–30% (published range 12–44%) | TLC Foundation |
| Nail biters with comorbid anxiety disorder or OCD | ~25% | IJERPH 19(6):3392 |
| OCD specifically | ~3.1% — comparable to the general population | IJERPH 19(6):3392 |
| Habit reversal training, nail length post-treatment | 12.1 mm vs 8.8 mm placebo | IJERPH 19(6):3392 |
| HRT episode reduction | 99% vs 60% for negative practice | IJERPH 19(6):3392 |
| Tricyclic antidepressants, dropout | 44% | IJERPH 19(6):3392 |

DSM-5 does file onychophagia under "Other Specified Obsessive-Compulsive and Related Disorders"
as a body-focused repetitive behaviour — but that describes how the behaviour works, not a
diagnosis of everyone who has it. The page makes that distinction explicitly, because the filing
is where most of the confusion in this category comes from.

The other finding worth having on a page is situational rather than emotional: biting peaked when
subjects were **alone** (by a wide margin) and under academic demand, and fell sharply during
social interaction. That reframes "I bite when I'm stressed" and "I bite when I'm bored" as the
same mechanism — attention elsewhere — and it is what makes the practical advice make sense.

Mavala Stop's role on this page is deliberately narrow: **it supplies the noticing.** It is named
as a cosmetic product and explicitly not as a medicine, and the page states that there is no
established drug treatment. Habit reversal training is named as the best-supported approach,
which is a behavioural method and not something we sell.

---

## Changes shipped in this pass

| File | Change |
|---|---|
| `app/data/why-do-i-bite-my-nails.js` | **new** — bilingual content, 8 sections each side, 8 bilingual FAQs. Header carries the sourced-figures list and the cannibalisation split |
| `app/data/yellow-nails-after-polish.js` | **new** — bilingual content, 7 sections each side, 9 bilingual FAQs. Header carries the factual constraints, including the optical-azurant rule |
| `app/routes/blog.why-do-i-bite-my-nails.jsx` (+ `fr-ca.`) | **new** — BlogPosting + BreadcrumbList + FAQPage |
| `app/routes/blog.yellow-nails-after-polish.jsx` (+ `fr-ca.`) | **new** — same |
| `app/data/blogs.json` | both posts registered (14 → 16), which gives them the blog index, related-post cards and both sitemap entries for free |
| `app/data/blog-translations.js` | FR titles/excerpts for both slugs, written in French rather than translated |
| `app/data/do-bitter-polishes-work.js` | links to the new cause page, EN + FR, so it is not an orphan on arrival |
| `app/routes/[llms.txt].jsx` | 8 new problem→answer routing lines; both guides in the Guides section with their French twins |
| `app/routes/products.$handle.jsx` | `mava-white`, `nail-white-crayon`, `mavala-002-protective-base-coat` and `hydra-base-coat` get their first guide link; the nail-biting extras gain the cause page; **plus a bug fix, below** |
| `public/images/blog/why-do-i-bite-my-nails/` | **new** folder, placeholder cover (see below) |
| `public/images/blog/yellow-nails-after-polish/` | **new** folder, placeholder cover (see below) |
| `scripts/verify-september-guides.cjs` | **new** — 155 checks: schema, parity, handles, wiring, and the claims guard |
| `scripts/verify-september-guides-render.cjs` | **new** — 158 checks against the SSR HTML and the route `meta()` output |

### Bug fixed on the way through

`PDP_EXTRA_GUIDE_LINKS` never rendered for a handle that had no entry in `PDP_GUIDE_LINKS` and
was not in `PLAN_LINK_HANDLES`. `HowToUseText` returned the plain paragraph before
`ExtraGuideLinks` was reached, so a handle configured only in the extras map produced **no link
at all, silently** — the same class of failure as the July handle bugs. The fallback branch now
renders the extras, and `verify-september-guides.cjs` asserts that no extras handle is
unreachable, so the trap cannot be reset by the next person to add a guide link.

---

## Verification

```
node scripts/verify-september-guides.cjs          155 checks, all pass
node scripts/verify-september-guides-render.cjs   158 checks, all pass
npx eslint <every file touched>                   0 errors, 0 warnings on new files
```

What the two verifiers cover, beyond the usual:

- **EN/FR parity is structural, not just a count.** Section counts, per-section *shape* (a
  paragraph section in EN must be a paragraph section in FR), sub-element counts, table
  dimensions, and the linked-item targets in the same order.
- **Every FAQ answer is asserted present in the SSR HTML.** The accordion hides closed panels
  with CSS rather than unmounting them, precisely so the answers ship to Google and to answer
  engines. A future refactor to conditional rendering fails the check.
- **The direct answer is asserted to precede the cover image**, since it is the block AI
  Overviews quotes.
- **Every product handle and every internal path is resolved** against `all_products_new.json`
  and against the routes directory.
- **The claims guard.** Both pages' commercially inconvenient statements are asserted present and
  their overstatements asserted absent — including a sentence-level check that "removes",
  "lifts", "bleaches" and "dissolves" never appear unnegated near the whitener, and that nail
  biting is never flatly equated with anxiety or OCD. Every figure in the bite table is asserted
  individually, so softening one into vagueness fails the build rather than passing quietly.
- **`mava-clear` is blocked from the yellow-nails page by name.** It is a **hand sanitiser**, not
  a base coat. It reads like one and it sits one letter from one in any product list.

### Not done here — two things need the Windows machine

1. **`npm run build` was not run.** `node_modules` in this working copy holds a Windows `sharp`
   binary, so the build cannot complete under Linux. Same constraint as the 09-04 pass. **Run
   `npm run build` before deploying.**
2. **Both cover images are placeholders.** `why-do-i-bite-my-nails.jpg` is a copy of
   `stop-nail-biting-plan/mavala-no-bite.jpg`; `yellow-stained-nails-french-manicure.jpg` is a
   copy of `nail-trends/frenchmanicurepink.jpg`. Both are existing brand assets at the right
   filenames, so nothing is broken and the pages ship, but neither shows the subject. The yellow
   page in particular wants a real before/after of a stained nail beside a corrected one, which
   is also the most linkable asset either page could carry.

### Pre-existing lint errors found, not fixed

Both predate this pass and are unrelated to it:

- `app/routes/[llms.txt].jsx:1` — `PROD_ORIGIN` imported and never used.
- `app/routes/products.$handle.jsx` — `description` destructured in `ProductTabs` and never used.

Also still open from the 09-04 pass: the **duplicate `mavaderma` key** in
`app/data/hero-product-faqs.js` (unquoted at ~line 260, quoted at ~line 1008). The second wins, so
the first block of FAQs has never rendered.

---

## Measurement

The 09-04 pass retired "how many non-branded queries appear at all" and replaced it with CTR at
fixed position. That metric still governs the PDP. These two pages need their own reads, and they
are different from each other.

### `/blog/why-do-i-bite-my-nails` — an assist metric, mostly

This page is not expected to convert. It exists to catch the *why* queries before they land on a
product page that cannot answer them, and to feed the three pages that do convert.

1. **Does it appear at all for `why do i bite my nails` and `is nail biting a sign of ocd`.**
   Both currently sit on the PDP with no clicks. Any impression on the new URL is the signal.
2. **The AI Mode question fragments.** The 09-04 pass found ~50 conversational fragments at
   position 1–3 with zero clicks — AI Mode grounding on us. Watch whether the cause-shaped ones
   migrate to this URL.
3. **PDP CTR should not fall.** If the guide siphons clicks from `/products/mavala-stop` without
   the cluster's total clicks rising, the split is wrong and this page is cannibalising rather
   than catching.

### `/blog/yellow-nails-after-polish` — this one should produce clicks

1. **`why are my nails yellow`, `how to get rid of yellow nails`, `yellow nails after nail
   polish`.** Publisher-dominated SERPs, so expect position 15–30 before it moves. Judge at 90
   days, not 30.
2. **The long tail is the real read.** `white chalky patches on nails after removing polish`,
   `nail white crayon vs whitener`, `does nail whitener remove stains`, `will a base coat stop
   staining`. These are low-volume, near-zero-competition, and exactly the shape AI Mode quotes.
   Impressions here arriving faster than on the head terms is the expected pattern and is a
   *good* result, not a disappointing one.
3. **`mava-white`, `nail-white-crayon` and `mavala-002-protective-base-coat` impressions.** All
   three had no supporting content until today. Any movement on the PDPs is attributable.
4. **Seasonality.** Note the baseline now and compare to September 2027 rather than to October
   2026. This page's audience arrives once a year.

Review at **30 days** for indexation and first impressions, **90 days** for the real read. Do not
judge either page on rankings before 30 days.

---

## Recommended edits to the content plan

1. **Strike Phase 6.1.** Covered twice already — see the top of this doc.
2. **Mark Phase 2.1 shipped** and Phase 5.2 shipped-in-substance; Phase 5.1 ("A French Manicure
   Without Polish, in Two Minutes") is still open and is now cheaper, since the pencil finally
   has a page linking to it.
3. **Phase 3.3 (Double-Brow) is the strongest remaining gap** — full PDP SEO config, zero
   supporting content, and it extends a cluster that is already ranking. Deferred at the brand's
   request, not for lack of a case.
4. **The review-collection app remains the highest-value SEO item on the site**, unchanged from
   09-04. No amount of content substitutes for star ratings in the product snippet, and the
   `aggregateRating` cannot honestly be emitted until reviews are collected and displayed.
