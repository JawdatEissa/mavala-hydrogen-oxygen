#!/usr/bin/env node
/**
 * Run a ShopifyQL query using the Admin GraphQL `shopifyqlQuery` API.
 *
 * Prerequisites:
 * - A Custom App (or private app) on the store with `read_reports` scope.
 * - Admin API access token
 *
 * Docs: https://shopify.dev/docs/api/admin-graphql/latest/queries/shopifyqlQuery
 *
 * Environment:
 *   SHOPIFY_SHOP          – must be the admin API host: "your-store.myshopify.com"
 *                          (not the public storefront domain like mavala.ca)
 *   SHOPIFY_ADMIN_TOKEN   – Custom app *Admin API access token* (usually shpat_…),
 *                          not a shopify.com URL
 *   SHOPIFY_API_VERSION   – optional, default: 2025-10
 *
 * Usage:
 *   node scripts/run-shopifyql.mjs
 *   node scripts/run-shopifyql.mjs --file docs/analytics/queries/sessions-funnel-cad.shoplifyql
 *   node scripts/run-shopifyql.mjs --query "FROM sales SHOW total_sales SINCE -7d"
 *
 * The default embedded query (if no --file / --query) is a minimal sessions time series
 * (edit SHOPIFYQL_DEFAULT in this file to match the runbook).
 */

import {readFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

const API_VERSION = process.env.SHOPIFY_API_VERSION || '2025-10';
const shop = normalizeShopHost(process.env.SHOPIFY_SHOP);
const token = process.env.SHOPIFY_ADMIN_TOKEN;

const DEFAULT_SHOPIFYQL = `FROM sessions
  SHOW day, sessions, add_to_carts, product_views, checkouts, orders
  TIMESERIES day
  SINCE -30d UNTIL today
  WITH TIMEZONE 'America/Toronto'
  ORDER BY day
  LIMIT 500`;

const GRAPHQL = `#graphql
  query RunShopifyql($q: String!) {
    shopifyqlQuery(query: $q) {
      parseErrors
      tableData {
        columns {
          name
          dataType
          displayName
        }
        rows
      }
    }
  }`;

function normalizeShopHost(raw) {
  if (!raw) return '';
  let h = String(raw).trim();
  h = h.replace(/^https?:\/\//, '');
  h = h.split('/')[0].split('?')[0] || h;
  return h;
}

function parseArgs(argv) {
  const out = {query: null, file: null};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--query' && argv[i + 1]) {
      out.query = argv[++i];
    } else if (argv[i] === '--file' && argv[i + 1]) {
      out.file = argv[++i];
    }
  }
  return out;
}

/** Remove SQL-style `--` full-line comments (ShopifyQL uses the same). */
function stripLineComments(shopifyql) {
  return shopifyql
    .split('\n')
    .filter((line) => !/^\s*--/.test(line))
    .join('\n')
    .trim();
}

function loadQueryFromFile(relPath) {
  const p = relPath.startsWith('docs') || relPath.startsWith('scripts')
    ? join(projectRoot, relPath)
    : relPath;
  if (!existsSync(p)) {
    throw new Error(`File not found: ${p}`);
  }
  const text = readFileSync(p, 'utf8');
  return stripLineComments(text);
}

async function main() {
  const {query: argQuery, file: argFile} = parseArgs(process.argv);

  if (!shop || !token) {
    console.error(
      'Set SHOPIFY_SHOP (e.g. mystore.myshopify.com) and SHOPIFY_ADMIN_TOKEN.',
    );
    process.exit(1);
  }

  if (!shop.includes('.myshopify.com')) {
    console.error(
      `SHOPIFY_SHOP must be the *.myshopify.com hostname (e.g. mavala-something.myshopify.com), not the storefront domain.\n` +
        `  Got: ${shop}\n` +
        `  Find it in Admin → Settings → Domains, or the dev store host from Shopify CLI.`,
    );
    process.exit(1);
  }

  if (token.startsWith('http://') || token.startsWith('https://')) {
    console.error(
      'SHOPIFY_ADMIN_TOKEN must be the Custom app Admin API *access token* (shpat_… from Dev Dashboard → your app), not a https://… URL.',
    );
    process.exit(1);
  }

  let shopifyql;
  if (argQuery) {
    shopifyql = argQuery.trim();
  } else if (argFile) {
    shopifyql = loadQueryFromFile(argFile);
  } else {
    shopifyql = DEFAULT_SHOPIFYQL;
  }

  if (!/FROM\s+\w/.test(shopifyql)) {
    console.error('Invalid ShopifyQL: need FROM ...');
    process.exit(1);
  }

  const url = `https://${shop}/admin/api/${API_VERSION}/graphql.json`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': token,
    },
    body: JSON.stringify({
      query: GRAPHQL,
      variables: {q: shopifyql},
    }),
  });

  const raw = await res.text();
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    const preview = raw.slice(0, 200).replace(/\s+/g, ' ');
    console.error(
      `HTTP ${res.status} — response was not JSON (often HTML from a wrong host or login page).\n` +
        `  URL: ${url}\n` +
        `  Preview: ${preview}${raw.length > 200 ? '…' : ''}\n\n` +
        `Fix: use SHOPIFY_SHOP=your-store.myshopify.com and a real shpat_… token with read_reports scope.`,
    );
    process.exit(1);
  }
  if (body.errors?.length) {
    const err = body.errors[0];
    if (
      err?.extensions?.code === 'ACCESS_DENIED' &&
      String(err?.message || '').includes('shopifyqlQuery')
    ) {
      console.error(
        'Access denied for shopifyqlQuery. Fix in Shopify admin (same store as this token):\n' +
          '  1) Settings → Apps and sales channels → Develop apps → [your app]\n' +
          '  2) Configuration → Admin API → ensure scope `read_reports` is enabled and save\n' +
          '  3) If Shopify asks for protected customer data (Level 2) for this app, complete that in the app’s Customer data / compliance section (see link in the error above)\n' +
          '  4) Reinstall the app on the store (or "Update" scopes) so the token gets the new access\n\n' +
          'Raw error:\n' +
          JSON.stringify(body.errors, null, 2),
      );
    } else {
      console.error(JSON.stringify(body.errors, null, 2));
    }
    process.exit(1);
  }
  const data = body.data?.shopifyqlQuery;
  if (!data) {
    console.error('Unexpected response:', JSON.stringify(body, null, 2));
    process.exit(1);
  }
  if (data.parseErrors?.length) {
    console.error('ShopifyQL parse errors:', data.parseErrors.join('\n'));
    process.exit(1);
  }
  console.log(JSON.stringify(data, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
