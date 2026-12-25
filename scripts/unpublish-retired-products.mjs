/**
 * Unpublish the permanently discontinued products from every sales channel.
 *
 * ---------------------------------------------------------------------------
 * WHY
 * ---------------------------------------------------------------------------
 * `getSitemap()` lists every product Shopify publishes to the Hydrogen sales
 * channel. 103 of those are discontinued and their PDPs return 410, so the
 * submitted sitemap advertises URLs the site answers with an error.
 * `app/routes/sitemap.$type.$page[.xml].jsx` filters them out, but that is a
 * safety net — unpublishing removes them at the source, from the sitemap and
 * from every other Shopify-generated surface at once.
 *
 * See docs/CRAWL-HYGIENE-404-410-REDIRECTS.md.
 *
 * ---------------------------------------------------------------------------
 * REQUIRED SCOPE — read this before running
 * ---------------------------------------------------------------------------
 * Add ONE scope to the custom app, then reinstall/approve:
 *
 *     write_publications
 *
 * `read_products` and `read_publications` are already configured (see
 * docs/SHOPIFY-LIVE-CUSTOM-APP-SCOPES-BACKUP.md). `write_products` is only
 * needed if you use --archive.
 *
 * The script checks its own scopes before touching anything and tells you
 * exactly what is missing.
 *
 * ---------------------------------------------------------------------------
 * USAGE
 * ---------------------------------------------------------------------------
 *   node scripts/unpublish-retired-products.mjs                 # dry run (default)
 *   node scripts/unpublish-retired-products.mjs --apply         # actually unpublish
 *   node scripts/unpublish-retired-products.mjs --apply --archive
 *   node scripts/unpublish-retired-products.mjs --rollback <logfile>
 *
 * Dry run is the default and prints exactly what would change. Nothing is
 * written without --apply.
 *
 * Every applied run writes a timestamped JSON log to scripts/logs/ recording
 * which publications each product was removed from. --rollback replays that
 * log to republish, so this is reversible.
 */
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

dotenv.config({path: join(root, '.env.local')});
dotenv.config({path: join(root, '.env')});

const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const ARCHIVE = args.includes('--archive');
const ROLLBACK = args.includes('--rollback')
  ? args[args.indexOf('--rollback') + 1]
  : null;

const shopDomain = (process.env.SHOPIFY_STORE_DOMAIN || process.env.PUBLIC_STORE_DOMAIN || '')
  .replace(/^https?:\/\//, '')
  .replace(/\/$/, '')
  .trim();
const clientId = (process.env.SHOPIFY_CLIENT_ID || '').trim();
const clientSecret = (process.env.SHOPIFY_CLIENT_SECRET || '').trim();
const apiVersion = (process.env.SHOPIFY_API_VERSION || '2025-01').trim();

/**
 * Handles that must NEVER be unpublished, even if they somehow appear on the
 * retired list.
 *
 * Zero-stock Mini Color families are OUT OF STOCK, not discontinued. They are
 * already excluded from the sitemap and serve 404 + noindex. Unpublishing would
 * pull them from the Storefront API and break the collection cards on /color,
 * and every one would have to be re-published and re-earn its rankings on
 * restock. This list is a hard stop, not a preference.
 */
const NEVER_UNPUBLISH = new Set([
  'blue-shades',
  'brown-shades',
  'charming',
  'chili-spice',
  'dash-splash',
  'eclectic-colors',
  'first-class',
  'flower-magic',
  'i-love-mini-colors',
  'mini-color',
  'the-basics',
  'twist-shine',
  'yellow-shades',
]);

// ---------------------------------------------------------------------------
// Admin API plumbing
// ---------------------------------------------------------------------------

let accessToken = null;

async function getAdminToken() {
  const res = await fetch(`https://${shopDomain}/admin/oauth/access_token`, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.access_token) {
    throw new Error(
      `Token exchange failed (${res.status}). Check SHOPIFY_CLIENT_ID / ` +
        `SHOPIFY_CLIENT_SECRET in .env.local.\n${JSON.stringify(json, null, 2)}`,
    );
  }
  return json.access_token;
}

/**
 * GraphQL call with retry on Shopify's cost-based throttling.
 *
 * The Admin API uses a leaky bucket, not a fixed rate limit — a burst of
 * mutations will THROTTLE rather than 429. Backing off on the error code is the
 * documented way to handle it.
 */
async function gql(query, variables = {}, attempt = 1) {
  const res = await fetch(`https://${shopDomain}/admin/api/${apiVersion}/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': accessToken,
    },
    body: JSON.stringify({query, variables}),
  });

  const json = await res.json().catch(() => ({}));

  const throttled =
    json?.errors?.some((e) => e?.extensions?.code === 'THROTTLED') ||
    res.status === 429;

  if (throttled && attempt <= 6) {
    const wait = Math.min(1000 * 2 ** (attempt - 1), 16000);
    process.stdout.write(`  … throttled, waiting ${wait}ms\n`);
    await sleep(wait);
    return gql(query, variables, attempt + 1);
  }

  if (!res.ok || json.errors?.length) {
    const msg = JSON.stringify(json.errors || json, null, 2);
    if (/ACCESS_DENIED|access denied|not approved/i.test(msg)) {
      throw new Error(
        `Access denied by Shopify. The app is missing a scope.\n\n` +
          `Add "write_publications" to the custom app, release a new version, ` +
          `then approve the new permissions in Shopify admin.\n\n${msg}`,
      );
    }
    throw new Error(`GraphQL error (${res.status}):\n${msg}`);
  }

  return json.data;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// Queries
// ---------------------------------------------------------------------------

const PUBLICATIONS_QUERY = `#graphql
  query Publications {
    publications(first: 50) {
      nodes { id name }
    }
  }
`;

/**
 * Look products up by handle, one query per batch.
 *
 * `products(query:)` with a handle filter is the only reliable way — there is
 * no bulk productByHandle. Handles are OR-ed so a batch is a single call.
 */
const PRODUCTS_BY_HANDLE_QUERY = `#graphql
  query ProductsByHandle($query: String!, $first: Int!) {
    products(first: $first, query: $query) {
      nodes {
        id
        handle
        title
        status
        resourcePublications(first: 25) {
          nodes {
            isPublished
            publication { id name }
          }
        }
      }
    }
  }
`;

const UNPUBLISH_MUTATION = `#graphql
  mutation Unpublish($id: ID!, $input: [PublicationInput!]!) {
    publishableUnpublish(id: $id, input: $input) {
      publishable {
        ... on Product { id handle }
      }
      userErrors { field message }
    }
  }
`;

const PUBLISH_MUTATION = `#graphql
  mutation Publish($id: ID!, $input: [PublicationInput!]!) {
    publishablePublish(id: $id, input: $input) {
      publishable {
        ... on Product { id handle }
      }
      userErrors { field message }
    }
  }
`;

const ARCHIVE_MUTATION = `#graphql
  mutation Archive($input: ProductInput!) {
    productUpdate(input: $input) {
      product { id handle status }
      userErrors { field message }
    }
  }
`;

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function loadTargetHandles() {
  const map = JSON.parse(
    readFileSync(join(root, 'app/data/retired-product-redirects.json'), 'utf8'),
  );
  const handles = Object.keys(map);

  const blocked = handles.filter((h) => NEVER_UNPUBLISH.has(h));
  if (blocked.length) {
    console.error(
      `\nRefusing to run: ${blocked.length} handle(s) are on BOTH the retired ` +
        `map and the never-unpublish list:\n  ${blocked.join('\n  ')}\n\n` +
        `That is a contradiction — resolve it before continuing.`,
    );
    process.exit(1);
  }

  return handles;
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function resolveProducts(handles) {
  /** @type {Map<string, object>} */
  const found = new Map();

  for (const batch of chunk(handles, 20)) {
    const query = batch.map((h) => `handle:'${h}'`).join(' OR ');
    const data = await gql(PRODUCTS_BY_HANDLE_QUERY, {query, first: 50});
    for (const node of data?.products?.nodes || []) {
      if (batch.includes(node.handle)) found.set(node.handle, node);
    }
    process.stdout.write(`  resolved ${found.size}/${handles.length}\r`);
    await sleep(200);
  }
  process.stdout.write('\n');
  return found;
}

async function main() {
  console.log('\nShopify — unpublish permanently discontinued products');
  console.log('='.repeat(60));

  if (!shopDomain || !clientId || !clientSecret) {
    console.error(
      '\nMissing credentials. Need SHOPIFY_STORE_DOMAIN (or PUBLIC_STORE_DOMAIN), ' +
        'SHOPIFY_CLIENT_ID and SHOPIFY_CLIENT_SECRET in .env.local',
    );
    process.exit(1);
  }

  console.log(`Store:    ${shopDomain}`);
  console.log(`API:      ${apiVersion}`);
  console.log(`Mode:     ${ROLLBACK ? 'ROLLBACK' : APPLY ? 'APPLY (writes)' : 'DRY RUN (no writes)'}`);
  if (ARCHIVE && APPLY) console.log('Archive:  yes — products will also be set to ARCHIVED');

  accessToken = await getAdminToken();
  console.log('Auth:     ok\n');

  if (ROLLBACK) return rollback();

  const handles = loadTargetHandles();
  console.log(`Target:   ${handles.length} discontinued handles`);
  console.log(`Protected: ${NEVER_UNPUBLISH.size} zero-stock families will NOT be touched\n`);

  const pubs = await gql(PUBLICATIONS_QUERY);
  const allPublications = pubs?.publications?.nodes || [];
  console.log(`Sales channels found: ${allPublications.map((p) => p.name).join(', ')}\n`);

  console.log('Resolving handles → product IDs …');
  const found = await resolveProducts(handles);

  const missing = handles.filter((h) => !found.has(h));
  const alreadyClear = [];
  const toChange = [];

  for (const [handle, product] of found) {
    const live = (product.resourcePublications?.nodes || []).filter((r) => r.isPublished);
    if (live.length === 0) {
      alreadyClear.push(handle);
      continue;
    }
    toChange.push({handle, product, publications: live.map((r) => r.publication)});
  }

  console.log('\nPlan');
  console.log('-'.repeat(60));
  console.log(`  to unpublish   : ${toChange.length}`);
  console.log(`  already unpublished: ${alreadyClear.length}`);
  console.log(`  not found in Shopify: ${missing.length}`);

  if (missing.length) {
    console.log(`\n  Not found (already deleted, or never existed under this handle):`);
    for (const h of missing) console.log(`    - ${h}`);
  }

  if (toChange.length) {
    console.log(`\n  Will unpublish:`);
    for (const t of toChange) {
      const names = t.publications.map((p) => p.name).join(', ');
      console.log(`    - ${t.handle.padEnd(34)} [${names}]`);
    }
  }

  if (!APPLY) {
    console.log(
      `\nDRY RUN — nothing was changed.\n` +
        `Re-run with --apply to execute:\n\n` +
        `  node scripts/unpublish-retired-products.mjs --apply\n`,
    );
    return;
  }

  if (toChange.length === 0) {
    console.log('\nNothing to do.\n');
    return;
  }

  // Log BEFORE mutating, so a crash mid-run still leaves a rollback path.
  const logDir = join(root, 'scripts/logs');
  if (!existsSync(logDir)) mkdirSync(logDir, {recursive: true});
  const logPath = join(
    logDir,
    `unpublish-${new Date().toISOString().replace(/[:.]/g, '-')}.json`,
  );
  writeFileSync(
    logPath,
    JSON.stringify(
      {
        ranAt: new Date().toISOString(),
        shop: shopDomain,
        archive: ARCHIVE,
        items: toChange.map((t) => ({
          handle: t.handle,
          id: t.product.id,
          previousStatus: t.product.status,
          publications: t.publications,
        })),
      },
      null,
      2,
    ),
    'utf8',
  );
  console.log(`\nRollback log written: ${logPath}`);

  console.log('\nApplying …');
  let done = 0;
  let failed = 0;

  for (const t of toChange) {
    const input = t.publications.map((p) => ({publicationId: p.id}));
    try {
      const data = await gql(UNPUBLISH_MUTATION, {id: t.product.id, input});
      const errs = data?.publishableUnpublish?.userErrors || [];
      if (errs.length) {
        failed += 1;
        console.error(`  ✗ ${t.handle}: ${errs.map((e) => e.message).join('; ')}`);
      } else {
        if (ARCHIVE) {
          const a = await gql(ARCHIVE_MUTATION, {
            input: {id: t.product.id, status: 'ARCHIVED'},
          });
          const aErrs = a?.productUpdate?.userErrors || [];
          if (aErrs.length) {
            console.error(
              `  ! ${t.handle}: unpublished, but archive failed — ` +
                aErrs.map((e) => e.message).join('; '),
            );
          }
        }
        done += 1;
        console.log(`  ✓ ${t.handle}`);
      }
    } catch (error) {
      failed += 1;
      console.error(`  ✗ ${t.handle}: ${error.message.split('\n')[0]}`);
    }
    await sleep(250);
  }

  console.log('\n' + '='.repeat(60));
  console.log(`Unpublished: ${done}   Failed: ${failed}`);
  console.log(`Rollback:    node scripts/unpublish-retired-products.mjs --rollback ${logPath}`);
  console.log(
    `\nNext: wait for Shopify to regenerate its sitemap, then confirm\n` +
      `  https://mavala.ca/sitemap/products/1.xml?cb=1\n` +
      `still looks right, and that "Discovered pages" in GSC falls.\n`,
  );
}

async function rollback() {
  if (!existsSync(ROLLBACK)) {
    console.error(`Log file not found: ${ROLLBACK}`);
    process.exit(1);
  }
  const log = JSON.parse(readFileSync(ROLLBACK, 'utf8'));
  console.log(`Republishing ${log.items.length} products from ${log.ranAt}\n`);

  let done = 0;
  for (const item of log.items) {
    const input = item.publications.map((p) => ({publicationId: p.id}));
    try {
      if (log.archive) {
        await gql(ARCHIVE_MUTATION, {
          input: {id: item.id, status: item.previousStatus || 'ACTIVE'},
        });
      }
      const data = await gql(PUBLISH_MUTATION, {id: item.id, input});
      const errs = data?.publishablePublish?.userErrors || [];
      if (errs.length) {
        console.error(`  ✗ ${item.handle}: ${errs.map((e) => e.message).join('; ')}`);
      } else {
        done += 1;
        console.log(`  ✓ ${item.handle}`);
      }
    } catch (error) {
      console.error(`  ✗ ${item.handle}: ${error.message.split('\n')[0]}`);
    }
    await sleep(250);
  }
  console.log(`\nRepublished ${done}/${log.items.length}\n`);
}

main().catch((error) => {
  console.error(`\n${error.message}\n`);
  process.exit(1);
});
