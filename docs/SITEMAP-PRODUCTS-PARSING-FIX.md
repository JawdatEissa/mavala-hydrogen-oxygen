# Product sitemaps served invalid XML — root cause and fix

**Date:** 2026-07-26
**Severity:** High. **Zero product URLs were being discovered from either product sitemap.**
**Status:** Fixed in code, regression-tested. **Not yet deployed.**
**Files:** `app/routes/sitemap.$type.$page[.xml].jsx` (fix), `app/routes/[sitemap.xml].jsx` (hardening), `scripts/test-sitemap-hreflang.mjs` (new test)

---

## What GSC was telling us

```
/sitemap/products/1.xml   Jul 26, 2026   1 error   0 discovered URLs
/sitemap/products/2.xml   Jul 25, 2026   1 error   0 discovered URLs
```

> Sitemap can be read, but has errors
> **Parsing error** — We were unable to read your Sitemap. It may contain an entry we are unable to recognize.
> Examples: **Line 2**

Everything else was green: `blogs/1.xml`, `collections/1.xml`, `custom.xml` (80 URLs), `pages/1.xml`.

**The pattern is the diagnosis.** `products` is the *only* sitemap type that goes through a custom transform in our code. Every type that Hydrogen generates untouched works. The one we modify is the one that is broken.

---

## Root cause

Hydrogen's `getSitemap()` builds every sitemap from this constant — verified directly in `node_modules/@shopify/hydrogen/dist/development/index.js`:

```js
var SITEMAP_PREFIX = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`;
```

**Hydrogen already declares `xmlns:xhtml`.** Our route did not know that:

```js
// Add xmlns:xhtml namespace if missing.          ← the comment says "if missing"
let updated = body.replace(                       // ← but nothing checks
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"',
);
```

The search string is a **prefix** of the real root element, so it matched, and the namespace was appended a second time. What we served on line 2:

```xml
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:xhtml="http://www.w3.org/1999/xhtml">
```

A duplicate attribute is a **fatal XML well-formedness error** — not a warning, not a lenient-parser situation. Every conforming parser rejects the document at that element, which is on line 2. That is exactly what GSC reported, down to the line number.

Reproduced before changing anything:

```
=== LINE 2 OF WHAT WE SERVE TO GOOGLE ===
<urlset xmlns="..." xmlns:xhtml="..." xmlns:xhtml="...">

xmlns:xhtml declared 2 times on line 2
>>> DUPLICATE ATTRIBUTE — fatal XML well-formedness error at LINE 2
```

---

## Why it went unnoticed

Three things had to line up, and all three are worth remembering.

**1. The `try/catch` was theatre.** The old code wrapped the transform in `try/catch` with the comment *"Fall through to original response on any parsing error."* But `String.prototype.replace` never throws. It cannot. It silently produced malformed output and the catch block was never reachable for this class of bug. **A try/catch around string manipulation buys you nothing — you have to check the result.**

**2. The failure is invisible everywhere except GSC.** The route returns HTTP 200. The response looks like XML. It opens in a browser. Nothing in logs, nothing in monitoring, no failed build. The only symptom is a number in a GSC table that nobody reads weekly.

**3. Nothing depended on it visibly.** Products remained crawlable via internal links, sitemap index, and Shopify's own canonical structure, so traffic did not fall off a cliff. The loss is crawl efficiency and discovery latency — real, but slow and easy to attribute to something else.

---

## The fix

### 1. Stop touching the root element

Hydrogen declares the namespace. We now **verify** it instead of re-adding it, and throw if a future Hydrogen release ever drops it — which would make our `<xhtml:link>` elements reference an undeclared prefix, a different parse error.

```js
function assertXhtmlNamespace(xml) {
  if (!/<urlset[^>]*xmlns:xhtml=/.test(xml)) {
    throw new Error('Hydrogen sitemap no longer declares xmlns:xhtml on <urlset>. …');
  }
}
```

### 2. Validate the output before returning it

This is the real fix. `validateSitemapXml()` runs on every transformed sitemap and checks:

| Check | Catches |
|---|---|
| Duplicate attribute on `<urlset>` | **The bug that caused this outage** |
| XML declaration present | Truncated or mangled prefix |
| `<url>` / `</url>` balance | Regex eating a closing tag |
| URL count matches the original | Entries silently dropped or duplicated |
| Unescaped `&` in `href` | The other classic sitemap parse error |

If anything fails, we log loudly and **serve Hydrogen's untouched output**. A sitemap without hreflang annotations is a minor loss. A sitemap that will not parse costs the entire product crawl. That trade should never have been implicit.

### 3. Made the transform idempotent and defensive

- Skips a `<url>` block that already contains `xhtml:link`, so if Hydrogen ever starts emitting alternates via its own `locales` option we do not add a conflicting second set.
- If the EN→FR URL rewrite does not apply, the block is returned untouched rather than emitting a wrong alternate.

### 4. Hardened the sitemap index against the same class of bug

`[sitemap.xml].jsx` appends our custom sitemap by replacing `</sitemapindex>`. If Hydrogen ever changes that markup, the replace silently no-ops and `/sitemap/custom.xml` — **80 URLs, including all 19 nail-concern and 12 face-concern pages** — drops out of the index with no error anywhere. The anchor is now asserted and logged.

---

## Regression test

`scripts/test-sitemap-hreflang.mjs` — runs standalone, no build, no Storefront API, no network:

```bash
node scripts/test-sitemap-hreflang.mjs
```

19 checks, all passing. The first two reproduce the original outage and assert the validator catches it, using Hydrogen's real `SITEMAP_PREFIX` as the fixture:

```
regression: the 2026-07-26 outage
  ok   validator rejects the duplicate xmlns:xhtml the old code produced
  ok   the duplicate really is on line 2 (matches the GSC error)
```

The rest cover valid output, byte-identical root element, alternate correctness, idempotency, non-product URLs being left alone, the Hydrogen-upgrade guard, and each validator rule.

> One note on process: the test initially reported a failure on *"collection URL gets no alternates"*. That was a faulty assertion — a document-wide regex matching from the collection `<loc>` forward into the next block's `<xhtml:link>` — not a code defect. Verified by printing the actual output before changing anything. Worth recording, because "the test failed so the code is wrong" would have sent the fix in the wrong direction.

---

## Audit of the other sitemap routes

| Route | Verdict |
|---|---|
| `sitemap.custom[.xml].jsx` | **Healthy.** Expected URL count computed offline from the source data: **80**. GSC reports **80**. Exact match — nothing is silently dropping. No XML-unsafe characters in any nail-concern, face-concern or blog slug. Every blog post has a `lastmod` date. |
| `[sitemap.xml].jsx` | Working, but relied on an unasserted anchor. **Hardened**, behaviour unchanged. |
| `sitemap.$type.$page[.xml].jsx` — non-product types | Never modified, always valid. Untouched by this fix. |

---

## What to do after deploying

**This changes the GSC plan.** [`GSC-SUBMISSION-PLAN-2026-07-26.md`](GSC-SUBMISSION-PLAN-2026-07-26.md) originally said *"do not resubmit the sitemap"* — correct at the time, wrong now. Resubmitting an unchanged sitemap does nothing; resubmitting a **fixed** one is the entire point.

**Order matters — do this first, before the URL submissions.**

1. **Deploy** (`npm run build` locally, then deploy).

2. **Verify the fix is live.** Open `https://mavala.ca/sitemap/products/1.xml?cb=1` in a browser. Chrome and Firefox both render XML with a built-in parser, so a malformed document shows an explicit parse error. Confirm line 2 shows `xmlns:xhtml` exactly **once**.

3. **GSC → Sitemaps → resubmit** these two:
   ```
   sitemap/products/1.xml
   sitemap/products/2.xml
   ```
   You can also just resubmit `sitemap.xml` and let the index pull them.

4. **Check back in 2–3 days.** "Discovered URLs" should go from **0** to the real product count. That number is the confirmation — status flipping to "Success" alone is not enough, because it said "Success" for the *other* sitemaps while these two sat at zero.

5. **Then** proceed with the Day 1 / 2 / 3 URL submissions in the GSC plan. Manual submission still matters for the pages that changed today, but a working sitemap does the heavy lifting for the rest of the catalogue.

---

## Why this matters more than it looks

Every product page on the site — including all 28 we optimised today — has been undiscoverable via sitemap for as long as this transform has been live. Google fell back to internal links, which works but is slower, prioritises worse, and gives no `lastmod` signal.

The practical consequence for today's work: **`/products/mava-med` in particular would have taken a long time to be found**, because it is not linked from the homepage or a category hero and had no sitemap entry Google could parse. That is precisely why the GSC plan puts it first in the manual queue — and now the sitemap will back that up rather than working against it.

Two other things this deploy quietly fixes: French PDP alternates have never been declared to Google (the annotations were in a document it refused to parse), and `<lastmod>` has never been usable for products, so Google had no signal that any of these pages changed today.
