/**
 * Regression test for the product sitemap hreflang injection.
 *
 * Guards the bug fixed on 2026-07-26: the route added xmlns:xhtml to the
 * <urlset> root element, which Hydrogen already declares. The resulting
 * duplicate attribute is a fatal XML well-formedness error on line 2, and it
 * made Google discover ZERO product URLs from both product sitemaps.
 *
 * Runs standalone — no build, no Storefront API, no network:
 *
 *   node scripts/test-sitemap-hreflang.mjs
 */

import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {transform} from 'sucrase';

const here = dirname(fileURLToPath(import.meta.url));
const routePath = join(here, '..', 'app', 'routes', 'sitemap.$type.$page[.xml].jsx');

// ---------------------------------------------------------------------------
// Load the two pure functions out of the route without pulling in @shopify/hydrogen
// ---------------------------------------------------------------------------
const source = readFileSync(routePath, 'utf8').replace(
  /^import \{getSitemap\}.*$/m,
  '',
);
const compiled = transform(source, {transforms: ['imports']}).code;
const mod = {exports: {}};
new Function('module', 'exports', 'require', compiled)(mod, mod.exports, () => ({}));
const {addHreflangAlternates, validateSitemapXml} = mod.exports;

// ---------------------------------------------------------------------------
// Fixture: Hydrogen's real SITEMAP_PREFIX, verbatim from
// node_modules/@shopify/hydrogen/dist/development/index.js
// ---------------------------------------------------------------------------
const HYDROGEN_PREFIX = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`;
const HYDROGEN_SUFFIX = `</urlset>`;

function urlBlock(loc) {
  return `<url>
  <loc>${loc}</loc>
  <lastmod>2026-07-24T10:00:00Z</lastmod>
  <changefreq>weekly</changefreq>

</url>`;
}

const fixture = [
  HYDROGEN_PREFIX,
  urlBlock('https://mavala.ca/products/mavala-stop'),
  urlBlock('https://mavala.ca/products/mava-med'),
  urlBlock('https://mavala.ca/products/double-lash'),
  HYDROGEN_SUFFIX,
].join('\n');

// ---------------------------------------------------------------------------
let failures = 0;
function check(name, condition, detail = '') {
  if (condition) {
    console.log(`  ok   ${name}`);
  } else {
    failures++;
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

console.log('\nProduct sitemap hreflang injection\n');

// --- 1. The original bug is detected -----------------------------------------
console.log('regression: the 2026-07-26 outage');
const buggy = fixture.replace(
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml"',
);
const buggyProblem = validateSitemapXml(buggy, fixture);
check(
  'validator rejects the duplicate xmlns:xhtml the old code produced',
  buggyProblem === 'duplicate attribute "xmlns:xhtml" on <urlset>',
  `got: ${buggyProblem}`,
);
check(
  'the duplicate really is on line 2 (matches the GSC error)',
  (buggy.split('\n')[1].match(/xmlns:xhtml=/g) || []).length === 2,
);

// --- 2. The fixed transform produces valid XML --------------------------------
console.log('\ncurrent behaviour');
const out = addHreflangAlternates(fixture);
check('transform output is valid', validateSitemapXml(out, fixture) === null,
  String(validateSitemapXml(out, fixture)));
check(
  'root element is byte-identical to Hydrogen',
  /<urlset[^>]*>/.exec(out)[0] === /<urlset[^>]*>/.exec(fixture)[0],
);
check(
  'xmlns:xhtml appears exactly once on the root',
  (/<urlset[^>]*>/.exec(out)[0].match(/xmlns:xhtml=/g) || []).length === 1,
);
check('no <url> entries lost or invented',
  (out.match(/<url>/g) || []).length === 3);
check('every product got 3 alternates',
  (out.match(/<xhtml:link/g) || []).length === 9);
check(
  'fr-CA alternate points at /fr-ca/products/',
  out.includes('hreflang="fr-CA" href="https://mavala.ca/fr-ca/products/mava-med"'),
);
check(
  'x-default points at the English URL',
  out.includes('hreflang="x-default" href="https://mavala.ca/products/mava-med"'),
);

// --- 3. Idempotency -----------------------------------------------------------
console.log('\nidempotency');
const twice = addHreflangAlternates(out);
check('running the transform twice changes nothing', twice === out);
check('still valid after a second pass',
  validateSitemapXml(twice, fixture) === null);

// --- 4. Non-product URLs are left alone ---------------------------------------
console.log('\nnon-product URLs');
const mixed = [
  HYDROGEN_PREFIX,
  urlBlock('https://mavala.ca/collections/gifts'),
  urlBlock('https://mavala.ca/products/mavala-stop'),
  HYDROGEN_SUFFIX,
].join('\n');
const mixedOut = addHreflangAlternates(mixed);

// Isolate each <url>…</url> block — a document-wide regex would happily match
// from the collection <loc> forward into the *next* block's <xhtml:link>.
const blocks = [...mixedOut.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
const collectionBlock = blocks.find((b) => b.includes('/collections/'));
const productBlock = blocks.find((b) => b.includes('/products/'));

check('both blocks survived', blocks.length === 2, `got ${blocks.length}`);
check('collection URL gets no alternates',
  collectionBlock !== undefined && !collectionBlock.includes('xhtml:link'));
check('product URL in the same file still gets them',
  productBlock !== undefined &&
    (productBlock.match(/<xhtml:link/g) || []).length === 3);

// --- 5. The namespace guard ---------------------------------------------------
console.log('\nHydrogen upgrade guard');
const noNamespace = fixture.replace(' xmlns:xhtml="http://www.w3.org/1999/xhtml"', '');
let threw = false;
try {
  addHreflangAlternates(noNamespace);
} catch {
  threw = true;
}
check('throws if Hydrogen ever stops declaring xmlns:xhtml', threw);

// --- 6. Validator catches other silent corruptions -----------------------------
console.log('\nvalidator coverage');
check('catches a dropped <url>',
  validateSitemapXml(out.replace(/<url>[\s\S]*?<\/url>\n/, ''), fixture) !== null);
check('catches an unbalanced tag',
  validateSitemapXml(out.replace('</url>', ''), fixture) !== null);
check('catches a missing XML declaration',
  validateSitemapXml(out.replace('<?xml version="1.0" encoding="UTF-8"?>\n', ''), fixture) !== null);
check(
  'catches an unescaped ampersand in an href',
  validateSitemapXml(
    out.replace('href="https://mavala.ca/products/mava-med"', 'href="https://mavala.ca/products/a&b"'),
    fixture,
  ) !== null,
);

console.log(
  failures === 0
    ? '\nAll checks passed.\n'
    : `\n${failures} CHECK(S) FAILED.\n`,
);
process.exit(failures === 0 ? 0 : 1);
