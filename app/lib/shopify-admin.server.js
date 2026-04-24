/**
 * Shopify Admin GraphQL (server-only). Uses Dev Dashboard client credentials.
 */

/** @typedef {Record<string, string | undefined>} EnvLike */

/** @type {{ accessToken: string; expiresAtMs: number } | null} */
let cache = null;

/**
 * @param {EnvLike} env
 */
function getShopSubdomain(env) {
  const raw =
    (env.PUBLIC_STORE_DOMAIN || '')
      .replace(/^https?:\/\//, '')
      .trim() ||
    (env.SHOPIFY_STORE_DOMAIN || '').replace(/^https?:\/\//, '').trim() ||
    '';
  if (!raw) return null;
  return raw.replace(/\.myshopify\.com$/i, '');
}

/**
 * @param {EnvLike} env
 */
function getAdminVersion(env) {
  return (
    env.SHOPIFY_API_VERSION?.trim() ||
    env.PUBLIC_STOREFRONT_API_VERSION?.trim() ||
    '2026-01'
  );
}

/**
 * @param {EnvLike} env
 */
export async function getAdminToken(env) {
  const shop = getShopSubdomain(env);
  const clientId = env.SHOPIFY_CLIENT_ID?.trim() || '';
  const clientSecret = env.SHOPIFY_CLIENT_SECRET?.trim() || '';

  if (!shop || !clientId || !clientSecret) {
    return null;
  }

  const now = Date.now();
  const refreshBufferMs = 60_000;
  if (
    cache &&
    cache.expiresAtMs - refreshBufferMs > now &&
    cache.accessToken
  ) {
    return cache.accessToken;
  }

  const tokenUrl = `https://${shop}.myshopify.com/admin/oauth/access_token`;
  const res = await fetch(tokenUrl, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  const body = await res.json();
  if (!res.ok || !body.access_token) {
    console.error(
      '[shopify-admin] token exchange failed',
      res.status,
      body && typeof body === 'object' ? Object.keys(body) : '',
    );
    cache = null;
    return null;
  }

  const expiresInSec =
    typeof body.expires_in === 'number' && body.expires_in > 0
      ? body.expires_in
      : 86400;

  cache = {
    accessToken: body.access_token,
    expiresAtMs: now + expiresInSec * 1000,
  };

  return cache.accessToken;
}

/**
 * @template TData
 * @param {EnvLike} env
 * @param {string} query
 * @param {Record<string, unknown>} [variables]
 * @returns {Promise<{ data: TData | undefined; errors: string[] }>}
 */
export async function adminGraphQL(env, query, variables) {
  const shop = getShopSubdomain(env);
  if (!shop) {
    return {data: undefined, errors: ['Missing store domain']};
  }

  const token = await getAdminToken(env);
  if (!token) {
    return {data: undefined, errors: ['Admin token unavailable']};
  }

  const version = getAdminVersion(env);
  const url = `https://${shop}.myshopify.com/admin/api/${version}/graphql.json`;

  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': token,
      },
      body: JSON.stringify({query, variables}),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'fetch failed';
    console.error('[adminGraphQL] network error:', msg);
    return {data: undefined, errors: [msg]};
  }

  let json;
  try {
    json = await res.json();
  } catch {
    return {data: undefined, errors: ['Invalid JSON response']};
  }

  if (!res.ok) {
    return {data: undefined, errors: [`HTTP ${res.status}`]};
  }

  const gqlErrors = (json.errors || []).map((e) => e.message);
  if (gqlErrors.length) {
    console.error('[adminGraphQL] GraphQL errors:', gqlErrors.join('; '));
  }

  return {data: json.data, errors: gqlErrors};
}
