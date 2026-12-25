/**
 * Regression check for the two guides added in the 2026-09-19 pass:
 *
 *   /blog/why-do-i-bite-my-nails      + /fr-ca/...   (content plan Phase 2.1)
 *   /blog/yellow-nails-after-polish   + /fr-ca/...   (content plan Phase 5, and
 *                                                     the September seasonal)
 *
 *   node scripts/verify-september-guides.cjs
 *
 * Same shared checks as the four guide verifiers already here — handles
 * resolve, schema well-formed, hreflang real, SERP windows, EN/FR parity,
 * every FAQ bilingual, images on disk, wiring present.
 *
 * What is specific to this pass is the CLAIMS GUARD at the bottom, and it is
 * the reason to read this file before editing either page's copy. Both pages
 * earn their rankings by saying something commercially inconvenient, and the
 * value evaporates the moment somebody "improves" the copy:
 *
 *   YELLOW NAILS. MAVA-WHITE contains an optical azurant. It is an optical
 *   correction, not a solvent — it does not lift pigment out of keratin, and
 *   no cosmetic does. Any edit that lets the page imply otherwise turns an
 *   honest answer into an unsupportable product claim, and the page stops
 *   being quotable by an answer engine, which was the whole point.
 *   The guard also blocks `mava-clear`, which is a HAND SANITISER and not a
 *   base coat. It reads like one, it is one letter away from a base coat in a
 *   product list, and it does not belong on this page in any role.
 *
 *   WHY DO I BITE MY NAILS. The page exists to correct "nail biting means
 *   anxiety / means OCD" with the published figures. It must keep the figures,
 *   keep them hedged, and never present a cosmetic lacquer as a treatment for
 *   a psychiatric condition.
 *
 * Every figure asserted below traces to IJERPH 19(6):3392 ("Update on
 * Diagnosis and Management of Onychophagia and Onychotillomania", 2022) or to
 * the TLC Foundation for BFRBs. If a figure changes here, the source has to
 * change with it.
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
const yellow = require(path.join(ROOT, 'app/data/yellow-nails-after-polish.js'));
const bite = require(path.join(ROOT, 'app/data/why-do-i-bite-my-nails.js'));
const blogs = require(path.join(ROOT, 'app/data/blogs.json'));
const {BLOG_TRANSLATIONS} = require(path.join(
  ROOT,
  'app/data/blog-translations.js',
));
const products = require(path.join(ROOT, 'app/data/all_products_new.json'));
const PRODUCT_SLUGS = new Set(
  (Array.isArray(products) ? products : products.products || []).map(
    (p) => p.slug || p.handle,
  ),
);

/** The two guides, described uniformly so every shared check runs on both. */
const GUIDES = [
  {
    name: 'why-do-i-bite-my-nails',
    META: bite.WHYBITE_META,
    SEO: bite.WHYBITE_SEO,
    ANSWER: bite.WHYBITE_ANSWER,
    CONTENT: bite.WHYBITE_CONTENT,
    FAQS: bite.WHYBITE_FAQS,
    HANDLES: bite.WHYBITE_PRODUCT_HANDLES,
    keyword: {en: 'nail biting', fr: 'ronge'},
  },
  {
    name: 'yellow-nails-after-polish',
    META: yellow.YELLOW_META,
    SEO: yellow.YELLOW_SEO,
    ANSWER: yellow.YELLOW_ANSWER,
    CONTENT: yellow.YELLOW_CONTENT,
    FAQS: yellow.YELLOW_FAQS,
    HANDLES: yellow.YELLOW_PRODUCT_HANDLES,
    keyword: {en: 'nail', fr: 'ongle'},
  },
];

// --- Shared checks, both guides, both languages ----------------------------
for (const g of GUIDES) {
  const tag = g.name;

  for (const lang of ['en', 'fr']) {
    const url = `https://mavala.ca${lang === 'fr' ? g.META.frPath : g.META.path}`;

    const faq = seo.faqJsonLd(g.FAQS, lang);
    check(`[${tag}/${lang}] FAQPage @type`, faq && faq['@type'] === 'FAQPage');
    check(
      `[${tag}/${lang}] FAQPage keeps every question`,
      faq.mainEntity.length === g.FAQS.length,
      `${faq.mainEntity.length}/${g.FAQS.length}`,
    );
    check(
      `[${tag}/${lang}] FAQPage answers are non-empty`,
      faq.mainEntity.every((e) => e.acceptedAnswer && e.acceptedAnswer.text),
    );

    const article = seo.articleJsonLd({
      title: g.SEO[lang].h1,
      description: g.SEO[lang].description,
      image: `https://mavala.ca${g.META.image}`,
      datePublished: g.META.datePublished,
      dateModified: g.META.dateModified,
      authorName: g.META.author,
      keywords: lang === 'fr' ? g.META.tagsFr : g.META.tags,
      inLanguage: lang === 'fr' ? 'fr-CA' : 'en-CA',
      url,
    });
    check(
      `[${tag}/${lang}] BlogPosting/Article emits`,
      article && /Posting|Article/.test(article['@type']),
      article && article['@type'],
    );
    check(
      `[${tag}/${lang}] article inLanguage`,
      article.inLanguage === (lang === 'fr' ? 'fr-CA' : 'en-CA'),
      article.inLanguage,
    );

    const trail = seo.breadcrumbJsonLd(
      lang === 'fr'
        ? [
            {name: 'Accueil', url: '/fr-ca'},
            {name: 'Blogue', url: '/fr-ca/blog'},
            {name: g.SEO[lang].h1, url: g.META.frPath},
          ]
        : [
            {name: 'Home', url: '/'},
            {name: 'Blog', url: '/blog'},
            {name: g.SEO[lang].h1, url: g.META.path},
          ],
    );
    check(
      `[${tag}/${lang}] BreadcrumbList has 3 items`,
      trail && trail.itemListElement.length === 3,
    );
    check(
      `[${tag}/${lang}] breadcrumb tail matches the URL`,
      JSON.stringify(trail).includes(
        lang === 'fr' ? g.META.frPath : g.META.path,
      ),
    );

    const meta = seo.buildMeta({
      title: g.SEO[lang].title,
      description: g.SEO[lang].description,
      url,
      enUrl: `https://mavala.ca${g.META.path}`,
      frUrl: `https://mavala.ca${g.META.frPath}`,
      lang,
    });
    const canonical = meta.find((t) => t.rel === 'canonical');
    check(
      `[${tag}/${lang}] canonical is self`,
      canonical && canonical.href === url,
      canonical && canonical.href,
    );
    const alts = meta.filter((t) => t.rel === 'alternate');
    check(
      `[${tag}/${lang}] hreflang en-CA + fr-CA + x-default`,
      alts.length === 3,
      `${alts.length}`,
    );
    check(
      `[${tag}/${lang}] hreflang points at real routes, not self-referencing`,
      alts.some((h) => h.hrefLang === 'fr-CA' && h.href.includes('/fr-ca/')) &&
        alts.some((h) => h.hrefLang === 'en-CA' && !h.href.includes('/fr-ca/')),
    );

    // SERP windows. 155 is the truncation point products.$handle.jsx applies
    // and the length the 09-04 pass established as the safe target.
    const d = g.SEO[lang].description;
    const ttl = g.SEO[lang].title;
    check(`[${tag}/${lang}] meta description <= 155 chars`, d.length <= 155, `${d.length}`);
    check(`[${tag}/${lang}] title <= 70 chars`, ttl.length <= 70, `${ttl.length}`);
    check(
      `[${tag}/${lang}] primary keyword survives the 155-char truncation`,
      seo.stripHtml(d, 155).toLowerCase().includes(g.keyword[lang]),
      g.keyword[lang],
    );

    // AEO: the direct answer is the block quoted by AI Overviews. Too short
    // and it is not an answer; too long and it is not quotable.
    const ans = g.ANSWER[lang];
    check(
      `[${tag}/${lang}] direct answer present and substantial`,
      typeof ans === 'string' && ans.length > 200,
      `${ans.length} chars`,
    );
  }

  // EN/FR structural parity. The nail-concern pages are the cautionary tale:
  // shipping EN-only created an hreflang workaround still in place months on.
  const en = g.CONTENT.en;
  const fr = g.CONTENT.fr;
  check(`[${tag}] EN/FR section counts match`, en.sections.length === fr.sections.length, `${en.sections.length}/${fr.sections.length}`);
  check(
    `[${tag}] EN/FR sections have the same shape in the same order`,
    en.sections.every((s, i) => {
      const f = fr.sections[i];
      const shape = (x) =>
        ['paragraphs', 'steps', 'cards', 'items', 'table', 'note', 'intro']
          .filter((k) => x[k])
          .join('|');
      return f && shape(s) === shape(f);
    }),
  );
  check(
    `[${tag}] EN/FR sub-element counts match`,
    en.sections.every((s, i) => {
      const f = fr.sections[i];
      for (const k of ['paragraphs', 'steps', 'cards', 'items']) {
        if ((s[k] || []).length !== (f[k] || []).length) return false;
      }
      if (s.table && (s.table.rows.length !== f.table.rows.length ||
          s.table.columns.length !== f.table.columns.length)) return false;
      return true;
    }),
  );
  check(
    `[${tag}] EN/FR linked items reference the same targets in the same order`,
    en.sections.every((s, i) => {
      if (!s.items) return true;
      const key = (x) => x.items.map((it) => it.path || it.handle).join();
      return key(s) === key(fr.sections[i]);
    }),
  );
  check(`[${tag}] every FAQ carries a French translation`, g.FAQS.every((q) => q.question_fr && q.answer_fr));
  check(
    `[${tag}] no duplicated FAQ question`,
    new Set(g.FAQS.map((q) => q.question)).size === g.FAQS.length,
  );
  check(`[${tag}] cover alt text present in both languages`, Boolean(en.coverAlt && fr.coverAlt));
}

// --- Links, handles, images and wiring -------------------------------------
const routeExists = (p) => {
  const slug = p.replace(/^\/fr-ca/, '').replace(/^\//, '').replace(/\//g, '.');
  return ['jsx', 'js'].some((ext) =>
    fs.existsSync(path.join(ROOT, 'app/routes', `${slug}.${ext}`)),
  );
};

for (const g of GUIDES) {
  const tag = g.name;

  // Three silent failures in July came from config keyed to handles that did
  // not exist, so every handle on the page is resolved against the catalogue.
  const cardHandles = g.HANDLES;
  check(
    `[${tag}] product card handles all resolve`,
    cardHandles.every((h) => PRODUCT_SLUGS.has(h)),
    cardHandles.filter((h) => !PRODUCT_SLUGS.has(h)).join(', ') || 'all resolve',
  );

  for (const lang of ['en', 'fr']) {
    const items = g.CONTENT[lang].sections.flatMap((s) => s.items || []);
    const productItems = items.filter((i) => !i.path);
    const linkItems = items.filter((i) => i.path);
    check(
      `[${tag}/${lang}] in-body product links all resolve to real handles`,
      productItems.every((i) => PRODUCT_SLUGS.has(i.handle)),
      productItems.filter((i) => !PRODUCT_SLUGS.has(i.handle)).map((i) => i.handle).join(', ') || 'all resolve',
    );
    check(
      `[${tag}/${lang}] in-body page links all resolve to real routes`,
      linkItems.every((i) => routeExists(i.path)),
      linkItems.filter((i) => !routeExists(i.path)).map((i) => i.path).join(', ') || 'all resolve',
    );
    // The content plan's cross-cutting rule: descriptive anchors, never
    // "shop now" or "click here", and at least one sibling post per page.
    check(
      `[${tag}/${lang}] no generic anchors`,
      !items.some((i) => /^(shop now|click here|buy now|learn more|read more)$/i.test(i.anchor.trim())),
    );
    check(
      `[${tag}/${lang}] links to at least one sibling guide`,
      linkItems.some((i) => i.path.startsWith('/blog/')),
    );
  }

  // Both routes present, in both languages.
  check(`[${tag}] EN route file exists`, routeExists(g.META.path), g.META.path);
  check(`[${tag}] FR route file exists`, routeExists(g.META.frPath), g.META.frPath);

  // The cover image has to be on disk, under the slug folder, because
  // getLocalImagePath() derives the blog-index card URL from the slug.
  const img = path.join(ROOT, 'public', g.META.image.replace(/^\//, ''));
  check(`[${tag}] cover image exists on disk`, fs.existsSync(img), g.META.image);
  check(
    `[${tag}] cover image lives under its own slug folder`,
    g.META.image.startsWith(`/images/blog/${g.META.slug}/`),
    g.META.image,
  );

  // blogs.json gives the blog index, the related-post cards and the sitemap
  // entries for free, so an unregistered post is an orphan.
  const entry = blogs.blogs.find((b) => b.slug === g.META.slug);
  check(`[${tag}] registered in blogs.json`, Boolean(entry));
  if (entry) {
    check(
      `[${tag}] blogs.json image matches the data file`,
      entry.metadata.featured_image === g.META.image,
      entry.metadata.featured_image,
    );
    check(
      `[${tag}] blogs.json date matches the data file`,
      entry.metadata.date_iso === g.META.datePublished,
      entry.metadata.date_iso,
    );
    check(
      `[${tag}] blogs.json url matches the route path`,
      entry.url === `https://mavala.ca${g.META.path}`,
      entry.url,
    );
  }
  check(
    `[${tag}] blogs.json total_blogs matches the array length`,
    blogs.total_blogs === blogs.blogs.length,
    `${blogs.total_blogs}/${blogs.blogs.length}`,
  );

  // French index metadata, or the FR blog index falls back to English titles.
  const tr = BLOG_TRANSLATIONS[g.META.slug];
  check(`[${tag}] French index metadata present`, Boolean(tr && tr.title && tr.excerpt));

  // llms.txt: the guide entry and at least one problem->answer routing line.
  const llms = fs.readFileSync(path.join(ROOT, 'app/routes/[llms.txt].jsx'), 'utf8');
  const hits = (llms.match(new RegExp(g.META.slug, 'g')) || []).length;
  check(`[${tag}] llms.txt references the guide`, hits >= 2, `${hits} references`);
  check(
    `[${tag}] llms.txt links the French twin too`,
    llms.includes(`/fr-ca/blog/${g.META.slug}`),
  );
}

// PDP wiring. A guide nobody can reach from the product page it serves is
// worth very little, and this is the link the 09-04 pass added for the
// nail-biting cluster.
{
  const pdp = fs.readFileSync(path.join(ROOT, 'app/routes/products.$handle.jsx'), 'utf8');
  check('PDP links to the nail-biting cause guide', pdp.includes('/blog/why-do-i-bite-my-nails'));
  check('PDP links to the yellow-nails guide', pdp.includes('/blog/yellow-nails-after-polish'));
  for (const h of ['mava-white', 'nail-white-crayon', 'mavala-002-protective-base-coat', 'hydra-base-coat']) {
    const idx = pdp.indexOf(`'${h}': {`);
    check(`PDP guide link configured for ${h}`, idx !== -1);
  }
  // A handle configured only in PDP_EXTRA_GUIDE_LINKS used to render nothing,
  // because the no-primary-guide branch returned before reaching it.
  const extras = pdp.slice(pdp.indexOf('PDP_EXTRA_GUIDE_LINKS = {'));
  const extraHandles = [...extras.slice(0, extras.indexOf('\n};')).matchAll(/^ {2}'?([a-z0-9-]+)'?: \[/gm)].map((m) => m[1]);
  const guideBlock = pdp.slice(pdp.indexOf('const PDP_GUIDE_LINKS = {'));
  const guideHandles = [...guideBlock.slice(0, guideBlock.indexOf('\n};')).matchAll(/^ {2}'?([a-z0-9-]+)'?: \{/gm)].map((m) => m[1]);
  const planHandles = ['mavala-stop', 'mavala-stop-pen'];
  const unreachable = extraHandles.filter(
    (h) => !guideHandles.includes(h) && !planHandles.includes(h),
  );
  check(
    'no PDP_EXTRA_GUIDE_LINKS handle is unreachable',
    unreachable.length === 0,
    unreachable.join(', ') || 'none',
  );
}

// --- CLAIMS GUARD: yellow-nails-after-polish -------------------------------
{
  const copy = JSON.stringify([
    yellow.YELLOW_ANSWER,
    yellow.YELLOW_CONTENT,
    yellow.YELLOW_FAQS,
    yellow.YELLOW_SEO,
  ]);
  const lower = copy.toLowerCase();

  // 1. The optical claim, stated and never overstated. This is the whole
  //    editorial position of the page.
  check(
    '[yellow] the optical mechanism is named, in both languages',
    /optical azurant/i.test(copy) && /azurant optique/i.test(copy),
  );
  check(
    '[yellow] the page states plainly that no cosmetic removes the pigment',
    /no cosmetic (product )?dissolves|does not remove the pigment|and no cosmetic does/i.test(copy) &&
      /aucun (produit )?cosmétique ne (le )?redissout|il ne retire pas le pigment|aucun cosmétique ne le fait/i.test(copy),
  );
  {
    // A whitener that "removes", "lifts", "bleaches" or "dissolves" a stain is
    // an unsupportable claim. The words are allowed only in a negated or
    // interrogative sentence — which is how the page uses them today.
    const sentences = copy.split(/(?<=[.!?])\s+/);
    const offenders = sentences.filter(
      (s) =>
        /\b(mava-white|whitener|blanchissant)\b/i.test(s) &&
        /\b(removes|lifts|bleaches|dissolves|retire|dissout|blanchit réellement l)\b/i.test(s) &&
        !/\b(not|no|never|cannot|does not|ne |n'|aucun|pas)\b/i.test(s) &&
        !/\?/.test(s),
    );
    check(
      '[yellow] no unqualified "the whitener removes the stain" claim',
      offenders.length === 0,
      offenders.slice(0, 1).join(' | ') || 'none',
    );
  }

  // 2. mava-clear is a HAND SANITISER. It is not a base coat and it must not
  //    appear on a page about base coats and staining, in any role.
  check(
    '[yellow] mava-clear (a hand sanitiser) is not referenced',
    !/mava-clear/i.test(copy),
  );

  // 3. No medical claim, and the infection case is routed out.
  check(
    '[yellow] no product is presented as treating a nail infection',
    !/\b(treats?|cures?|traite|guérit)\b[^.]{0,60}\b(fungus|fungal|mycose|infection)\b/i.test(copy) ||
      /nothing cosmetic treats a nail infection|aucun cosmétique ne traite une infection/i.test(copy),
  );
  check(
    '[yellow] suspected infection is routed to a professional, both languages',
    /doctor|pharmacist/i.test(copy) && /médecin|pharmacien/i.test(copy),
  );
  check(
    '[yellow] the "when yellow is not a stain" triage is still on the page',
    /thickening|crumbling|lifting/i.test(copy) && /épaissit|effrite|décolle/i.test(copy),
  );

  // 4. The harmful home remedies stay on the do-not list rather than becoming
  //    suggestions. Peroxide and bleach must only appear in a negated row.
  {
    const sentences = copy.split(/(?<=[.!?])\s+/);
    const bad = sentences.filter(
      (s) =>
        /\b(hydrogen peroxide|bleach|peroxyde|javel)\b/i.test(s) &&
        /\b(try|use|apply|soak|essayez|utilisez|appliquez)\b/i.test(s) &&
        !/\b(do not|don't|never|ne |n'|non|pas)\b/i.test(s),
    );
    check('[yellow] peroxide and bleach are never recommended', bad.length === 0, bad.slice(0, 1).join(' | ') || 'none');
  }
  check(
    '[yellow] buffing is still described as making the next stain worse',
    /makes the (underlying )?problem worse|stains faster|restains faster/i.test(copy) &&
      /aggrave|se tache plus vite|retache/i.test(copy),
  );

  // 5. The grow-out figure has to match the other five guides.
  check(
    '[yellow] the six-month grow-out figure is present and unchanged',
    /about six months/i.test(copy) && /six mois/i.test(copy),
  );
  check(
    '[yellow] no competing grow-out figure has crept in',
    !/(about|roughly|around) (two|three|four|five|seven|eight|nine|ten|twelve) months to grow out/i.test(lower),
  );

  // 6. Phase 5.2's whole reason for existing: the pencil is not the whitener.
  check(
    '[yellow] the pencil-vs-whitener distinction is stated, both languages',
    /underside of the free edge/i.test(copy) && /dessous du bord libre/i.test(copy),
  );
}

// --- CLAIMS GUARD: why-do-i-bite-my-nails ----------------------------------
{
  const copy = JSON.stringify([
    bite.WHYBITE_ANSWER,
    bite.WHYBITE_CONTENT,
    bite.WHYBITE_FAQS,
    bite.WHYBITE_SEO,
  ]);

  // 1. The figures. Each traces to IJERPH 19(6):3392 or the TLC Foundation —
  //    see the header of app/data/why-do-i-bite-my-nails.js. A figure that
  //    disappears here is a figure somebody softened into a vague claim, and
  //    a vague claim is not citable.
  const FIGURES = [
    ['prevalence in children (45%)', /45\s?%/],
    ['prevalence in the general population (20-30%)', /20[–-]30\s?%/],
    ['comorbidity ceiling (25%)', /25\s?%/],
    ['OCD rate (3.1%)', /3[.,]1\s?%/],
    ['HRT nail length (12.1 mm)', /12[.,]1\s?mm/],
    ['placebo nail length (8.8 mm)', /8[.,]8\s?mm/],
    ['HRT episode reduction (99%)', /99\s?%/],
    ['comparison technique (60%)', /60\s?%/],
    ['tricyclic dropout (44%)', /44\s?%/],
  ];
  for (const [label, re] of FIGURES) {
    check(`[bite] figure retained: ${label}`, re.test(copy));
  }

  // 2. The correction the page is built on. Remove it and the page is just
  //    another "nail biting means you are anxious" article.
  check(
    '[bite] the OCD correction is stated, both languages',
    /comparable to the general population|roughly its (rate|prevalence) in the general population/i.test(copy) &&
      /population générale/i.test(copy),
  );
  check(
    '[bite] the situational trigger finding survives, both languages',
    /alone/i.test(copy) && /seul/i.test(copy),
  );
  {
    // "Nail biting means anxiety / means OCD" must never be asserted flat.
    const sentences = copy.split(/(?<=[.!?])\s+/);
    const offenders = sentences.filter(
      (s) =>
        /nail biting (is|means)[^.]{0,40}\b(a sign of |anxiety|ocd)\b/i.test(s) &&
        !/\b(not|rarely|usually not|only sometimes|says (very )?little|does not)\b/i.test(s) &&
        !/\?/.test(s),
    );
    check(
      '[bite] nail biting is never flatly equated with anxiety or OCD',
      offenders.length === 0,
      offenders.slice(0, 1).join(' | ') || 'none',
    );
  }
  check(
    '[bite] the DSM-5 filing is explained rather than used as a diagnosis',
    /describes how (the|these) behaviour/i.test(copy) ||
      /rather than diagnosing/i.test(copy),
  );

  // 3. A cosmetic lacquer is not a treatment for a psychiatric condition.
  check(
    '[bite] Mavala Stop is explicitly not presented as a medicine',
    /cosmetic product, not a medicine|not a medication|pas un médicament/i.test(copy),
  );
  check(
    '[bite] the deterrent\'s role is kept narrow (it supplies the noticing)',
    /supplies the noticing|makes the movement noticeable|fournit la (prise de )?conscience|rendre le mouvement perceptible/i.test(copy),
  );
  check(
    '[bite] no established-drug-treatment claim',
    /no established drug treatment|pas de traitement médicamenteux établi/i.test(copy),
  );
  check(
    '[bite] escalation to a clinician is present, both languages',
    /doctor|therapist/i.test(copy) && /médecin|thérapeute/i.test(copy),
  );
  check(
    '[bite] habit reversal training is named as the best-supported approach',
    /habit reversal/i.test(copy) && /inversion d'habitude/i.test(copy),
  );

  // 4. No efficacy guarantee, anywhere, in any form. Same rule as the rest of
  //    the nail-biting cluster.
  check(
    '[bite] no efficacy guarantee',
    !/\b(guarantee[sd]?|guaranteed to|will stop your|cures?)\b/i.test(copy) &&
      !/\b(garanti|garantit|guérit)\b/i.test(copy),
  );

  // 5. Cannibalisation guardrail. This page describes the PERSON; the concern
  //    page describes the NAIL and the plan page owns the protocol. A day-by-
  //    day calendar appearing here means the plan page has been duplicated.
  check(
    '[bite] the 33-day protocol is linked, not reproduced',
    /\/blog\/stop-nail-biting-plan/.test(copy) &&
      !/every (second|two) days? for 33|sixteen applications over/i.test(copy),
  );
  check(
    '[bite] the six-month grow-out figure matches the other guides',
    /about six months/i.test(copy) && /six mois/i.test(copy),
  );
}

// --- Cross-cluster consistency ---------------------------------------------
{
  const bitter = require(path.join(ROOT, 'app/data/do-bitter-polishes-work.js'));
  const bitterCopy = JSON.stringify(bitter.BITTER_CONTENT);
  check(
    'the comparison guide links back to the new cause guide (no orphan)',
    bitterCopy.includes('/blog/why-do-i-bite-my-nails'),
  );
  check(
    'the cause guide links to all three sibling nail-biting pages',
    ['/blog/stop-nail-biting-plan', '/blog/do-bitter-nail-polishes-work', '/blog/nail-biting-in-children'].every(
      (p) => JSON.stringify(bite.WHYBITE_CONTENT).includes(p),
    ),
  );
  check(
    'no two guides claim the same slug',
    new Set(blogs.blogs.map((b) => b.slug)).size === blogs.blogs.length,
  );
}

console.log(`\n${fail === 0 ? 'ALL CHECKS PASSED' : `${fail} CHECK(S) FAILED`}`);
process.exit(fail === 0 ? 0 : 1);
