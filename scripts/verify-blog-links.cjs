/**
 * Link integrity for blog content, EN + FR.
 *
 *   node scripts/verify-blog-links.cjs
 *
 * Blog bodies are raw HTML injected with dangerouslySetInnerHTML, so a link to
 * a handle that does not exist renders happily and 404s only when a reader
 * clicks it. Nothing in the build catches that. Three separate July bugs came
 * from config keyed to handles that do not exist — this is the same class of
 * failure, in prose instead of config.
 *
 * Checks every internal href in every post against the real product catalogue
 * and the real route list, and reports posts that link to no product at all
 * (the content plan calls orphan posts "worth close to nothing").
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
process.chdir(ROOT);

let fail = 0;
const check = (label, cond, detail = '') => {
  console.log(`${cond ? 'PASS  ' : 'FAIL  '}${label}${detail ? ` — ${detail}` : ''}`);
  if (!cond) fail++;
};

// --- Known-good targets ----------------------------------------------------
const prods = JSON.parse(fs.readFileSync('app/data/all-products.json', 'utf8'));
const prodList = Array.isArray(prods) ? prods : prods.products || Object.values(prods)[0];
const handles = new Set(prodList.map((p) => p.slug || p.handle).filter(Boolean));

const nailConcerns = new Set(
  JSON.parse(fs.readFileSync('app/data/nail-concerns.json', 'utf8')).map((c) => c.slug),
);

// Flat-routes filenames -> URL paths, for the non-product internal links.
const routeFiles = fs.readdirSync('app/routes');
const staticRoutes = new Set(
  routeFiles
    .filter((f) => /\.jsx?$/.test(f) && !f.includes('$') && !f.startsWith('_'))
    .map((f) => '/' + f.replace(/\.jsx?$/, '').replace(/\./g, '/'))
    .map((p) => p.replace(/\/\[([^\]]+)\]/g, '/$1')),
);
// Routes that exist but are not plain filenames, plus the collection roots.
['/', '/color', '/nail-care', '/accessories', '/blog', '/fr-ca'].forEach((p) => staticRoutes.add(p));

const isProductPath = (p) => /^\/(fr-ca\/)?products\/([^/?#]+)$/.exec(p);
const isConcernPath = (p) => /^\/(fr-ca\/)?nail-concern\/([^/?#]+)$/.exec(p);

function normalise(href) {
  return href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
}

// --- Collect every internal href -------------------------------------------
/** @type {{post: string, lang: string, href: string}[]} */
const links = [];
const perPost = {};

function scanBlocks(slug, lang, blocks) {
  perPost[`${slug} (${lang})`] = perPost[`${slug} (${lang})`] || {products: 0, total: 0};
  for (const b of blocks || []) {
    const html = String(b.html || '');
    for (const m of html.matchAll(/href="([^"]+)"/g)) {
      const href = m[1];
      if (!href.startsWith('/')) continue; // external, not our problem
      links.push({post: slug, lang, href});
      perPost[`${slug} (${lang})`].total++;
      // A category page is a legitimate commercial destination too — the
      // awareness post links /nail-care rather than a specific SKU on purpose.
      const np = normalise(href);
      if (isProductPath(np) || /^\/(fr-ca\/)?(nail-care|color|hand-care|foot-care|eye-beauty|skincare|accessories)$/.test(np)) {
        perPost[`${slug} (${lang})`].products++;
      }
    }
  }
}

const blogs = JSON.parse(fs.readFileSync('app/data/blogs.json', 'utf8')).blogs;

// Guide pages (empty content_blocks) render from their own route and their own
// data module — the French version is a sibling route, not a blog-content-fr
// file, and their index-card copy lives in blog-translations.js. Skip them here
// rather than reporting a missing translation that is not supposed to exist.
const isGuide = (post) => !post.content_blocks || post.content_blocks.length === 0;
const {BLOG_TRANSLATIONS} = (() => {
  const src = fs.readFileSync('app/data/blog-translations.js', 'utf8');
  const m = {};
  for (const key of src.matchAll(/^  '([^']+)':\s*\{/gm)) m[key[1]] = true;
  return {BLOG_TRANSLATIONS: m};
})();

for (const post of blogs) {
  if (isGuide(post)) {
    check(
      `guide ${post.slug} has FR index metadata in blog-translations.js`,
      Boolean(BLOG_TRANSLATIONS[post.slug]),
    );
    continue;
  }
  scanBlocks(post.slug, 'en', post.content_blocks);
}

for (const post of blogs) {
  if (isGuide(post)) continue;
  const fp = `app/data/blog-content-fr/${post.slug}.json`;
  if (!fs.existsSync(fp)) {
    check(`FR translation exists for ${post.slug}`, false);
    continue;
  }
  scanBlocks(post.slug, 'fr', JSON.parse(fs.readFileSync(fp, 'utf8')).content_blocks);
}

// --- Validate --------------------------------------------------------------
const broken = [];
for (const {post, lang, href} of links) {
  const p = normalise(href);
  const prod = isProductPath(p);
  if (prod) {
    if (!handles.has(prod[2])) broken.push(`${post} (${lang}): /products/${prod[2]} — no such handle`);
    continue;
  }
  const concern = isConcernPath(p);
  if (concern) {
    if (!nailConcerns.has(concern[2])) broken.push(`${post} (${lang}): ${p} — no such concern`);
    // FR concern pages do not exist yet (content plan Phase 4b).
    if (p.startsWith('/fr-ca/nail-concern/')) broken.push(`${post} (fr): ${p} — FR concern routes do not exist`);
    continue;
  }
  const bare = p.replace(/^\/fr-ca/, '') || '/';
  if (!staticRoutes.has(p) && !staticRoutes.has(bare)) {
    broken.push(`${post} (${lang}): ${p} — no matching route`);
  }
}

check(`all ${links.length} internal blog links resolve`, broken.length === 0, broken.slice(0, 8).join(' | '));

// --- The new links specifically --------------------------------------------
const allHrefs = new Set(links.map((l) => normalise(l.href)));
for (const expected of [
  '/blog/stop-nail-biting-plan',
  '/fr-ca/blog/stop-nail-biting-plan',
  '/products/mava-strong',
  '/products/nailactan-1',
  '/products/mavaderma',
  '/products/nail-white-crayon',
]) {
  check(`blog content now links ${expected}`, allHrefs.has(expected));
}

// --- Orphan report ---------------------------------------------------------
const orphans = Object.entries(perPost).filter(([, v]) => v.products === 0);
check(
  'no post is an orphan (every post links at least one product or category)',
  orphans.length === 0,
  orphans.map(([k]) => k).join(', ') || 'none',
);

console.log('\nLinks per post:');
for (const [k, v] of Object.entries(perPost)) {
  console.log(`  ${k.padEnd(42)} ${String(v.products).padStart(2)} commercial links / ${v.total} internal`);
}

console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
process.exit(fail ? 1 : 0);
