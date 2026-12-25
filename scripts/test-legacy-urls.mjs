/**
 * End-to-end test of the REAL redirect modules — not a reimplementation.
 *
 *   node scripts/test-legacy-urls.mjs
 *
 * `scripts/verify-crawl-hygiene.mjs` mirrors the resolution rules in plain JS so
 * it can run anywhere; a mirror can drift from the thing it mirrors. This file
 * imports `app/lib/legacy-urls.js` itself, via a tiny resolver hook that maps
 * the `~/` alias to `app/`, so a change to the real module is exercised here
 * even if nobody remembers to update the mirror.
 */
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {writeFileSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

// Minimal resolver hook: rewrite "~/x" to "<root>/app/x", and let Node handle
// JSON imports natively (node 22 supports `with {type: 'json'}` but the app
// uses bare JSON imports, which the bundler resolves — so we shim those too).
const hookDir = mkdtempSync(join(tmpdir(), 'mavala-hook-'));
const hookPath = join(hookDir, 'hook.mjs');
writeFileSync(
  hookPath,
  `
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {existsSync} from 'node:fs';
const ROOT = ${JSON.stringify(root)};

// Vite resolves extensionless specifiers; Node does not. Add the extension the
// bundler would have inferred, otherwise "~/lib/retired-products" fails here
// while working perfectly in the real app.
function withExtension(p) {
  if (existsSync(p)) return p;
  for (const ext of ['.js', '.jsx', '.json', '/index.js', '/index.jsx']) {
    if (existsSync(p + ext)) return p + ext;
  }
  return p;
}

export async function resolve(specifier, context, next) {
  if (specifier.startsWith('~/')) {
    const p = withExtension(join(ROOT, 'app', specifier.slice(2)));
    const url = pathToFileURL(p).href;
    if (p.endsWith('.json')) {
      return {url, format: 'json', importAttributes: {type: 'json'}, shortCircuit: true};
    }
    return next(url, context);
  }
  if (specifier.endsWith('.json')) {
    const r = await next(specifier, context);
    return {...r, format: 'json', importAttributes: {type: 'json'}, shortCircuit: true};
  }
  return next(specifier, context);
}
`,
  'utf8',
);
register(pathToFileURL(hookPath).href);

const {resolveLegacyPath, resolveLegacyUrl, categoryPathForProductHandle} =
  await import('../app/lib/legacy-urls.js');
const {
  isRetiredProductHandle,
  retiredCategoryPathFor,
  isTemporarilyUnservableHandle,
  isUnservablePdpHandle,
  unservableCategoryPathFor,
  RETIRED_HANDLE_COUNT,
} = await import('../app/lib/retired-products.js');

let failures = 0;
let n = 0;
function eq(actual, expected, label) {
  n += 1;
  if (actual === expected) {
    console.log(`  ✓ ${label}`);
  } else {
    failures += 1;
    console.error(`  ✗ ${label}\n      expected: ${expected}\n      actual:   ${actual}`);
  }
}

console.log(`\nLegacy URL resolution (${RETIRED_HANDLE_COUNT} retired handles loaded)`);

// ── The exact URLs Search Console reported ────────────────────────────────
eq(resolveLegacyPath('/all-products/double-brow'), '/products/double-brow', 'legacy catalogue path → live PDP');
eq(resolveLegacyPath('/all-products/make-up-remover-cotton-pads'), '/products/make-up-remover-cotton-pads', 'legacy catalogue path → live PDP (2)');
eq(resolveLegacyPath('/EN-CA/products/mavala-shade-316-fiji'), '/products/mavala-shade-316-fiji', 'uppercase locale + shade handle');
eq(resolveLegacyPath('/EN-US/products/colorfix'), '/products/colorfix', 'retired US locale prefix');
eq(resolveLegacyPath('/liquid-eye-liner'), '/eye-beauty', 'bare handle, product retired → category');
eq(resolveLegacyPath('/all-products/star-top-coat'), '/nail-care', 'legacy path to retired product → category, never a 410');

// ── Locale handling ───────────────────────────────────────────────────────
eq(resolveLegacyPath('/fr-ca/all-products/double-brow'), '/fr-ca/products/double-brow', 'French legacy path stays French');
eq(resolveLegacyPath('/fr-ca/all-products/star-top-coat'), '/fr-ca/nail-care', 'French legacy path to retired → French category');
eq(categoryPathForProductHandle('color', {url: 'https://mavala.ca/fr-ca/products/color'}), '/fr-ca/color', 'category slug under French product path');
eq(categoryPathForProductHandle('color', {url: 'https://mavala.ca/products/color'}), '/color', 'category slug under English product path');

// ── Things that must NOT redirect ─────────────────────────────────────────
eq(resolveLegacyPath('/'), null, 'root declines');
eq(resolveLegacyPath('/color'), null, 'live category route declines');
eq(resolveLegacyPath('/nail-care'), null, 'live category route declines (2)');
eq(resolveLegacyPath('/the-brand'), null, 'live static route declines');
eq(resolveLegacyPath('/blog/nail-trends'), null, 'live blog post declines');
eq(resolveLegacyPath('/nail-concern/soft-nail'), null, 'live concern page declines');
eq(resolveLegacyPath('/some-random-typo'), null, 'unknown bare segment declines (stays a 404)');
eq(resolveLegacyPath('/a/b/c/d/e'), null, 'over-long path declines');
eq(resolveLegacyPath('not-a-path'), null, 'non-path input declines');
eq(resolveLegacyUrl('https://mavala.ca/products/double-brow'), null, 'canonical PDP never redirects to itself');

// ── Query strings survive ─────────────────────────────────────────────────
eq(
  resolveLegacyUrl('https://mavala.ca/all-products/cream-colors?shade=mavala-shade-218-minsk'),
  '/products/cream-colors?shade=mavala-shade-218-minsk',
  'query string preserved through the redirect',
);
eq(
  resolveLegacyUrl('https://mavala.ca/EN-CA/products/colorfix?utm_source=newsletter'),
  '/products/colorfix?utm_source=newsletter',
  'campaign parameters preserved (attribution survives)',
);

// ── No redirect may land on a 410 ─────────────────────────────────────────
console.log('\nNo redirect lands on a retired handle');
const retiredSample = ['star-top-coat', 'clippers', 'liquid-eye-liner', 'eye-make-up-remover-lotion', 'pop-wave', 'bio-colors'];
for (const h of retiredSample) {
  const target = resolveLegacyPath(`/all-products/${h}`);
  const landsOnProduct = target && target.includes('/products/');
  n += 1;
  if (!landsOnProduct && target) {
    console.log(`  ✓ /all-products/${h} → ${target}`);
  } else {
    failures += 1;
    console.error(`  ✗ /all-products/${h} → ${target} (must not be a product path)`);
  }
}

// ── Every retired handle has a working category target ────────────────────
console.log('\nRetired handle coverage');
const {RETIRED_HANDLES} = await import('../app/lib/retired-products.js');
const badTargets = [];
for (const h of RETIRED_HANDLES) {
  if (!isRetiredProductHandle(h)) badTargets.push(`${h}: not recognised as retired`);
  const en = retiredCategoryPathFor(h);
  const fr = retiredCategoryPathFor(h, {locale: 'fr'});
  if (!en || !en.startsWith('/') || en === '/') badTargets.push(`${h}: bad EN target ${en}`);
  if (!fr || !fr.startsWith('/fr-ca/')) badTargets.push(`${h}: bad FR target ${fr}`);
}
n += 1;
if (badTargets.length === 0) {
  console.log(`  ✓ all ${RETIRED_HANDLES.size} retired handles resolve to a real EN and FR category`);
} else {
  failures += 1;
  console.error(`  ✗ ${badTargets.length} bad targets:\n      ${badTargets.slice(0, 10).join('\n      ')}`);
}

// ── Sitemap pruning, against the real transform ───────────────────────────
//
// Loaded the same way `scripts/test-sitemap-hreflang.mjs` does it: compile the
// route with sucrase and strip the @shopify/hydrogen import, so the pure
// functions can be exercised without a build or a Storefront API call. The
// `~/lib/retired-products` import is satisfied with the real module rather than
// a stub — pruning is only meaningful against the real handle list.
console.log('\nSitemap pruning');

const {readFileSync} = await import('node:fs');
const {transform} = await import('sucrase');

const retiredModule = await import('../app/lib/retired-products.js');
const routeSource = readFileSync(
  join(root, 'app/routes/sitemap.$type.$page[.xml].jsx'),
  'utf8',
).replace(/^import \{getSitemap\}.*$/m, '');

const compiled = transform(routeSource, {transforms: ['imports']}).code;
const routeMod = {exports: {}};
new Function('module', 'exports', 'require', compiled)(
  routeMod,
  routeMod.exports,
  (spec) => (spec.includes('retired-products') ? retiredModule : {}),
);
const {pruneRetiredProducts} = routeMod.exports;

const sample = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>https://mavala.ca/products/mavala-stop</loc><lastmod>2026-08-01</lastmod></url>
  <url><loc>https://mavala.ca/products/star-top-coat</loc><lastmod>2026-08-01</lastmod></url>
  <url><loc>https://mavala.ca/products/double-brow</loc><lastmod>2026-08-01</lastmod></url>
  <url><loc>https://mavala.ca/products/clippers</loc><lastmod>2026-08-01</lastmod></url>
  <url><loc>https://mavala.ca/products/pop-wave</loc><lastmod>2026-08-01</lastmod></url>
  <url><loc>https://mavala.ca/products/i-love-mini-colors</loc><lastmod>2026-08-01</lastmod></url>
  <url><loc>https://mavala.ca/products/free-gift</loc><lastmod>2026-08-01</lastmod></url>
</urlset>`;

const pruned = pruneRetiredProducts(sample);
eq(pruned.removed, 5, 'removes 3 retired + 1 zero-stock family + 1 internal SKU');
eq(/free-gift/.test(pruned.xml), false, 'cart-mechanic SKU pruned (not a browsable product)');
eq(/i-love-mini-colors/.test(pruned.xml), false, 'zero-stock family pruned too (the gap found on 2026-08-08)');
eq(/star-top-coat/.test(pruned.xml), false, 'star-top-coat gone');
eq(/clippers/.test(pruned.xml), false, 'clippers gone');
eq(/pop-wave/.test(pruned.xml), false, 'pop-wave gone');
eq(/mavala-stop/.test(pruned.xml), true, 'mavala-stop kept');
eq(/double-brow/.test(pruned.xml), true, 'double-brow kept');
eq((pruned.xml.match(/<url>/g) || []).length, 2, 'two live URLs survive');
eq(
  (pruned.xml.match(/<url>/g) || []).length === (pruned.xml.match(/<\/url>/g) || []).length,
  true,
  'tags stay balanced',
);
eq(pruned.xml.startsWith('<?xml'), true, 'XML declaration intact');
eq(/xmlns:xhtml/.test(pruned.xml), true, 'xhtml namespace preserved');

// A sitemap with nothing retired must come back byte-identical.
const clean = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://mavala.ca/products/mavala-stop</loc></url>
</urlset>`;
eq(pruneRetiredProducts(clean).xml, clean, 'clean sitemap passes through untouched');
eq(pruneRetiredProducts(clean).removed, 0, 'clean sitemap reports zero removals');

// Non-product sitemaps (collections, pages) must be left alone.
const collections = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://mavala.ca/collections/pop-wave</loc></url>
</urlset>`;
eq(pruneRetiredProducts(collections).removed, 0, 'collection URL sharing a retired name is NOT pruned');

// ── Permanent vs temporary split ──────────────────────────────────────────
console.log('\nPermanent (410) vs inventory-driven (404)');
eq(isRetiredProductHandle('star-top-coat'), true, 'star-top-coat is permanently retired → 410');
eq(isRetiredProductHandle('pop-wave'), true, 'hidden collection is permanently retired → 410');
eq(isRetiredProductHandle('i-love-mini-colors'), false, 'zero-stock family is NOT permanently retired');
eq(isTemporarilyUnservableHandle('i-love-mini-colors'), true, 'zero-stock family is temporarily unservable → 404, not 410');
eq(isTemporarilyUnservableHandle('star-top-coat'), false, 'a retired handle is not double-counted as temporary');
eq(isUnservablePdpHandle('i-love-mini-colors'), true, 'sitemap prunes zero-stock families');
eq(isUnservablePdpHandle('star-top-coat'), true, 'sitemap prunes retired handles');
eq(isUnservablePdpHandle('mavala-stop'), false, 'a live bestseller is never pruned');
eq(unservableCategoryPathFor('i-love-mini-colors'), '/color', 'zero-stock family redirects to /color');
eq(unservableCategoryPathFor('i-love-mini-colors', {locale: 'fr'}), '/fr-ca/color', 'French twin');
eq(resolveLegacyPath('/all-products/i-love-mini-colors'), '/color', 'legacy path to a zero-stock family avoids the 404');

console.log(`\n${failures === 0 ? 'PASS' : 'FAIL'} — ${n - failures}/${n} assertions passed\n`);
process.exit(failures === 0 ? 0 : 1);
