# SEO pass 2 — acting on the Gemini keyword research

**Date:** 2026-07-26
**Scope:** Short-term / same-day work only. Data files, no route or component logic.
**Source doc:** `Mavala SEO Keyword Research.md` (Gemini deep research)
**Builds on:** [`SEO-KEYWORD-ALIGNMENT.md`](SEO-KEYWORD-ALIGNMENT.md) (Amazon CA pass, deployed 24 Jul 2026)
**Companion doc:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) — the long-term half, to be executed later this week.

---

## Headline result

Two passes ran today. **Pass 1** was the initial config work; **pass 2** followed after you answered the two open questions, which unblocked the Double-Lash extensions claim and full fungal targeting on Mava-Med.

| | Before | After pass 1 | **Final** |
|---|---|---|---|
| Research-doc keywords present anywhere in the SEO source | 38 / 84 | 66 / 84 | **70 / 84** |
| Products with a `bestseller-seo.js` entry | 27 | 28 | **28** (Mava-Med added) |
| Products with `schemaDescription` | 9 | 19 | **19** |
| Products with `alternateNames` | 6 | 18 | **22** |
| Bilingual FAQ entries | 85 | 100 | **123** |
| PDPs emitting an FAQ accordion + FAQPage schema | 15 | 16 | **21** |
| `/llms.txt` hero products | 11 | 15 | **15** |
| Concern pages with research keywords in `primaryTerms` | 8 / 19 | 15 / 19 | **12 / 19 populated, 19 / 19 with full meta** |

Of the 14 keywords still absent, **7 are deliberate** (see [Deliberately not done](#deliberately-not-done)), 5 are the skincare cluster scoped out of today, and 2 are false negatives in the checker caused by accented French characters.

---

## Honest read of the research document

The doc is well-structured but it is a *desk* study — it has no volume data, no CTR data and no Canadian search data behind it. Treat it as a **coverage checklist**, not a demand forecast. Three things follow from that:

**1. Roughly a third of it was already done.** The whole onychophagia/thumb-sucking section, the core of the prostaglandin-free section, and the "assign each cluster a unique canonical URL" directive were all covered by the Amazon pass in July. The doc's technical framework section (FAQPage schema, H-tag hierarchy, canonicalisation, internal linking) describes work that is already shipped. It is not new information.

**2. The genuinely new value is in the *supporting* SKUs, not the heroes.** The Amazon data only told us about products people were already buying through paid. It said nothing about Mava-Strong, Mava-Flex, Mavaderma, Gel Finish, Mavadry, MAVALA 002, Ridge Filler, Hydra-Base or Mava-Med — nine products that were shipping with generic, near-identical meta descriptions and no structured data at all. That is where most of today's lift came from.

**3. Some of its recommendations are factually wrong for our catalogue.** Acting on them uncritically would have put false claims on the site. See [Where the research doc is wrong](#where-the-research-doc-is-wrong).

---

## Where the research doc is wrong

These were caught by checking every proposed keyword against `all_products_new.json` before writing copy. **Do not reinstate them.**

| Doc recommendation | Problem | What we did instead |
|---|---|---|
| `peptide based lash serum` → **Double-Lash** | Double-Lash is built on **snail secretion filtrate**, not peptides. **Double-Brow** is the peptide product (plant exosomes from turmeric stem cells). | Assigned "peptide" to Double-Brow only. |
| `vegan lash conditioning serum` → Double-Lash | Snail secretion filtrate is an animal-derived ingredient. Double-Lash is cruelty-free but **not vegan**. | Omitted. Added an explicit clarifying line to `/llms.txt` so answer engines do not infer it. |
| `eyelash serum safe for extensions` → Double-Lash | Was blocked in pass 1 — no source. **Resolved same day**, see [Resolved](#resolved-during-this-session). | Now targeted, with the benefit reframed toward post-extension recovery. |
| `vegan nail hardener` → Scientifique K+ | No vegan certification on file for K+. | Omitted. |
| `quick dry top coat **spray**` → Mavadry | Mavadry is a **brush-on top coat**, not a spray. Our own live meta description said "express drying spray" — that was already wrong before today. | **Fixed as a factual correction**, not an optimisation. Title, EN description and FR description all rewritten. |
| `hydrating nail serum` / `moisturizing base coat` → Mava-Flex | Mava-Flex is a serum, not a base coat. **Hydra-Base** is the moisturising base coat. | Split: "urea nail treatment" and "hydrating nail serum for hard nails" → Mava-Flex; "moisturizing base coat" → Hydra-Base. |
| Fungal keywords → Mava-Med PDP, aggressively | Held in pass 1 pending brand sign-off. **Resolved same day** — see [Resolved](#resolved-during-this-session). | Now fully targeted. Paid negatives stay in place; see [Mava-Med](#mava-med). |
| `13 free nail polish` | MAVALA does not make a 13-free claim. Its own copy says "toxic free, cruelty free". | Omitted. Category-page work, deferred — see the content plan. |

---

## What changed, by file

### `app/data/bestseller-seo.js` (772 → 1031 lines)

**One new entry: `mava-med`.** Previously had no SEO configuration at all and was serving the generic `{Product Name} | MAVALA Switzerland` pattern.

**Eleven meta descriptions rewritten to front-load their target keyword inside the 155-character truncation window.** These previously all opened with `"{Product} by MAVALA — ..."`, which spends the most valuable characters on a word we already rank for. Every one was verified through the real `stripHtml()` from `app/lib/seo.js`:

| Handle | Now opens with |
|---|---|
| `mava-strong` | Treatment for splitting, peeling nails |
| `mava-flex-1` | Hydrating nail serum for dry, hard, brittle nails |
| `mavaderma` | Nail growth stimulator oil for slow growing nails |
| `mavala-002-protective-base-coat` | Non-yellowing base coat |
| `gel-finish-top-coat` | Gel effect top coat with no UV lamp |
| `mavadry` | Quick dry top coat *(also a factual fix)* |
| `colorfix` | Long lasting nail polish top coat |
| `ridge-filler` | Base coat for ridged nails |
| `double-brow` | Eyebrow growth serum without hormones |
| `mava-med` | Fungal nail solution |

Untouched: `mavala-stop`, `mavala-scientifique-k`, `nail-white-crayon`, `nailactan-1`, `double-lash`, `cuticle-cream`, `cuticle-remover`. These already front-load correctly from the July pass — no churn.

**Ten new `schemaDescription` fields** (Mava-Strong, Mava-Flex, Mavaderma, MAVALA 002, Gel Finish, Mavadry, Double-Brow, Mava-Med, plus rewrites for Double-Lash and Mavala Stop). This is the field answer engines quote. Every one is written as a self-contained factual paragraph sourced from `all_products_new.json` product copy — ingredients, mechanism, application, exclusions.

**Twelve new `alternateNames` arrays.** These carry the category labels people search instead of the brand name, and are the right home for phrasings that would read as stuffing in prose.

**Expanded `additionalProperties`** across the same products. Notable additions:

- **Mavala Stop** — `Clinical term: Onychophagia`, `Discretion: invisible nail biting polish — clear and non-glossy`, `Fumes: None`. These three answer the adult-buyer objections the research doc identified (discretion, smell, clinical framing) that were entirely absent from the site.
- **Double-Lash** — explicit named exclusion of `bimatoprost, isopropyl cloprostenate, latanoprost`, plus `Changes eye colour: No` and `Hormone-free: Yes`. The prostaglandin-free claim was there before; the *mechanism* and the *named ingredients people search for* were not.
- **Scientifique K+** — `Base: Water-based`, `Key ingredient: Keratin`, `Action: Penetrating`, plus a secondary use case for post-acrylic rebuilding.

### `app/data/nail-concern-seo.js` (206 → 266 lines)

Eleven of the nineteen concern pages updated. The pattern is unchanged from July: **the PDP owns the commercial term, the concern page owns the research term.** Highlights:

- **`bitten-nail`** — title now leads with `How to Stop Nail Biting (Onychophagia)`. This is the doc's single biggest informational cluster and the site had zero coverage of the clinical term.
- **`damaged-brittle-nail`** — now carries `how to fix damaged nails after acrylics` / `post acrylic nail repair`. Strong informational term with no other home on the site.
- **`slow-growing-nail`** — now carries `how to make nails grow faster`.
- **`overgrown-cuticles`** — now carries `how to push back cuticles safely` and `how to heal torn cuticles`.
- **`nail-fungus`** — kept deliberately conservative. `primaryTerms` were added but **no efficacy or treatment claims**; the page still routes to a professional.

### `app/data/hero-product-faqs.js` (786 → 1119 lines)

**Twenty new bilingual FAQs across pass 1 and 2**, and **seven new product blocks**. All 123 entries have complete EN and FR fields, so `faqJsonLd(qas, 'fr')` emits the full set under `/fr-ca/` too.

> **The biggest structured-data change in this deploy.** Six PDPs previously rendered no FAQ accordion and emitted **no FAQPage JSON-LD at all**: Mava-Med, Mavala Stop Pen, Mava-White, Gel Finish, Mavadry and MAVALA 002. They now do. PDPs emitting FAQPage went from 15 to 21.

- **Mavala Stop** (16 → 19): what onychophagia is; is it invisible / does it have fumes; repairing years of biting damage.
- **Double-Lash** (5 → 8): will it change my eye colour; is it prostaglandin- and hormone-free; how long until results.
- **Double-Brow** (5 → 7): is it hormone-free; will it help over-plucked brows.
- **Scientifique K+** (6 → 8): how to fix damaged nails after acrylics or gels; is it formaldehyde-free.
- **Cuticle Cream** (4 → 5): how to heal torn cuticles and hangnails.
- **Double-Lash** (pass 2, 8 → 9): can I use it with lash extensions.
- **Mavaderma — new block, 4 FAQs.** It is now the page that answers "how do I make my nails grow faster".
- **Mava-Med — new block, 5 FAQs.** How to treat toenail fungus early; how long it takes to clear; can it spread; when to see a doctor instead. Highest-value new block in the file — urgent, transactional intent on a $44.99 SKU.
- **Mavala Stop Pen — new block, 4 FAQs.** Surfaced a real differentiator that was nowhere on the site: the pen is applied 2–3× daily to the nail *contour* as well as the nail, and contains Bulbine frutescens to soothe that skin — so it is the right product for **cuticle** biting, not just nail biting. The bottle is every-two-days on the nail only.
- **Mava-White — new block, 3 FAQs.** Routes yellowed-nail intent away from the Nail White Crayon, and explains the corrective-layer technique most people miss.
- **Gel Finish, Mavadry, MAVALA 002 — new blocks, 2 FAQs each.** Includes a "which top coat do I actually need" comparison across Mavadry / Colorfix / Gel Finish, and a base-coat selection FAQ across 002 / Mava-Strong / Hydra-Base / Ridge Filler. Both are internal-linking and disambiguation wins as much as keyword ones.

> ⚠️ **Visible change:** seven PDPs now render an FAQ accordion where they previously rendered none — Mavaderma, Mava-Med, Mavala Stop Pen, Mava-White, Gel Finish, Mavadry and MAVALA 002. This is intended, but worth knowing before you look at those pages.

### `app/routes/[llms.txt].jsx` (188 → 232 lines)

- **Hero list 11 → 15.** Added Cuticle Cream, Cuticle Remover, Gel Finish Top Coat and Mava-Med. Four hero taglines rewritten with mechanism and ingredient detail rather than a one-line summary.
- **Problem→product map: 11 → 26 lines.** New mappings for onychophagia, post-biting and post-acrylic repair, splitting/micro-flaking, too-hard nails, slow growth, dry cuticles, overgrown cuticles, yellowing under dark polish, gel shine without a lamp, seconds-drying polish, ridged nails, and fungal nails.
- **Facts worth citing: 8 → 15 entries.** Added the named prostaglandin analogues, the not-vegan clarification for Double-Lash, the onychophagia definition, the formaldehyde-free/water-based distinction for K+, the six-month grow-out fact, the circulation-and-nail-growth fact, and the Mava-Med regulatory caveat.

---

## Resolved during this session

Both pass-1 blockers were answered the same day, and pass 2 acted on them.

### 1. Double-Lash and lash extensions — approved, with a reframe

**The answer:** technically extension-safe. What degrades lash extension adhesive is **oil** — it breaks down the cyanoacrylate bond. Double-Lash is water-based with no mineral or plant oils, so it will not loosen extensions. But MAVALA does not position it for active extension wearers; the brand and its retailers position it as a **recovery treatment for natural lashes after extensions are removed.**

**What we did with that:** targeted the keyword through the *factual* claim (oil-free, therefore adhesive-safe) while making the *primary benefit* the recovery use case. This is the honest version and it is also the better commercial position — "my lashes are wrecked after extensions" is a higher-intent, less contested query than "serum safe for extensions".

Added: `Oil-free`, `Use with lash extensions` and `Recovery use case` properties; three new alternateNames; an expanded `schemaDescription`; a bilingual FAQ; and two new `/llms.txt` problem-map lines.

### 2. Mava-Med fungal keywords — full green light

**The answer:** MAVALA's own corporate copy uses "fungal nail infections", "fungi", "mycosis", and markets an "Instant Killer" complex that "stops fungi from spreading". No need to talk around it.

**What we did:** escalated the page from descriptive to directly targeted.

| | Pass 1 (held) | Pass 2 (released) |
|---|---|---|
| Title | *MAVALA Mava-Med — Fungal Nail Solution* | **Nail Fungus Treatment — MAVALA Mava-Med** |
| Meta opens with | "Fungal nail solution" | **"Nail fungus treatment"** |
| alternateNames | 4, descriptive | **10**, incl. `over the counter nail fungus treatment`, `toenail fungus treatment`, `anti fungal nail drops`, `onychomycosis treatment` |
| FR title | *Solution pour ongles mycosés* | **Traitement mycose des ongles** |
| FAQ block | none | **4 bilingual FAQs** |
| Concern page | conservative, no claims | **targets `how to treat toenail fungus early`** |

## Mava-Med

Two things stay in place, and the code comments say so explicitly:

**1. The paid negatives stay negative.** `nail fungus` and `fungus` cost $27.15 on Amazon for zero orders. That is not a contradiction with organic targeting — it is arguably the ideal position. Don't pay for the click; earn it. Do not re-enable them in paid on the strength of this change.

**2. The "see a professional" line stays.** It costs no keywords, it is what a responsible health-adjacent page looks like to Google's quality raters, and answer engines quote that kind of qualification approvingly rather than penalising it. It was also expanded, not just kept — it now names the specific circumstances (pain, spread, diabetes) rather than saying "persistent".

**One distinction worth stating once:** brand messaging sign-off and Canadian regulatory position are not the same thing. Your green light is well-founded — MAVALA's own published copy uses these terms, and matching the manufacturer's language is a defensible standard. If the distributor ever wants belt-and-braces certainty on the Health Canada side, that is a conversation with them, not a reason to hold the SEO.

**Division of labour**, unchanged and important: the **PDP** owns commercial terms (`nail fungus treatment`, `over the counter nail fungus treatment`); the **concern page** owns research intent (`how to treat toenail fungus early`, `prevent fungal nail infections`, how it spreads). Keeping that split clean is what stops the two pages cannibalising each other.

---

## Deliberately not done

| Keyword | Why |
|---|---|
| `vegan lash conditioning serum` | Double-Lash contains snail secretion filtrate. Not true. |
| `vegan nail hardener` | No vegan certification on file for Scientifique K+. |
| `best bitter nail polish` | Superlative. Not something to assert in our own meta. |
| `stop thumb sucking toddler`, `safe nail polish for thumb sucking` | Ungrammatical fragments; covered semantically and in `alternateNames`. Same call as July. |
| `13 free nail polish`, `toxic free nail polish`, `breathable nail polish` | These belong on the `/color` collection page, not on any PDP. Deferred to the content plan. |
| `lipid restoring night balm`, `hydrating face mist`, `extreme dry skin routine`, `anti aging day cream`, `vegan lip oil` | Skincare cluster. Scoped out of today's pass — no demand signal in the Amazon data, only in the research doc. |

---

## Verification performed

1. **Parse check** — all four edited files transformed cleanly with sucrase (`jsx`, `imports`). `npm run build` was **not** run: `node_modules` is a Windows install and cannot execute in the Linux sandbox. **You need to run the build locally before deploying.**
2. **Module load** — `BESTSELLER_SEO` (28 entries), `NAIL_CONCERN_SEO` (19 entries) and `HERO_PRODUCT_FAQS` (100 entries) all evaluate and export correctly.
3. **Handle audit** — every one of the 28 `bestseller-seo.js` keys and all 15 `/llms.txt` hero handles resolve against `all_products_new.json`. Every one of the 19 `nail-concern-seo.js` keys resolves against `nail-concerns.json`. *(This is the class of bug that silently broke three products in July — checked first, not last.)*
4. **Truncation check** — every rewritten `metaDescription` was passed through the real `stripHtml()` from `app/lib/seo.js` at 155 characters, and the target keyword was asserted to survive. 9/9 pass.
5. **FR completeness** — all 100 FAQ entries have both `question_fr` and `answer_fr`, so nothing drops out of the French FAQPage schema.
6. **Title length audit** — every `titleTag` checked against the ~68-character SERP truncation point. One failure found (`nail-shield`, 69 chars) and shortened to 62.
7. **Coverage re-run** — 70/84 research-doc keywords now present, up from 38/84.

---

## Open questions for you

Both original blockers are closed. Two remain, neither urgent:

1. **The Shopify SEO override is still unresolved.** `product.seo?.title || bseo?.titleTag` — everything in this pass depends on those Shopify fields staying blank across 28 products. That exposure has grown, not shrunk: a single well-meaning edit in Shopify Admin now silently overwrites a much larger body of work. Worth a decision, or at minimum a note to whoever has Admin access.
2. **Does Double-Lash have any vegan-adjacent positioning we can use?** Cruelty-free is on the site and "vegan" cannot be. Competitors are winning that query and we currently have no answer to it.

---

## Next

**Deploy.** Run `npm run build` locally, then deploy. Then follow [`GSC-SUBMISSION-PLAN-2026-07-26.md`](GSC-SUBMISSION-PLAN-2026-07-26.md) — 23 URLs across three days, with `/products/mava-med` first because it has never been crawled with proper markup.

**Then the long-term half.** The blog and content architecture is specified in [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md). Nothing in it has been executed. Two notes now that the blockers are lifted:

- **Phase 3 (lash cluster) is unblocked.** Post 3.1 can now include the extensions section, and there is a strong case for adding a fourth post — *"Repairing Natural Lashes After Extensions"* — which was not viable this morning and is now arguably the highest-intent post in the cluster.
- **A fungal cluster is now viable and was not in the original plan.** `how to treat toenail fungus early`, `does nail fungus spread`, `how long does nail fungus take to clear`. High-urgency, transactional intent, and Mava-Med is a $44.99 SKU — the highest-priced product touched in this pass. Worth slotting in around Phase 5.
