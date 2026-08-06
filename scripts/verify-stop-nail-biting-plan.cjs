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
  const url =
    lang === 'fr'
      ? 'https://mavala.ca/fr-ca/stop-nail-biting-plan'
      : 'https://mavala.ca/stop-nail-biting-plan';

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
    enUrl: 'https://mavala.ca/stop-nail-biting-plan',
    frUrl: 'https://mavala.ca/fr-ca/stop-nail-biting-plan',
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
  check('sitemap contains the EN plan URL', urls.includes('https://mavala.ca/stop-nail-biting-plan'));
  check('sitemap contains the FR plan URL', urls.includes('https://mavala.ca/fr-ca/stop-nail-biting-plan'));

  const llms = require(path.join(ROOT, 'app/routes/[llms.txt].jsx'));
  const txt = await (
    await llms.loader({
      request: new Request('https://mavala.ca/llms.txt'),
      context: {storefront: {query: async () => ({products: {nodes: []}})}},
    })
  ).text();
  check('llms.txt has a Guides section', txt.includes('## Guides'));
  check('llms.txt links the EN plan', txt.includes('https://mavala.ca/stop-nail-biting-plan'));
  check('llms.txt links the FR plan', txt.includes('https://mavala.ca/fr-ca/stop-nail-biting-plan'));
  check('llms.txt states the age-3 caveat', /suitable from age 3/i.test(txt));
  check('llms.txt has no unresolved template literals', !txt.includes('${'));

  console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
  process.exit(fail ? 1 : 0);
})();
