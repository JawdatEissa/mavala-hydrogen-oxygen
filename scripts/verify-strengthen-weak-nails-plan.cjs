/**
 * Regression check for /blog/strengthen-weak-nails-plan and its French twin.
 *
 *   node scripts/verify-strengthen-weak-nails-plan.cjs
 *
 * Why this exists: this repo has a long history of config failing *silently* —
 * three July 2026 bugs came from product handles that did not exist, and the
 * 33-day plan's blog card shipped broken because the build's asset trimmer
 * deleted its cover. Neither class of failure raises an error or is visible by
 * looking at the page.
 *
 * So this asserts the things that break quietly:
 *   - every product handle referenced actually exists
 *   - HowTo / FAQPage / BreadcrumbList JSON-LD is well-formed in both languages
 *   - hreflang points at real routes rather than self-referencing
 *   - titles and meta descriptions fit inside the SERP truncation window
 *     (French runs ~15-20% longer and silently overflows)
 *   - the custom sitemap still parses and contains both URLs, with no dupes
 *   - /llms.txt renders with both guides in the Guides section
 *   - the cover and every in-article image will survive the build trimmer
 *   - no unsubstantiated efficacy claim has crept into the copy
 *
 * Uses sucrase, which is already a dependency and is pure JS, so this runs on
 * Windows and in CI without a native toolchain.
 */
const {transform} = require('sucrase');
const fs = require('fs');
const path = require('path');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..');
process.chdir(ROOT);

// Resolve the ~ alias the way vite does, and compile ESM to CJS on the fly.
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
const g = require(path.join(ROOT, 'app/data/strengthen-weak-nails-plan.js'));

// --- Schema, meta and copy ------------------------------------------------
for (const lang of ['en', 'fr']) {
  const url = `https://mavala.ca${
    lang === 'fr' ? g.WEAK_NAILS_META.frPath : g.WEAK_NAILS_META.path
  }`;

  const howTo = seo.howToJsonLd({
    name: 'x',
    description: g.WEAK_NAILS_ANSWER[lang],
    url,
    totalTime: 'P12W',
    supply: ['a', 'b'],
    steps: g.WEAK_NAILS_STEPS[lang],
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
  check(
    `[${lang}] HowTo totalTime is ISO 8601`,
    /^P/.test(howTo.totalTime),
    howTo.totalTime,
  );

  const faq = seo.faqJsonLd(g.WEAK_NAILS_FAQS, lang);
  check(`[${lang}] FAQPage @type`, faq && faq['@type'] === 'FAQPage');
  check(
    `[${lang}] FAQPage keeps every question (no silently dropped translation)`,
    faq.mainEntity.length === g.WEAK_NAILS_FAQS.length,
    `${faq.mainEntity.length}/${g.WEAK_NAILS_FAQS.length}`,
  );

  const meta = seo.buildMeta({
    title: g.WEAK_NAILS_SEO[lang].title,
    description: g.WEAK_NAILS_SEO[lang].description,
    url,
    enUrl: `https://mavala.ca${g.WEAK_NAILS_META.path}`,
    frUrl: `https://mavala.ca${g.WEAK_NAILS_META.frPath}`,
    lang,
  });
  const canonical = meta.find((t) => t.rel === 'canonical');
  check(
    `[${lang}] canonical is self`,
    canonical && canonical.href === url,
    canonical && canonical.href,
  );
  const alts = meta.filter((t) => t.rel === 'alternate');
  check(`[${lang}] hreflang en-CA + fr-CA + x-default`, alts.length === 3, `${alts.length}`);
  check(
    `[${lang}] hreflang points at real routes, not self-referencing`,
    alts.some((h) => h.hrefLang === 'fr-CA' && h.href.includes('/fr-ca/')) &&
      alts.some((h) => h.hrefLang === 'en-CA' && !h.href.includes('/fr-ca/')),
  );

  // SERP truncation. The 33-day plan's French fields both overflowed on the
  // first pass; keep the guard on this one from the start.
  const d = g.WEAK_NAILS_SEO[lang].description;
  const ttl = g.WEAK_NAILS_SEO[lang].title;
  check(`[${lang}] meta description <= 155 chars`, d.length <= 155, `${d.length}`);
  check(`[${lang}] title <= 70 chars`, ttl.length <= 70, `${ttl.length}`);

  // The description is also run through stripHtml(…, 155) elsewhere on the
  // site; make sure the primary keyword survives that window either way.
  const kw = lang === 'fr' ? 'cassants' : 'strengthen weak nails';
  check(
    `[${lang}] primary keyword survives the 155-char truncation`,
    seo.stripHtml(d, 155).toLowerCase().includes(kw),
    kw,
  );
}

check(
  'EN/FR step counts match',
  g.WEAK_NAILS_STEPS.en.length === g.WEAK_NAILS_STEPS.fr.length,
);
check(
  'EN/FR block counts match',
  g.WEAK_NAILS_BLOCKS.en.length === g.WEAK_NAILS_BLOCKS.fr.length,
);
check(
  'EN/FR mistake counts match',
  g.WEAK_NAILS_MISTAKES.en.items.length === g.WEAK_NAILS_MISTAKES.fr.items.length,
);
check(
  'EN/FR product-routing counts match',
  g.WEAK_NAILS_CHOOSE.en.items.length === g.WEAK_NAILS_CHOOSE.fr.items.length,
);
check(
  'EN/FR routing lists reference the same handles in the same order',
  g.WEAK_NAILS_CHOOSE.en.items.map((i) => i.handle).join() ===
    g.WEAK_NAILS_CHOOSE.fr.items.map((i) => i.handle).join(),
);
check(
  'every FAQ carries a French translation',
  g.WEAK_NAILS_FAQS.every((q) => q.question_fr && q.answer_fr),
);

// --- Claims guard ----------------------------------------------------------
// This page carries exactly one efficacy figure: 77% of panellists seeing
// stronger nails in two to three weeks, from an in-use test confirmed on file
// by MAVALA Canada (2026-08-26).
//
// The guard used to ban that language outright, back when nothing on
// mavala.com, mavala.ca or in the product data referenced a test. Now that the
// study exists, a ban is the wrong shape — a substantiated result is an asset.
// What still needs guarding is the *framing*: the figure must never appear
// stripped of its qualifier, must never be restated as a bare promise, and must
// never be joined by a second, unsourced number.
{
  const copyParts = [
    g.WEAK_NAILS_ANSWER,
    g.WEAK_NAILS_WHY,
    g.WEAK_NAILS_STEPS,
    g.WEAK_NAILS_BLOCKS,
    g.WEAK_NAILS_MISTAKES,
    g.WEAK_NAILS_CHOOSE,
    g.WEAK_NAILS_AFTER,
    g.WEAK_NAILS_FAQS,
    g.WEAK_NAILS_SEO,
  ];
  const allCopy = JSON.stringify(copyParts);
  const withImages = JSON.stringify([...copyParts, g.WEAK_NAILS_IMAGES]);

  // 1. Only one figure, and it is the one we can substantiate.
  // 2.2 is the formaldehyde figure quoted from the original Scientifique's own
  // ingredient copy; 90 is the natural-origin fact. Neither is an efficacy claim.
  const ALLOWED_PCT = ['77', '90', '2.2'];
  const pcts = [
    ...allCopy.matchAll(/(\d{1,3}(?:[.,]\d+)?)\s?(?:%|\\u00a0%)/g),
  ].map((m) => m[1].replace(',', '.'));
  const unexpected = [...new Set(pcts)].filter((n) => !ALLOWED_PCT.includes(n));
  check(
    'no efficacy percentage beyond the substantiated 77% (plus the 90% natural-origin and 2.2% formaldehyde facts)',
    unexpected.length === 0,
    unexpected.join(', ') || `found: ${[...new Set(pcts)].join(', ')}`,
  );

  // 2. Every mention of it carries the in-use-test qualifier. Checked per
  //    sentence, because a qualifier three paragraphs away is not a qualifier.
  const sentences = withImages
    .split(/(?<=[.!?])\s+|\\n|","|",\s*"/)
    .filter((x) => /77\s?%|77 %/.test(x));
  const unqualified = sentences.filter((x) => !/in-use test|test d'usage|test d\\u2019usage/i.test(x));
  check(
    'every 77% mention names the in-use test in the same sentence',
    unqualified.length === 0,
    unqualified.map((x) => x.slice(0, 70)).join(' || ') || `${sentences.length} qualified mentions`,
  );

  // 3. Never restated as a bare promise. "Visible results in 2-3 weeks" is the
  //    phrasing on the graphic; it must not migrate into the copy unqualified.
  check(
    'no bare "results in N weeks" promise in the copy',
    !/(visible|guaranteed|proven)\s+results?\s+in\s+\d/i.test(allCopy) &&
      !/résultats?\s+(visibles?|prouvés?|garantis?)\s+en\s+\d/i.test(allCopy),
  );

  // 4. The figure describes the free edge hardening, not the damaged nail
  //    recovering. Those are different claims and only one is supportable.
  check(
    'the six-month grow-out fact is still stated alongside it',
    /six months/i.test(allCopy) && /six mois/i.test(allCopy),
  );

  // 5. Vegan: confirmed by MAVALA Canada 2026-08-26 for Scientifique K+ only.
  //    The claim must stay scoped to this product — Double-Lash contains snail
  //    secretion filtrate and is cruelty-free but not vegan.
  const veganLines = [...allCopy.matchAll(/[^"]{0,120}(?:vegan|végane)[^"]{0,120}/gi)].map((m) => m[0]);
  check('Scientifique K+ is described as vegan', veganLines.length > 0, `${veganLines.length} mention(s)`);
  check(
    'the vegan claim is not generalised to the whole MAVALA range',
    !/(all|every|toute la|tous les)\s+\w*\s*(mavala|products?|produits?)[^"]{0,40}(vegan|végane)/i.test(allCopy),
  );

  // 6. The two formulas are presented as a choice. Disparaging our own 1959
  //    product would be worse than saying nothing.
  check(
    'formaldehyde is discussed as a formula difference, not a warning about our own product',
    /2\.2/.test(allCopy) && !/(harmful|dangerous|toxic|unsafe)\s+formaldehyde/i.test(allCopy),
  );
}

// --- Handles (the silent-failure class) -----------------------------------
const prods = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'app/data/all-products.json'), 'utf8'),
);
const list = Array.isArray(prods) ? prods : prods.products || Object.values(prods)[0];
const slugs = new Set(list.map((p) => p.slug || p.handle));
for (const h of g.WEAK_NAILS_PRODUCT_HANDLES) check(`handle exists: ${h}`, slugs.has(h));
for (const lang of ['en', 'fr']) {
  for (const item of g.WEAK_NAILS_CHOOSE[lang].items) {
    check(`[${lang}] routing handle exists: ${item.handle}`, slugs.has(item.handle));
  }
}

// Application facts are quoted from MAVALA's own copy. If the source copy is
// ever rewritten, this page starts stating instructions the PDP contradicts.
{
  const k = list.find((p) => (p.slug || p.handle) === 'mavala-scientifique-k');
  const use = String(k?.how_to_use || '');
  check(
    'PDP copy still says centre-to-tip only',
    /centre of the nail to the tip only/i.test(use),
  );
  check('PDP copy still says avoid the cuticles', /avoid touching cuticles/i.test(use));
  check(
    'PDP copy still says two to three times a week',
    /two to three times a week/i.test(use),
  );
  check(
    'PDP copy still says one minute, hands downwards',
    /one minute/i.test(use) && /hands downwards/i.test(use),
  );
  const orig = list.find((p) => (p.slug || p.handle) === 'mavala-scientifique-1');
  check(
    'original Scientifique still lists formaldehyde at 2.2% (the FAQ quotes it)',
    /formaldehyde \(2\.2%\)/i.test(String(orig?.key_ingredients || '')),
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
  check(
    'sitemap declares xmlns:xhtml exactly once',
    (xml.match(/xmlns:xhtml/g) || []).length === 1,
  );
  check('sitemap has no duplicate <loc>', new Set(urls).size === urls.length, `${urls.length} urls`);
  check(
    'sitemap contains the EN guide URL',
    urls.includes(`https://mavala.ca${g.WEAK_NAILS_META.path}`),
  );
  check(
    'sitemap contains the FR guide URL',
    urls.includes(`https://mavala.ca${g.WEAK_NAILS_META.frPath}`),
  );

  const llms = require(path.join(ROOT, 'app/routes/[llms.txt].jsx'));
  const txt = await (
    await llms.loader({
      request: new Request('https://mavala.ca/llms.txt'),
      context: {storefront: {query: async () => ({products: {nodes: []}})}},
    })
  ).text();
  check('llms.txt has a Guides section', txt.includes('## Guides'));
  check('llms.txt links the EN guide', txt.includes(`https://mavala.ca${g.WEAK_NAILS_META.path}`));
  check('llms.txt links the FR guide', txt.includes(`https://mavala.ca${g.WEAK_NAILS_META.frPath}`));
  check('llms.txt has no unresolved template literals', !txt.includes('${'));

  check(
    'both guide routes exist',
    fs.existsSync(path.join(ROOT, 'app/routes/blog.strengthen-weak-nails-plan.jsx')) &&
      fs.existsSync(
        path.join(ROOT, 'app/routes/fr-ca.blog.strengthen-weak-nails-plan.jsx'),
      ),
  );

  const blogsJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'app/data/blogs.json'), 'utf8'),
  );
  const entry = blogsJson.blogs.find((b) => b.slug === g.WEAK_NAILS_META.slug);
  check('blogs.json lists the guide so it shows on /blog', Boolean(entry));
  // Deliberately NOT "is blogs[0]". Three guides now share the top of the
  // index and a fourth will displace this one too; a guide is not entitled to
  // the featured slot forever. What actually matters is that the entry is
  // listed and that the index is ordered newest-first, which is asserted
  // separately — a positional check here just breaks every time we publish.
  check(
    'guide is listed on the index',
    blogsJson.blogs.some((b) => b.slug === g.WEAK_NAILS_META.slug),
    `position ${blogsJson.blogs.findIndex((b) => b.slug === g.WEAK_NAILS_META.slug)} of ${blogsJson.blogs.length}`,
  );
  check(
    'blogs.json total_blogs matches the array',
    blogsJson.total_blogs === blogsJson.blogs.length,
    `${blogsJson.total_blogs} vs ${blogsJson.blogs.length}`,
  );
  // The index renders in array order, so an out-of-order date reads as a bug.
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
      'guide entry declares a reading time (blocks are empty by design)',
      Number(entry.metadata.reading_time_minutes) > 1,
      String(entry.metadata.reading_time_minutes),
    );
    check(
      'reading time on the index matches the data module',
      Number(entry.metadata.reading_time_minutes) ===
        Number(g.WEAK_NAILS_META.readingTimeMinutes),
    );
    check(
      'index cover matches the data module cover',
      entry.metadata.featured_image === g.WEAK_NAILS_META.image,
    );
  }

  const {BLOG_TRANSLATIONS, BLOG_TAG_TRANSLATIONS} = require(
    path.join(ROOT, 'app/data/blog-translations.js'),
  );
  check('guide has FR index metadata', Boolean(BLOG_TRANSLATIONS[g.WEAK_NAILS_META.slug]?.title));

  const blogTypes = require(path.join(ROOT, 'app/lib/blog-types.js'));
  if (entry) {
    check(
      'getFeaturedImage resolves for a guide entry',
      blogTypes.getFeaturedImage(entry) === entry.metadata.featured_image,
      blogTypes.getFeaturedImage(entry),
    );
    check(
      'getReadingTime reports the declared minutes, not 1',
      blogTypes.getReadingTime(entry) === entry.metadata.reading_time_minutes,
      String(blogTypes.getReadingTime(entry)),
    );
    check(
      'every guide tag has a French translation',
      entry.metadata.tags.every((t) => BLOG_TAG_TRANSLATIONS[t]),
      entry.metadata.tags.filter((t) => !BLOG_TAG_TRANSLATIONS[t]).join(', ') ||
        'all translated',
    );
  }
  check(
    'every blogs.json entry has a tags array',
    blogsJson.blogs.every((b) => Array.isArray(b.metadata.tags)),
  );

  // --- Images -------------------------------------------------------------
  // The 33-day plan's card shipped broken once: the build's asset trimmer only
  // kept blog images reachable through featured_image_local / content_blocks,
  // and a guide entry has neither, so the cover was deleted from dist/client.
  const imageRefs = [['cover (index card, OG, schema)', g.WEAK_NAILS_META.image]];
  for (const [key, img] of Object.entries(g.WEAK_NAILS_IMAGES)) {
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

  // Mirror the trimmer's blog keep-list against public/ (dist/client only
  // exists after a build).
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

  // Alt text must exist in both languages and describe the graphic.
  for (const [key, img] of Object.entries(g.WEAK_NAILS_IMAGES)) {
    if (!img) continue;
    check(`${key} image has EN + FR alt text`, Boolean(img.alt?.en && img.alt?.fr));
    check(
      `${key} image has width + height (guards against layout shift)`,
      Number(img.width) > 0 && Number(img.height) > 0,
    );
  }

  // React 18 drops the camelCase prop, so the hint silently never renders.
  const compSrc = fs.readFileSync(
    path.join(ROOT, 'app/components/StrengthenWeakNailsPlan.jsx'),
    'utf8',
  );
  check(
    'guide uses lowercase fetchpriority (React 18 drops camelCase)',
    compSrc.includes('fetchpriority=') && !compSrc.includes('fetchPriority='),
  );
  // The optional recovery figure must not crash the page when it is null.
  check(
    'the figure component tolerates a null image',
    /if \(!image\) return null;/.test(compSrc),
  );

  // --- Cannibalisation guardrail ------------------------------------------
  // The PDP owns commercial terms, the concern pages own diagnosis, this page
  // owns the routine. Two identical FAQPage entities on one site help neither.
  {
    const pdpFaqs = require(path.join(ROOT, 'app/data/hero-product-faqs.js'));
    const block =
      pdpFaqs.HERO_PRODUCT_FAQS?.['mavala-scientifique-k'] ||
      pdpFaqs.default?.['mavala-scientifique-k'] ||
      [];
    const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const pdpQs = new Set(block.map((q) => norm(q.question)));
    const dupes = g.WEAK_NAILS_FAQS.filter((q) => pdpQs.has(norm(q.question)));
    check(
      'no FAQ question is duplicated verbatim from the Scientifique K+ PDP',
      dupes.length === 0,
      dupes.map((d) => d.question).join(' | ') || 'none',
    );
  }

  // --- The claim that lives in an image ----------------------------------
  // A performance claim rendered into pixels is invisible to every text-based
  // check, to a screen reader and to a crawler. If the before/after figure is
  // enabled, its caption has to carry the qualifier in real text.
  if (g.WEAK_NAILS_IMAGES.recovery) {
    const cap = g.WEAK_NAILS_IMAGES.recovery.caption || {};
    check(
      'recovery figure caption states the 77% figure in text, not only in the image',
      /77/.test(String(cap.en)) && /77/.test(String(cap.fr)),
    );
    check(
      'recovery figure caption names the in-use test',
      /in-use test/i.test(String(cap.en)) && /test d'usage/i.test(String(cap.fr)),
    );
    check(
      'recovery figure alt describes the photograph rather than repeating the claim',
      !/77|results? in|résultats?/i.test(
        String(g.WEAK_NAILS_IMAGES.recovery.alt.en) + String(g.WEAK_NAILS_IMAGES.recovery.alt.fr),
      ),
    );
  }

  // --- Internal linking ---------------------------------------------------
  // Every one of these is a link that renders happily while pointing at
  // nothing, which is the failure mode verify-blog-links.cjs was written for.
  {
    const concerns = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'app/data/nail-concerns.json'), 'utf8'),
    );
    const cList = Array.isArray(concerns)
      ? concerns
      : concerns.concerns || Object.values(concerns)[0];
    const cSlugs = new Set(cList.map((c) => c.slug));
    const wanted = ['soft-nail', 'thin-nail', 'splitting-breaking-nail', 'damaged-brittle-nail'];
    for (const w of wanted) check(`concern slug exists: ${w}`, cSlugs.has(w));

    for (const f of [
      'app/routes/nail-concern.$slug.jsx',
      'app/routes/fr-ca.nail-concern.$slug.jsx',
    ]) {
      const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
      check(`${f} declares WEAK_NAIL_CONCERN_SLUGS`, src.includes('WEAK_NAIL_CONCERN_SLUGS'));
      check(
        `${f} lists all four weak-nail concerns`,
        wanted.every((w) => src.includes(`'${w}'`)),
      );
      // thick-inflexible-nail must NOT be routed here: its answer is Mava-Flex,
      // and a hardening plan is the opposite of what that reader needs.
      const setBlock = src.slice(
        src.indexOf('const WEAK_NAIL_CONCERN_SLUGS'),
        src.indexOf('const WEAK_NAIL_CONCERN_SLUGS') + 300,
      );
      check(`${f} does not route thick-inflexible-nail here`, !setBlock.includes('thick-inflexible-nail'));
      const wantPath =
        f.startsWith('app/routes/fr-ca')
          ? g.WEAK_NAILS_META.frPath
          : g.WEAK_NAILS_META.path;
      check(`${f} links ${wantPath}`, src.includes(`to="${wantPath}"`));
    }

    // PDP -> guide, via the generalised PDP_GUIDE_LINKS map.
    const pdp = fs.readFileSync(path.join(ROOT, 'app/routes/products.$handle.jsx'), 'utf8');
    check('PDP declares PDP_GUIDE_LINKS', pdp.includes('const PDP_GUIDE_LINKS'));
    for (const h of ['mavala-scientifique-k', 'mavala-scientifique-k-pen']) {
      check(`PDP guide link registered for ${h}`, pdp.includes(`'${h}': {`));
      check(`PDP guide handle exists in the catalogue: ${h}`, slugs.has(h));
    }
    check(
      'PDP guide link points at this guide',
      pdp.includes(`path: '${g.WEAK_NAILS_META.path}'`),
    );
    // Mavala Stop keeps its in-place linkified promise rather than gaining a
    // second appended link.
    check(
      'PDP_GUIDE_LINKS does not shadow the Mavala Stop handles',
      !/PDP_GUIDE_LINKS = \{[\s\S]{0,600}'mavala-stop'/.test(pdp),
    );
  }

  console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
  process.exit(fail ? 1 : 0);
})();
