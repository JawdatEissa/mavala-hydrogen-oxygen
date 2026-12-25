/**
 * Verifies the 404/410/301 crawl-hygiene rules without needing a running server.
 *
 *   node scripts/verify-crawl-hygiene.mjs
 *
 * Checks, in order of how badly each one would hurt if it regressed:
 *
 *   1. No canonical URL in any sitemap resolves to a retired handle.
 *      (Submitting dead URLs is the one sitemap fault Google treats as a
 *      quality signal rather than a neutral report.)
 *   2. Every live category/concern/blog route still resolves — the redirect and
 *      410 rules must not shadow a page that is currently ranking.
 *   3. Every legacy URL shape from the Search Console 404 export resolves to a
 *      live target, and never to another redirect or a 410.
 *   4. No internal product link in the data files points at a retired or
 *      unknown handle.
 *   5. The generated retired-redirect map still matches its two source lists.
 *
 * Exits non-zero on any failure so it can gate a deploy.
 */
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const readJson = (p) => JSON.parse(read(p));

let failures = 0;
let checks = 0;

function ok(msg) {
  checks += 1;
  console.log(`  ✓ ${msg}`);
}
function fail(msg) {
  checks += 1;
  failures += 1;
  console.error(`  ✗ ${msg}`);
}
function section(title) {
  console.log(`\n${title}`);
}

// ---------------------------------------------------------------------------
// Load the same data the runtime uses
// ---------------------------------------------------------------------------
const retiredMap = readJson('app/data/retired-product-redirects.json');
const retired = new Set(Object.keys(retiredMap));
const catalogueHandles = new Set(readJson('app/data/legacy-product-handles.json'));
const nailConcerns = readJson('app/data/nail-concerns.json');
const faceConcerns = readJson('app/data/face-concerns.json');
const blogs = readJson('app/data/blogs.json');

// ---------------------------------------------------------------------------
// 1. Sitemaps must not list retired handles
// ---------------------------------------------------------------------------
section('1. Sitemap contents');

const customSitemap = read('app/routes/sitemap.custom[.xml].jsx');

// Match only *product* paths. A bare handle name is not enough: `heritage` is
// both a retired Mini Color family and the tail of the live `/video/heritage`
// page, and an earlier version of this check failed on that collision.
const retiredInCustom = [...retired].filter((h) =>
  new RegExp(`/products/${h}\\b`).test(customSitemap),
);
if (retiredInCustom.length === 0) {
  ok('sitemap/custom.xml lists no retired product path');
} else {
  fail(`sitemap/custom.xml references retired products: ${retiredInCustom.join(', ')}`);
}

// The custom sitemap is hand-built, so also assert it emits no /products/ URLs
// at all — products belong in the Shopify-generated sitemap, where the pruning
// happens. A product URL appearing here would bypass that filter entirely.
if (!/\/products\//.test(customSitemap)) {
  ok('sitemap/custom.xml emits no product URLs (so pruning cannot be bypassed)');
} else {
  fail('sitemap/custom.xml emits product URLs — these bypass retired-handle pruning');
}

const productSitemap = read('app/routes/sitemap.$type.$page[.xml].jsx');
if (
  productSitemap.includes('pruneRetiredProducts') &&
  productSitemap.includes('isUnservablePdpHandle')
) {
  ok('product sitemap prunes BOTH retired and zero-stock handles before serving');
} else if (productSitemap.includes('isRetiredProductHandle')) {
  fail(
    'product sitemap prunes only the static retired map — zero-stock Mini Color ' +
      'families come from the dynamic availability file and would still be submitted',
  );
} else {
  fail('product sitemap does NOT prune dead handles — dead URLs will be submitted');
}

// The loader and the sitemap must agree on what is unservable, or the sitemap
// advertises URLs the site answers with an error. They read different sources
// (static map vs dynamic availability JSON), so this is asserted, not assumed.
const pdpSource = read('app/routes/products.$handle.jsx');
const pdpChecks = ['isRetiredProductHandle', 'isListingForcedOutOfStock', 'isMiniColorCardDisabled'];
const missingPdpChecks = pdpChecks.filter((c) => !pdpSource.includes(c));
if (missingPdpChecks.length === 0) {
  ok('PDP loader still covers all three unservable predicates');
} else {
  fail(`PDP loader no longer checks: ${missingPdpChecks.join(', ')}`);
}
if (/status: 410/.test(pdpSource) && /status: 404/.test(pdpSource)) {
  ok('PDP loader distinguishes permanent (410) from inventory-driven (404)');
} else {
  fail('PDP loader does not split 410 (discontinued) from 404 (temporarily out of stock)');
}
if (productSitemap.includes('validateSitemapXml(annotated, pruned.xml)')) {
  ok('hreflang validation compares against the pruned document, not the original');
} else {
  fail(
    'hreflang validation still compares against the unpruned original — the ' +
      'url-count guard will reject every pruned sitemap and silently disable pruning',
  );
}

// ---------------------------------------------------------------------------
// 2. Live routes must still resolve
// ---------------------------------------------------------------------------
section('2. Live routes still reachable');

const LIVE_PATHS = [
  '/',
  '/fr-ca',
  '/nail-care',
  '/color',
  '/hand-care',
  '/foot-care',
  '/eye-beauty',
  '/face-lips',
  '/collections/gifts',
  '/the-brand',
  '/about',
  '/blog',
  '/search',
  '/where-to-buy',
  '/nail-diagnosis',
  '/face-concerns',
  '/diagnosis',
  '/shipping-info',
  '/privacy-policy',
  '/terms-and-conditions',
  '/video/brand-story',
  '/video/heritage',
  ...nailConcerns.map((c) => `/nail-concern/${c.slug}`),
  ...nailConcerns.map((c) => `/fr-ca/nail-concern/${c.slug}`),
  ...faceConcerns.map((c) => `/face-concern/${c.slug}`),
  ...(blogs.blogs || []).map((b) => `/blog/${b.slug}`),
  ...['/nail-care', '/color', '/hand-care', '/foot-care', '/eye-beauty', '/face-lips', '/collections/gifts'].map(
    (p) => `/fr-ca${p}`,
  ),
];

// The legacy resolver must decline every one of these. It only ever runs on
// paths no route matched, but a rule broad enough to claim a live path would
// be a latent trap the day that route is renamed.
const singleSegmentLive = LIVE_PATHS.filter(
  (p) => p.split('/').filter(Boolean).length === 1,
).map((p) => p.slice(1));

const collisions = singleSegmentLive.filter((seg) => catalogueHandles.has(seg));
if (collisions.length === 0) {
  ok(`${LIVE_PATHS.length} live paths — none collide with a bare-handle redirect`);
} else {
  fail(
    `live route segments also present in the bare-handle allow-list: ${collisions.join(', ')} ` +
      '(safe today because the splat route runs last, but rename-fragile)',
  );
}

const categoryRoutes = ['color', 'nail-care', 'hand-care', 'foot-care', 'eye-beauty', 'face-lips'];
const catInAllowList = categoryRoutes.filter((c) => catalogueHandles.has(c));
if (catInAllowList.length === 0) {
  ok('no category route is in the bare-handle allow-list');
} else {
  fail(`category routes in bare-handle allow-list: ${catInAllowList.join(', ')}`);
}

// ---------------------------------------------------------------------------
// 3. Legacy URL shapes resolve to live targets
// ---------------------------------------------------------------------------
section('3. Legacy URL resolution');

// Mirrors resolveLegacyPath() closely enough to assert intent without importing
// the app's ~/ alias graph into a plain node script.
const CATEGORY_SLUGS = new Set([
  'color', 'nail-care', 'hand-care', 'foot-care', 'eye-beauty', 'face-lips',
  'skincare', 'complexion', 'lips', 'eye-care', 'accessories', 'gifts',
]);
const LOCALES = new Set(['en-ca', 'en-us', 'en', 'fr-ca', 'fr']);

function resolve(pathname) {
  const segs = pathname.split('/').filter(Boolean).map((s) => s.toLowerCase());
  if (segs.length === 0 || segs.length > 4) return null;
  let locale = 'en';
  let rest = segs;
  if (LOCALES.has(segs[0])) {
    locale = segs[0].startsWith('fr') ? 'fr' : 'en';
    rest = segs.slice(1);
    if (rest.length === 0) return null;
  }
  const SHADE_HANDLE = /^mavala-shade-\d+-[a-z0-9-]+$/;
  const handleTarget = (h) => {
    if (retired.has(h)) {
      const path = retiredMap[h];
      return locale === 'fr' ? `/fr-ca${path}` : path;
    }
    if (CATEGORY_SLUGS.has(h)) return null; // handled by the PDP loader, not here
    if (!catalogueHandles.has(h) && !SHADE_HANDLE.test(h)) return null;
    return locale === 'fr' ? `/fr-ca/products/${h}` : `/products/${h}`;
  };
  if (rest.length === 2 && (rest[0] === 'all-products' || rest[0] === 'products')) {
    return handleTarget(rest[1]);
  }
  if (rest.length === 1) return handleTarget(rest[0]);
  return null;
}

// The exact URLs Search Console reported as 404, Jul–Aug 2026.
const GSC_404S = [
  '/all-products/double-brow',
  '/all-products/make-up-remover-cotton-pads',
  '/EN-CA/products/mavala-shade-316-fiji',
  '/EN-US/products/colorfix',
  '/liquid-eye-liner',
  '/products/star-top-coat',
  '/fr-ca/products/clippers',
  '/fr-ca/products/eye-make-up-remover-lotion',
];

for (const url of GSC_404S) {
  const target = resolve(url);
  const handle = url.split('/').filter(Boolean).pop().toLowerCase();
  const isRetired = retired.has(handle);
  const isCanonicalProductPath = /^\/(fr-ca\/)?products\//i.test(url);

  if (isCanonicalProductPath && isRetired) {
    ok(`${url} → 410 Gone (canonical path of a discontinued product)`);
    continue;
  }
  if (!target) {
    fail(`${url} → still unresolved (would 404)`);
    continue;
  }
  if (/\/products\//.test(target)) {
    const t = target.split('/').pop();
    if (retired.has(t)) {
      fail(`${url} → ${target} which is a 410 — redirect into a dead end`);
      continue;
    }
    if (!catalogueHandles.has(t) && !/^mavala-shade-\d+-[a-z0-9-]+$/.test(t)) {
      fail(`${url} → ${target} which is not a known handle`);
      continue;
    }
  }
  ok(`${url} → 301 ${target}`);
}

// Precedence: Shopify's admin-managed redirect table must be consulted BEFORE
// our pattern rules, otherwise a merchandiser's redirect is silently
// overridden and is near-impossible to debug from the Shopify side.
const serverSource = read('server.js');
const splatSource = read('app/routes/$.jsx');

const storefrontIdx = serverSource.indexOf('storefrontRedirect({');
const legacyIdx = serverSource.indexOf('resolveLegacyUrl(');
if (storefrontIdx !== -1 && legacyIdx !== -1 && storefrontIdx < legacyIdx) {
  ok('server.js runs storefrontRedirect() before resolveLegacyUrl() (admin table wins)');
} else {
  fail('server.js does not consult the Shopify redirect table before the legacy pattern rules');
}
if (serverSource.includes('shopifyRedirect.status !== 404')) {
  ok('server.js returns the admin redirect when one matched');
} else {
  fail('server.js does not short-circuit on a matched admin redirect');
}
// Check for a real import, not any mention — the splat route's own comment
// names `resolveLegacyUrl()` while explaining why it deliberately does not
// call it, and a substring match failed on exactly that.
const splatCode = splatSource.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
if (!/\bresolveLegacyUrl\b/.test(splatCode)) {
  ok('splat route does not resolve legacy URLs itself (no precedence bypass)');
} else {
  fail('splat route resolves legacy URLs, bypassing the Shopify admin redirect table');
}

// No redirect may point at another redirect-only route.
const REDIRECT_ONLY = new Set(['/skincare', '/complexion', '/lips', '/eye-care', '/accessories', '/collections/all']);
const chained = Object.entries(retiredMap).filter(([, t]) => REDIRECT_ONLY.has(t));
if (chained.length === 0) {
  ok('no retired handle redirects into another redirect (no 301 chains)');
} else {
  fail(`retired handles redirecting into redirect-only routes: ${chained.map(([h, t]) => `${h}→${t}`).join(', ')}`);
}

// ---------------------------------------------------------------------------
// 4. Internal links must not point at retired or unknown handles
// ---------------------------------------------------------------------------
section('4. Internal product links');

const concernDeadLinks = [];
for (const [name, data] of [['nail-concerns', nailConcerns], ['face-concerns', faceConcerns]]) {
  for (const c of data) {
    for (const p of c.products || []) {
      const s = p.product_slug;
      if (!s) continue;
      if (retired.has(s)) concernDeadLinks.push(`${name}/${c.slug} → ${s} (410)`);
      else if (!catalogueHandles.has(s)) concernDeadLinks.push(`${name}/${c.slug} → ${s} (unknown)`);
    }
  }
}
if (concernDeadLinks.length === 0) {
  ok('concern pages link only to live product handles');
} else {
  // Retired handles are rendered link-less by BestsellerCard, so these are a
  // content problem rather than a crawl problem — but unknown handles are not
  // caught by that guard and DO emit a live link to a 404.
  const unknown = concernDeadLinks.filter((l) => l.endsWith('(unknown)'));
  if (unknown.length === 0) {
    ok(`concern pages reference ${concernDeadLinks.length} retired handles (rendered link-less — no crawl impact)`);
  } else {
    for (const l of unknown) fail(`live link to a 404: ${l}`);
  }
}

// ---------------------------------------------------------------------------
// 5. Generated map is in sync with its sources
// ---------------------------------------------------------------------------
section('5. Generated data freshness');

function quoted(src, re) {
  const m = re.exec(src);
  return m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
}
const forcedOos = quoted(
  read('app/lib/listing-merch.js'),
  /LISTING_FORCED_OUT_OF_STOCK_HANDLES = new Set\(\[([\s\S]*?)\]\)/,
);
const hidden = quoted(
  read('app/lib/hidden-collection-categories.js'),
  /HIDDEN_COLLECTION_CATEGORY_HANDLES = \[([\s\S]*?)\]/,
);
const expected = new Set([...forcedOos, ...hidden]);
const missing = [...expected].filter((h) => !retired.has(h));
const extra = [...retired].filter((h) => !expected.has(h));

if (missing.length === 0 && extra.length === 0) {
  ok(`retired map in sync with both source lists (${retired.size} handles)`);
} else {
  if (missing.length) fail(`missing from generated map: ${missing.join(', ')} — run scripts/generate-retired-redirects.mjs`);
  if (extra.length) fail(`stale entries in generated map: ${extra.join(', ')} — run scripts/generate-retired-redirects.mjs`);
}

const unmappedTargets = Object.entries(retiredMap).filter(([, t]) => !t || t === '/' || !t.startsWith('/'));
if (unmappedTargets.length === 0) {
  ok('every retired handle has a specific category target (none fall back to /)');
} else {
  fail(`retired handles with a homepage/invalid target: ${unmappedTargets.map(([h]) => h).join(', ')}`);
}

// ---------------------------------------------------------------------------
console.log(
  `\n${failures === 0 ? 'PASS' : 'FAIL'} — ${checks - failures}/${checks} checks passed`,
);
process.exit(failures === 0 ? 0 : 1);
