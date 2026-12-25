# Content plan — H2 2026

**Date written:** 2026-07-26
> **Superseded in part, 2026-09-04.** The problem this plan was written to solve — zero
> non-branded queries — is solved: /products/mavala-stop now shows 302 non-brand queries
> and 59% of impressions from them. The bottleneck is now CTR at position 4–7, not rank.
> See [`SEO-GEO-PASS-2026-09-04.md`](SEO-GEO-PASS-2026-09-04.md) for the new diagnosis,
> the revised measurement, and Phase 2.2 + half of Phase 2.1, which shipped that day.

**Status:** **Phase 1 shipped** ([`STOP-NAIL-BITING-PLAN.md`](STOP-NAIL-BITING-PLAN.md), live at `/blog/stop-nail-biting-plan`). **Phase 4b built 2026-08-06** ([`FR-NAIL-CONCERN-PAGES.md`](FR-NAIL-CONCERN-PAGES.md)) — all 19 concern pages are bilingual and the self-referencing `hreflang` workaround is gone. Phases 2, 3, 4a, 5–8 not started.
**Scope:** The long-term half of the Gemini research doc — pages and posts that have to be *written*, not configured.
**Companion doc:** [`SEO-RESEARCH-PASS-2.md`](SEO-RESEARCH-PASS-2.md) — the same-day config work, already done.

---

## The problem this plan exists to solve

From GSC, 3 months to 24 July 2026:

> 413 clicks · 15,700 impressions · 2.6% CTR · avg position 13.7
> **Every one of the top 8 queries is branded. There are no non-branded terms at all.**

That is the whole diagnosis. The site is well-optimised for people who already know MAVALA and are looking for us. It captures nobody who does not.

Keyword configuration — which is what we did today and in July — can only move pages that already exist. It cannot create a page for `how to stop nail biting`, because we do not have one. **Every remaining opportunity of size requires new content.**

The blog today is 8 posts, mostly colour trends: `pantone-color-of-the-year`, `power-of-pink`, `polka-dot-nails`, `nail-trends`, `beauty-myths`, `a-manicure-for-me`, `your-care-your-style`, `breaking-up-with-synthetic-nails`. **Not one of them addresses a problem our products solve.** Only `breaking-up-with-synthetic-nails` is even adjacent.

---

## Priority order — and the reasoning

The research doc proposes 29 blog posts across four pillars. That is roughly a year of work at any realistic cadence, and the doc gives no basis for sequencing them. Here is the sequencing, based on your actual order data rather than on the doc.

**The ranking principle:** post value = (size of the demand it captures) × (strength of the product we can route it to) ÷ (how contested the term is). The nail-biting cluster wins on all three. The skincare cluster loses on all three.

| Rank | Cluster | Why here |
|---|---|---|
| **1** | The 33-day nail-biting plan | Referenced in live product copy, **does not exist**. Highest order volume in the account. Currently a broken promise on the PDP. |
| **2** | Nail-biting pillar (3 posts) | Same demand cluster, informational half. Feeds Mavala Stop, our engine. |
| **3** | Prostaglandin-free lash (3 posts) | Double-Lash runs at 3.1% ACOS — the most efficient product we have. Genuine consumer migration away from prescription serums. Real differentiator we can defend. |
| **4** | French — Mavala Stop cluster | `vernis anti ronge ongle` converts. Bill 96. Concern pages are EN-only. |
| **5** | The pencil cluster | 112 orders on one PDP with zero supporting content. |
| **6** | Nail repair / post-acrylic (3 posts) | Solid demand, but more contested and the concern pages already carry some of it. |
| **7** | Clean-beauty category pages | Fixes a real gap (`13-free`, `toxic free`, `breathable`) but it is category work, not blog work. |
| **8** | Skincare (5 posts) | **Deprioritised.** No demand signal outside the research doc. Weakest product-market fit for search. Do not start here just because the doc lists it. |

---

# Phase 1 — The 33-day plan page

**Effort:** 1–2 days · **Impact:** High · **Blocked on:** nothing

## Why this is first

The live Mavala Stop PDP currently says:

> *"Follow our detailed stop nail biting treatment plan to stop biting your nails in 33 days!"*

**There is no such page.** We are advertising a resource we do not have, on our highest-volume product, to the most motivated segment of our audience. That is a conversion leak before it is an SEO problem.

## Specification

| | |
|---|---|
| **URL** | `/stop-nail-biting-plan` — a first-class page, not a blog post. Blog URLs signal "article"; this is a tool. |
| **FR URL** | `/fr-ca/stop-nail-biting-plan` (ship both together — do not repeat the concern-page mistake) |
| **Primary keyword** | `how to stop nail biting` |
| **Secondary** | `stop biting nails in 30 days`, `how to stop biting nails in 30 days`, `nail biting deterrent`, `anti nail biting`, `onychophagia treatment` |
| **Route pattern** | Follow `nail-concern.$slug.jsx` — it already emits BreadcrumbList + FAQPage correctly |
| **Schema** | `HowTo` **and** `FAQPage`. HowTo is the whole point — a 33-day protocol is exactly what that schema is for, and almost nobody in this category uses it. |

## Content structure

1. **Why willpower alone fails** — nail biting is a reflex, not a decision. This is the honest framing and it is also what makes the product make sense.
2. **The 33-day protocol** — sixteen applications, one every two days. Give the actual calendar. This is the `HowTo` payload.
3. **What to expect, week by week** — week 1 noticeable reduction, weeks 2–3 the hard part, week 4+ habit displacement.
4. **Handling the relapse** — the single most-searched follow-up and the reason most people abandon.
5. **Repairing the damage while you go** — the six-month grow-out fact, routed to Scientifique K+, Nailactan, Mavaderma, Cuticle Cream.
6. **For parents** — the age-3 caveat stated plainly, thumb-sucking variant of the protocol.
7. **FAQ block** — reuse and extend the 19 Mavala Stop FAQs already in `hero-product-faqs.js`.

## Internal linking

- **PDP → plan:** make the existing "Follow our detailed plan" sentence an actual link. *This is a two-minute change and should happen regardless of whether the rest of Phase 1 ships.*
- **Plan → PDP:** anchor text `nail biting deterrent`, never "buy now".
- **`/nail-concern/bitten-nail` → plan:** the concern page is the diagnosis, the plan is the protocol.
- **`/llms.txt`:** add the plan under a new "Guides" section and to the problem→product map.

## Success measure

`stop nail biting` and `how to stop nail biting` appearing in GSC **at all**. We currently have zero non-branded queries. One is infinite improvement over none.

---

# Phase 2 — Nail-biting pillar

**Effort:** 3–4 days · **Impact:** High · **Blocked on:** Phase 1 (these link into it)

Three posts. The research doc proposes five; two of its five overlap enough with the plan page to cannibalise it.

| # | Title | Primary keyword | Routes to |
|---|---|---|---|
| 2.1 | The Psychology of Nail Biting: Why It Is a Reflex, Not a Choice | `why do i bite my nails` / `onychophagia causes` | Plan page → Mavala Stop |
| 2.2 | Do Bitter Nail Polishes Actually Work? An Honest Answer ✅ **shipped 2026-09-04** at `/blog/do-bitter-nail-polishes-work`, EN+FR | `does nail biting deterrent work`, `most bitter nail polish` | Mavala Stop |
| 2.3 | How to Repair Nails After Years of Biting | `treatment for nail biting damage` | Scientifique K+, Nailactan, Mavaderma |

**Dropped from the doc's list, with reasons:**

- *"The 30-Day Nail Growth Challenge for Chronic Nail Biters"* — **cannibalises the Phase 1 plan page directly.** Same intent, same audience, weaker page. Do not write it.
- *"5 Gentle Ways to Stop Thumb Sucking in Toddlers"* — worth writing eventually, but the doc's own framing conflicts with our age-3 caveat, and "gentle ways" invites listing methods that compete with our product. Needs a careful rewrite before it is safe.

> ⚠️ **Cannibalisation guardrail.** `/nail-concern/bitten-nail`, `/products/mavala-stop` and the new plan page all target adjacent intent. Assignment, which must not drift:
> - **PDP** — commercial and transactional terms (`nail biting deterrent for kids`, `bitter nail polish`)
> - **Concern page** — diagnosis and definition (`onychophagia`, `why nails are bitten`)
> - **Plan page** — protocol and process (`how to stop nail biting`, `stop biting nails in 30 days`)
> Post 2.2 sits closest to the PDP. Keep it comparative and honest — including where bitter polish *does not* work — or it becomes a duplicate PDP.

---

# Phase 3 — The prostaglandin-free lash cluster

**Effort:** 3–4 days · **Impact:** High · **Blocked on:** the extensions question (below)

This is the most defensible content position we have. The consumer movement away from prescription-style lash serums is real, well-documented, and our differentiator is a **fact about the formula**, not a marketing claim.

| # | Title | Primary keyword | Routes to |
|---|---|---|---|
| 3.1 | What Prostaglandins Are, and Why Lash Serums Contain Them | `prostaglandin free lash serum` | Double-Lash |
| 3.2 | Can a Lash Serum Change Your Eye Colour? | `lash serum that doesn't change eye color` | Double-Lash |
| 3.3 | Growing Brows Back After Over-Plucking | `eyebrow growth serum without hormones` | Double-Brow |

## Rules for this cluster — non-negotiable

This is the cluster most likely to create legal exposure, because the interesting content is *about competitors' ingredients*.

1. **Describe the ingredient class, never a named brand.** "Prostaglandin analogues such as bimatoprost" — never "Latisse causes…". Discuss chemistry, not companies.
2. **Cite the literature, do not paraphrase it into a stronger claim.** The published associations are with *some* users and *some* serums. Do not round that up.
3. **Do not claim Double-Lash is vegan.** It contains snail secretion filtrate. Cruelty-free is true and sayable; vegan is not.
4. **Do not claim extensions compatibility** until the brand confirms it. Post 3.1 has a natural slot for it — leave the slot empty rather than guess.
5. **"Prostaglandin-free" is a factual statement about our formula.** Everything else in the cluster is context. Keep that line clear.

**Blocked:** post 3.1 is best written with an answer on the extensions question. See the open questions in `SEO-RESEARCH-PASS-2.md`.

---

# Phase 4 — French

**Effort:** 4–6 days · **Impact:** Medium-High · **Blocked on:** nothing technical

Two separate pieces of work. The second is bigger than it looks.

## 4a. FR versions of Phases 1–3 (2 days)

Ship the plan page and the top nail-biting posts in French **at the same time as English**, not later. `vernis anti ronge ongle` already converts on the paid side, and Quebec is a real market with a real regulatory expectation.

**These must be written in French, not translated.** The July pass already found this: the "correct" translation `vernis anti-ongles rongés` is better French but is not what people type. `vernis amer` and `stop ongles rongés` are.

Priority FR terms: `comment arrêter de se ronger les ongles` · `vernis amer` · `onychophagie traitement` · `stop ongles rongés` · `succion du pouce remède` · `sérum cils sans prostaglandine`

## 4b. French concern pages (2–4 days) — structural

`/nail-concern/$slug` is English-only across all 19 pages. `hreflang` currently self-references to avoid 404s, which is a workaround, not a solution.

This is **not content work** — it is a route + data problem, and it should probably be its own session:
1. Add FR fields to `nail-concern-seo.js` (all 19 × title, description, h1)
2. Add FR concern body copy — the largest single piece of translation in the project
3. Create the `fr-ca.nail-concern.$slug.jsx` route
4. Point `hreflang` at the real French URLs instead of self-referencing

**Sequencing note:** doing 4b first would make 4a cheaper, because the FR concern pages give the FR blog posts somewhere to link. But 4b is the slower, less visible work. If you want a result this quarter, do 4a first and accept the duplication.

---

# Phase 5 — The pencil cluster

**Effort:** 1–2 days · **Impact:** Medium · **Blocked on:** nothing

112 orders at 1.4–14.7% ACOS, served by a single PDP with no supporting content. Cheap to fix.

| # | Title | Primary keyword | Routes to |
|---|---|---|---|
| 5.1 | A French Manicure Without Polish, in Two Minutes | `natural french manicure pencil` | Nail White Crayon |
| 5.2 | White Nail Pencil vs Nail Whitening Treatment | `nail whitening pencil` | Nail White Crayon, Mava-White |

Post 5.2 does a second job: it routes *yellowed-nail* intent away from the pencil (which only covers discolouration cosmetically) and towards Mava-White. That distinction already exists in the pencil's FAQs; this gives it a page.

---

# Phase 6 — Nail repair and post-acrylic

**Effort:** 3–4 days · **Impact:** Medium · **Blocked on:** nothing

| # | Title | Primary keyword | Routes to |
|---|---|---|---|
| 6.1 | How to Save Thin, Peeling Nails After Acrylics | `how to fix damaged nails after acrylics` | Scientifique K+, Mava-Strong |
| 6.2 | Why Formaldehyde-Free Matters in a Nail Hardener | `formaldehyde free nail hardener` | Scientifique K+ |
| 6.3 | Hard Nails Are Not Strong Nails: Urea and Flexibility | `urea nail treatment` | Mava-Flex |

Post 6.3 is the most differentiated idea in this phase. "My nails are too hard" is a real and under-served problem, almost every competitor sells hardness as the goal, and Mava-Flex is a genuinely unusual product. Low volume, near-zero competition.

**Watch for overlap:** `/nail-concern/damaged-brittle-nail` and `/nail-concern/thick-inflexible-nail` now carry these terms in `primaryTerms` as of today's pass. The concern pages diagnose; these posts prescribe. If a post starts explaining *what* the condition is, it is drifting into the concern page's territory.

---

# Phase 7 — Clean-beauty category pages

**Effort:** 1–2 days · **Impact:** Medium · **Blocked on:** a brand decision

Not blog work. `/color` and the polish collections have no SEO configuration comparable to the PDPs, and the clean-beauty terms (`toxic free nail polish`, `breathable nail polish`) have nowhere to live.

**Decision needed first:** MAVALA's own copy says *"toxic free, cruelty free, worry free"* and *"allows nails to breathe naturally"*. It does **not** make a `13-free` claim, and the research doc's recommendation to target `13 free nail polish` would mean asserting something we have not verified. Either the brand confirms the exact free-from count, or we build this on `toxic free` and `breathable` only — both of which are already in our own product copy and are safe.

---

# Phase 8 — Skincare

**Effort:** 5+ days · **Impact:** Low-Medium · **Recommendation: do not start here**

The research doc gives this cluster equal weight to the others. It should not have.

- No demand signal outside the doc itself — the Amazon data has nothing
- Most contested category in the plan, against far better-resourced competitors
- Weakest product-market fit: someone searching `anti aging day cream` is not looking for a Swiss nail care laboratory
- The SKUs have no SEO configuration at all yet, so the *cheap* work (config, not content) has not even been done

**If you want to test this cluster, do it cheaply first.** Add `bestseller-seo.js` entries for the Nutrition line, prebiotic hand cream and alpine micro-mist — a half-day of config — and watch GSC for a quarter. Only commission content if impressions appear. Do not write five posts on a hypothesis.

---

## Cross-cutting rules

**Internal linking.** Every post links to at least one PDP with a descriptive anchor (`formaldehyde-free nail hardener`, not "click here" or "shop now"), and to at least one sibling post. Orphan posts are worth close to nothing. The existing 8 posts should be audited for this too.

**AEO structure.** Every post opens with a direct 2–3 sentence answer to its title question before any preamble, and carries a `FAQPage` block. The mechanism already exists in `app/lib/seo.js` — `faqJsonLd()` — and is proven on the PDPs. Reuse it; do not build a second one.

**Bilingual from the start.** Every post ships EN + FR together. The nail-concern pages are the cautionary tale: shipping EN-only created an `hreflang` workaround that is still in place months later.

**Handles.** Verify every product handle against `all_products_new.json` before linking. Three separate bugs in July came from config keyed to handles that do not exist, and they all failed silently.

---

## Realistic sequencing

| Week | Work | Output |
|---|---|---|
| 1 | Phase 1 | Plan page live, EN + FR. PDP link fixed. |
| 2–3 | Phase 2 | 3 nail-biting posts |
| 4–5 | Phase 3 | 3 lash posts *(pending the extensions answer)* |
| 6 | Phase 5 | 2 pencil posts |
| 7–8 | Phase 4a | FR versions of everything above |
| — | Phase 4b | Own session. Structural, not content. |
| Later | Phases 6, 7 | As capacity allows |
| Q4 review | Phase 8 | Only if the cheap config test shows impressions |

**Where to stop if capacity is short:** Phase 1 alone is worth more than Phases 6–8 combined. It fixes a broken promise on the highest-volume product, targets the largest informational cluster we have, and is the only item on this list that is currently costing us conversions as well as traffic.

---

## Measurement

Baseline to beat, from `GSC-CHECKLIST.md` (3 months to 24 Jul 2026): 413 clicks · 15,700 impressions · 2.6% CTR · position 13.7 · **zero non-branded queries in the top 8.**

Review at **30 days** (indexation and first impressions — do not judge rankings yet) and **90 days** (the real read).

The single metric that matters: **how many non-branded queries appear in GSC at all.** Today it is zero. Clicks and position are secondary until that number is not zero.
