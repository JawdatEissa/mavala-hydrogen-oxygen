/**
 * Regression check for /blog/prostaglandin-free-lash-serum and its French twin,
 * and for the Double-Lash PDP configuration it depends on.
 *
 *   node scripts/verify-lash-serum-guide.cjs
 *
 * Fourth guide, same shared checks as the other three — handles resolve, schema
 * well-formed, hreflang real, SERP windows, sitemap parses, images survive the
 * build trimmer, no FAQ duplicated.
 *
 * What is different here is the CLAIMS GUARD, and it is the reason this file is
 * worth reading before editing any copy. CONTENT-PLAN-2026-H2.md calls Phase 3
 * "the cluster most likely to create legal exposure, because the interesting
 * content is about competitors' ingredients", and sets five non-negotiables.
 * Four of them are mechanically checkable, so they are checked:
 *
 *   1. No competitor brand name, anywhere. The page discusses an ingredient
 *      class; it never discusses a company. This is asserted against a list.
 *   2. Reported effects stay attributed and hedged. The permanence of iris
 *      change is quoted from the AAO rather than asserted by us, and the
 *      reversible effects must not be described as permanent or vice versa.
 *   3. Double-Lash is never called vegan. It contains snail secretion filtrate.
 *      (Scientifique K+ IS vegan — that confirmation does not generalise, and
 *      this is exactly the file where someone would copy it across.)
 *   4. Efficacy timing matches the pack. MAVALA states first results from 30
 *      days and efficacy clinically proven from 7 weeks. The supplied
 *      before/after graphic says 8 weeks in its pixels; the copy must use the
 *      pack figure and must not invent a third number.
 *
 * The fifth — "prostaglandin-free is a factual statement about our formula" —
 * is a judgement rather than a regex, but the guard below at least asserts the
 * claim is still made and still framed as chemistry.
 */
const {transform} = require('sucrase');
const fs = require('fs');
const path = require('path');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..');
process.chdir(ROOT);

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (req, ...rest) {
  if (req.startsWith('~/')) {
    const base = path.join(ROOT, 'app', req.slice(2));
    for (const ext of ['', '.js', '.jsx', '.json']) {
      if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) {
        return base + ext;
      }
    }
  }
  return origResolve.call(this, req, ...rest);
};
for (const ext of ['.js', '.jsx']) {
  require.extensions[ext] = (mod, filename) => {
    const src = fs.readFileSync(filename, 'utf8');
    mod._compile(
      transform(src, {transforms: ['jsx', 'imports'], filePath: filename}).code,
      filename,
    );
  };
}

let fail = 0;
const check = (label, cond, detail = '') => {
  console.log(
    `${cond ? 'PASS  ' : 'FAIL  '}${label}${detail ? ` — ${detail}` : ''}`,
  );
  if (!cond) fail++;
};

const seo = require(path.join(ROOT, 'app/lib/seo.js'));
const g = require(path.join(ROOT, 'app/data/prostaglandin-free-lash-serum.js'));

// --- Schema, meta and copy ------------------------------------------------
for (const lang of ['en', 'fr']) {
  const url = `https://mavala.ca${
    lang === 'fr' ? g.LASH_META.frPath : g.LASH_META.path
  }`;

  const howTo = seo.howToJsonLd({
    name: 'x',
    description: g.LASH_ANSWER[lang],
    url,
    totalTime: 'P8W',
    supply: ['a'],
    steps: g.LASH_STEPS[lang],
    lang,
  });
  check(`[${lang}] HowTo @type`, howTo && howTo['@type'] === 'HowTo');
  check(
    `[${lang}] HowTo step positions sequential`,
    howTo.step.every((s, i) => s.position === i + 1),
  );
  check(
    `[${lang}] HowTo every step has name + text`,
    howTo.step.every((s) => s.name && s.text),
  );
  check(
    `[${lang}] HowTo inLanguage`,
    howTo.inLanguage === (lang === 'fr' ? 'fr-CA' : 'en-CA'),
    howTo.inLanguage,
  );
  check(`[${lang}] HowTo totalTime is ISO 8601`, /^P/.test(howTo.totalTime), howTo.totalTime);

  const faq = seo.faqJsonLd(g.LASH_FAQS, lang);
  check(`[${lang}] FAQPage @type`, faq && faq['@type'] === 'FAQPage');
  check(
    `[${lang}] FAQPage keeps every question`,
    faq.mainEntity.length === g.LASH_FAQS.length,
    `${faq.mainEntity.length}/${g.LASH_FAQS.length}`,
  );

  const meta = seo.buildMeta({
    title: g.LASH_SEO[lang].title,
    description: g.LASH_SEO[lang].description,
    url,
    enUrl: `https://mavala.ca${g.LASH_META.path}`,
    frUrl: `https://mavala.ca${g.LASH_META.frPath}`,
    lang,
  });
  const canonical = meta.find((t) => t.rel === 'canonical');
  check(`[${lang}] canonical is self`, canonical && canonical.href === url, canonical && canonical.href);
  const alts = meta.filter((t) => t.rel === 'alternate');
  check(`[${lang}] hreflang en-CA + fr-CA + x-default`, alts.length === 3, `${alts.length}`);
  check(
    `[${lang}] hreflang points at real routes, not self-referencing`,
    alts.some((h) => h.hrefLang === 'fr-CA' && h.href.includes('/fr-ca/')) &&
      alts.some((h) => h.hrefLang === 'en-CA' && !h.href.includes('/fr-ca/')),
  );

  const d = g.LASH_SEO[lang].description;
  const ttl = g.LASH_SEO[lang].title;
  check(`[${lang}] meta description <= 155 chars`, d.length <= 155, `${d.length}`);
  check(`[${lang}] title <= 70 chars`, ttl.length <= 70, `${ttl.length}`);
  const kw = lang === 'fr' ? 'prostaglandines' : 'prostaglandin';
  check(
    `[${lang}] primary keyword survives the 155-char truncation`,
    seo.stripHtml(d, 155).toLowerCase().includes(kw),
    kw,
  );
}

check('EN/FR step counts match', g.LASH_STEPS.en.length === g.LASH_STEPS.fr.length);
check('EN/FR block counts match', g.LASH_BLOCKS.en.length === g.LASH_BLOCKS.fr.length);
check(
  'EN/FR label-item counts match',
  g.LASH_LABEL.en.items.length === g.LASH_LABEL.fr.items.length,
);
check(
  'EN/FR routing counts match',
  g.LASH_CHOOSE.en.items.length === g.LASH_CHOOSE.fr.items.length,
);
check(
  'EN/FR routing lists reference the same handles in the same order',
  g.LASH_CHOOSE.en.items.map((i) => i.handle).join() ===
    g.LASH_CHOOSE.fr.items.map((i) => i.handle).join(),
);
check(
  'EN/FR evidence lists match in shape',
  g.LASH_EVIDENCE.en.reversible.length === g.LASH_EVIDENCE.fr.reversible.length &&
    g.LASH_EVIDENCE.en.permanent.length === g.LASH_EVIDENCE.fr.permanent.length &&
    g.LASH_EVIDENCE.en.afterParagraphs.length === g.LASH_EVIDENCE.fr.afterParagraphs.length,
);
check('every FAQ carries a French translation', g.LASH_FAQS.every((q) => q.question_fr && q.answer_fr));

// --- PHASE 3 CLAIMS GUARD --------------------------------------------------
const COPY_PARTS = [
  g.LASH_ANSWER,
  g.LASH_WHY,
  g.LASH_EVIDENCE,
  g.LASH_LABEL,
  g.LASH_STEPS,
  g.LASH_BLOCKS,
  g.LASH_CHOOSE,
  g.LASH_EXTENSIONS,
  g.LASH_FAQS,
  g.LASH_SEO,
];
const allCopy = JSON.stringify(COPY_PARTS);
const withImages = JSON.stringify([...COPY_PARTS, g.LASH_IMAGES]);
{
  // 1. Chemistry, not companies. Named competitor products must never appear.
  //    Molecule names are required and are explicitly allowed.
  const BRANDS = [
    'latisse',
    'lumigan',
    'revitalash',
    'grandelash',
    'grande cosmetics',
    'lilash',
    'rodan',
    'babe lash',
    'neulash',
    'lashfood',
    'vegamour',
    'plume',
  ];
  const found = BRANDS.filter((b) => new RegExp(`\\b${b}\\b`, 'i').test(allCopy));
  check('no competitor brand named anywhere in the copy', found.length === 0, found.join(', ') || 'none');
  check(
    'the ingredient class is named instead',
    /prostaglandin analogue/i.test(allCopy) && /bimatoprost/i.test(allCopy),
  );

  // 2. The two effect classes must not be confused. The AAO wording is the
  //    source for both and is quoted rather than paraphrased upward.
  check(
    'iris darkening is attributed and quoted, not asserted by us',
    /cannot be reversed/i.test(allCopy) &&
      /American Academy of Ophthalmology|AAO/i.test(allCopy),
  );
  check(
    'reversible effects are still described as reversing',
    /disappear after discontinuing/i.test(allCopy) &&
      /s'inversent?|disparaissent/i.test(allCopy),
  );
  // Never round "reported in some users" up to "will happen".
  check(
    'no absolute causal claim about the ingredient class',
    !/will (change|darken) your (eye|iris)/i.test(allCopy) &&
      !/always causes/i.test(allCopy),
  );
  // The honest counterweight has to stay in: the class is a legitimate,
  // approved medicine. Removing it turns the page into an attack.
  check(
    'the page still says the approved drug is a legitimate choice',
    /legitimate choice/i.test(allCopy) && /choix légitime/i.test(allCopy),
  );

  // 3. Vegan. Double-Lash contains snail secretion filtrate.
  check(
    'never claims Double-Lash is vegan',
    !/\bvegan\b|\bvégane?\b/i.test(allCopy),
  );

  // 4. Efficacy timing must match the pack, in both languages, and no third
  //    number may appear. The graphic's "8 weeks" lives in pixels and in the
  //    caption that explains it, never as a MAVALA claim in the body copy.
  check('states first results from 30 days', /30 days/i.test(allCopy) && /30 jours/i.test(allCopy));
  check(
    'states clinically proven efficacy from 7 weeks (the pack figure)',
    /seven weeks|7 weeks/i.test(allCopy) && /sept semaines|7 semaines/i.test(allCopy),
  );
  check(
    'the 8-week figure appears only as the routine length or in the figure caption',
    !/clinically proven[^.]{0,40}eight weeks/i.test(allCopy) &&
      !/cliniquement prouvée?[^.]{0,40}huit semaines/i.test(allCopy),
  );
  const capt = JSON.stringify(g.LASH_IMAGES.results?.caption || {});
  check(
    'the before/after caption reconciles 7 vs 8 weeks in text',
    /seven weeks/i.test(capt) && /sept semaines/i.test(capt),
  );

  // 5. Regulatory and safety framing.
  check(
    'the Health Canada prohibition is attributed to Health Canada',
    /Health Canada/i.test(allCopy) && /Santé Canada/i.test(allCopy),
  );
  check(
    'the page routes eye conditions to a professional',
    /optometrist|ophthalmologist/i.test(allCopy) &&
      /optométriste|ophtalmologiste/i.test(allCopy),
  );
  // Extensions: held to the oil/cyanoacrylate fact and no further.
  check(
    'extensions claim stays at the oil/adhesive level',
    /cyanoacrylate/i.test(allCopy) &&
      !/(guaranteed|will not affect|safe for all)[^.]{0,30}extensions/i.test(allCopy),
  );
}

// --- Handles (the silent-failure class) -----------------------------------
const prods = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/data/all-products.json'), 'utf8'));
const list = Array.isArray(prods) ? prods : prods.products || Object.values(prods)[0];
const slugs = new Set(list.map((p) => p.slug || p.handle));
for (const h of g.LASH_PRODUCT_HANDLES) check(`handle exists: ${h}`, slugs.has(h));
for (const lang of ['en', 'fr']) {
  for (const item of g.LASH_CHOOSE[lang].items) {
    check(`[${lang}] routing handle exists: ${item.handle}`, slugs.has(item.handle));
  }
}

// Source-copy guard: the MAVALA facts this page quotes must still be in the data.
{
  const dl = list.find((p) => (p.slug || p.handle) === 'double-lash');
  const use = String(dl?.how_to_use || '');
  const ing = String(dl?.key_ingredients || '');
  check('PDP copy still says every night on make-up-free lashes', /every night/i.test(use));
  check('PDP copy still says at least 30 days for first results', /30 days/i.test(use));
  check('PDP copy still states 96% natural origin', /96%/.test(ing));
  check('PDP copy still names snail secretion filtrate (the not-vegan reason)', /snail secretion filtrate/i.test(ing));
  check('PDP copy still records ophthalmological testing', /ophtalmologically tested|ophthalmologically tested/i.test(String(dl?.note || '')));
  const db = list.find((p) => (p.slug || p.handle) === 'double-brow');
  check('Double-Brow copy still states 93% natural origin', /93%/.test(String(db?.key_ingredients || '')));
}

// --- The PDP configuration this guide depends on --------------------------
{
  const B = require(path.join(ROOT, 'app/data/bestseller-seo.js'));
  const map = B.BESTSELLER_SEO || B.default;
  const e = map['double-lash'];
  check('double-lash has a bestseller-seo entry', Boolean(e));
  check('PDP title <= 70 chars', e.titleTag.length <= 70, `${e.titleTag.length}`);
  check(
    'PDP meta description keeps the primary term inside the 155-char window',
    seo.stripHtml(e.metaDescription, 155).toLowerCase().includes('prostaglandin-free'),
    JSON.stringify(seo.stripHtml(e.metaDescription, 155)).slice(0, 90),
  );
  check(
    'PDP FR description keeps the primary term inside the window',
    seo.stripHtml(e.frDescription, 155).toLowerCase().includes('prostaglandine'),
  );
  check(
    'PDP schema states the clinical timing from the pack',
    /clinically proven from 7 weeks/i.test(e.schemaDescription),
  );
  check(
    'PDP schema names the current-carton actives',
    /tripeptide/i.test(e.schemaDescription) && /panthenol/i.test(e.schemaDescription),
  );
  // An answer engine reading "96% natural origin" will guess vegan unless told.
  check(
    'PDP schema states explicitly that it is not vegan',
    /not vegan/i.test(e.schemaDescription),
  );
  const props = e.additionalProperties.map((p) => p.name);
  for (const want of ['Prostaglandin-free', 'Clinically proven', 'Key actives', 'Vegan', 'Regulatory note']) {
    check(`PDP declares the "${want}" property`, props.includes(want), props.join(', ').slice(0, 60));
  }
  const veganProp = e.additionalProperties.find((p) => p.name === 'Vegan');
  check('PDP Vegan property says No', /^no\b/i.test(String(veganProp?.value || '')), veganProp?.value);

  const pdpFaqs = require(path.join(ROOT, 'app/data/hero-product-faqs.js'));
  const block = pdpFaqs.HERO_PRODUCT_FAQS?.['double-lash'] || [];
  check('double-lash PDP has at least 13 FAQs', block.length >= 13, `${block.length}`);
  check('every PDP FAQ carries a French translation', block.every((q) => q.question_fr && q.answer_fr));
  // The four questions written against real Search Console queries.
  for (const want of [/active ingredients/i, /original/i, /Double-Brow/i, /sensitive eyes/i]) {
    check(
      `PDP answers the logged query matching ${want}`,
      block.some((q) => want.test(q.question)),
    );
  }
  check(
    'the PDP results FAQ now carries the 7-week clinical figure',
    block.some((q) => /7 weeks/i.test(q.answer)),
  );

  // Cannibalisation: PDP owns product questions, the guide owns category ones.
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const pdpQs = new Set(block.map((q) => norm(q.question)));
  for (const b of ['double-brow']) {
    for (const q of pdpFaqs.HERO_PRODUCT_FAQS?.[b] || []) pdpQs.add(norm(q.question));
  }
  const dupes = g.LASH_FAQS.filter((q) => pdpQs.has(norm(q.question)));
  check(
    'no guide FAQ duplicated verbatim from the Double-Lash or Double-Brow PDPs',
    dupes.length === 0,
    dupes.map((d) => d.question).join(' | ') || 'none',
  );
}

// --- Sitemap, llms.txt, index, images -------------------------------------
(async () => {
  const sm = require(path.join(ROOT, 'app/routes/sitemap.custom[.xml].jsx'));
  const xml = await (
    await sm.loader({request: new Request('https://mavala.ca/sitemap/custom.xml')})
  ).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  check('sitemap starts with an XML declaration', xml.trimStart().startsWith('<?xml'));
  check('sitemap declares xmlns:xhtml exactly once', (xml.match(/xmlns:xhtml/g) || []).length === 1);
  check('sitemap has no duplicate <loc>', new Set(urls).size === urls.length, `${urls.length} urls`);
  check('sitemap contains the EN guide URL', urls.includes(`https://mavala.ca${g.LASH_META.path}`));
  check('sitemap contains the FR guide URL', urls.includes(`https://mavala.ca${g.LASH_META.frPath}`));

  const llms = require(path.join(ROOT, 'app/routes/[llms.txt].jsx'));
  const txt = await (
    await llms.loader({
      request: new Request('https://mavala.ca/llms.txt'),
      context: {storefront: {query: async () => ({products: {nodes: []}})}},
    })
  ).text();
  check('llms.txt has a Guides section', txt.includes('## Guides'));
  check('llms.txt links the EN guide', txt.includes(`https://mavala.ca${g.LASH_META.path}`));
  check('llms.txt links the FR guide', txt.includes(`https://mavala.ca${g.LASH_META.frPath}`));
  check('llms.txt carries the Health Canada prohibition', /Cosmetic Ingredient Hotlist/.test(txt));
  check('llms.txt carries the AAO position', /American Academy of Ophthalmology/.test(txt));
  check('llms.txt still says Double-Lash is not vegan', /cruelty-free but not vegan/i.test(txt));
  check('llms.txt has no unresolved template literals', !txt.includes('${'));

  check(
    'both guide routes exist',
    fs.existsSync(path.join(ROOT, 'app/routes/blog.prostaglandin-free-lash-serum.jsx')) &&
      fs.existsSync(path.join(ROOT, 'app/routes/fr-ca.blog.prostaglandin-free-lash-serum.jsx')),
  );

  const blogsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/data/blogs.json'), 'utf8'));
  const entry = blogsJson.blogs.find((b) => b.slug === g.LASH_META.slug);
  check('blogs.json lists the guide so it shows on /blog', Boolean(entry));
  // Deliberately not "is blogs[0]" — four guides now share the top of the index
  // and a fifth will displace this one. What matters is that it is listed and
  // that the index is ordered newest-first, asserted separately.
  check(
    'guide is listed on the index',
    Boolean(entry),
    `position ${blogsJson.blogs.findIndex((b) => b.slug === g.LASH_META.slug)} of ${blogsJson.blogs.length}`,
  );
  check(
    'blogs.json total_blogs matches the array',
    blogsJson.total_blogs === blogsJson.blogs.length,
    `${blogsJson.total_blogs} vs ${blogsJson.blogs.length}`,
  );
  {
    const dates = blogsJson.blogs.map((b) => b.metadata.date_iso || '');
    check(
      'blogs.json is ordered newest first',
      dates.every((d, i) => i === 0 || !d || !dates[i - 1] || dates[i - 1] >= d),
      dates.join(' > '),
    );
  }
  if (entry) {
    check(
      'reading time on the index matches the data module',
      Number(entry.metadata.reading_time_minutes) === Number(g.LASH_META.readingTimeMinutes),
    );
    check('index cover matches the data module cover', entry.metadata.featured_image === g.LASH_META.image);
  }

  const {BLOG_TRANSLATIONS, BLOG_TAG_TRANSLATIONS} = require(
    path.join(ROOT, 'app/data/blog-translations.js'),
  );
  check('guide has FR index metadata', Boolean(BLOG_TRANSLATIONS[g.LASH_META.slug]?.title));

  const blogTypes = require(path.join(ROOT, 'app/lib/blog-types.js'));
  if (entry) {
    check(
      'getFeaturedImage resolves for a guide entry',
      blogTypes.getFeaturedImage(entry) === entry.metadata.featured_image,
    );
    check(
      'getReadingTime reports the declared minutes, not 1',
      blogTypes.getReadingTime(entry) === entry.metadata.reading_time_minutes,
      String(blogTypes.getReadingTime(entry)),
    );
    check(
      'every guide tag has a French translation',
      entry.metadata.tags.every((t) => BLOG_TAG_TRANSLATIONS[t]),
      entry.metadata.tags.filter((t) => !BLOG_TAG_TRANSLATIONS[t]).join(', ') || 'all translated',
    );
  }
  check('every blogs.json entry has a tags array', blogsJson.blogs.every((b) => Array.isArray(b.metadata.tags)));

  // --- Images -------------------------------------------------------------
  const imageRefs = [['cover (index card, OG, schema)', g.LASH_META.image]];
  for (const [key, img] of Object.entries(g.LASH_IMAGES)) {
    if (img) imageRefs.push([`in-article: ${key}`, img.src]);
  }
  const isRemote = (ref) => /^https?:\/\//i.test(ref);
  for (const [label, ref] of imageRefs) {
    if (isRemote(ref)) {
      check(`image is https — ${label}`, /^https:\/\//i.test(ref), ref);
      continue;
    }
    check(
      `image on disk — ${label}`,
      fs.existsSync(path.join(ROOT, 'public', ref.replace(/^\//, ''))),
      ref,
    );
  }
  const keep = new Set();
  for (const b of blogsJson.blogs) {
    const dir = path.join(ROOT, 'public', 'images', 'blog', b.slug);
    if (fs.existsSync(dir)) {
      for (const f of fs.readdirSync(dir, {withFileTypes: true})) {
        if (f.isFile()) keep.add(`images/blog/${b.slug}/${f.name}`);
      }
    }
    if (b.featured_image_local?.filename) {
      keep.add(`images/blog/${b.slug}/${b.featured_image_local.filename}`);
    }
  }
  for (const [label, ref] of imageRefs) {
    if (isRemote(ref)) continue;
    check(`survives the build trimmer — ${label}`, keep.has(ref.replace(/^\//, '')));
  }
  for (const [key, img] of Object.entries(g.LASH_IMAGES)) {
    if (!img) continue;
    check(`${key} image has EN + FR alt text`, Boolean(img.alt?.en && img.alt?.fr));
    check(
      `${key} image has width + height (guards against layout shift)`,
      Number(img.width) > 0 && Number(img.height) > 0,
    );
    check(
      `${key} alt text describes the photograph rather than restating a claim`,
      !/clinically proven|cliniquement prouvée?/i.test(String(img.alt.en) + String(img.alt.fr)),
    );
  }
  // The held graphic must not creep back in without the timeline being fixed.
  check(
    'the week-1-to-4 timeline graphic is not referenced',
    !/timeline/i.test(withImages) && !fs.existsSync(path.join(ROOT, 'public/images/blog/prostaglandin-free-lash-serum/HOLD-week1-4-timeline.jpg')),
  );

  const compSrc = fs.readFileSync(path.join(ROOT, 'app/components/ProstaglandinFreeLashSerum.jsx'), 'utf8');
  check(
    'guide uses lowercase fetchpriority (React 18 drops camelCase)',
    compSrc.includes('fetchpriority=') && !compSrc.includes('fetchPriority='),
  );
  check('the figure component tolerates a null image', /if \(!image\) return null;/.test(compSrc));

  // --- Internal linking ---------------------------------------------------
  {
    const pdp = fs.readFileSync(path.join(ROOT, 'app/routes/products.$handle.jsx'), 'utf8');
    check('PDP declares PDP_GUIDE_LINKS', pdp.includes('const PDP_GUIDE_LINKS'));
    for (const h of ['double-lash', 'double-brow']) {
      check(`PDP guide link registered for ${h}`, pdp.includes(`'${h}': {`));
    }
    check('PDP guide link points at this guide', pdp.includes(`path: '${g.LASH_META.path}'`));
    check(
      'the guide links back to both eye PDPs',
      g.LASH_PRODUCT_HANDLES.includes('double-lash') &&
        g.LASH_PRODUCT_HANDLES.includes('double-brow'),
    );
    // /eye-beauty is the CTA target and must exist in both languages.
    check(
      '/eye-beauty exists in both languages for the secondary CTA',
      fs.existsSync(path.join(ROOT, 'app/routes/eye-beauty.jsx')) &&
        fs.existsSync(path.join(ROOT, 'app/routes/fr-ca.eye-beauty.jsx')),
    );
  }

  console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
  process.exit(fail ? 1 : 0);
})();
