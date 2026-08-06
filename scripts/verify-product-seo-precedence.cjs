/**
 * Regression check for PDP SEO precedence.
 *
 *   node scripts/verify-product-seo-precedence.cjs
 *
 * Guards the fix in app/lib/product-seo.js. The bug it replaced was invisible
 * from the code and from the live site: Shopify admin SEO fields outranked
 * bestseller-seo.js, and the only reason 28 curated product overrides rendered
 * was that nobody had typed anything into Shopify yet. A single admin edit
 * would have silently replaced a keyword-aligned bilingual title.
 *
 * These assertions fail loudly if the precedence is ever flipped back.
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
      if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return base + ext;
    }
  }
  return origResolve.call(this, req, ...rest);
};
for (const ext of ['.js', '.jsx']) {
  require.extensions[ext] = (mod, filename) => {
    mod._compile(
      transform(fs.readFileSync(filename, 'utf8'), {
        transforms: ['jsx', 'imports'],
        filePath: filename,
      }).code,
      filename,
    );
  };
}

// Silence the intentional dev-mode conflict warnings during the run.
process.env.NODE_ENV = 'production';

let fail = 0;
const check = (label, cond, detail = '') => {
  console.log(`${cond ? 'PASS  ' : 'FAIL  '}${label}${detail ? ` — ${detail}` : ''}`);
  if (!cond) fail++;
};

const {resolveProductTitle, resolveProductDescription} = require(
  path.join(ROOT, 'app/lib/product-seo.js'),
);
const {BESTSELLER_SEO} = require(path.join(ROOT, 'app/data/bestseller-seo.js'));

// A product where a merchandiser HAS filled in the Shopify SEO fields.
const withShopify = {
  handle: 'mavala-stop',
  title: 'Mavala Stop',
  seo: {title: 'Typed in Shopify admin', description: 'Typed in Shopify admin'},
};
// A product with no curated entry at all.
const noCurated = {
  handle: 'some-random-sku',
  title: 'Random SKU',
  seo: {title: 'Shopify title', description: 'Shopify description'},
};
const bare = {handle: 'bare-sku', title: 'Bare SKU', seo: {}};

const stopCfg = BESTSELLER_SEO['mavala-stop'];

// ── The core guarantee ─────────────────────────────────────────────────────
{
  const t = resolveProductTitle({product: withShopify, bseo: stopCfg, lang: 'en'});
  check('EN: curated titleTag beats a filled-in Shopify title', t.value === stopCfg.titleTag, t.source);
  check('EN: curated title is NOT the Shopify string', t.value !== withShopify.seo.title);

  const d = resolveProductDescription({product: withShopify, bseo: stopCfg, lang: 'en'});
  check('EN: curated metaDescription beats Shopify', d.value === stopCfg.metaDescription, d.source);
}

// ── The escape hatch ───────────────────────────────────────────────────────
{
  const optOut = {...stopCfg, preferShopifySeo: true};
  const t = resolveProductTitle({product: withShopify, bseo: optOut, lang: 'en'});
  check('EN: preferShopifySeo hands control back to Shopify', t.value === withShopify.seo.title, t.source);
  const d = resolveProductDescription({product: withShopify, bseo: optOut, lang: 'en'});
  check('EN: preferShopifySeo applies to description too', d.value === withShopify.seo.description, d.source);

  // Opting out with nothing in Shopify must not blank the page.
  const t2 = resolveProductTitle({product: bare, bseo: {...stopCfg, preferShopifySeo: true}, lang: 'en'});
  check('EN: opt-out with empty Shopify falls back to curated, not blank', t2.value === stopCfg.titleTag, t2.source);
}

// ── Products with no curated entry keep working ────────────────────────────
{
  const t = resolveProductTitle({product: noCurated, bseo: undefined, lang: 'en'});
  check('EN: uncurated product still uses Shopify', t.value === 'Shopify title', t.source);
  const d = resolveProductDescription({product: noCurated, bseo: undefined, lang: 'en'});
  check('EN: uncurated description still uses Shopify', d.value === 'Shopify description', d.source);
  const t2 = resolveProductTitle({product: bare, bseo: undefined, lang: 'en'});
  check('EN: no curated + no Shopify returns empty so caller can template', t2.value === '', t2.source);
}

// ── French must never inherit the English Shopify field ────────────────────
{
  const t = resolveProductTitle({product: withShopify, bseo: stopCfg, lang: 'fr'});
  check('FR: uses the curated frTitle', t.value === stopCfg.frTitle, t.source);
  check('FR: never returns the English Shopify title', t.value !== withShopify.seo.title);

  const d = resolveProductDescription({product: withShopify, bseo: stopCfg, lang: 'fr'});
  check('FR: uses the curated frDescription', d.value === stopCfg.frDescription, d.source);
  check('FR: never returns the English Shopify description', d.value !== withShopify.seo.description);

  // No French copy configured -> empty, so the caller falls back to FR sources.
  const t2 = resolveProductTitle({product: withShopify, bseo: {titleTag: 'EN only'}, lang: 'fr'});
  check('FR: with no frTitle returns empty rather than leaking EN', t2.value === '', JSON.stringify(t2.value));
  const d2 = resolveProductDescription({product: withShopify, bseo: {metaDescription: 'EN only'}, lang: 'fr'});
  check('FR: with no frDescription returns empty rather than leaking EN', d2.value === '');

  // preferShopifySeo must not open a back door into French.
  const t3 = resolveProductTitle({
    product: withShopify,
    bseo: {...stopCfg, preferShopifySeo: true},
    lang: 'fr',
  });
  check('FR: preferShopifySeo still does not leak the English field', t3.value === stopCfg.frTitle);
}

// ── The routes must actually call the resolver ─────────────────────────────
for (const rel of ['app/routes/products.$handle.jsx', 'app/routes/fr-ca.products.$handle.jsx']) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  check(`${rel} imports the resolver`, src.includes("from '~/lib/product-seo'"));
  check(
    `${rel} has no raw "product.seo?.title ||" precedence left`,
    !/product\.seo\?\.title\?\.trim\(\)\s*\|\|/.test(src) && !/product\.seo\?\.description\?\.trim\(\)\s*\|\|/.test(src),
  );
}

// ── Every curated entry still fits the SERP window ─────────────────────────
{
  let longTitles = [];
  let longDescs = [];
  for (const [handle, cfg] of Object.entries(BESTSELLER_SEO)) {
    if (cfg.titleTag && cfg.titleTag.length > 70) longTitles.push(`${handle}:${cfg.titleTag.length}`);
    if (cfg.frTitle && cfg.frTitle.length > 70) longTitles.push(`${handle}(fr):${cfg.frTitle.length}`);
  }
  check(
    `all ${Object.keys(BESTSELLER_SEO).length} curated titles <= 70 chars`,
    longTitles.length === 0,
    longTitles.join(', ') || 'none over',
  );
  // metaDescription is truncated by stripHtml(desc, 155) before it renders, so
  // over-long ones are not an error — but the keyword must be inside the window.
  for (const [handle, cfg] of Object.entries(BESTSELLER_SEO)) {
    if (cfg.metaDescription && cfg.metaDescription.length > 155) longDescs.push(handle);
  }
  console.log(
    `NOTE  ${longDescs.length} curated metaDescription(s) exceed 155 chars and will be ` +
      `truncated by stripHtml(): ${longDescs.slice(0, 6).join(', ')}${longDescs.length > 6 ? ' …' : ''}`,
  );
}

console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
