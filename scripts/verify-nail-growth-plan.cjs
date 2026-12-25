/**
 * Regression check for /blog/nail-growth-plan and its French twin.
 *
 *   node scripts/verify-nail-growth-plan.cjs
 *
 * Third in the series, and the same reasoning as the other two: this repo has a
 * long history of config failing *silently*. Three July 2026 bugs came from
 * product handles that did not exist; the 33-day plan's blog card shipped
 * broken because the build's asset trimmer deleted its cover. Neither class of
 * failure raises an error or is visible by looking at the page.
 *
 * Beyond the shared checks, this one guards two things specific to this page:
 *
 *   - **The growth figures.** 3.47 mm/month fingernails and 1.62 mm/month
 *     toenails are cited from Yaemsiri et al. (JEADV 2010) and are used on the
 *     12-week guide as well. If the two pages ever disagree, one of them is
 *     wrong and a reader will find it. Checked across both.
 *   - **The ingredient claims.** The marketing graphic supplied for this page
 *     names "Keratin" as an active. Nailactan's INCI list does not contain
 *     keratin; the proteins present are soy protein and soluble collagen, and
 *     MAVALA's own copy names amino acids instead. Nailactan also contains
 *     parfum, so it is not fragrance-free. Both are easy mistakes to inherit
 *     from a sibling product, so both are asserted.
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
const g = require(path.join(ROOT, 'app/data/nail-growth-plan.js'));

// --- Schema, meta and copy ------------------------------------------------
for (const lang of ['en', 'fr']) {
  const url = `https://mavala.ca${
    lang === 'fr' ? g.NAIL_GROWTH_META.frPath : g.NAIL_GROWTH_META.path
  }`;

  const howTo = seo.howToJsonLd({
    name: 'x',
    description: g.NAIL_GROWTH_ANSWER[lang],
    url,
    totalTime: 'P6W',
    supply: ['a', 'b'],
    steps: g.NAIL_GROWTH_STEPS[lang],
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

  const faq = seo.faqJsonLd(g.NAIL_GROWTH_FAQS, lang);
  check(`[${lang}] FAQPage @type`, faq && faq['@type'] === 'FAQPage');
  check(
    `[${lang}] FAQPage keeps every question (no silently dropped translation)`,
    faq.mainEntity.length === g.NAIL_GROWTH_FAQS.length,
    `${faq.mainEntity.length}/${g.NAIL_GROWTH_FAQS.length}`,
  );

  const meta = seo.buildMeta({
    title: g.NAIL_GROWTH_SEO[lang].title,
    description: g.NAIL_GROWTH_SEO[lang].description,
    url,
    enUrl: `https://mavala.ca${g.NAIL_GROWTH_META.path}`,
    frUrl: `https://mavala.ca${g.NAIL_GROWTH_META.frPath}`,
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

  const d = g.NAIL_GROWTH_SEO[lang].description;
  const ttl = g.NAIL_GROWTH_SEO[lang].title;
  check(`[${lang}] meta description <= 155 chars`, d.length <= 155, `${d.length}`);
  check(`[${lang}] title <= 70 chars`, ttl.length <= 70, `${ttl.length}`);
  const kw = lang === 'fr' ? 'poussent pas' : "aren't growing";
  check(
    `[${lang}] primary keyword survives the 155-char truncation`,
    seo.stripHtml(d, 155).toLowerCase().includes(kw.toLowerCase()),
    kw,
  );
}

check(
  'EN/FR step counts match',
  g.NAIL_GROWTH_STEPS.en.length === g.NAIL_GROWTH_STEPS.fr.length,
);
check(
  'EN/FR block counts match',
  g.NAIL_GROWTH_BLOCKS.en.length === g.NAIL_GROWTH_BLOCKS.fr.length,
);
check(
  'EN/FR loss-item counts match',
  g.NAIL_GROWTH_LOSSES.en.items.length === g.NAIL_GROWTH_LOSSES.fr.items.length,
);
check(
  'EN/FR product-routing counts match',
  g.NAIL_GROWTH_CHOOSE.en.items.length === g.NAIL_GROWTH_CHOOSE.fr.items.length,
);
check(
  'EN/FR routing lists reference the same handles in the same order',
  g.NAIL_GROWTH_CHOOSE.en.items.map((i) => i.handle).join() ===
    g.NAIL_GROWTH_CHOOSE.fr.items.map((i) => i.handle).join(),
);
check(
  'every FAQ carries a French translation',
  g.NAIL_GROWTH_FAQS.every((q) => q.question_fr && q.answer_fr),
);

// --- Claims guard ----------------------------------------------------------
const COPY_PARTS = [
  g.NAIL_GROWTH_ANSWER,
  g.NAIL_GROWTH_WHY,
  g.NAIL_GROWTH_STEPS,
  g.NAIL_GROWTH_BLOCKS,
  g.NAIL_GROWTH_LOSSES,
  g.NAIL_GROWTH_CHOOSE,
  g.NAIL_GROWTH_LIMITS,
  g.NAIL_GROWTH_FAQS,
  g.NAIL_GROWTH_SEO,
];
const allCopy = JSON.stringify(COPY_PARTS);
const withImages = JSON.stringify([...COPY_PARTS, g.NAIL_GROWTH_IMAGES]);
{
  // The whole page argues that the growth rate is fixed. A claim that any
  // product speeds it up would contradict the article as well as the evidence.
  check(
    'never claims a product increases the growth rate',
    !/(grow|pousse)\w*\s+(faster|plus vite)[^.?!]{0,40}(with|avec|thanks to|grâce)/i.test(allCopy),
  );
  check(
    'states plainly that the rate cannot be sped up',
    /nothing sold in a shop changes that rate/i.test(allCopy) &&
      /rien de ce qui se vend en magasin ne change ce rythme/i.test(allCopy),
  );

  // No efficacy percentage belongs on this page: unlike Scientifique K+, there
  // is no in-use test on file for Nailactan. The before/after graphic says
  // "AFTER 2 WEEKS" in its pixels and the caption is what qualifies it.
  const pcts = [...allCopy.matchAll(/(\d{1,3}(?:[.,]\d+)?)\s?(?:%|\\u00a0%)/g)].map((m) => m[1]);
  check(
    'no efficacy percentage in the copy (no in-use test on file for Nailactan)',
    pcts.length === 0,
    pcts.join(', ') || 'none',
  );
  check(
    'no bare "results in N weeks" promise in the copy',
    !/(visible|guaranteed|proven)\s+results?\s+in\s+\d/i.test(allCopy) &&
      !/résultats?\s+(visibles?|prouvés?|garantis?)\s+en\s+\d/i.test(allCopy),
  );

  // Ingredient facts. Nailactan's INCI has no keratin and does contain parfum.
  // Keratin is what a nail is made of, and the page says so — that is biology,
  // not an ingredient claim. What must never appear is keratin presented as
  // something Nailactan contains: it is not in the INCI list, and the
  // marketing graphic supplied for this page gets it wrong.
  {
    const sentences = allCopy.match(/[^.!?"]*(keratin|kératine)[^.!?"]*/gi) || [];
    const bad = sentences.filter((x) =>
      /contains|contient|ingredient|ingrédient|enriched|enrichi|nailactan/i.test(x),
    );
    check(
      'keratin never presented as a Nailactan ingredient',
      bad.length === 0,
      bad.map((x) => x.slice(0, 70)).join(' || ') ||
        `${sentences.length} biological mention(s)`,
    );
  }
  check(
    'does not claim Nailactan is fragrance-free (the INCI carries parfum)',
    !/fragrance[- ]free|sans parfum/i.test(allCopy),
  );
  check(
    'does not claim Nailactan is vegan (confirmed for Scientifique K+ only)',
    !/\bvegan\b|\bvégane?\b/i.test(allCopy),
  );
  check(
    'names the amino acids MAVALA actually lists',
    /glycine/i.test(allCopy) && /proline/i.test(allCopy),
  );

  // Biotin is discussed. It must stay a pharmacist conversation, not a claim.
  check(
    'biotin is routed to a pharmacist rather than claimed',
    /pharmacist/i.test(allCopy) && /pharmacien/i.test(allCopy),
  );
  // A care routine is not a diagnosis; the page has to say when to stop.
  check(
    'tells the reader when to see a doctor rather than treat it',
    /doctor|pharmacist/i.test(allCopy) && /médecin|pharmacien/i.test(allCopy),
  );
}

// --- The growth figures, checked against the sibling guide -----------------
{
  const weak = require(path.join(ROOT, 'app/data/strengthen-weak-nails-plan.js'));
  const weakCopy = JSON.stringify([
    weak.WEAK_NAILS_ANSWER,
    weak.WEAK_NAILS_BLOCKS,
    weak.WEAK_NAILS_AFTER,
    weak.WEAK_NAILS_FAQS,
  ]);
  check('cites 3.47 mm/month for fingernails', /3\.47|3,47/.test(allCopy));
  check('cites 1.62 mm/month for toenails', /1\.62|1,62/.test(allCopy));
  check(
    'the rounded figure agrees with the 12-week guide (3.5 mm a month)',
    /3\.5 mm|3,5 mm/.test(allCopy) && /3\.5 mm|3,5 mm/.test(weakCopy),
  );
  check(
    'the six-month grow-out figure agrees with the 12-week guide',
    /six months/i.test(allCopy) &&
      /six mois/i.test(allCopy) &&
      /six months/i.test(weakCopy),
  );
}

// --- Handles (the silent-failure class) -----------------------------------
const prods = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'app/data/all-products.json'), 'utf8'),
);
const list = Array.isArray(prods) ? prods : prods.products || Object.values(prods)[0];
const slugs = new Set(list.map((p) => p.slug || p.handle));
for (const h of g.NAIL_GROWTH_PRODUCT_HANDLES) check(`handle exists: ${h}`, slugs.has(h));
for (const lang of ['en', 'fr']) {
  for (const item of g.NAIL_GROWTH_CHOOSE[lang].items) {
    check(`[${lang}] routing handle exists: ${item.handle}`, slugs.has(item.handle));
  }
}

// Application facts are quoted from MAVALA's own copy. If merchandising ever
// rewrites it, this page starts stating instructions the PDP contradicts.
{
  const n = list.find((p) => (p.slug || p.handle) === 'nailactan-1');
  const use = String(n?.how_to_use || '');
  const ing = String(n?.key_ingredients || '');
  check('PDP copy still describes a 4 to 6 week cure', /4 to 6 weeks cure/i.test(use));
  check('PDP copy still says massage nail and nail root', /nail and nail root/i.test(use));
  check('PDP copy still says allow to act overnight', /act overnight/i.test(use));
  check(
    'PDP copy still lists the four amino acids this page names',
    /glycine/i.test(ing) && /tyrosine/i.test(ing) && /cysteine/i.test(ing) && /proline/i.test(ing),
  );
  check(
    'PDP copy still lists the kerato-balancing vitamins',
    /kerato.?balancing vitamins A, B5, B6, C, E, F and H/i.test(ing),
  );
  check(
    'PDP ingredient copy still contains no keratin claim',
    !/\bkeratin\b/i.test(ing.replace(/kerato.?balancing/gi, '')),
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
    urls.includes(`https://mavala.ca${g.NAIL_GROWTH_META.path}`),
  );
  check(
    'sitemap contains the FR guide URL',
    urls.includes(`https://mavala.ca${g.NAIL_GROWTH_META.frPath}`),
  );

  const llms = require(path.join(ROOT, 'app/routes/[llms.txt].jsx'));
  const txt = await (
    await llms.loader({
      request: new Request('https://mavala.ca/llms.txt'),
      context: {storefront: {query: async () => ({products: {nodes: []}})}},
    })
  ).text();
  check('llms.txt has a Guides section', txt.includes('## Guides'));
  check('llms.txt links the EN guide', txt.includes(`https://mavala.ca${g.NAIL_GROWTH_META.path}`));
  check('llms.txt links the FR guide', txt.includes(`https://mavala.ca${g.NAIL_GROWTH_META.frPath}`));
  check('llms.txt carries the growth-rate fact', /3\.47 mm/.test(txt));
  check('llms.txt has no unresolved template literals', !txt.includes('${'));

  check(
    'both guide routes exist',
    fs.existsSync(path.join(ROOT, 'app/routes/blog.nail-growth-plan.jsx')) &&
      fs.existsSync(path.join(ROOT, 'app/routes/fr-ca.blog.nail-growth-plan.jsx')),
  );

  const blogsJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'app/data/blogs.json'), 'utf8'),
  );
  const entry = blogsJson.blogs.find((b) => b.slug === g.NAIL_GROWTH_META.slug);
  check('blogs.json lists the guide so it shows on /blog', Boolean(entry));
  // Deliberately NOT "is blogs[0]". Three guides now share the top of the
  // index and a fourth will displace this one too; a guide is not entitled to
  // the featured slot forever. What actually matters is that the entry is
  // listed and that the index is ordered newest-first, which is asserted
  // separately — a positional check here just breaks every time we publish.
  check(
    'guide is listed on the index',
    blogsJson.blogs.some((b) => b.slug === g.NAIL_GROWTH_META.slug),
    `position ${blogsJson.blogs.findIndex((b) => b.slug === g.NAIL_GROWTH_META.slug)} of ${blogsJson.blogs.length}`,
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
      'guide entry declares a reading time (blocks are empty by design)',
      Number(entry.metadata.reading_time_minutes) > 1,
      String(entry.metadata.reading_time_minutes),
    );
    check(
      'reading time on the index matches the data module',
      Number(entry.metadata.reading_time_minutes) ===
        Number(g.NAIL_GROWTH_META.readingTimeMinutes),
    );
    check(
      'index cover matches the data module cover',
      entry.metadata.featured_image === g.NAIL_GROWTH_META.image,
    );
  }

  const {BLOG_TRANSLATIONS, BLOG_TAG_TRANSLATIONS} = require(
    path.join(ROOT, 'app/data/blog-translations.js'),
  );
  check(
    'guide has FR index metadata',
    Boolean(BLOG_TRANSLATIONS[g.NAIL_GROWTH_META.slug]?.title),
  );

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
  const imageRefs = [['cover (index card, OG, schema)', g.NAIL_GROWTH_META.image]];
  for (const [key, img] of Object.entries(g.NAIL_GROWTH_IMAGES)) {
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

  // Mirror the trimmer's blog keep-list against public/.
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

  for (const [key, img] of Object.entries(g.NAIL_GROWTH_IMAGES)) {
    if (!img) continue;
    check(`${key} image has EN + FR alt text`, Boolean(img.alt?.en && img.alt?.fr));
    check(
      `${key} image has width + height (guards against layout shift)`,
      Number(img.width) > 0 && Number(img.height) > 0,
    );
  }

  // The before/after graphic says "AFTER 2 WEEKS / Visible Nail Renewal" in its
  // pixels. Nothing in the data can change that, so the caption has to draw the
  // line in real text — and the alt text must describe the photograph rather
  // than restate the claim.
  if (g.NAIL_GROWTH_IMAGES.recovery) {
    const cap = g.NAIL_GROWTH_IMAGES.recovery.caption || {};
    check(
      'before/after caption says what changes first is condition, not length',
      /condition, not length/i.test(String(cap.en)) &&
        /l'état, pas la longueur/i.test(String(cap.fr)),
    );
    check(
      'before/after caption keeps the grow-out caveat',
      /grow off the end/i.test(String(cap.en)) &&
        /pousser jusqu'au bout/i.test(String(cap.fr)),
    );
    check(
      'before/after alt describes the photograph rather than repeating a claim',
      !/renewal|renouvel|weeks|semaines/i.test(
        String(g.NAIL_GROWTH_IMAGES.recovery.alt.en) +
          String(g.NAIL_GROWTH_IMAGES.recovery.alt.fr),
      ),
    );
  }

  const compSrc = fs.readFileSync(
    path.join(ROOT, 'app/components/NailGrowthPlan.jsx'),
    'utf8',
  );
  check(
    'guide uses lowercase fetchpriority (React 18 drops camelCase)',
    compSrc.includes('fetchpriority=') && !compSrc.includes('fetchPriority='),
  );
  check(
    'the figure component tolerates a null image',
    /if \(!image\) return null;/.test(compSrc),
  );

  // --- Cannibalisation guardrail ------------------------------------------
  // The PDPs own product questions; this page owns routine and timeline ones.
  // Mavaderma's PDP already carries "How do I make my nails grow faster?".
  {
    const pdpFaqs = require(path.join(ROOT, 'app/data/hero-product-faqs.js'));
    const blocks = ['nailactan-1', 'mavaderma', 'cuticle-cream', 'ridge-filler'];
    const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const pdpQs = new Set();
    for (const b of blocks) {
      for (const q of pdpFaqs.HERO_PRODUCT_FAQS?.[b] || []) pdpQs.add(norm(q.question));
    }
    const dupes = g.NAIL_GROWTH_FAQS.filter((q) => pdpQs.has(norm(q.question)));
    check(
      'no FAQ question duplicated verbatim from the Nailactan / Mavaderma / Cuticle Cream PDPs',
      dupes.length === 0,
      dupes.map((d) => d.question).join(' | ') || 'none',
    );
    // Cross-guide: the growth guide and the 12-week guide must not share a
    // question either, or the two pages compete in the same SERP feature.
    const weak = require(path.join(ROOT, 'app/data/strengthen-weak-nails-plan.js'));
    const weakQs = new Set(weak.WEAK_NAILS_FAQS.map((q) => norm(q.question)));
    const crossDupes = g.NAIL_GROWTH_FAQS.filter((q) => weakQs.has(norm(q.question)));
    check(
      'no FAQ question shared with the 12-week weak-nail guide',
      crossDupes.length === 0,
      crossDupes.map((d) => d.question).join(' | ') || 'none',
    );
  }

  // --- Internal linking ---------------------------------------------------
  {
    const concerns = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'app/data/nail-concerns.json'), 'utf8'),
    );
    const cList = Array.isArray(concerns)
      ? concerns
      : concerns.concerns || Object.values(concerns)[0];
    const cSlugs = new Set(cList.map((c) => c.slug));
    const wanted = [
      'slow-growing-nail',
      'dry-nail',
      'lightly-ridged-nail',
      'nail-with-longitudinal-grooves',
    ];
    for (const w of wanted) check(`concern slug exists: ${w}`, cSlugs.has(w));

    for (const f of [
      'app/routes/nail-concern.$slug.jsx',
      'app/routes/fr-ca.nail-concern.$slug.jsx',
    ]) {
      const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
      check(`${f} declares GROWTH_CONCERN_SLUGS`, src.includes('GROWTH_CONCERN_SLUGS'));
      check(
        `${f} lists all four growth concerns`,
        wanted.every((w) => src.includes(`'${w}'`)),
      );
      const wantPath = f.startsWith('app/routes/fr-ca')
        ? g.NAIL_GROWTH_META.frPath
        : g.NAIL_GROWTH_META.path;
      check(`${f} links ${wantPath}`, src.includes(`to="${wantPath}"`));
      // A concern page should send a reader to one guide, not offer a choice.
      const growthBlock = src.slice(
        src.indexOf('const GROWTH_CONCERN_SLUGS'),
        src.indexOf('const GROWTH_CONCERN_SLUGS') + 300,
      );
      const weakBlock = src.slice(
        src.indexOf('const WEAK_NAIL_CONCERN_SLUGS'),
        src.indexOf('const WEAK_NAIL_CONCERN_SLUGS') + 300,
      );
      const overlap = wanted.filter((w) => weakBlock.includes(`'${w}'`));
      check(
        `${f} routes each concern to exactly one guide`,
        overlap.length === 0 && growthBlock.includes("'slow-growing-nail'"),
        overlap.join(', ') || 'no overlap',
      );
    }

    // PDP -> guide, via the shared PDP_GUIDE_LINKS map.
    const pdp = fs.readFileSync(path.join(ROOT, 'app/routes/products.$handle.jsx'), 'utf8');
    check('PDP declares PDP_GUIDE_LINKS', pdp.includes('const PDP_GUIDE_LINKS'));
    for (const h of ['nailactan-1', 'nailactan-jar', 'mavaderma']) {
      check(
        `PDP guide link registered for ${h}`,
        pdp.includes(`'${h}': {`) || pdp.includes(`${h}: {`),
      );
      check(`PDP guide handle exists in the catalogue: ${h}`, slugs.has(h));
    }
    check(
      'PDP guide link points at this guide',
      pdp.includes(`path: '${g.NAIL_GROWTH_META.path}'`),
    );
  }

  console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
  process.exit(fail ? 1 : 0);
})();
