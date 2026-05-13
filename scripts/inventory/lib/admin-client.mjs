/**
 * Shared Admin GraphQL client (client credentials) — same env as
 * sync-shades-to-shopify.mjs: PUBLIC_STORE_DOMAIN, SHOPIFY_CLIENT_ID,
 * SHOPIFY_CLIENT_SECRET, SHOPIFY_API_VERSION (or PUBLIC_STOREFRONT_API_VERSION).
 */
import dotenv from 'dotenv';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
/** scripts/inventory/lib -> project root */
const ROOT = join(__dirname, '..', '..', '..');
dotenv.config({ path: join(ROOT, '.env.local') });

const domain =
  process.env.PUBLIC_STORE_DOMAIN?.replace(/^https?:\/\//, '').trim() || '';
const shop = domain.replace(/\.myshopify\.com$/i, '');
const clientId = process.env.SHOPIFY_CLIENT_ID?.trim() || '';
const clientSecret = process.env.SHOPIFY_CLIENT_SECRET?.trim() || '';
const adminVersion =
  process.env.SHOPIFY_API_VERSION?.trim() ||
  process.env.PUBLIC_STOREFRONT_API_VERSION?.trim() ||
  '2026-01';

let adminToken = null;

/**
 * @returns {Promise<string>}
 */
export function getHost() {
  if (!domain) throw new Error('Missing PUBLIC_STORE_DOMAIN in .env.local');
  if (!/\.myshopify\.com$/i.test(domain)) {
    return `${shop}.myshopify.com`;
  }
  return domain;
}

/**
 * @returns {Promise<string>}
 */
export function getAdminApiVersion() {
  return adminVersion;
}

/**
 * @returns {Promise<string>}
 */
export function getShopSlug() {
  if (!shop) throw new Error('Missing or invalid PUBLIC_STORE_DOMAIN');
  return shop;
}

/**
 * @returns {Promise<string>}
 */
export async function getAdminToken() {
  if (adminToken) return adminToken;
  if (!clientId || !clientSecret) {
    throw new Error(
      'Missing SHOPIFY_CLIENT_ID or SHOPIFY_CLIENT_SECRET in .env.local',
    );
  }
  const h = await getHost();
  const res = await fetch(`https://${h}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const json = await res.json();
  if (!res.ok || !json.access_token) {
    throw new Error(`Admin token exchange failed: HTTP ${res.status}`);
  }
  adminToken = json.access_token;
  return adminToken;
}

/**
 * @param {string} query
 * @param {Record<string, unknown> | undefined} variables
 * @returns {Promise<any>}
 */
export async function adminGQL(query, variables) {
  const token = await getAdminToken();
  const h = await getHost();
  const v = await getAdminApiVersion();
  const url = `https://${h}/admin/api/${v}/graphql.json`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`Admin API HTTP ${res.status}: ${JSON.stringify(json)}`);
  }
  return json;
}

/**
 * @param {() => void} asserter
 * @param {() => void} [onMissing]
 */
export function requireCreds(asserter, onMissing) {
  try {
    if (!clientId || !clientSecret) {
      if (onMissing) onMissing();
      else
        throw new Error(
          'Set SHOPIFY_CLIENT_ID / SHOPIFY_CLIENT_SECRET / PUBLIC_STORE_DOMAIN in .env.local',
        );
    }
    if (!shop) {
      if (onMissing) onMissing();
      else
        throw new Error(
          'Set PUBLIC_STORE_DOMAIN to your myshopify.com host in .env.local',
        );
    }
    asserter();
  } catch (e) {
    console.error(e?.message || e);
    process.exit(1);
  }
}
