# The lash serum guide, and the Double-Lash PDP — Phase 3

**Date:** 2026-08-29
**Plan:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) Phase 3
**Status:** Built and verified locally, images in place. **Not yet deployed.**

| | URL |
|---|---|
| **English** | `/blog/prostaglandin-free-lash-serum` |
| **French** | `/fr-ca/blog/prostaglandin-free-lash-serum` |
| PDP touched | `/products/double-lash` (and `/products/double-brow` via linking) |

---

## The measured gap this exists to close

The Search Console export for `/products/double-lash`, three months to 2026-08-26, is the clearest diagnosis we have had on any page:

| | |
|---|---|
| Page | 20 clicks · 1,462 impressions · **1.37% CTR** · avg position 7.22 |
| Search appearance | 100% Product snippets — 17 clicks / 831 impressions |
| Non-branded | **106 queries · 0 clicks · 148 impressions** |
| Devices | Mobile 12 clicks / pos 6.09 · **Desktop 0 clicks / 137 impressions / pos 16.23** |
| Countries | Canada 63% of impressions and 11 of 12 clicks |

Two findings matter, and the second one was a surprise.

**1. The page ranks for its own name and for nothing else.** Every non-branded keyword query in the export is a variation of the product name — `double lash` (22 imp, position 38), `eyelash double`, `double cils`, `double lashed`, `double lash serum`. There is not one impression for `lash serum`, `eyelash growth serum`, `prostaglandin free lash serum`, `lash serum that doesn't change eye color` or any other category term. That is not a ranking problem; there was no page on the site that could rank for them. The Product schema is working — the appearance data is 100% product snippets — but a PDP cannot answer an ingredient-safety question, so it never enters those results.

**2. Assistants are already reading this page, and asking it things it does not answer.** 81 of the 106 non-branded queries are conversational rather than keyword-shaped, and they sit at **positions 1 to 8**:

> `is this brand good` · `i have sensitive eyes` · `which is best` · `why is there 2` · `ingredient` · `prices` · `is this original?` · `is this the original?` · `is this a good product` · `lash care` · `overnight lash serum` · plus 72 non-Latin queries, mostly Arabic asking for product images

Nobody types "why is there 2" into Google. These are questions put to an assistant that then reached this product. Four of them are now answered in crawlable text on the PDP, and the FAQs were written from this list rather than from imagination:

| Logged query | New PDP FAQ |
|---|---|
| `ingredient` (pos 1) | *What are the active ingredients in Double-Lash?* |
| `is this original?` (pos 8), `is this the original?` (pos 20) | *Is this the original MAVALA Double-Lash?* |
| `why is there 2` (pos 2), `which is best` (pos 6) | *Should I buy Double-Lash or Double-Brow?* |
| `i have sensitive eyes` (pos 2) | *Can I use Double-Lash if I have sensitive eyes or wear contact lenses?* |

> The `is this original?` queries are worth flagging separately to whoever handles marketplace policy. People arriving at the official Canadian PDP to check whether a bottle they bought elsewhere is genuine is a signal about third-party listings, not about this page.

---

## The guide

Phase 3 proposed three posts. This merges 3.1 (*What Prostaglandins Are*) and 3.2 (*Can a Lash Serum Change Your Eye Colour?*) into one page — they answer the same question for the same reader and separately would have split the cluster. 3.3 (Double-Brow / over-plucked brows) stays a separate job.

**Primary keyword:** `can a lash serum change your eye colour`
**Secondary:** `prostaglandin free lash serum` · `lash serum without prostaglandin` · `lash serum side effects` · `is lash serum safe` · `isopropyl cloprostenate` · `how to read a lash serum label` · `lash serum for sensitive eyes` · `lash serum after extensions`

**French:** `sérum cils sans prostaglandine` · `sérum cils danger` · `sérum cils effets secondaires` · `sérum pousse cils`. The Health Canada citation carries more weight in French — Quebec buyers of imported serums are precisely the audience for it.

Title/description inside the SERP window both languages: **56 / 154 EN, 62 / 141 FR.**

### Structure

1. Direct answer — the AEO block, and the one that had to be scrupulously accurate
2. What is actually in most lash serums
3. **What is reported — and what does not go away** (the evidence split)
4. How to read a lash serum label in thirty seconds
5. The 8-week routine — 8 steps, mirrored by the `HowTo` JSON-LD (`P8W`)
6. What to expect, and why it takes this long
7. What to use — 5 products
8. If you wear, or have worn, lash extensions
9. Eight FAQs, bilingual

### The two sections that make it worth publishing

**The evidence split.** Reported effects are separated into a plain "reverses when you stop" column and an emphasised "does not reverse" one, because that is the distinction anyone deciding actually needs and it is the one marketing copy blurs. The permanence of iris darkening is *quoted* from the American Academy of Ophthalmology rather than asserted by us.

**The label section.** Anything ending in `-prost`; anything containing `cloprosten`. Front-of-pack wording — "hormone-free", "clean", "clinically tested" — does not answer the question, and a serum can be all three and still contain an analogue. This is the most linkable and most quotable thing on the page, and it is useful to a reader whether or not they ever buy from us. That is deliberate: a page that only pays off if you buy the product does not earn links or citations.

### The Canadian angle, which is the strongest thing here

Health Canada's Cosmetic Ingredient Hotlist lists **"prostaglandins, their salts, derivatives and analogs" as prohibited in cosmetics** — added in the April 2014 update, on the stated grounds that they appear on the Prescription Drug List and have solely therapeutic functions.

That reframes "prostaglandin-free" from a marketing bullet into a compliance fact, on a Canadian site, for a Canadian audience — and it explains the real risk without naming anybody: a serum bought from a cross-border marketplace has not been assessed against that list.

> ⚠️ **Re-confirm the current Hotlist entry before deploying.** It was verified from Health Canada's own *Changes to the Cosmetic Ingredient Hotlist* page, which is a primary source, but the main Hotlist page truncated before the P section on fetch and regulatory text changes. This is the one claim on the page where being out of date would be embarrassing rather than merely wrong.

---

## Phase 3 non-negotiables, and how they are enforced

The content plan calls this "the cluster most likely to create legal exposure, because the interesting content is *about competitors' ingredients*." Four of its five rules are mechanically checkable and `scripts/verify-lash-serum-guide.cjs` now checks them:

| Rule | Enforcement |
|---|---|
| Describe the ingredient class, never a named brand | Asserted against a list of 12 competitor brand names. **There is not one in the file.** Molecule names are required and allowed. |
| Cite the literature, do not paraphrase it into a stronger claim | Iris permanence must appear as a quote *with* the AAO attribution; reversible effects must still be described as reversing; no "will change your eye colour" or "always causes" phrasing. |
| Do not claim Double-Lash is vegan | Asserted absent in guide copy, and the PDP schema now states *not vegan* explicitly. |
| Do not claim extensions compatibility beyond what is known | Held to the oil/cyanoacrylate fact; no "safe for all extensions" or durability claim. |
| "Prostaglandin-free" is a factual statement about our formula | Asserted still present and framed as chemistry. |

One more guard that is not in the plan but should be: **the page keeps the honest counterweight.** It says plainly that bimatoprost is an approved drug, that it works, and that for someone who wants that result and understands the trade-off it is a legitimate choice made with a prescriber. The verifier asserts that sentence is still there in both languages. Without it the article is an attack piece, and an attack piece is both less credible and less defensible.

---

## PDP changes

The Double-Lash entry was already the best-configured product in the file after the July pass — the prostaglandin-free positioning, the eye-colour property and the extensions answer were all there. This pass did four things.

**Reconciled the config with the current carton.** The repo description predates the current formulation. The pack now names *a vitamin tripeptide combined with panthenol* and *a nutritive extract rich in proteins, hyaluronic acid and collagen*, and — importantly — carries **"Efficacité cliniquement prouvée dès 7 semaines"**. That clinical claim was nowhere in the config. It is now in `schemaDescription`, in a `Clinically proven` property, and in the results FAQ.

**Made the not-vegan fact explicit.** An answer engine reading "96% ingredients of natural origin" will infer vegan unless told otherwise, and the nutritive extract is snail secretion filtrate. `schemaDescription` and a `Vegan: No` property now say so. This is the file where someone would copy the Scientifique K+ vegan confirmation across; the verifier stops that.

**Front-loaded the meta description.** It now leads with *prostaglandin-free lash serum … cannot change eye colour* and the clinical figure, all inside the 155-character window that `stripHtml` actually serves. Same in French, where the field was previously generic.

**Added six `alternateNames` and four FAQs** aimed at the query shapes in the export, plus a `Regulatory note` property carrying the Health Canada fact so it is available to schema consumers, not only to readers.

### Also for AI agents specifically

`/llms.txt` gains four citable facts (the Double-Lash formula and timing, the Health Canada prohibition, the AAO position, the lash growth cycle), three problem→product rows including the sensitive-eyes and authenticity routes, and the guide in the Guides section. That file is the cheapest surface on the site for this kind of work and it is now 21.7 KB.

---

## Images

Three of the four supplied graphics are used. All were PNG at 0.5–1.9 MB and were converted to progressive JPEG at 1200 px — **4.4 MB down to 619 KB across the three**, which matters because the cover is the LCP element.

| Slot | File | Used by |
|---|---|---|
| **Cover** | `double-lash-serum-ophthalmologically-tested.jpg` | index card, hero, `og:image`, `BlogPosting.image` |
| In-article, label section | `double-lash-serum-bottle-and-carton.jpg` | Sits with "how to read a label" — the carton *is* the evidence |
| In-article, after the week blocks | `double-lash-before-after-8-weeks.jpg` | The before/after |

The lifestyle shot is the cover because it is the only one with a face in it and it carries the *ophthalmologically tested* badge, which is the reassurance this particular reader is looking for. The packshot earns its place in the label section rather than as decoration: the article tells you to read the carton, and that image is the carton.

### The 7-vs-8 week discrepancy, and how it is handled

The before/after graphic headlines **"VISIBLE RESULTS IN 8 WEEKS"** and **"CLINICALLY PROVEN • RESULTS AFTER DAILY USE FOR 8 WEEKS"**. The carton says **clinically proven from 7 weeks**.

These do not contradict each other — *from 7 weeks* means efficacy was demonstrated from that point onward, so photographing at 8 is the conservative end of a claim the brand substantiates, and "clinically proven" is supported by the pack. It is a coherence problem rather than a substantiation one. Handled as follows:

- **The body copy uses the pack figure only** — 30 days for first results, clinically proven from seven weeks. The verifier fails if "clinically proven" is ever paired with eight weeks in the copy, or if a third number appears.
- **The caption reconciles the two in real text**, so the discrepancy is explained rather than left for a reader to notice: *"MAVALA states efficacy as clinically proven from seven weeks of daily use; the graphic photographs eight."*
- The "8-week routine" framing elsewhere on the page is a *routine length*, not an efficacy claim, and reads correctly alongside both.

**Worth fixing in the graphic when it is next revised:** change 8 to 7 so the asset matches the pack. Nothing is wrong today; it is just two numbers for one fact.

### The fourth graphic is held

The **week 1 → week 4 "results timeline"** — Week 1 hydration, Week 2 strengthening, **Week 3 visible density growth**, Week 4 fuller and longer lashes — is not used and should not be until it is rebuilt.

It promises at weeks 3 and 4 what the carton says is clinically proven from 7, so it undercuts the brand's own substantiated claim with an unsubstantiated earlier one. It is also implausible on the biology this very article explains: an eyelash spends roughly four to ten weeks in its active growing phase, so at week 3 a serum has only influenced a minority of the lash line and "visible density growth" has not had time to happen. Publishing it next to the article would have the page contradicting itself on screen.

**The fix is a re-render, not a caption.** The same four-stage structure works on the real timeline — weeks 1–2 conditioning, weeks 3–4 strengthening, weeks 5–7 visible difference, week 8+ continuing — and that version is *better*, because it matches the pack and sets expectations people will not abandon the product over. The article's own week-block section is written on exactly that scaffold and can be handed to whoever rebuilds it.

---

## Facts used, and where each came from

MAVALA facts are quoted from `all_products_new.json` and from the current carton. The external ones:

| Fact | Source |
|---|---|
| Prostaglandins, their salts, derivatives and analogs are **prohibited in cosmetics** in Canada, added April 2014 | Health Canada, *Changes to the Cosmetic Ingredient Hotlist* |
| Bimatoprost is the only FDA-approved eyelash growth product; eye redness and dark eyelid skin "disappear after discontinuing"; **iris darkening "cannot be reversed"**; OTC serums often contain isopropyl cloprostenate, which is not FDA approved and untested | American Academy of Ophthalmology, *What You Should Know About Eyelash Growth Serums* |
| Anagen (growing) phase ≈ 4–10 weeks; a whole lash lives ≈ 4–11 months; a pulled lash returns in ≈ 6 weeks | Consumer optometry summary of the lash growth cycle |

Deliberately **not** claimed: that Double-Lash is vegan; any figure for how much longer or fuller lashes become; any statement about how long a set of extensions lasts; and any regulatory claim beyond quoting the Hotlist.

---

## Verification

```
node scripts/verify-lash-serum-guide.cjs    # 135 checks — all passing
node scripts/verify-lash-serum-render.cjs   #  75 checks — all passing
```

Plus the full sweep — all ten verifiers pass, 951 checks total.

The render script server-renders both languages and asserts against the HTML: one `<h1>`, eight `<h2>`s, nineteen `<h3>`s, **all eight FAQ answers present in the SSR HTML** (the accordion is CSS-hidden, not unmounted — which matters more here than usual, since the whole point is being citable by assistants), the AAO attribution and the irreversibility quote rendered, the Health Canada prohibition rendered, no competitor brand rendered, no vegan claim rendered, and both `meta()` functions emitting four valid JSON-LD blocks.

Full `npm run build` was **not** run — `node_modules` here is a Windows install. Parse-checked with sucrase and server-rendered instead. **Build locally before deploying.**

---

## What to do next

1. **Re-confirm the Health Canada Hotlist entry** (see above). One check, and it is the page's strongest claim.
2. **Build and deploy.** Note this deploy may also carry earlier pending work — the Scientifique K+ amendments and the Nailactan guide, if those have not shipped.
3. **Verify with a cache-buster** — `https://mavala.ca/blog/prostaglandin-free-lash-serum?cb=1`.
4. **Rich Results Test** on both guide URLs and on the Double-Lash PDP. Use the Rich Results Test, not a page-source reader.
5. **In GSC**, request indexing for the two guide URLs and a recrawl of `/products/double-lash` and `/products/double-brow` — their schema now carries five new properties and four new FAQs.
6. **Set the baseline before it moves.** Save today's Double-Lash query export. The specific number to beat is **0 non-branded clicks from 106 non-branded queries**.

### The measure

Unlike the nail clusters, this one has a clean before-and-after on a single page, so it is worth measuring properly:

- **30 days** — does the guide get indexed, and does *any* category query (not a product-name variant) appear for either URL?
- **90 days** — non-branded clicks above zero, and PDP CTR above 1.37% at a comparable position.
- **Ongoing** — watch whether the conversational query set grows. If assistants start surfacing the guide as well as the PDP, that is the clearest signal the AEO work is landing, and it will show up as those position-1 one-impression queries multiplying.

Also worth a look at some point: **desktop is 137 impressions at position 16.23 with zero clicks**, against mobile at position 6.09. That gap is not a content problem and is not addressed by anything here.

---

## Still open

- **The week-1-to-4 timeline graphic** — needs a re-render on the real timeline before it can be used anywhere, including Amazon.
- **The 8→7 week change** on the before/after graphic, next time it is revised.
- **`is this original?` appearing in Search Console** — a marketplace/brand-protection signal rather than an SEO one, but somebody should see it.
- **Desktop performance on the Double-Lash PDP** — position 16 vs 6 on mobile, 0 clicks from 137 impressions.
- **Phase 2** (the three nail-biting posts) and **Phase 3.3** (Double-Brow / over-plucked brows) are still not started. With four guides live the pattern is well established; 3.3 should reuse it rather than shipping a short post.
