# The 12-week weak-nail plan — Phase 6 shipped

**Date:** 2026-08-26
**Plan:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) Phase 6
**Status:** **Live.** Deployed 2026-08-26 and submitted to GSC.
**Amended 2026-08-26, same day:** MAVALA Canada confirmed (a) Scientifique K+ is a vegan formula and (b) the in-use test behind *77% of panellists saw stronger nails in 2–3 weeks* is on file. Both are now reflected on the page and in the PDP config — **these amendments need a second deploy.**

| | URL |
|---|---|
| **English** | `/blog/strengthen-weak-nails-plan` |
| **French** | `/fr-ca/blog/strengthen-weak-nails-plan` |
| Legacy URLs | none — this page has only ever been served from these two paths |

---

## What this is

The Scientifique K+ counterpart to the 33-day plan. Same shape, same reasoning, same file layout — a protocol page with `HowTo` + `FAQPage` + `BlogPosting`, bilingual from day one, living under `/blog/` so people can find it.

**It replaces three planned posts with one page.** The content plan proposed Phase 6 as 6.1 *How to Save Thin, Peeling Nails After Acrylics*, 6.2 *Why Formaldehyde-Free Matters in a Nail Hardener* and 6.3 *Hard Nails Are Not Strong Nails*. Written separately those three would have competed for the same queries with three weaker pages — the same mistake the plan itself warned about when it dropped *"The 30-Day Nail Growth Challenge"* from Phase 2. All three subjects are here: 6.1 is the post-acrylic section, 6.2 is an FAQ, and 6.3 is the entire premise of the opening section and the reason Mava-Flex is in the product list.

## Why this page and not another one

`mavala nail hardener` is the highest-click branded term in the account — 433 clicks, 66 orders — and Scientifique K+ had **no supporting content of any kind**. Meanwhile the three non-branded research terms that route to this cluster all run well above the 26.5% Amazon benchmark, which is exactly what the keyword file predicts for research intent hitting a product page:

| Term | Orders | ACOS |
|---|---|---|
| `nail hardener` | 14 | 57.4% |
| `nail strengthener` | 9 | 31.3% |
| `nail repair for damaged nails` | 16 | 33.6% |

Someone typing `nail hardener` is diagnosing a problem, not picking a SKU. Until today the only places to send them were a PDP (wrong intent) or a concern page (right intent, but it defines the condition rather than telling you what to do about it). This is the missing third page.

---

## Cannibalisation guardrail

Four kinds of page now sit on adjacent intent. The assignment, which must not drift:

| Page | Owns |
|---|---|
| `/products/mavala-scientifique-k` | Commercial and branded — `mavala nail hardener`, `formaldehyde free nail hardener`, buying |
| `/products/mavala-scientifique-1` | The original 1959 formula only — `mavala scientifique` |
| `/nail-concern/soft-nail`, `/thin-nail`, `/splitting-breaking-nail`, `/damaged-brittle-nail` | Diagnosis and definition — what the condition is |
| `/blog/strengthen-weak-nails-plan` | **Protocol and process** — `how to strengthen weak nails`, `how to use a nail hardener`, `how often to use nail hardener`, `nail hardener vs base coat` |

The FAQs here are deliberately *routine* questions, and each was phrased so it does not duplicate one of the eight Scientifique K+ FAQs already on the PDP. Where the subject overlaps, the split is: **the PDP asks about the product, this page asks about the routine or the timeline.**

- PDP: *"What is the difference between a nail hardener and a nail strengthener?"* → this page: *"Do I need a hardener, a base coat, or both?"*
- PDP: *"How do I fix damaged nails after acrylics or gels?"* → this page: *"How long do nails take to recover after acrylics or gel?"*

`scripts/verify-strengthen-weak-nails-plan.cjs` asserts no question string is duplicated verbatim. Two identical `FAQPage` entities on one site help neither page.

---

## Keyword targeting

**Primary:** `how to strengthen weak nails`
**Secondary:** `how to use a nail hardener` · `how often to use nail hardener` · `nails peeling in layers` · `how to fix damaged nails after acrylics` · `formaldehyde free nail hardener` · `why do my nails split` · `how long does it take for nails to grow out` · `nail hardener vs base coat`

**French — written in French, not translated.** Following the precedent set in July: the terms targeted are what people type, not what is tidiest. `ongles cassants`, `ongles mous`, `ongles dédoublés`, `durcisseur d'ongles`, `comment fortifier ses ongles`, `ongles abîmés après une pose de gel`.

**Title and description are both inside the SERP window in both languages** — 63 and 143 characters EN, 53 and 140 FR. The verifier holds that line, because the 33-day plan's French title and description both overflowed on their first pass and French runs 15–20% longer than English for the same meaning.

---

## What was built

| Path | File |
|---|---|
| `/blog/strengthen-weak-nails-plan` | `app/routes/blog.strengthen-weak-nails-plan.jsx` |
| `/fr-ca/blog/strengthen-weak-nails-plan` | `app/routes/fr-ca.blog.strengthen-weak-nails-plan.jsx` |
| Shared view | `app/components/StrengthenWeakNailsPlan.jsx` |
| All copy, EN + FR | `app/data/strengthen-weak-nails-plan.js` |
| Regression check | `scripts/verify-strengthen-weak-nails-plan.cjs` |
| Render + schema check | `scripts/verify-strengthen-weak-nails-render.cjs` |

Roughly 2,400 words EN / 2,550 FR, all server-rendered. The existing colour-trend posts average 390.

### Page structure

1. Direct 4-sentence answer, before any preamble (the AEO rule — this is the quotable block)
2. Why nails break at the tip, and why harder is not stronger
3. The 12-week routine — 8 steps, mirrored exactly by the `HowTo` JSON-LD
4. What to expect, four weeks at a time — weeks 1–4, 5–8, 9–12, and after
5. **The four mistakes that stop a nail hardener working** — the differentiated section
6. Which treatment you actually need — six symptoms, six products, descriptive anchors
7. The specific case: after acrylics, gels or dip powder
8. Eight FAQs, bilingual

### The premise, and why it is defensible

The page's argument is that **hard and strong are different properties**, and that a hardener is a course of treatment with a finishing point rather than a product you use forever. That is not a contrarian take invented for traffic — it is MAVALA's own instruction, twice:

> *"Avoid touching cuticles and skin around nails, to avoid them getting too hard."*
> *"Use two to three times a week until nails have obtained the desired hardness. You may then space out applications."*

Nobody else in the category writes this, because everyone else sells hardness as the goal. It is also the only honest way to put **Mava-Flex** in front of the right reader: the content plan called Phase 6.3 *"the most differentiated idea in this phase"* — "my nails are too hard" is a real, under-served problem and Mava-Flex is a genuinely unusual product.

### The formaldehyde question

Handled as a **choice between two formulas, never as a warning about our own product.** MAVALA sells both, and the original Scientifique lists `Formaldehyde (2.2%)` in its own key-ingredients copy. The FAQ states that plainly, explains that the two work by different mechanisms, says K+ is where most people start today, and says the original is still made for people who prefer it.

This captures `formaldehyde free nail hardener` intent without disparaging a live SKU on the same site, and it links both PDPs. The verifier asserts that the `2.2` figure is still present in the source data and that no "harmful/toxic/dangerous formaldehyde" phrasing has crept in.

### Schema

`HowTo` + `FAQPage` + `BlogPosting` + `BreadcrumbList`, in both languages.

`totalTime` is `P12W`. The steps array is the *same array* the page renders, so the schema cannot drift from the visible content.

### Internal linking

- **PDP → guide.** `mavala-scientifique-k` and `mavala-scientifique-k-pen` get a link under *How to use*, EN and FR, via the same `HowToUseText` mechanism the Mavala Stop PDP already uses — extended from one hard-coded phrase to a small `PDP_GUIDE_LINKS` map so the next guide is a data change rather than a code change.
- **Concern pages → guide.** `soft-nail`, `thin-nail`, `splitting-breaking-nail` and `damaged-brittle-nail` get a callout block, EN and FR, matching the one `bitten-nail` already has for the 33-day plan.
- **Guide → PDPs.** Six descriptive anchors (`a penetrating nail hardener`, `a moisturising nail serum with urea`), never "shop now".
- **Guide ↔ guide.** This page links to the 33-day plan; the 33-day plan's repair section already links to Scientifique K+. Orphan posts are worth close to nothing.
- **`/llms.txt`.** Added under the existing `## Guides` section, plus two rows in the problem→product map and one fact worth citing.
- **Sitemap.** Generated from `blogs.json` through the blog loop — no manual entry, which is what stops duplicate `<loc>` elements appearing.

### `FR_ROUTE_PATTERNS` — no change needed

`LanguageToggle.jsx` and `LanguageBanner.jsx` already match `/^\/fr-ca\/blog\/.+/`, so the language toggle resolves this page correctly out of the box. Checked, not assumed.

---

## Images

**Two images, both from the live Scientifique K+ product gallery on Shopify.** They are the second and third shots in the PDP grid (`public/images/mavala-scientifique-k/02.png` and `03.jpg`), resized to 1200 × 1200 and re-encoded as progressive JPEG — 153 KB and 114 KB, down from 554 KB and 547 KB.

| Slot | File | Used by |
|---|---|---|
| **Cover** | `scientifique-k-nail-hardener-in-hand.jpg` | `/blog` index card, article hero, `og:image`, `BlogPosting.image` |
| In-article, protocol | `scientifique-k-nail-hardener-bottle-and-pen.jpg` | Sits with the 12-week routine |
| In-article, recovery | `weak-brittle-nails-before-after.jpg` | Sits with the post-acrylic section — enabled 2026-08-26, see below |

Both live in `public/images/blog/strengthen-weak-nails-plan/`. `scripts/trim-oxygen-client-assets.mjs` keeps that whole folder because the slug is in `blogs.json`.

**Why these two.** They are real product photography with no copy rendered into the pixels, which keeps the page's claim surface confined to the text in the data module — and that is the whole argument (see below). The in-hand shot is warm, human and shows a legible label, which is what an index card and an OG preview need. The still life earns its place in the protocol section for a specific reason rather than as decoration: **both formats are in frame** — the 5 ml bottle and the *MAVALA SCIENTIFIQUE K+ APPLICATOR* pen — and the routine section is exactly where a reader wants to know that the same formula comes in a pen.

> The alt text names the applicator pen deliberately. Confirmed by reading the label in the photograph, not inferred: the pen reads *MAVALA SWITZERLAND / NAIL CARE / MAVALA SCIENTIFIQUE K+ / PRO KERATIN / APPLICATOR*. This is the same class of trap as the MAVAPEN in the 33-day plan's repair shot — if the photograph is ever swapped, re-read the label before reusing the alt text.

### The before/after figure — enabled 2026-08-26

`WEAK_NAILS_IMAGES.recovery` now points at `weak-brittle-nails-before-after.jpg`, sitting with the post-acrylic section. It was held while the *77% of panellists* footnote had nothing behind it; MAVALA Canada has confirmed the in-use test is on file, so it is in.

**How the claim is handled, and why it is worth being careful here.** A performance claim rendered into pixels is invisible to every text-based check, to a screen reader, and to a crawler. So the page states it four times **in real text** — in the direct answer, in the Weeks 1–4 block, in the figure caption, and in FAQ #1 — and never without its qualifier:

> *In an in-use test, 77% of panellists saw stronger nails in two to three weeks.*

Two framings are deliberately avoided. It is never restated as a bare *"visible results in 2–3 weeks"*, and it is never allowed to imply that the **damaged** part of the nail recovers in that window — it does not, and the six-month grow-out fact sits next to it every time. The figure describes the free edge hardening, which is exactly the distinction the article is built on, so the claim reinforces the argument instead of undercutting it.

The alt text describes the photograph and deliberately does **not** repeat the figure; alt text is a description of an image, not a second place to put a claim.

`verify-strengthen-weak-nails-plan.cjs` now enforces the framing rather than banning the number:

- no efficacy percentage beyond 77% (plus the 90% natural-origin and 2.2% formaldehyde facts, neither an efficacy claim)
- every 77% mention names the in-use test **in the same sentence** — a qualifier three paragraphs away is not a qualifier
- no bare "results in N weeks" phrasing anywhere in the copy
- the six-month grow-out fact still present in both languages
- the figure caption carries the number in text, and the alt text does not

> Keep the test report retrievable. Under the Competition Act a performance claim has to rest on adequate and proper testing made *before* the claim is used, and the party making the claim is the one who has to produce it on request. Worth attaching the report to the product record rather than leaving it in an inbox — and worth using elsewhere, since the site currently states it in exactly one place.

### The other two generated graphics — still held

Both are in `Mavala_Project/_generated-listing-graphics/` and neither is referenced by the page. They remain good Amazon A+ assets once corrected, and both fixes are small copy changes rather than substantiation problems.

**1. "How to Use Scientifique K+" (4 steps).** Step 2 reads *"Apply a thin layer to the entire nail, focusing on the tip."* MAVALA's own directions say the opposite:

> *"Brush on MAVALA SCIENTIFIQUE K+ from the centre of the nail to the tip only. Avoid touching cuticles and skin around nails, to avoid them getting too hard."*

That is not a nuance — "paint the whole nail" is **mistake #1** in this article, and the PDP one click away says something else. Re-render step 2 as *"Apply from the centre of the nail to the tip only — avoid the cuticles"*, and have step 3 mention holding the hands downwards, which is the part nobody does. With those two fixes it drops straight into the `protocol` slot.

**2. "Natural Ingredients, Proven Results" (3 panels).** One panel is right, two are wrong.

| Panel | Says | Verdict |
|---|---|---|
| Pistachio Mastic Tree | "Natural resin, strengthens free edge" | ✅ Correct — matches the key-ingredients copy. |
| Pro-Keratin | "Penetrating protein, hardens nail structure" | ⚠️ **"Pro Keratin" itself is legitimate — it is printed on the bottle and on the applicator pen.** The description is not: the hardening agent is **Dimethylurea**, which hardens the nail's own keratin. It is not a protein. Reword to *"Dimethylurea — hardens the nail's own keratin"*. |
| K+ Complex | "Botanical K, restores elasticity" | ❌ Wrong twice. There is no botanical "K" — the K is keratin. And *restores elasticity* is **Mava-Flex's** positioning (urea and saccharides); putting it on K+ blurs the one distinction this article is built on and quietly competes with another SKU. Replace with *"90% natural origin — formaldehyde-free, phthalate-free, paraben-free, vegan"*. |

### Swapping the cover

One line — `WEAK_NAILS_META.image` in `app/data/strengthen-weak-nails-plan.js`. Drop the new file in the folder, point that constant at it, and update `coverAlt` in both languages in `StrengthenWeakNailsPlan.jsx`. The index card, hero, OG card and `BlogPosting.image` all read the same constant. `blogs.json` carries the same path in `metadata.featured_image` and `featured_image_local.filename`, and the verifier asserts the two agree.

> If you would rather serve the images from Shopify Files than from the repo, the `src` values are plain strings and an absolute `https://cdn.shopify.com/...` URL works. The verifier detects a remote URL and checks it is HTTPS instead of checking the disk. The repo path is still the better default — one fewer host in the critical path for the LCP image.

---

## Facts used, and where each came from

Every product claim is quoted from MAVALA's own copy in `all_products_new.json`. Two facts are external and cited as such:

| Fact | Source |
|---|---|
| Fingernails grow at a mean of **3.47 mm/month** | Yaemsiri S, Hou N, Slining MM, He K. *Growth rate of human fingernails and toenails in healthy American young adults.* JEADV 2010;24(4):420-3 (n=22). Rounded to "about 3.5 mm a month" in the copy. |
| A fingernail takes roughly **six months** to grow out completely | MAVALA's own copy, already used across `hero-product-faqs.js` and `/llms.txt`. Consistent with the growth rate above. |

**Vegan — reinstated 2026-08-26.** [`SEO-RESEARCH-PASS-2.md`](SEO-RESEARCH-PASS-2.md) had dropped `vegan nail hardener` for want of confirmation. MAVALA Canada has confirmed it, and the live PDP already displayed *"Vegan formula"*, so the claim is now stated on the guide and configured on the PDP:

| File | Change |
|---|---|
| `bestseller-seo.js` | `Vegan: Yes — vegan formula` property and `Vegan nail hardener` / `Vegan nail strengthener` in `alternateNames`, on **both** `mavala-scientifique-k` and `mavala-scientifique-k-pen`; `schemaDescription` updated |
| `hero-product-faqs.js` | New FAQ: *"Is Scientifique K+ a vegan nail hardener?"* — EN + FR, taking the K+ block from 8 to 9 |
| `[llms.txt].jsx` | K+ added to the vegan list; the "vegan is not a blanket claim" caveat made explicit |
| the guide | Stated inline in the Scientifique K+ routing item, EN + FR |

The FAQ lives on the **PDP, not the guide** — product attributes belong to the product page, and two identical `FAQPage` entities on one site help neither.

> ⚠️ **Vegan is per-product, not a range claim.** Double-Lash contains snail secretion filtrate: cruelty-free, not vegan. The verifier asserts the guide never generalises it, and `/llms.txt` now says so outright so an assistant does not infer it.

---

## Verification

```
node scripts/verify-strengthen-weak-nails-plan.cjs     # 120 checks — all passing
node scripts/verify-strengthen-weak-nails-render.cjs   #  67 checks — all passing
node scripts/verify-stop-nail-biting-plan.cjs          # still passing
node scripts/verify-blog-links.cjs                     # still passing, 172 links resolve
```

The new verifier asserts the things that fail *silently* in this repo, plus two new classes:

- every product handle referenced actually resolves (the July bug class — three separate failures, no errors)
- `HowTo` / `FAQPage` / hreflang well-formed in both languages, hreflang pointing at real routes
- titles and descriptions inside the SERP truncation window, **and** the primary keyword surviving `stripHtml(…, 155)`
- the sitemap parses, declares `xmlns:xhtml` once, has no duplicate `<loc>`, and contains both URLs
- the cover and every in-article image is on disk **and** survives the build trimmer
- EN/FR arrays are the same length and reference the same handles in the same order
- **claims guard** — no percentage-of-users claim, no "results in N weeks", no vegan claim, and formaldehyde discussed as a formula difference rather than a warning about our own product
- **source-copy guard** — the four application facts this page quotes (centre-to-tip, avoid cuticles, 2–3×/week, one minute hands-down) are still present in the PDP copy, and the original Scientifique still lists formaldehyde at 2.2%. If merchandising rewrites either, this page starts contradicting the PDP and the check fails loudly instead
- **cannibalisation guard** — no FAQ question duplicated verbatim from the Scientifique K+ PDP

### The render check

`verify-strengthen-weak-nails-render.cjs` is new and does the thing that had previously only been done by hand: it server-renders the component in both languages and asserts against the actual HTML, then runs both route `meta()` functions and inspects the JSON-LD they emit.

- exactly one `<h1>`, seven `<h2>`s, sixteen `<h3>`s in both languages
- **all eight FAQ answers present in the SSR HTML.** The accordion uses CSS `hidden` rather than unmounting closed panels, so the whole page is crawlable — an accordion that unmounts ships an empty page to Google while the `FAQPage` schema describes content that is not there
- every `HowTo` step name is visible on the page, and the schema's step count matches the rendered list
- the disabled `recovery` figure renders nothing rather than crashing or emitting a stray `undefined`
- all six product links resolve with the right `/fr-ca` prefix on the French page
- no mojibake in the French output (`Ã©`, `â€™`) — the failure mode you only notice in production
- `meta()` emits exactly four JSON-LD blocks per language, `og:image` and `BlogPosting.image` are absolute, `inLanguage` is right, and the breadcrumb tail matches the URL

Rendered output is 3,535 words EN / 3,631 FR including UI chrome.

One assertion in `verify-stop-nail-biting-plan.cjs` was updated: it asserted the 33-day plan was `blogs[0]`, the featured card. This page is newer, so it takes that slot. The check now asserts the entry exists and that `blogs.json` is ordered newest-first, which is the property that actually mattered.

Full `npm run build` was **not** run — `node_modules` here is a Windows install. Parse-checked with sucrase instead. **Build locally before deploying.**

---

## What to do next

1. ~~Decide the images.~~ Done — all three slots are filled.
2. **Build and deploy the amendments.** The vegan claim, the 77% figure and the before/after figure all landed *after* the first deploy, and they touch the PDP config as well as the guide. `npm run build` locally, then deploy to Oxygen.
3. **Verify with a cache-buster** — `https://mavala.ca/blog/strengthen-weak-nails-plan?cb=1`. The CDN serves stale HTML at bare URLs.
4. **Check `/blog`** — the guide should be the featured "Latest" card at 11 min. Same on `/fr-ca/blog`, in French.
5. **Rich Results Test** on both URLs. Expect `HowTo`, `FAQPage`, `BreadcrumbList`, `BlogPosting`. Warnings fine, errors not.
6. **In GSC**, request indexing for the two guide URLs *again* after this deploy (the copy changed materially), plus a recrawl of `/products/mavala-scientifique-k` and `/products/mavala-scientifique-k-pen` — their schema now carries the vegan property and a ninth FAQ — and the four edited concern pages.
7. **Confirm the JSON-LD on the live pages with the Rich Results Test, not by reading the page source in a converter.** Markdown extractors drop `<script type="application/ld+json">`, so "no structured data" from one of those tools means nothing either way.
8. **Do not resubmit the custom sitemap** unless GSC shows an error.

### The measure

Same as Phase 1, on a different cluster. The baseline from `GSC-CHECKLIST.md` is **zero non-branded queries** in the top 8; the filter that matters is Performance → Queries → *Doesn't contain* → `mavala`.

Success for this page is `nail hardener`, `how to strengthen weak nails` or `nails peeling in layers` appearing in GSC **at all**. Read at 30 days for indexation, 90 days for anything real.

There is a second measure here that Phase 1 did not have: **ACOS on the three research terms.** If the paid side can point `nail hardener` (57.4%) and `nail strengthener` (31.3%) at this page instead of the PDP, the landing page finally matches the intent. That is worth testing once the page is indexed.

---

## Still open

- **The two remaining generated graphics**, held in `Mavala_Project/_generated-listing-graphics/` pending the copy corrections above.
- **The 77% figure is used in one place only.** If it is good enough for the guide it is good enough for the PDP — a line in `schemaDescription` for `mavala-scientifique-k` would put it in front of answer engines on the page that actually converts. Left alone here because PDP claim copy is a different review surface and should be signed off deliberately rather than inherited from a blog post.
- **The vegan question** on Scientifique K+ — mavala.com says vegan, our catalogue has no certification on file. A brand answer either unlocks a keyword or closes it for good.
- **Phase 6.3 as its own page.** *Hard Nails Are Not Strong Nails* is folded into this one. If `urea nail treatment` and "my nails are too hard" show impressions, Mava-Flex deserves its own page and this one links to it.
- **The Scientifique K+ Pen is named but not linked from the article body.** It is in the protocol photograph and in the figure caption, and its PDP links *into* this guide, but the guide does not link back. That was deliberate — the "What to use" grid is six distinct jobs and the pen is the same job as the bottle in a different format, so adding a seventh card would blur the section's premise. If the pen's PDP wants the link equity, the clean way is a `mavala-scientifique-k-pen` entry in `WEAK_NAILS_CHOOSE` with its own symptom line ("you want to treat the free edge without a brush, or away from home"), not a card appended to the grid.
- **Phase 2** (the three nail-biting posts) and **Phase 3** (the lash cluster) are still not started.
