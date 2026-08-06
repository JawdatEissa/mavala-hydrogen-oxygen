# fr-CA Localization — Architecture, History & Playbook

Quebec French (fr-CA) support for **mavala.ca** (Hydrogen/Oxygen storefront).  
Last updated: May 2026.

---

## 1. How it works (architecture)

### URL strategy

| English | French |
|---------|--------|
| `/` | `/fr-ca` |
| `/products/mavala-stop` | `/fr-ca/products/mavala-stop` |
| `/color` | `/fr-ca/color` |
| `/nail-care` | `/fr-ca/nail-care` |
| … | … |

- French routes live under the **pathless layout** `app/routes/fr-ca.jsx`, which sets the `mavala_lang=fr` cookie (1 year, SameSite=Lax).
- Most French pages are **thin re-exports** of the English route (same loader + component, different `meta` when needed).
- UI language is detected client-side from the URL via `useLocale()` — not from the cookie alone.

### Core hooks (`app/lib/useLocale.js`)

```js
useLocale()     // → 'fr' | 'en'  (from pathname)
useT()          // → t(en, fr)    (returns fr string on /fr-ca/*)
useLocalePath() // → lp('/foo')   → '/fr-ca/foo' when on French route
```

**Rule:** Any visible string or internal link on a page that should stay in French must use these hooks (or an equivalent `lang === 'fr'` check in loaders).

### SEO layer (`app/lib/seo.js`)

`buildMeta()` emits for every page that uses it:

- Self-canonical URL
- `hreflang`: `en-CA`, `fr-CA`, `x-default`
- `og:locale` / `og:locale:alternate`
- Quebec geo hints (`geo.region`, `ICBM`)

Helpers: `frUrlFor()`, `enUrlFor()`, JSON-LD builders with `lang` awareness.

### Data layers for product copy

| Source | Purpose |
|--------|---------|
| `app/data/bestseller-seo.js` | Hand-tuned **frTitle**, **frDescription**, **frH1** for ~24 hero SKUs |
| `app/data/hero-product-faqs.js` | **question_fr** / **answer_fr** for AEO FAQ blocks |
| `app/data/all_products_new.json` | **title_fr**, **main_description_fr**, **how_to_use_fr**, etc. (6 bestsellers fully filled; others partial or empty) |
| `app/data/product-title-translations.js` | Slug → French **display title** + category subtitle for PLP/card grids (~160 products) |

### Language toggle guard (`LanguageToggle.jsx`, `LanguageBanner.jsx`)

`FR_ROUTE_PATTERNS` lists routes that **actually exist** under `/fr-ca`. If the user toggles FR on an untranslated page, they land on `/fr-ca` (homepage) instead of a 404.

**When you add a new French route, you must update this list in both files.**

---

## 2. What was implemented

### Routing (`app/routes/fr-ca.*.jsx`)

| Route | Notes |
|-------|-------|
| `fr-ca.jsx` | Layout; sets French cookie |
| `fr-ca._index.jsx` | Homepage; French meta |
| `fr-ca.products.$handle.jsx` | PDP; French meta + JSON-LD |
| `fr-ca.nail-care`, `.color`, `.eye-beauty`, `.face-lips`, `.hand-care`, `.foot-care` | Category PLPs |
| `fr-ca.collections.gifts`, `fr-ca.collections.$handle` | Gift sets / collections |
| `fr-ca.nail-diagnosis`, `fr-ca.face-concerns` | Diagnosis quizzes |
| `fr-ca.privacy-policy`, `.terms-and-conditions`, `.shipping-info` | Bill 96 legal pages (full French body copy) |

### Global chrome

| Component | Status |
|-----------|--------|
| `Header.jsx` | Shop categories (`name_fr`), DIAGNOSTIC dropdown, BLOGUE, LA MARQUE, RECHERCHE, CONNEXION; `whitespace-nowrap` fix for wrapping |
| `Footer.jsx` | Full `t()` + `lp()` |
| `LanguageToggle.jsx` / `LanguageBanner.jsx` | Route guards + cookie |
| `ChatWidget.jsx` / `ChatPanel.jsx` | "Assistante beauté" |
| `MavalaCares.jsx` | Sustainability section |
| `root.jsx` | Dynamic `<html lang="fr-CA">` on `/fr-ca/*` |

### Pages & grids

| Area | Status |
|------|--------|
| Homepage (`_index.jsx`) | UI strings via `useT()` |
| Category pages (nail-care, color, eye-beauty, face-lips, hand-care, foot-care, gifts) | Section tabs + intro copy translated |
| `ProductCard.jsx` | French titles (translation map), categories, OOS badge, `/fr-ca/products/` links, "à partir de" prices |
| `color.jsx` cards | Same + shade count strings |
| PDP (`products.$handle.jsx`) | Breadcrumbs, tabs, shade picker, ATC, feature bullets; loader swaps `*_fr` scraped fields; FAQ uses `question_fr` |
| Diagnosis pages | Condition names + filter tabs bilingual |
| Chatbot API | `SYSTEM_PROMPT_FR` when `mavala_lang=fr` cookie |

### SEO / discoverability

| Item | Status |
|------|--------|
| Product sitemap (`sitemap.$type.$page[.xml].jsx`) | hreflang on `/products/*` |
| Custom sitemap (`sitemap.custom[.xml].jsx`) | hreflang for homepage, legal, category URLs |
| Bestseller PDP meta | French title + description in `bestseller-seo.js` |
| Non-bestseller PDP meta | Uses `title_fr` / `main_description_fr` if present; else English fallback |
| JSON-LD | Product, FAQ, breadcrumb aware of `lang` |

---

## 3. Mistakes we hit (and lessons)

### 3.1 Toggle “didn’t work” (felt broken)

**Symptoms:** Switching to FR showed English; clicking a product jumped back to EN.

**Root causes:**

1. **Hardcoded English links** — Homepage bestseller cards pointed to `/products/...` instead of `/fr-ca/products/...`.
2. **English body on French URLs** — PDP showed English descriptions/FAQs because only the title switched; loader did not substitute `*_fr` fields.
3. **404 on category toggle** — Toggle blindly prefixed `/fr-ca` to paths with no French route → user bounced to errors or homepage.

**Lessons:**

- Always use `lp()` or `useLocalePath()` for product/category links when locale should persist.
- Translate in the **loader** for heavy content (descriptions, FAQs), not only in JSX labels.
- Maintain `FR_ROUTE_PATTERNS` in lockstep with new `fr-ca.*` route files.

### 3.2 Ugly product titles (double dash subtitles)

**Symptom:** H1 showed `MAVALA Scientifique K+ — Durcisseur d'ongles à la kératine`.

**Fix:** Keep **clean product name** in `h1Override` / `frH1`; put descriptive keywords in `titleTag` and `metaDescription` only.

### 3.3 Header menu wrapping

**Symptom:** "LA MARQUE" and "SIGN IN" stacked on two lines.

**Fix:** `whitespace-nowrap` on nav links; slightly tighter gaps; shorter FR label ("CONNEXION").

### 3.4 Partial translation feels worse than none

**Symptom:** `/fr-ca/color` had French tabs but English product names ("White Shades", "Nail Colour", "from CA$13.99").

**Fix:** Central `product-title-translations.js` + locale-aware cards; translate price prefix "from" → "à partir de".

### 3.5 Module-level data vs React hooks

**Symptom:** Can't call `useT()` inside static arrays (`NAIL_CONDITIONS`, `GIFT_SUBCATEGORIES`).

**Pattern:** Add parallel fields (`name_fr`, `label_fr`) on data objects; call `t(en, fr)` at render time.

### 3.6 Blog / search still partially English-only

`/the-brand` now has `/fr-ca/the-brand`. Blog routes exist at `/fr-ca/blog` and `/fr-ca/blog/:slug` with French UI chrome, metadata, and full article bodies in `app/data/blog-content-fr/`. **Use `lp('/blog')` and `blogPostPath(slug, lang)` for blog links.**

---

## 4. How to translate more (playbook)

### A. New page route

1. Create `app/routes/fr-ca.<english-route>.jsx`:
   ```js
   export {loader, default} from './<english-route>';
   export const meta = () => buildMeta({ /* French title, description, url, enUrl, frUrl, lang: 'fr' */ });
   ```
2. Add pattern to `FR_ROUTE_PATTERNS` in **LanguageToggle.jsx** and **LanguageBanner.jsx**.
3. Add hreflang pair in `sitemap.custom[.xml].jsx` (if not a Shopify-managed URL).
4. In the English component: `import {useT, useLocalePath} from '~/lib/useLocale'` and wrap strings.

### B. New UI string

```jsx
const t = useT();
<p>{t('Free shipping over $75', 'Livraison gratuite dès 75 $')}</p>
<Link to={lp('/nail-care')}>…</Link>
```

### C. New product display name (grid/card)

Add slug → French title in `app/data/product-title-translations.js`:

```js
'white-shades': 'Teintes blanches',
```

`ProductCard` and color cards pick this up automatically on `/fr-ca/*`.

### D. New bestseller / hero PDP (SEO + AEO)

1. **`bestseller-seo.js`** — add `frTitle`, `frDescription`, `frH1` (short name only).
2. **`hero-product-faqs.js`** — add `question_fr` / `answer_fr`.
3. **`all_products_new.json`** — add `title_fr`, `main_description_fr`, `how_to_use_fr`, `key_ingredients_fr`.
4. Verify `fr-ca.products.$handle` meta in Rich Results / Search Console URL Inspection.

### E. Loader-level French content (PDP)

In `products.$handle.jsx` loader, when `isFrRoute`:

```js
if (isFrRoute && rawScraped) {
  scrapedEnrichment = {
    ...rawScraped,
    main_description: rawScraped.main_description_fr || rawScraped.main_description,
    // …
  };
}
```

Use this pattern for any server-fetched field that shouldn't require component changes.

### F. Checklist before shipping a translation batch

- [ ] Browse page on `/fr-ca/...` — no English leaks in chrome, grids, PDP tabs
- [ ] Click 3 product links — stay under `/fr-ca/products/...`
- [ ] Toggle EN → FR → EN on same page type
- [ ] View source: `<html lang="fr-CA">`, canonical, hreflang tags
- [ ] No 404 from language toggle
- [ ] Run linter on touched files

---

## 5. Still not translated (backlog)

| Area | Notes |
|------|-------|
| `/blog`, `/blog/*` | French routes + translated bodies; regenerate JSON via `node scripts/build-blog-content-fr.mjs` after editing `blog-body-fr-translations.js` |
| `/about` | No `fr-ca.about` |
| `/search` | No French search UI route |
| `/login`, account, cart copy | Mostly English |
| Most PDP **body descriptions** | Only bestsellers + products with `*_fr` in JSON |
| Shopify collection pages (non-custom) | May lack French meta if only English re-export |
| Concern **blog articles** linked from diagnosis | English unless separate FR content created |
| `ProductForm` / cart drawer / checkout | Shopify checkout language is separate (Shopify Markets / checkout localization) |

Prioritize backlog by traffic and ad spend (homepage → hero PDPs → category PLPs → blog).

---

## 6. Organic SEO — will Google show French keywords?

### What is already in place (good)

- **Distinct French URLs** (`/fr-ca/...`) that Google can index separately from English.
- **hreflang** (`en-CA` ↔ `fr-CA`) on meta tags and sitemaps — tells Google which URL to show per language.
- **French `<title>` and meta description** on hero products (`bestseller-seo.js`) and French route meta functions.
- **French on-page content** on `/fr-ca/*` for UI, grids, tabs, FAQs (where data exists).
- **`lang="fr-CA"`** on `<html>` for French routes.
- **JSON-LD** (Product, FAQPage) with language-aware text for bestsellers.

### What Google will do

- For queries in **French**, Google prefers pages with French content, French URLs, and matching hreflang.
- Quebec searchers can see your **French titles/descriptions** in results **if** those pages are crawled, indexed, and relevant to the query.
- This is **organic search** — not automatic for ads.

### Recommended extra SEO work (organic)

1. **Google Search Console**
   - Submit `https://mavala.ca/sitemap.xml` (and verify custom + product sitemaps load).
   - Use **URL Inspection** on key `/fr-ca/products/...` and `/fr-ca/color` — confirm "User-declared canonical" and hreflang.
   - Monitor **International targeting** / hreflang errors (Coverage → alternate pages).

2. **Expand French meta beyond bestsellers**
   - Category pages re-export English `meta` today unless you add French `meta` in `fr-ca.color.jsx` etc.
   - Add Quebec keyword phrases to French titles/descriptions (e.g. *vernis à ongles*, *soins des ongles*, *dissolvant*, *durcisseur d'ongles*).

3. **Fill `*_fr` fields** in `all_products_new.json` for in-stock SKUs that rank or convert.

4. **Internal linking in French** — ensure `/fr-ca` homepage and category pages link to `/fr-ca/products/...` (mostly done).

5. **Do not** duplicate thin English pages at `/fr-ca` without real French copy — Google may ignore or downgrade them.

6. **Bill 96** — legal pages at `/fr-ca/privacy-policy` etc. are done; keep parity when policies change.

### SEO vs “will it just work?”

**Partially.** Infrastructure is correct for bilingual SEO. **Ranking for French keywords still requires:**

- French keyword research (Québec terminology, not European French only),
- French titles/descriptions on every URL you want to rank,
- Enough French body copy for relevance,
- Time for crawl/index (weeks after deploy + sitemap submit).

---

## 7. Google Ads — separate from SEO

**Google Ads does not read your hreflang tags to choose ad language.** Ads and organic SEO are different systems.

### To show French ads to Québec users searching in French

You need **French campaigns or ad groups** in Google Ads:

| Setting | Recommendation |
|---------|----------------|
| **Campaign language** | French |
| **Location** | Québec (and/or Canada with bid adjustments for QC) |
| **Keywords** | French (e.g. *vernis mavala*, *arrêter de se ronger les ongles*, *durcisseur ongles*) |
| **Ad copy** | French headlines & descriptions |
| **Final URL** | French landing pages: `https://mavala.ca/fr-ca/...` or `https://mavala.ca/fr-ca/products/mavala-stop` |
| **Extensions** | French sitelinks, callouts, structured snippets |

### Why French landing pages matter for ads

- **Quality Score** improves when ad text, keywords, and landing page language align.
- Sending a French ad to an English PDP hurts relevance and increases cost per click.

### What you do **not** need for ads

- Extra hreflang work specifically for Ads (organic only).
- Separate domains — `/fr-ca` on the same domain is fine.

### Optional: Google Merchant Center / Shopping

If you run Shopping ads, feed titles/descriptions should include French variants or a French feed for QC campaigns (Shopify Markets or supplemental feeds).

### Tracking

- Use UTM parameters on French ad URLs.
- In GA4, segment by landing page path contains `/fr-ca`.
- Consider conversion tracking per language in Google Ads (URL rules or custom parameters).

---

## 8. Quick file reference

| File | Role |
|------|------|
| `app/lib/useLocale.js` | Hooks |
| `app/lib/seo.js` | Meta, hreflang, JSON-LD |
| `app/data/product-title-translations.js` | PLP/card French titles |
| `app/data/bestseller-seo.js` | Hero PDP SEO (EN + FR) |
| `app/data/hero-product-faqs.js` | Bilingual FAQs |
| `app/data/all_products_new.json` | Scraped bilingual product copy |
| `app/components/LanguageToggle.jsx` | EN\|FR switch + route guard |
| `app/routes/fr-ca.jsx` | French layout + cookie |
| `app/routes/sitemap.custom[.xml].jsx` | Non-Shopify URL sitemap + hreflang |
| `app/lib/openai.server.js` | French chatbot system prompt |

---

## 9. Deploy & verify

After changes:

1. `npm run build`
2. Deploy to Oxygen preview/production
3. Manually test `/fr-ca`, `/fr-ca/color`, one hero PDP
4. Search Console → Sitemaps → submit/resubmit
5. Ads: point French ad groups to `/fr-ca` URLs before increasing spend in Québec

---

## 10. Related docs

- Quebec SEO/AEO content pack (product copy source of truth) — project planning artifacts
- [AI_CHATBOT.md](./AI_CHATBOT.md) — chatbot architecture
- [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md) — catalog/sync
