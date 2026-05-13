/**
 * Safe access test for Shopify Admin + Storefront.
 *
 * Goal: verify credentials / scopes are effectively revoked by attempting:
 * - Admin: client_credentials token → access scopes endpoint → minimal GraphQL read
 * - Storefront: minimal GraphQL read → cartCreate (write) to confirm checkout access
 *
 * This script is intentionally NON-DESTRUCTIVE:
 * - No product creation / inventory mutations / file uploads.
 * - Does not print secrets (only masked).
 */
import dotenv from 'dotenv';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import process from 'node:process';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({path: join(__dirname, '..', '.env.local')});

function mask(s) {
  if (!s || s.length < 8) return '(unset)';
  return `${s.slice(0, 4)}…${s.slice(-4)}`;
}

function isPlaceholderValue(s) {
  if (!s) return true;
  const v = s.trim().toLowerCase();
  if (!v) return true;
  return (
    v.includes('your-') ||
    v.includes('your_') ||
    v.includes('change-me') ||
    v.endsWith('-here') ||
    v.includes('example') ||
    v === '(unset)'
  );
}

function getDomain() {
  return (process.env.PUBLIC_STORE_DOMAIN || '')
    .replace(/^https?:\/\//, '')
    .trim();
}

function getShopSubdomain(domain) {
  if (!domain) return '';
  return domain.replace(/\.myshopify\.com$/i, '');
}

function getSfVersion() {
  return process.env.PUBLIC_STOREFRONT_API_VERSION?.trim() || '2026-01';
}

function getAdminVersion() {
  return process.env.SHOPIFY_API_VERSION?.trim() || getSfVersion();
}

function getStorefrontToken() {
  return (
    process.env.PRIVATE_STOREFRONT_API_TOKEN?.trim() ||
    process.env.PUBLIC_STOREFRONT_API_TOKEN?.trim() ||
    ''
  );
}

function getAdminClientCreds() {
  return {
    clientId: process.env.SHOPIFY_CLIENT_ID?.trim() || '',
    clientSecret: process.env.SHOPIFY_CLIENT_SECRET?.trim() || '',
  };
}

async function fetchJson(url, init) {
  const res = await fetch(url, init);
  let json = null;
  try {
    json = await res.json();
  } catch {
    // ignore
  }
  return {res, json};
}

async function storefrontGraphQL({domain, version, token, query, variables}) {
  const url = `https://${domain}/api/${version}/graphql.json`;
  const {res, json} = await fetchJson(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({query, variables}),
  });
  return {ok: res.ok, status: res.status, json};
}

async function adminExchangeToken({shop, clientId, clientSecret}) {
  const tokenUrl = `https://${shop}.myshopify.com/admin/oauth/access_token`;
  const {res, json} = await fetchJson(tokenUrl, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  return {ok: res.ok, status: res.status, json};
}

async function adminGetScopes({shop, token}) {
  const url = `https://${shop}.myshopify.com/admin/oauth/access_scopes.json`;
  const {res, json} = await fetchJson(url, {
    headers: {'X-Shopify-Access-Token': token},
  });
  return {ok: res.ok, status: res.status, json};
}

async function adminGraphQL({shop, version, token, query, variables}) {
  const url = `https://${shop}.myshopify.com/admin/api/${version}/graphql.json`;
  const {res, json} = await fetchJson(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': token,
    },
    body: JSON.stringify({query, variables}),
  });
  return {ok: res.ok, status: res.status, json};
}

function printSection(title) {
  console.log(`\n=== ${title} ===`);
}

function summarizeErrors(json) {
  const gqlErrors = json?.errors;
  if (Array.isArray(gqlErrors) && gqlErrors.length) {
    return gqlErrors.map((e) => e?.message || JSON.stringify(e)).filter(Boolean);
  }
  return [];
}

async function testStorefront() {
  printSection('Storefront API');

  const domain = getDomain();
  const version = getSfVersion();
  const token = getStorefrontToken();

  console.log('Store:', domain || '(missing)');
  console.log('Version:', version);
  console.log('Token:', mask(token));

  if (!domain || !token || isPlaceholderValue(token)) {
    console.log(
      'SKIP — missing/placeholder PUBLIC_STORE_DOMAIN or storefront token (.env.local)',
    );
    return {ran: false, ok: true};
  }

  const shopQuery = `#graphql
    query SfAccessTest {
      shop { name primaryDomain { host } }
    }
  `;
  const shopRes = await storefrontGraphQL({
    domain,
    version,
    token,
    query: shopQuery,
  });
  if (!shopRes.ok || summarizeErrors(shopRes.json).length) {
    console.log('FAIL — storefront read not accessible');
    console.log('HTTP', shopRes.status);
    console.log(JSON.stringify(shopRes.json, null, 2));
    return {ran: true, ok: false};
  }
  console.log('OK — storefront read accessible');

  const cartCreate = `#graphql
    mutation SfCartCreate {
      cartCreate(input: {}) {
        cart { id checkoutUrl }
        userErrors { field message }
      }
    }
  `;
  const cartRes = await storefrontGraphQL({
    domain,
    version,
    token,
    query: cartCreate,
  });
  const cartErrors = summarizeErrors(cartRes.json);
  const userErrors = cartRes.json?.data?.cartCreate?.userErrors || [];
  if (!cartRes.ok || cartErrors.length || userErrors.length) {
    console.log('FAIL — storefront write (cartCreate) not accessible');
    console.log('HTTP', cartRes.status);
    console.log(
      JSON.stringify(
        {errors: cartErrors, userErrors, raw: cartRes.json},
        null,
        2,
      ),
    );
    return {ran: true, ok: false};
  }

  const checkoutUrl = cartRes.json?.data?.cartCreate?.cart?.checkoutUrl;
  console.log('OK — storefront write accessible (cartCreate)');
  console.log('checkoutUrl:', checkoutUrl ? '(returned)' : '(missing)');
  return {ran: true, ok: true};
}

async function testAdmin() {
  printSection('Admin API (client credentials)');

  const domain = getDomain();
  const shop = getShopSubdomain(domain);
  const version = getAdminVersion();
  const {clientId, clientSecret} = getAdminClientCreds();

  console.log('Shop subdomain:', shop || '(missing)');
  console.log('Version:', version);
  console.log('Client ID:', mask(clientId));
  console.log('Client secret:', mask(clientSecret));

  if (
    !shop ||
    !clientId ||
    !clientSecret ||
    isPlaceholderValue(clientId) ||
    isPlaceholderValue(clientSecret)
  ) {
    console.log(
      'SKIP — missing/placeholder PUBLIC_STORE_DOMAIN and/or SHOPIFY_CLIENT_ID/SECRET (.env.local)',
    );
    return {ran: false, ok: true};
  }

  const tokenRes = await adminExchangeToken({shop, clientId, clientSecret});
  if (!tokenRes.ok || !tokenRes.json?.access_token) {
    console.log('OK — token exchange blocked (expected if fully revoked)');
    console.log('HTTP', tokenRes.status);
    console.log(JSON.stringify(tokenRes.json, null, 2));
    return {ran: true, ok: true};
  }

  console.log('Token exchange: OK (token received)');

  const token = tokenRes.json.access_token;
  const scopesRes = await adminGetScopes({shop, token});
  let scopes = null;
  if (!scopesRes.ok) {
    console.log('Scopes endpoint: FAIL');
    console.log('HTTP', scopesRes.status);
    console.log(JSON.stringify(scopesRes.json, null, 2));
  } else {
    scopes = (scopesRes.json?.access_scopes || [])
      .map((s) => s?.handle)
      .filter(Boolean)
      .sort();
    console.log('Scopes:', scopes.length ? scopes.join(', ') : '(none returned)');
  }

  const query = `#graphql
    query AdminAccessTest {
      shop { name myshopifyDomain }
      productsCount { count }
      ordersCount { count }
    }
  `;
  const gqlRes = await adminGraphQL({shop, version, token, query});
  const gqlErrors = summarizeErrors(gqlRes.json);
  const data = gqlRes.json?.data;
  const deniedForProducts = gqlErrors.some((m) => m.includes('productsCount'));
  const deniedForOrders = gqlErrors.some((m) => m.includes('ordersCount'));

  // With *zero* scopes, Shopify can still return basic shop identity. That is OK.
  // What we care about for "revoked" is that scope-protected fields are denied.
  const looksRevoked =
    Array.isArray(scopes) &&
    scopes.length === 0 &&
    gqlRes.ok &&
    !!data?.shop &&
    deniedForProducts &&
    deniedForOrders;

  if (looksRevoked) {
    console.log('OK — admin scopes are empty; protected reads are denied (revoked)');
    return {ran: true, ok: true};
  }

  if (!gqlRes.ok || gqlErrors.length) {
    console.log('OK — admin GraphQL blocked (expected if revoked)');
    console.log('HTTP', gqlRes.status);
    console.log(JSON.stringify(gqlRes.json, null, 2));
    return {ran: true, ok: true};
  }

  console.log('FAIL — admin GraphQL reads succeeded without access errors');
  console.log(JSON.stringify(gqlRes.json?.data, null, 2));
  return {ran: true, ok: false};
}

async function main() {
  console.log('--- Shopify access revocation test ---');
  console.log('Env file: .env.local (loaded if present)');

  const sf = await testStorefront();
  const admin = await testAdmin();

  const ranAny = sf.ran || admin.ran;
  const ok = (sf.ok ?? true) && (admin.ok ?? true);

  printSection('Result');
  if (!ranAny) {
    console.log('No tests ran (missing env vars).');
    process.exit(2);
  }
  console.log(ok ? 'PASS — access appears blocked as expected' : 'FAIL — some access still works');
  process.exit(ok ? 0 : 1);
}

main().catch((e) => {
  console.error('Fatal error:', e?.message || e);
  process.exit(1);
});

