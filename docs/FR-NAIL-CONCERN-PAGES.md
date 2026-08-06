# French nail-concern pages — Phase 4b shipped

**Date:** 2026-08-06
**Plan:** [`CONTENT-PLAN-2026-H2.md`](CONTENT-PLAN-2026-H2.md) Phase 4b
**Status:** Built and verified locally. **Not yet deployed.**

All 19 `/nail-concern/$slug` pages now have a French twin at `/fr-ca/nail-concern/$slug`.

---

## What this fixes

The concern pages were English-only. To stop `hreflang` pointing at a 404, the English route did this:

```js
enUrl: url,
frUrl: url,   // self-reference
```

That is not a neutral workaround. A self-referencing `fr-CA` alternate **tells Google there is no French version of the page** — so for months the 19 pages most likely to catch French research-intent traffic (`ongles mous`, `mycose des ongles`, `ongles rongés`) declared themselves English-only to the one search engine that matters in Quebec. It also blocked the French 33-day guide from linking to the concern page at all.

Both are now fixed.

---

## What was built

| File | Role |
|---|---|
| `app/data/nail-concern-fr.js` | **New.** All French copy for 19 slugs — `name`, `h1`, `titleTag`, `metaDescription`, `concern`, `solution`, `primaryTerms` |
| `app/routes/fr-ca.nail-concern.$slug.jsx` | **New.** French route, self-canonical, French JSON-LD |
| `app/routes/nail-concern.$slug.jsx` | `frUrl` now points at the real French URL |
| `app/routes/sitemap.custom[.xml].jsx` | 19 French URLs added, both sides declaring the other |
| `app/components/{LanguageToggle,LanguageBanner}.jsx` | Toggle knows the route, so FR users are no longer dumped on the homepage |
| `app/components/StopNailBitingPlan.jsx` | The French guide links to the French concern page again |
| `scripts/verify-nail-concern-fr.cjs` | **New.** 231 assertions |

Sitemap: **82 → 101 URLs.**

### Translation decisions

**Written in French, not translated.** The July pass established this the hard way — the "correct" translation is often not the searched form. These pages target `ongles mous`, `ongles cassants`, `ongles dédoublés`, `ongles striés`, `mycose des ongles`, `ongles rongés`.

**Product names stay English.** They are proper nouns and appear that way on the packaging, the PDPs and the French blog.

**Titles and descriptions were written to the limit, not translated and trimmed.** French runs 15–20% longer than English for the same meaning — the same trap that put the guide's French title 4 characters over on its first pass. All 19 are inside 70 / 155 chars, asserted.

**The slug stays English** (`/fr-ca/nail-concern/soft-nail`). It keeps the EN and FR URLs a matched pair for `hreflang` and lets both share one entry in `nail-concerns.json`. Translating slugs would mean a second lookup table and a migration for URLs that are already indexed on the English side.

**The visible `<h1>` mirrors the English shouting style** (`ONGLE MOU ?`) so the two language versions look like twins. `fr.h1` holds the clean sentence-case version, ready for whenever the English "stop shouting" design decision in [`GSC-CHECKLIST.md`](GSC-CHECKLIST.md) is made.

### Medical caution

Every English page that refers the reader to a dermatologist does so in French too — **asserted, not assumed.** `nail-fungus` keeps its deliberately conservative framing and gains no efficacy or cure claim in translation; there is a check for that specifically. This was the one part of the job with a real-world consequence if it drifted.

### A French URL never serves English

If a slug is ever missing from `nail-concern-fr.js`, the route **404s** rather than falling back to English body copy. A page declaring `lang="fr-CA"` while reading in English is worse than no page — for a Quebec reader, under Bill 96, and for Google. Covered by a test.

---

## Verification

```
node scripts/verify-nail-concern-fr.cjs
```

231 assertions, all passing. Beyond coverage and character limits, it checks the things that fail quietly:

- **English leaking into French prose** — brand and product names are stripped first, then the body is scanned for English function words
- **`hreflang` reciprocity both ways**, and that the English route no longer contains `frUrl: url`
- **The dermatologist referral survives translation** on all five pages that carry it
- **Sitemap** has all 38 concern URLs, no duplicate `<loc>`, `xmlns:xhtml` exactly once
- **The language toggle knows the route** — otherwise French users silently land on the homepage

Separately confirmed by calling the French route's `meta()` for three slugs: French title, `/fr-ca/` canonical, `og:locale` `fr_CA`, `BreadcrumbList` + `FAQPage` with `inLanguage: fr-CA`, French questions and answers, real English alternate. And that an unknown slug throws 404.

`npm run build` not run — `node_modules` is a Windows install. Parse-checked with sucrase. Route registration confirmed against the generated route config.

---

## Deploy checklist

1. `npm run build` locally, then deploy.
2. Spot-check with a cache-buster: `https://mavala.ca/fr-ca/nail-concern/bitten-nail?cb=1` — French body, French title, `lang="fr-CA"`.
3. Confirm the English page's `<link rel="alternate" hreflang="fr-CA">` now points at the `/fr-ca/` URL rather than itself.
4. **Resubmit `sitemap/custom.xml`** — this deploy adds 19 URLs, which is exactly the case where a resubmit is worth it. Watch "Discovered URLs" move to 101.
5. Request indexing for a handful of the highest-value French pages rather than all 19 — the daily quota is ~10–12:
   - `/fr-ca/nail-concern/bitten-nail`
   - `/fr-ca/nail-concern/soft-nail`
   - `/fr-ca/nail-concern/damaged-brittle-nail`
   - `/fr-ca/nail-concern/nail-fungus`
   - `/fr-ca/nail-concern/splitting-breaking-nail`

   The sitemap will carry the rest.

---

## Still open

- **Face concerns** (`/face-concern/$slug`) are still English-only and still emit no alternate. Same pattern, smaller cluster — the fix is now a template.
- The `h1` sentence-case fields exist in both `nail-concern-seo.js` and `nail-concern-fr.js` but are still not wired to the visible heading in either language. That remains a design decision, not an SEO one.
