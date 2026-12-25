/**
 * Regression check for the /stop-nail-biting-plan pages.
 *
 *   node scripts/verify-stop-nail-biting-plan.cjs
 *
 * Why this exists: three separate bugs in July 2026 were caused by config
 * keyed to product handles that do not exist, and they all failed *silently* —
 * products vanished from /llms.txt and lost their FAQ schema with no error.
 * Both product sitemaps also served invalid XML for weeks while GSC reported
 * "Success". Neither class of failure is visible by looking at the page.
 *
 * So this asserts the things that break quietly:
 *   - every product handle referenced actually exists
 *   - HowTo / FAQPage / BreadcrumbList JSON-LD is well-formed in both languages
 *   - hreflang points at real routes rather than self-referencing
 *   - titles and meta descriptions fit inside the SERP truncation window
 *     (French runs ~15-20% longer than English and silently overflows)
 *   - the custom sitemap still parses and contains both URLs
 *   - /llms.txt renders with the Guides section intact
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
  console.log(`${cond ? 'PASS  ' : 'FAIL  '}${label}${detail ? ` — ${detail}` : ''}`);
  if (!cond) fail++;
};

const seo = require(path.join(ROOT, 'app/lib/seo.js'));
const plan = require(path.join(ROOT, 'app/data/stop-nail-biting-plan.js'));

// --- Schema, meta and copy ------------------------------------------------
for (const lang of ['en', 'fr']) {
  const url = `https://mavala.ca${lang === 'fr' ? plan.PLAN_META.frPath : plan.PLAN_META.path}`;

  const howTo = seo.howToJsonLd({
    name: 'x',
    description: plan.PLAN_ANSWER[lang],
    url,
    totalTime: 'P33D',
    supply: ['a', 'b'],
    steps: plan.PLAN_STEPS[lang],
    lang,
  });
  check(`[${lang}] HowTo @type`, howTo && howTo['@type'] === 'HowTo');
  check(`[${lang}] HowTo step positions sequential`, howTo.step.every((s, i) => s.position === i + 1));
  check(`[${lang}] HowTo every step has name + text`, howTo.step.every((s) => s.name && s.text));
  check(`[${lang}] HowTo inLanguage`, howTo.inLanguage === (lang === 'fr' ? 'fr-CA' : 'en-CA'), howTo.inLanguage);
  check(`[${lang}] HowTo totalTime is ISO 8601`, /^P/.test(howTo.totalTime), howTo.totalTime);

  const faq = seo.faqJsonLd(plan.PLAN_FAQS, lang);
  check(`[${lang}] FAQPage @type`, faq && faq['@type'] === 'FAQPage');
  check(
    `[${lang}] FAQPage keeps every question (no silently dropped translation)`,
    faq.mainEntity.length === plan.PLAN_FAQS.length,
    `${faq.mainEntity.length}/${plan.PLAN_FAQS.length}`,
  );

  const meta = seo.buildMeta({
    title: plan.PLAN_SEO[lang].title,
    description: plan.PLAN_SEO[lang].description,
    url,
    enUrl: `https://mavala.ca${plan.PLAN_META.path}`,
    frUrl: `https://mavala.ca${plan.PLAN_META.frPath}`,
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

  // SERP truncation. FR overflowed on the first pass; keep the guard.
  const d = plan.PLAN_SEO[lang].description;
  const ttl = plan.PLAN_SEO[lang].title;
  check(`[${lang}] meta description <= 155 chars`, d.length <= 155, `${d.length}`);
  check(`[${lang}] title <= 70 chars`, ttl.length <= 70, `${ttl.length}`);
}

check('EN/FR step counts match', plan.PLAN_STEPS.en.length === plan.PLAN_STEPS.fr.length);
check('EN/FR week counts match', plan.PLAN_WEEKS.en.length === plan.PLAN_WEEKS.fr.length);
check('EN/FR repair item counts match', plan.PLAN_REPAIR.en.items.length === plan.PLAN_REPAIR.fr.items.length);
check('every FAQ carries a French translation', plan.PLAN_FAQS.every((q) => q.question_fr && q.answer_fr));

// --- Handles (the silent-failure class) -----------------------------------
const prods = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/data/all-products.json'), 'utf8'));
const list = Array.isArray(prods) ? prods : prods.products || Object.values(prods)[0];
const slugs = new Set(list.map((p) => p.slug || p.handle));
for (const h of plan.PLAN_PRODUCT_HANDLES) check(`handle exists: ${h}`, slugs.has(h));
for (const lang of ['en', 'fr']) {
  for (const item of plan.PLAN_REPAIR[lang].items) {
    check(`[${lang}] repair handle exists: ${item.handle}`, slugs.has(item.handle));
  }
}

// The PDP promise only linkifies if this phrase still matches the source copy.
const routeSrc = fs.readFileSync(path.join(ROOT, 'app/routes/products.$handle.jsx'), 'utf8');
const phrase = (routeSrc.match(/const PLAN_PROMISE_EN = '([^']+)'/) || [])[1];
const stop = list.find((p) => (p.slug || p.handle) === 'mavala-stop');
check(
  'PDP plan promise still matches the Mavala Stop copy',
  Boolean(phrase && stop && String(stop.how_to_use || '').includes(phrase)),
  phrase,
);

// --- Sitemap and llms.txt --------------------------------------------------
(async () => {
  const sm = require(path.join(ROOT, 'app/routes/sitemap.custom[.xml].jsx'));
  const xml = await (await sm.loader({request: new Request('https://mavala.ca/sitemap/custom.xml')})).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  check('sitemap starts with an XML declaration', xml.trimStart().startsWith('<?xml'));
  // The exact bug that made GSC discover zero product URLs for weeks.
  check('sitemap declares xmlns:xhtml exactly once', (xml.match(/xmlns:xhtml/g) || []).length === 1);
  check('sitemap has no duplicate <loc>', new Set(urls).size === urls.length, `${urls.length} urls`);
  check('sitemap contains the EN plan URL', urls.includes(`https://mavala.ca${plan.PLAN_META.path}`));
  check('sitemap contains the FR plan URL', urls.includes(`https://mavala.ca${plan.PLAN_META.frPath}`));
  // Redirects must never appear in a sitemap — it tells Google to crawl a URL
  // that immediately 301s, which wastes budget and muddies the canonical.
  check(
    'sitemap does NOT contain the legacy URLs',
    !urls.includes(`https://mavala.ca${plan.PLAN_META.legacyPath}`) &&
      !urls.includes(`https://mavala.ca${plan.PLAN_META.legacyFrPath}`),
  );

  const llms = require(path.join(ROOT, 'app/routes/[llms.txt].jsx'));
  const txt = await (
    await llms.loader({
      request: new Request('https://mavala.ca/llms.txt'),
      context: {storefront: {query: async () => ({products: {nodes: []}})}},
    })
  ).text();
  check('llms.txt has a Guides section', txt.includes('## Guides'));
  check('llms.txt links the EN plan', txt.includes(`https://mavala.ca${plan.PLAN_META.path}`));
  check('llms.txt links the FR plan', txt.includes(`https://mavala.ca${plan.PLAN_META.frPath}`));
  check(
    'llms.txt no longer points at the legacy URL',
    !txt.includes('https://mavala.ca/stop-nail-biting-plan'),
  );
  check('llms.txt states the age-3 caveat', /suitable from age 3/i.test(txt));
  check('llms.txt has no unresolved template literals', !txt.includes('${'));

  // --- The move: redirects, listing, route shadowing ----------------------
  for (const [file, target] of [
    ['app/routes/stop-nail-biting-plan.jsx', plan.PLAN_META.path],
    ['app/routes/fr-ca.stop-nail-biting-plan.jsx', plan.PLAN_META.frPath],
  ]) {
    const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
    check(`${file} still exists as a 301 redirect`, /redirect\(/.test(src) && src.includes('301'));
    check(`${file} redirects to ${target}`, src.includes(target.split('/').pop()));
  }

  check(
    'the guide route lives under /blog/',
    fs.existsSync(path.join(ROOT, 'app/routes/blog.stop-nail-biting-plan.jsx')) &&
      fs.existsSync(path.join(ROOT, 'app/routes/fr-ca.blog.stop-nail-biting-plan.jsx')),
  );

  const blogsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/data/blogs.json'), 'utf8'));
  const entry = blogsJson.blogs.find((b) => b.slug === plan.PLAN_META.slug);
  check('blogs.json lists the guide so it shows on /blog', Boolean(entry));
  // Deliberately NOT "is blogs[0]". Three guides now share the top of the
  // index and a fourth will displace this one too; a guide is not entitled to
  // the featured slot forever. What actually matters is that the entry is
  // listed and that the index is ordered newest-first, which is asserted
  // separately — a positional check here just breaks every time we publish.
  check(
    'guide is listed on the index',
    blogsJson.blogs.some((b) => b.slug === plan.PLAN_META.slug),
    `position ${blogsJson.blogs.findIndex((b) => b.slug === plan.PLAN_META.slug)} of ${blogsJson.blogs.length}`,
  );
  {
    const dates = blogsJson.blogs.map((b) => b.metadata.date_iso || '');
    check(
      'blogs.json is ordered newest first',
      dates.every((d, i) => i === 0 || !d || !dates[i - 1] || dates[i - 1] >= d),
    );
  }
  check('blogs.json total_blogs matches the array', blogsJson.total_blogs === blogsJson.blogs.length,
    `${blogsJson.total_blogs} vs ${blogsJson.blogs.length}`);
  if (entry) {
    check('guide entry declares a reading time (blocks are empty by design)',
      Number(entry.metadata.reading_time_minutes) > 1, String(entry.metadata.reading_time_minutes));
    const img = path.join(ROOT, 'public', entry.metadata.featured_image.replace(/^\//, ''));
    check('guide featured image exists on disk', fs.existsSync(img), entry.metadata.featured_image);
  }

  const {BLOG_TRANSLATIONS, BLOG_TAG_TRANSLATIONS} = require(
    path.join(ROOT, 'app/data/blog-translations.js'),
  );
  check('guide has FR index metadata', Boolean(BLOG_TRANSLATIONS[plan.PLAN_META.slug]?.title));

  // The index card is rendered from these helpers, and an empty content_blocks
  // array is exactly the case they were not written for.
  const blogTypes = require(path.join(ROOT, 'app/lib/blog-types.js'));
  if (entry) {
    check(
      'getFeaturedImage falls back to metadata for a guide entry',
      blogTypes.getFeaturedImage(entry) === entry.metadata.featured_image,
    );
    check('getReadingTime reports the declared minutes, not 1',
      blogTypes.getReadingTime(entry) === entry.metadata.reading_time_minutes,
      String(blogTypes.getReadingTime(entry)));
    check('every guide tag has a French translation',
      entry.metadata.tags.every((t) => BLOG_TAG_TRANSLATIONS[t]),
      entry.metadata.tags.filter((t) => !BLOG_TAG_TRANSLATIONS[t]).join(', ') || 'all translated');
  }
  // blog._index calls metadata.tags.forEach on every post while building the
  // tag filter — one entry without the array takes the whole index down.
  check('every blogs.json entry has a tags array',
    blogsJson.blogs.every((b) => Array.isArray(b.metadata.tags)));

  // --- Images -------------------------------------------------------------
  // The blog card shipped broken once already: the build's asset trimmer only
  // kept blog images reachable through featured_image_local / content_blocks,
  // and a guide page has neither, so the cover was deleted from dist/client.
  // Nothing errored; the card just rendered alt text. These checks cover both
  // halves — the file is on disk, and the trimmer will keep it.
  const imageRefs = [
    ['cover (index card, OG, schema)', plan.PLAN_META.image],
    ['in-article: protocol', plan.PLAN_IMAGES.protocol.src],
    ['in-article: repair', plan.PLAN_IMAGES.repair.src],
  ];
  for (const [label, ref] of imageRefs) {
    check(`image on disk — ${label}`, fs.existsSync(path.join(ROOT, 'public', ref.replace(/^\//, ''))), ref);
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
    check(`survives the build trimmer — ${label}`, keep.has(ref.replace(/^\//, '')));
  }
  const trimSrc = fs.readFileSync(path.join(ROOT, 'scripts/trim-oxygen-client-assets.mjs'), 'utf8');
  check(
    'trimmer keeps whole blog image folders, not just referenced filenames',
    /readdirSync\(folder/.test(trimSrc),
  );

  // Alt text must exist in both languages and describe the photo.
  for (const key of ['protocol', 'repair']) {
    const img = plan.PLAN_IMAGES[key];
    check(`${key} image has EN + FR alt text`, Boolean(img.alt.en && img.alt.fr));
    check(`${key} image has width + height (guards against layout shift)`,
      Number(img.width) > 0 && Number(img.height) > 0);
  }
  // The white pen in the repair shot is MAVAPEN cuticle oil, not the Stop Pen.
  check(
    'repair image alt does not mislabel MAVAPEN as the Mavala Stop Pen',
    !/stop\s*pen/i.test(plan.PLAN_IMAGES.repair.alt.en + plan.PLAN_IMAGES.repair.alt.fr),
  );

  // React 18 drops the camelCase prop, so the hint silently never renders.
  const compSrc = fs.readFileSync(path.join(ROOT, 'app/components/StopNailBitingPlan.jsx'), 'utf8');
  check('guide uses lowercase fetchpriority (React 18 drops camelCase)',
    compSrc.includes('fetchpriority=') && !compSrc.includes('fetchPriority='));

  console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
  process.exit(fail ? 1 : 0);
})();
