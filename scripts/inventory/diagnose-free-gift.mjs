/**
 * Diagnose why the free gift is (or isn't) auto-adding to the cart.
 *
 * Mirrors the exact resolution path used by app/routes/cart.jsx, then adds
 * Admin-API checks for the things the Storefront API hides (draft status,
 * missing sales-channel publication, zero inventory, wrong product GID).
 *
 *   node scripts/inventory/diagnose-free-gift.mjs
 *
 * Reads .env.local, falling back to .env (same as the other inventory scripts).
 */

import fs from 'node:fs';
import dotenv from 'dotenv';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {adminGQL, getHost} from './lib/admin-client.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');

// .env.local ships as a template in this repo, so it can hold placeholder
// values ("your-public-token-here") that would otherwise shadow the real
// Shopify-managed values in .env. Read both and pick the first REAL value.
const FILES = ['.env.local', '.env'];
/** @type {Record<string, Record<string,string>>} */
const parsed = {};
for (const f of FILES) {
  try {
    parsed[f] = dotenv.parse(fs.readFileSync(join(ROOT, f)));
  } catch {
    parsed[f] = {};
  }
}

const isPlaceholder = (v) =>
  !v || /^(your[-_]|<|xxx|changeme|replace)/i.test(v.trim()) || /here>?$/i.test(v.trim());

/** @returns {{value: string, source: string}} */
function envVar(key) {
  for (const f of FILES) {
    const v = parsed[f]?.[key];
    if (v && !isPlaceholder(v)) return {value: v.trim(), source: f};
  }
  for (const f of FILES) {
    if (parsed[f]?.[key]) return {value: parsed[f][key].trim(), source: `${f} (PLACEHOLDER)`};
  }
  const fromProc = process.env[key];
  return fromProc ? {value: fromProc.trim(), source: 'process.env'} : {value: '', source: 'unset'};
}

// admin-client.mjs reads .env.local itself — leave its vars alone.
dotenv.config({path: join(ROOT, '.env.local')});
dotenv.config({path: join(ROOT, '.env')});

const PRODUCT_GID = 'gid://shopify/Product/10358003269931';
const HANDLE = process.env.FREE_GIFT_HANDLE?.trim() || 'free-gift';

const ok = (m) => console.log(`  ✓ ${m}`);
const bad = (m) => console.log(`  ✗ ${m}`);
const warn = (m) => console.log(`  ! ${m}`);
const mask = (t) => (t ? `${t.slice(0, 6)}…${t.slice(-4)} (${t.length} chars)` : '(unset)');

/** @type {string[]} */
const problems = [];
let storefrontVariantId = null;

// ── 1. Storefront API — exactly what cart.jsx does ──────────────────────────
console.log('\n1. Storefront API (the query cart.jsx runs)');

const domainVar = envVar('PUBLIC_STORE_DOMAIN');
const publicVar = envVar('PUBLIC_STOREFRONT_API_TOKEN');
const privateVar = envVar('PRIVATE_STOREFRONT_API_TOKEN');
const versionVar = envVar('PUBLIC_STOREFRONT_API_VERSION');

const domain = domainVar.value.replace(/^https?:\/\//, '');
const publicToken = publicVar.value;
const privateToken = privateVar.value;
const sfVersion = versionVar.value || '2025-01';

console.log(`  domain:  ${domain || '(unset)'}  [${domainVar.source}]`);
console.log(`  version: ${sfVersion}`);
console.log(`  public:  ${mask(publicToken)}  [${publicVar.source}]`);
console.log(`  private: ${mask(privateToken)}  [${privateVar.source}]`);

for (const [label, v] of [['public', publicVar], ['private', privateVar]]) {
  if (v.source.includes('PLACEHOLDER')) {
    warn(`${label} token is still a template placeholder — run: npm run shopify:env`);
  }
}

const SF_QUERY = `query FreeGiftVariant($id: ID!) {
  product(id: $id) {
    id
    title
    variants(first: 5) {
      nodes { id title availableForSale quantityAvailable price { amount } }
    }
  }
}`;

/**
 * @returns {Promise<any|false|null>} product | false (accepted, not visible) | null (rejected)
 */
async function trySf(token, headerName, label) {
  try {
    const res = await fetch(`https://${domain}/api/${sfVersion}/graphql.json`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', [headerName]: token},
      body: JSON.stringify({query: SF_QUERY, variables: {id: PRODUCT_GID}}),
    });
    const json = await res.json();
    if (json.errors?.length) {
      const codes = json.errors
        .map((e) => e.extensions?.code || e.message || 'error')
        .join(', ');
      bad(`${label}: rejected (${codes})`);
      return null;
    }
    ok(`${label}: query accepted`);
    return json?.data?.product ?? false;
  } catch (err) {
    bad(`${label}: fetch failed — ${err?.message ?? String(err)}`);
    return null;
  }
}

if (!domain || (!publicToken && !privateToken)) {
  bad('PUBLIC_STORE_DOMAIN / storefront token missing');
  problems.push('Storefront credentials missing locally (does not affect production).');
} else {
  let result = publicToken
    ? await trySf(publicToken, 'X-Shopify-Storefront-Access-Token', 'public token')
    : null;

  if (result === null && privateToken) {
    result = await trySf(privateToken, 'Shopify-Storefront-Private-Token', 'private token');
  }

  if (result === null) {
    problems.push(
      'Storefront token(s) rejected LOCALLY. Refresh with `npm run shopify:env`. ' +
        'Production reads its own Oxygen env vars, so this may be local-only.',
    );
  } else if (result === false) {
    bad('query accepted but product = null — not visible to this storefront');
    problems.push(
      'Publish "Free Gift" to the Headless / Hydrogen sales channel ' +
        '(Admin → Products → Free Gift → Publishing).',
    );
  } else {
    ok(`product resolved: "${result.title}"`);
    const v = result.variants?.nodes?.[0];
    if (!v) {
      bad('no variants visible to the Storefront API');
      problems.push('Free Gift product has no purchasable variant.');
    } else {
      storefrontVariantId = v.id;
      ok(`variant: ${v.id} ("${v.title}") — price $${v.price?.amount}`);
      if (v.availableForSale) ok('availableForSale = true');
      else {
        bad('availableForSale = false — addLines will be rejected');
        problems.push(
          'Free Gift variant is out of stock. Run: npm run inventory:enable-free-gift',
        );
      }
    }
  }
}

// ── 2. Admin API — the things the Storefront API hides ──────────────────────
console.log('\n2. Admin API (status, publications, inventory)');

// resourcePublications is queried SEPARATELY: it needs the read_publications
// scope, and a denial there nulls out the whole parent product in one query.
const ADMIN_FIELDS = `
  id
  title
  handle
  status
  totalInventory
  variants(first: 5) {
    nodes {
      id
      title
      price
      inventoryPolicy
      inventoryQuantity
      inventoryItem { tracked }
    }
  }
`;

try {
  // NOTE: adminGQL returns the full GraphQL envelope {data, errors}.
  const envelope = await adminGQL(
    `query FreeGiftAdmin($id: ID!, $handle: String!) {
      byId: product(id: $id) { ${ADMIN_FIELDS} }
      byHandle: productByHandle(handle: $handle) { ${ADMIN_FIELDS} }
    }`,
    {id: PRODUCT_GID, handle: HANDLE},
  );

  if (envelope?.errors?.length) {
    bad(`Admin GraphQL errors: ${JSON.stringify(envelope.errors)}`);
    problems.push('Admin API query failed — check SHOPIFY_CLIENT_ID / SECRET scopes.');
  }

  const byId = envelope?.data?.byId ?? null;
  const byHandle = envelope?.data?.byHandle ?? null;

  if (!byId && byHandle) {
    bad('FREE_GIFT_PRODUCT_GID in cart.jsx does not match any product');
    ok(`product with handle "${byHandle.handle}" exists: ${byHandle.id}`);
    problems.push(
      `Set in app/routes/cart.jsx:  const FREE_GIFT_PRODUCT_GID = '${byHandle.id}';`,
    );
  } else if (!byId && !byHandle) {
    bad(`No product found by ID or by handle "${HANDLE}"`);
    problems.push(
      `Find the real Free Gift product in Admin and update FREE_GIFT_PRODUCT_GID ` +
        `(or re-run with FREE_GIFT_HANDLE=your-handle).`,
    );
  }

  const p = byId ?? byHandle;

  if (p) {
    console.log(`  product: "${p.title}" (${p.handle}) on ${getHost()}`);

    if (p.status === 'ACTIVE') ok('status = ACTIVE');
    else {
      bad(`status = ${p.status}`);
      problems.push('Set the Free Gift product status to Active.');
    }

    // Separate query — degrades gracefully if read_publications is missing.
    try {
      const pubEnv = await adminGQL(
        `query FreeGiftPubs($id: ID!) {
          product(id: $id) {
            resourcePublications(first: 25) {
              nodes { isPublished publication { name } }
            }
          }
        }`,
        {id: p.id},
      );
      const denied = pubEnv?.errors?.some((e) =>
        /read_publications/.test(e.message ?? ''),
      );
      if (denied) {
        warn('cannot read publications — app is missing the read_publications scope');
        warn('add it in the Dev Dashboard, or just check Publishing in Admin by eye');
      } else {
        const pubs = pubEnv?.data?.product?.resourcePublications?.nodes ?? [];
        const live = pubs.filter((n) => n.isPublished).map((n) => n.publication?.name ?? '?');
        console.log(`  published to: ${live.length ? live.join(', ') : '(nothing)'}`);
        if (live.some((n) => /headless|hydrogen|custom/i.test(n))) {
          ok('published to a headless/Hydrogen channel');
        } else {
          bad('NOT published to a headless/Hydrogen channel');
          problems.push(
            'Admin → Products → Free Gift → Publishing → tick the Headless / Hydrogen channel.',
          );
        }
      }
    } catch (err) {
      warn(`publication check skipped: ${err?.message ?? String(err)}`);
    }

    for (const v of p.variants?.nodes ?? []) {
      const tracked = v.inventoryItem?.tracked;
      console.log(
        `  variant ${v.id} — price $${v.price} | tracked=${tracked} | qty=${v.inventoryQuantity} | policy=${v.inventoryPolicy}`,
      );
      if (tracked && v.inventoryQuantity <= 0 && v.inventoryPolicy !== 'CONTINUE') {
        bad('tracked, zero stock, not continue-selling — addLines will fail');
        problems.push('Run: npm run inventory:enable-free-gift');
      }
    }
  }
} catch (err) {
  bad(`Admin API call failed: ${err?.message ?? String(err)}`);
  problems.push('Check SHOPIFY_CLIENT_ID / SHOPIFY_CLIENT_SECRET in .env.local.');
}

// ── 3. Threshold ────────────────────────────────────────────────────────────
console.log('\n3. Threshold');
try {
  const src = fs.readFileSync(join(ROOT, 'app', 'config', 'shipping.js'), 'utf8');
  const m = src.match(/GIFT_THRESHOLD_AMOUNT\s*=\s*([\d.]+)/);
  if (m) ok(`local GIFT_THRESHOLD_AMOUNT = $${m[1]} (app/config/shipping.js)`);
  warn('Applies only after the storefront is redeployed to Oxygen.');
} catch {
  warn('Could not read app/config/shipping.js');
}

// ── Verdict ─────────────────────────────────────────────────────────────────
console.log('\n' + '─'.repeat(70));
if (!problems.length) {
  console.log('No blockers found. If the gift still does not appear:');
  console.log('  • redeploy — the live site runs the built code');
  console.log('  • empty the cart and re-add, so the cart action re-runs');
  console.log('  • express buttons (Shop Pay / PayPal / G Pay) skip the cart action');
} else {
  console.log(`${problems.length} thing(s) to fix:\n`);
  problems.forEach((p, i) => console.log(`  ${i + 1}. ${p}`));
}
console.log('─'.repeat(70) + '\n');

if (storefrontVariantId) {
  console.log(
    'Tip — hardcode this in app/routes/cart.jsx to skip the lookup entirely:\n' +
      `  const FREE_GIFT_VARIANT_GID = '${storefrontVariantId}';\n`,
  );
}
