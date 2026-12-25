# Mavala Stop — SEO / GEO pass, 4 September 2026

**Data:** Google Search Console, Web search, 3 June – 2 September 2026, filtered to
`+https://mavala.ca/products/mavala-stop`.
**Companion docs:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) (this pass ships its Phase 2.2 and part of Phase 2.1), [`SEO-RESEARCH-PASS-2.md`](SEO-RESEARCH-PASS-2.md), [`STOP-NAIL-BITING-PLAN.md`](STOP-NAIL-BITING-PLAN.md).

---

## Headline: the problem the content plan was written to solve is solved

The content plan's baseline, from 24 July 2026, was:

> Every one of the top 8 queries is branded. **There are no non-branded terms at all.**
> The single metric that matters: how many non-branded queries appear in GSC at all. Today it is zero.

Three months later, on this page alone:

| | Queries | Impressions | Clicks | Share of impressions |
|---|---|---|---|---|
| Branded | 92 | 1,380 | 28 | 41% |
| **Non-branded** | **302** | **2,024** | **20** | **59%** |
| Total | 394 | 3,404 | 48 | — |

Non-brand is now the majority of impressions, and the top eleven non-brand terms
all rank on page one. `nail biting polish` (221 impressions, position 6.8),
`bitter nail polish` (111, position 7.1), `bitter nail polish kids` (73,
position 4.1), `nail polish for nail biting` (58, position 4.6). The Phase 1
plan page and the July keyword work did what they were supposed to do.

**So the diagnosis has changed, and the plan should change with it.** The
question is no longer how to get found. It is why 59% of impressions produce
0.99% CTR.

---

## Finding 1 — the bottleneck is CTR, not rank

Impressions are up roughly 5× since June (17/day at the start of the window,
~100/day at the end). Clicks are flat. Average position on the PDP is **6.69**
with **1.55% CTR**; a position-6 result in a retail SERP normally earns 3–6%.

**742 impressions across 38 queries sit at position ≤10 with zero clicks.**
The worst offenders are all page-one:

| Query | Impressions | Position | Clicks |
|---|---|---|---|
| anti nail biting polish | 77 | 7.9 | 0 |
| nail polish to stop biting nails | 67 | 6.0 | 0 |
| stop nail biting polish | 66 | 9.7 | 0 |
| nail polish for nail biting | 58 | 4.6 | 0 |
| nail biter polish | 35 | 8.1 | 0 |
| no bite nail polish | 35 | 9.8 | 0 |
| nail biting deterrent | 24 | 4.5 | 0 |
| best nail biting deterrent for kids | 14 | 4.7 | 0 |
| nail biting deterrent kids | 11 | 3.3 | 0 |

Ranking fourth and getting no clicks is a snippet problem, and there were three
concrete causes.

### 1a. The title did not contain the words people were searching

The title was `Nail Biting Deterrent for Kids & Adults — MAVALA Stop | Canada`.
It led on **deterrent** — about 64 impressions across every variant of that word.
Meanwhile **polish** and **bitter** carried well over 1,000 impressions and
appeared nowhere in it. `most bitter nail polish` alone is 141 impressions.

**Changed to:** `Bitter Nail Polish to Stop Nail Biting — Kids & Adults | MAVALA` (63 chars).
`Canada` was dropped deliberately: 3,228 of 3,404 impressions are already
Canadian and the `.ca` domain carries that signal without spending nine
characters.

### 1b. The meta description was truncated, and led with a stale price

`products.$handle.jsx` truncates descriptions at 155 characters. The old copy
ran **249**, so it rendered as:

> Nail biting deterrent for kids and adults — MAVALA Stop CA$24.49. Bitter clear nail polish for nail biting and thumb sucking prevention in kids. Safe from…

Everything after "Safe from…" — dermatologically tested, vegan, Swiss-made
since 1959, free shipping — was never shown to anyone. And **CA$24.49 was
wrong**: the live price is CA$25.99. A stale price spent 10 of the 155
characters on a number Google already renders from the Offer in the Product
schema, and a visible price mismatch is a trust problem in its own right.

**Changed to** a 151-character description that renders whole and carries no
hard-coded price. Same fix applied to the French title, which was missing
`vernis amer` — the term the content plan established Quebec actually types.

> ⚠️ **`mava-med` has the same stale-price bug** (`CA$44.99` hard-coded in its
> meta description). Not touched in this pass; worth checking against the live
> price. No other product hard-codes a price.

### 1c. There are no star ratings, and there is no honest way to add them yet

This is the **largest remaining CTR lever and it is deliberately not taken.**

`all_products_new.json` carries `"rating": 4.79, "review_count": 34` for Mavala
Stop, and the Product schema does not emit `aggregateRating`. Adding it would
put stars in the product snippet and would plausibly move CTR more than
everything else in this document combined.

**Do not do it from that data.** 198 of 203 products in that file carry
review counts, and most of them are the identical `95 reviews / 4.74` — a
site-wide average captured by the scraper, not per-product reviews. Google
requires `aggregateRating` to reflect reviews the site actually collected and
displays on the page, and there are no reviews displayed on the PDP at all.
Emitting it would risk a manual action for fabricated review snippets.

**The real fix is a review collection app** (Judge.me, Okendo, Shopify Product
Reviews) with reviews rendered on the PDP, after which `productJsonLd()` gains
a genuine `aggregateRating` block. That is a separate piece of work and it is
probably the highest-value SEO item outstanding on the site.

---

## Finding 2 — Google AI Mode is already citing this page, and answering without the click

Roughly **50 conversational fragments sit on this page at position 1–3 with
zero clicks.** That shape — ultra-short follow-ups, long context-bearing
questions, and multilingual fragments, all ranking at 1 and never clicked — is
the documented signature of Google AI Mode query fan-out appearing in the
regular Performance report.

A sample, all at position 1–3:

```
is it safe · is it safe to eat · child safe · for a 2 year old · for child
for 1 year old baby · 10 year old · 4 years · when can i use this
how long does it last · how long should i use it · how long to continue
how often do you have to apply · how often to reapply · ingredients
what are the ingredients? · what is the most effective · how much is it
where can i buy it in canada · ou en acheter au quebec · incanada
canadian brand? · give me the products · is this the correct one?
cadê as imagens · cuantas horas dura · es acto para niños
para criança de 2 anos · מתאים לילדים · من سن كام · 加拿大哪里能买到
yes · sure · ㅇㅇ · 线下
```

**This is good news read correctly.** The page is being used to ground AI
answers, in at least eight languages, and it is winning that placement without
anyone optimising for it. The questions being asked are also a free, unusually
honest list of what the page fails to answer:

| What AI Mode is being asked | Was it on the page? |
|---|---|
| Exact minimum age; specifically 1 and 2 year olds | Partly — buried in a clause |
| Whether it is safe if licked or swallowed | **No** |
| How long **one coat** lasts (vs. the 33-day course) | **No** — only the course |
| How often to reapply | **No** |
| How to remove it | **No** (and `how to remove mavala stop` converts at 25% CTR) |
| Full ingredient answer | **No** |
| Where to buy in Canada, and price | **No** |
| Which is the most bitter / most effective | **No** |
| Whether it smells, whether it expires | **No** |

Note also `is mavala stop toxic` at position **69** and `is mavala nail polish
non toxic` at position **70** — brand-name safety questions the site does not
answer, so somebody else does.

### What was done

Nine FAQ entries added to `hero-product-faqs.js` for `mavala-stop`, bilingual,
answering exactly the list above. They render in the PDP accordion **and** feed
`FAQPage` JSON-LD through the existing `faqJsonLd()` path, so the visible
answers and the structured ones cannot drift. Each is written to stand alone
when quoted out of context, because that is how it will be used. The block
takes the PDP from 19 to 28 FAQs.

`llms.txt` gained six problem→answer routing lines covering the same questions,
plus entries for both new guides.

---

## Finding 3 — three different audiences arrive on one product page

| Segment | Queries | Impressions | Clicks | CTR | Avg position |
|---|---|---|---|---|---|
| **Kids / toddler / "N year old"** | 67 | 353 | 6 | 1.70% | **4.2** |
| Reviews / "does it work" / "best" | 24 | 104 | 3 | 2.88% | 13.3 |
| **Thumb sucking** | 12 | 64 | 0 | **0.00%** | **12.8** |
| Where to buy / retail | 15 | 55 | 1 | 1.82% | 10.5 |
| Safety / ingredients | 17 | 54 | 1 | 1.85% | 9.2 |
| Non-English | 23 | 23 | 0 | 0.00% | 5.4 |
| Competitor brand names | 12 | 31 | 1 | 3.23% | 9.6 |
| Adult-specific | 4 | 20 | 1 | 5.00% | 5.7 |

Three of these cannot be served well by a product page, no matter how good it is.

**Kids is the largest segment and it already ranks at 4.2.** A parent asking
"is this safe for a 2 year old" does not want to be sold a bottle; they want an
answer, and they leave to find one. That is a 1.70% CTR on the best rankings in
the account.

**Thumb sucking ranks at 12.8 with zero clicks** because nothing on the site is
*about* thumb sucking — the PDP mentions it in a clause. 64 impressions is the
floor, not the ceiling: it is what leaks through with no page behind it.

**"Most bitter" is a comparison query and a PDP structurally cannot win it.**
`most bitter nail polish` is 141 impressions at position 12.5, the largest
non-brand term the site does not rank properly for. The pages that do rank are
third-party listicles — where, worth noting, MAVALA Stop is generally ranked
first. Twelve more queries arrive through competitor brand names (`stop and
grow`, `vitry anti bite`, `brittlestop`, `modelones`). Those people are
comparing, and they are being sent to a page that cannot compare.

### What was done

Two new bilingual guides, both from the content plan, promoted by this data.

**`/blog/nail-biting-in-children`** + `/fr-ca/...` — the parent's decision, not
the protocol. What is normal at each age and when a habit is worth acting on at
all; the age bands (under 3 do not use it, 3–5 only with the child on side,
6–10 where it works best, teenagers treated as adults); why the floor is 3 —
taste buds are not fully developed and a toddler gets used to the taste, so the
deterrent stops deterring, which is an *efficacy* reason and not a toxicity one;
thumb sucking as a distinct habit that soothes rather than fidgets; and how to
introduce it without it becoming a punishment. 8 FAQs, HowTo-shaped protocol,
FAQPage + BlogPosting + BreadcrumbList schema.

**`/blog/do-bitter-nail-polishes-work`** + `/fr-ca/...` — Phase 2.2 of the
content plan, and the page that answers the comparison query. It follows the
plan's guardrail literally: *keep it honest, including where bitter polish does
not work, or it becomes a duplicate PDP.* So it says plainly that **no
manufacturer publishes its denatonium benzoate concentration, MAVALA included,
so no honest ranking by bitterness exists** — and that bitterness is not the
variable that decides outcomes anyway, since every serious product is already
past the threshold where more of it changes behaviour. It offers four criteria
that do decide outcomes (coat longevity, visibility, wearability over polish,
formulation), and a section on who it does not work for: compulsive biting,
where the evidence-backed approach is habit reversal training and not a
cosmetic; skin picking at the nail fold, which the polish does not cover; and
anyone expecting fast repair, since a nail takes about six months to grow out.

That section costs sales. It is also the reason the page has a chance of being
cited by an answer engine, which a page concluding "ours is the most bitter"
does not.

**Keyword assignment, extending the content plan's guardrail:**

| Page | Owns |
|---|---|
| `/products/mavala-stop` | commercial — *bitter nail polish*, *nail biting deterrent for kids* |
| `/nail-concern/bitten-nail` | diagnosis — *onychophagia*, *why nails are bitten* |
| `/blog/stop-nail-biting-plan` | protocol — *how to stop nail biting*, *in 30 days* |
| `/blog/nail-biting-in-children` | the parent's decision — *age*, *thumb sucking*, *is it safe for kids* |
| `/blog/do-bitter-nail-polishes-work` | evaluation — *does it work*, *most bitter*, *best deterrent* |

---

## Finding 4 — device and geography

Mobile is 2,490 impressions at position **5.99**; desktop is 892 at position
**12.13**. Two full pages of difference. Mobile CTR (1.49%) still beats desktop
(1.12%) despite six positions of advantage being wasted, which is consistent
with the snippet problems in Finding 1 — on mobile the truncated description
and the missing star rating cost proportionally more, because there is less
else on screen.

Canada is 3,228 of 3,404 impressions at position 6.55. Everything else is
noise, except that the US shows 54 impressions at position 28.7 and the UK 19 at
45.6 — which is correct behaviour for a `.ca` store and not a gap to close.

---

## Changes shipped in this pass

| File | Change |
|---|---|
| `app/data/bestseller-seo.js` | `mavala-stop` title rewritten to lead on *bitter nail polish*; meta description cut to 151 chars and stale `CA$24.49` removed; `frTitle` rewritten around *vernis amer* |
| `app/data/hero-product-faqs.js` | 9 bilingual FAQ entries added to `mavala-stop` (19 → 28), answering the AI Mode question set |
| `app/components/GuideArticle.jsx` | **new** — generic guide renderer (prose / cards / steps / linked items / comparison table), visually identical to the three bespoke guide components |
| `app/data/nail-biting-children.js` | **new** — bilingual content + 8 FAQs |
| `app/data/do-bitter-polishes-work.js` | **new** — bilingual content + 7 FAQs |
| `app/routes/blog.nail-biting-in-children.jsx` (+ `fr-ca.`) | **new** — BlogPosting + BreadcrumbList + FAQPage |
| `app/routes/blog.do-bitter-nail-polishes-work.jsx` (+ `fr-ca.`) | **new** — same |
| `app/data/blogs.json` | both posts registered (12 → 14), which gives them the blog index, related-post cards and both sitemap entries for free |
| `app/data/blog-translations.js` | FR titles/excerpts for both slugs |
| `app/routes/[llms.txt].jsx` | 6 new problem→answer routing lines; both guides in the Guides section |
| `app/routes/products.$handle.jsx` | `PDP_EXTRA_GUIDE_LINKS` — appends guide links after the existing linkified 33-day-plan promise, so the kids and comparison traffic reaches the pages written for it |

### Verification

- ESLint clean on every file touched (0 errors, 0 warnings).
- Automated check confirms: title/description lengths under the truncation
  points, EN/FR section parity on both posts, every FAQ bilingual, `FAQPage` /
  `BlogPosting` / `BreadcrumbList` all emitting with the right entity counts,
  all four routes present, both cover images present, `blogs.json` consistent,
  and every internal link resolving to a real product handle or route.
- **`npm run build` was not run** — `node_modules` in this working copy holds a
  Windows `sharp` binary, so the build cannot complete under Linux. Run
  `npm run build` on the Windows machine before deploying.

### Pre-existing issue found, not fixed

`app/data/hero-product-faqs.js` has a **duplicate `mavaderma` key** — unquoted
at line 260 and quoted at line 1008. The second wins, so the first block of
FAQs has never rendered. Present in `HEAD`, so it predates this pass. Worth a
look, since it is silently dropping content.

---

## Measurement

The content plan's old metric — "how many non-branded queries appear at all" —
is retired. It was zero, it is now 302, and it will keep going up on its own.

**The metric for this pass is CTR at fixed position.** Specifically:

1. **PDP CTR** — currently 1.55% at position 6.69. The title and description
   fix should be visible within 2–4 weeks of recrawl. Target: 3%+ at the same
   position. If position holds and CTR does not move, the missing star rating
   is the remaining cause and the review app becomes urgent.
2. **The 38 zero-click page-one queries** — 742 impressions currently producing
   nothing. Any of them producing clicks is the signal.
3. **Thumb sucking** — currently position 12.8, zero clicks, no page. With a
   page, it should enter page one. This is the cleanest read on whether the
   children guide worked.
4. **`most bitter nail polish` and the comparison cluster** — currently 12.5
   and unclicked. This is the read on the honest-answer page. Expect it to move
   slowly; comparison queries are held by established listicles.
5. **AI Mode fragments** — hard to measure directly, but watch whether the
   question-shaped queries at position 1–3 start converting at all now that the
   answers are on the page rather than only inside an AI answer.

Review at **30 days** for indexation and first impressions, **90 days** for the
real read. Do not judge the two new posts on rankings before 30 days.
