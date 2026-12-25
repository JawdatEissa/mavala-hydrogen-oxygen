/**
 * SSR render check for the two guides added in the 2026-09-19 pass.
 *
 *   node scripts/verify-september-guides-render.cjs
 *
 * Companion to verify-september-guides.cjs, which checks the data and the
 * wiring. This one renders GuideArticle for all four page/language
 * combinations and asserts against the HTML that actually ships.
 *
 * The check that matters most is the FAQ one. The accordion hides closed
 * panels with CSS rather than unmounting them, precisely so that every answer
 * is present in the server-rendered HTML — an accordion that unmounts its
 * closed panels ships an empty page to Google and to answer engines, and both
 * of these pages are built to be quoted by answer engines.
 */
const {transform} = require('sucrase');
const fs = require('fs');
const path = require('path');
const Module = require('module');
const ROOT = process.cwd();
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');

const RR = {
  Link: ({to, children, ...p}) => React.createElement('a', {href: String(to), ...p}, children),
  useLocation: () => ({pathname: '/'}),
  useLoaderData: () => ({}),
};
const orig = Module._resolveFilename;
Module._resolveFilename = function (req, ...rest) {
  if (req === 'react-router') return '__RR__';
  if (req.startsWith('~/')) {
    const b = path.join(ROOT, 'app', req.slice(2));
    for (const e of ['', '.js', '.jsx', '.json'])
      if (fs.existsSync(b + e) && fs.statSync(b + e).isFile()) return b + e;
  }
  return orig.call(this, req, ...rest);
};
const origLoad = Module._load;
const STUBS = {
  'react-router': RR,
  '~/components/BestsellerCard': {BestsellerCard: () => null},
  '~/components/MavalaCares': {MavalaCares: () => null},
  '~/lib/pdp-copy': {formatPdpTitle: (t) => t},
  '~/lib/product-meta': {getListingMeta: () => ''},
  '~/lib/scraped-products.server': {findScrapedProductFlexible: async () => null},
};
Module._load = function (req, ...rest) {
  if (STUBS[req]) return STUBS[req];
  return origLoad.call(this, req, ...rest);
};
for (const ext of ['.js', '.jsx']) {
  require.extensions[ext] = (m, f) =>
    m._compile(
      transform(fs.readFileSync(f, 'utf8'), {
        transforms: ['jsx', 'imports'],
        jsxRuntime: 'automatic',
        filePath: f,
      }).code,
      f,
    );
}

const {GuideArticle} = require(path.join(ROOT, 'app/components/GuideArticle.jsx'));
const yellow = require(path.join(ROOT, 'app/data/yellow-nails-after-polish.js'));
const bite = require(path.join(ROOT, 'app/data/why-do-i-bite-my-nails.js'));

let fail = 0;
const ck = (l, c, x = '') => {
  console.log(`${c ? 'PASS  ' : 'FAIL  '}${l}${x ? ` — ${x}` : ''}`);
  if (!c) fail++;
};
const esc = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');

const PAGES = [
  {
    tag: 'bite',
    META: bite.WHYBITE_META,
    SEO: bite.WHYBITE_SEO,
    ANSWER: bite.WHYBITE_ANSWER,
    CONTENT: bite.WHYBITE_CONTENT,
    FAQS: bite.WHYBITE_FAQS,
    HANDLES: bite.WHYBITE_PRODUCT_HANDLES,
    routes: {en: 'app/routes/blog.why-do-i-bite-my-nails.jsx', fr: 'app/routes/fr-ca.blog.why-do-i-bite-my-nails.jsx'},
    siblings: ['/blog/stop-nail-biting-plan', '/blog/do-bitter-nail-polishes-work', '/blog/nail-biting-in-children'],
  },
  {
    tag: 'yellow',
    META: yellow.YELLOW_META,
    SEO: yellow.YELLOW_SEO,
    ANSWER: yellow.YELLOW_ANSWER,
    CONTENT: yellow.YELLOW_CONTENT,
    FAQS: yellow.YELLOW_FAQS,
    HANDLES: yellow.YELLOW_PRODUCT_HANDLES,
    routes: {en: 'app/routes/blog.yellow-nails-after-polish.jsx', fr: 'app/routes/fr-ca.blog.yellow-nails-after-polish.jsx'},
    siblings: ['/blog/strengthen-weak-nails-plan'],
  },
];

for (const page of PAGES) {
  for (const lang of ['en', 'fr']) {
    const content = {...page.CONTENT[lang], answer: page.ANSWER[lang]};
    const html = renderToStaticMarkup(
      React.createElement(GuideArticle, {
        lang,
        content,
        meta: page.META,
        seo: page.SEO[lang],
        faqs: page.FAQS,
        products: [],
        ctas: [{label: 'x', path: '/products/mavala-stop', primary: true}],
      }),
    );
    const n = (re) => (html.match(re) || []).length;
    const t = html
      .replace(/<[^>]+>/g, ' ')
      .replace(/&#x27;/g, "'")
      .replace(/&#x2019;/g, '’')
      .replace(/\s+/g, ' ');
    const L = `[${page.tag}/${lang}]`;

    ck(`${L} exactly one <h1>`, n(/<h1[ >]/g) === 1, String(n(/<h1[ >]/g)));
    // One <h2> per section, plus the FAQ heading. Product heading is skipped
    // here because this render passes an empty products array.
    const wantH2 = page.CONTENT[lang].sections.length + 1;
    ck(`${L} <h2> count is ${wantH2}`, n(/<h2[ >]/g) === wantH2, String(n(/<h2[ >]/g)));

    // THE ONE THAT MATTERS: every answer in the SSR HTML, not just the open one.
    const answers = page.FAQS.map((q) => (lang === 'fr' ? q.answer_fr : q.answer));
    const missing = answers.filter((a) => !html.includes(esc(a).slice(0, 60)));
    ck(
      `${L} all FAQ answers in SSR HTML (accordion is CSS-hidden)`,
      missing.length === 0,
      `${answers.length - missing.length}/${answers.length}`,
    );
    const questions = page.FAQS.map((q) => (lang === 'fr' ? q.question_fr : q.question));
    ck(
      `${L} all FAQ questions rendered`,
      questions.every((q) => html.includes(esc(q).slice(0, 40))),
    );

    // AEO: the direct answer sits above the fold, before the cover image.
    ck(`${L} direct answer block is rendered`, html.includes(esc(page.ANSWER[lang]).slice(0, 60)));
    ck(
      `${L} direct answer precedes the cover image`,
      html.indexOf(esc(page.ANSWER[lang]).slice(0, 40)) < html.indexOf(page.META.image),
    );
    ck(`${L} cover image referenced`, html.includes(page.META.image));
    ck(`${L} cover image has alt text`, html.includes(esc(page.CONTENT[lang].coverAlt).slice(0, 30)));

    // Every section actually renders its payload.
    for (const s of page.CONTENT[lang].sections) {
      ck(`${L} section heading rendered: ${s.heading.slice(0, 42)}`, html.includes(esc(s.heading).slice(0, 30)));
    }
    const steps = page.CONTENT[lang].sections.flatMap((s) => s.steps || []);
    ck(`${L} every step name is visible`, steps.every((s) => html.includes(esc(s.name).slice(0, 30))), `${steps.length} steps`);
    const rows = page.CONTENT[lang].sections.flatMap((s) => (s.table ? s.table.rows : []));
    ck(`${L} every comparison-table row renders`, rows.every((r) => html.includes(esc(String(r[0])).slice(0, 25))), `${rows.length} rows`);
    const cards = page.CONTENT[lang].sections.flatMap((s) => s.cards || []);
    ck(`${L} every card renders`, cards.every((c) => html.includes(esc(c.title).slice(0, 25))), `${cards.length} cards`);
    const notes = page.CONTENT[lang].sections.filter((s) => s.note);
    ck(`${L} every caveat note renders`, notes.every((s) => html.includes(esc(s.note).slice(0, 40))), `${notes.length} notes`);

    ck(`${L} no stray undefined in the HTML`, !/undefined/.test(html));
    ck(`${L} no straight-quote mojibake`, !/Ã©|Ã¨|â€™/.test(html));

    // Link prefixes: FR pages must link to FR routes, EN to EN.
    const p = lang === 'fr' ? '/fr-ca' : '';
    for (const h of page.HANDLES) {
      const items = page.CONTENT[lang].sections.flatMap((s) => s.items || []);
      if (items.some((i) => i.handle === h && !i.path))
        ck(`${L} links ${p}/products/${h}`, html.includes(`href="${p}/products/${h}"`));
    }
    for (const sib of page.siblings) {
      ck(`${L} links the sibling guide ${sib}`, html.includes(`href="${p}${sib}"`));
    }
    ck(
      `${L} the language toggle points at the twin`,
      html.includes(`href="${lang === 'fr' ? page.META.path : page.META.frPath}"`),
    );
    // Every content link on the FR page must carry the /fr-ca prefix. The one
    // legitimate exception is the language toggle, which points at the English
    // twin on purpose.
    if (lang === 'fr') {
      const bare = [...html.matchAll(/href="(\/(?:products|blog)\/[^"]+)"/g)]
        .map((m) => m[1])
        .filter((h) => h !== page.META.path);
      ck(`${L} no FR content link is missing its /fr-ca prefix`, bare.length === 0, bare.join(', ') || 'none');
    }

    console.log(`      ${L} rendered words: ${t.trim().split(' ').length}`);
  }

  // --- Route meta(): the JSON-LD blocks and the head tags ------------------
  for (const lang of ['en', 'fr']) {
    const route = require(path.join(ROOT, page.routes[lang]));
    const tags = route.meta({data: {seoOrigin: 'https://mavala.ca'}});
    const ld = tags.filter((x) => x['script:ld+json']).map((x) => x['script:ld+json']);
    const types = ld.map((x) => x && x['@type']);
    const L = `[${page.tag}/${lang}]`;
    ck(`${L} meta() emits 3 JSON-LD blocks`, ld.length === 3, types.join(', '));
    for (const want of ['BlogPosting', 'BreadcrumbList', 'FAQPage'])
      ck(`${L} emits ${want}`, types.includes(want));
    const faq = ld.find((x) => x['@type'] === 'FAQPage');
    ck(`${L} FAQPage entity count matches the data`, faq.mainEntity.length === page.FAQS.length, `${faq.mainEntity.length}/${page.FAQS.length}`);
    const crumbs = ld.find((x) => x['@type'] === 'BreadcrumbList');
    const last = crumbs.itemListElement[crumbs.itemListElement.length - 1];
    const wantUrl = `https://mavala.ca${lang === 'fr' ? page.META.frPath : page.META.path}`;
    ck(`${L} breadcrumb tail matches the URL`, JSON.stringify(last).includes(wantUrl), JSON.stringify(last.item || last).slice(0, 90));
    const art = ld.find((x) => x['@type'] === 'BlogPosting');
    ck(`${L} BlogPosting image is absolute`, /^https:\/\//.test(String(art.image)), String(art.image));
    ck(`${L} BlogPosting inLanguage`, art.inLanguage === (lang === 'fr' ? 'fr-CA' : 'en-CA'), art.inLanguage);
    ck(`${L} og:image absolute`, tags.some((x) => x.property === 'og:image' && /^https:\/\//.test(x.content)));
    ck(`${L} canonical is the page itself`, tags.some((x) => x.rel === 'canonical' && x.href === wantUrl));
    ck(`${L} every JSON-LD block serialises`, ld.every((x) => JSON.stringify(x).length > 50));
    ck(`${L} route exports ALTERNATE_PATH for the hreflang audit`, typeof route.ALTERNATE_PATH === 'string');
  }
}

console.log(`\n${fail ? `${fail} SSR CHECK(S) FAILED` : 'ALL SSR CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
