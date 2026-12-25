/**
 * Replace legacy popup-script "descriptions" in Shopify Admin for affected SKUs.
 *
 * Usage: node scripts/fix-corrupt-pdp-descriptions.mjs
 */
import dotenv from 'dotenv';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

/** @type {Record<string, string>} */
const DESCRIPTIONS = {
  'mavadry-spray':
    'MAVADRY SPRAY dries nail polish quickly to help prevent smudging and ' +
    'flaking, while enhancing colour and adding shine. A manicure time-saver ' +
    'for a fast, glossy finish.',
  'ridge-filler':
    'MAVALA Ridge Filler smooths ridges and uneven texture on the nail surface, ' +
    'creating an even base for colour. Matifying pigments help hide irregularities ' +
    'for a flawless manicure finish.',
};

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({path: join(__dirname, '..', '.env.local')});
dotenv.config({path: join(__dirname, '..', '.env')});

const domain =
  process.env.PUBLIC_STORE_DOMAIN?.replace(/^https?:\/\//, '').trim() || '';
const shop = domain.replace(/\.myshopify\.com$/i, '');
const clientId = process.env.SHOPIFY_CLIENT_ID?.trim() || '';
const clientSecret = process.env.SHOPIFY_CLIENT_SECRET?.trim() || '';
const adminVersion =
  process.env.SHOPIFY_API_VERSION?.trim() ||
  process.env.PUBLIC_STOREFRONT_API_VERSION?.trim() ||
  '2026-01';

if (!shop || !clientId || !clientSecret) {
  console.error('Missing Shopify Admin credentials in .env.local');
  process.exit(1);
}

/** @type {string | null} */
let adminToken = null;

async function getToken() {
  if (adminToken) return adminToken;
  const res = await fetch(
    `https://${shop}.myshopify.com/admin/oauth/access_token`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: clientId,
        client_secret: clientSecret,
      }),
    },
  );
  const json = await res.json();
  if (!res.ok || !json.access_token) {
    throw new Error(`Admin token exchange failed: HTTP ${res.status}`);
  }
  adminToken = json.access_token;
  return adminToken;
}

/** @param {string} query @param {Record<string, unknown> | undefined} variables */
async function adminGQL(query, variables) {
  const token = await getToken();
  const res = await fetch(
    `https://${shop}.myshopify.com/admin/api/${adminVersion}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': token,
      },
      body: JSON.stringify({query, variables}),
    },
  );
  const json = await res.json();
  if (!res.ok) throw new Error(`Admin API HTTP ${res.status}`);
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join('; '));
  }
  return json.data;
}

const PRODUCT_UPDATE = `#graphql
  mutation FixCorruptDescription($input: ProductInput!) {
    productUpdate(input: $input) {
      product {
        id
        handle
        descriptionHtml
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const PRODUCT_BY_HANDLE = `#graphql
  query ProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      descriptionHtml
    }
  }
`;

async function main() {
  for (const [handle, copy] of Object.entries(DESCRIPTIONS)) {
    const lookup = await adminGQL(PRODUCT_BY_HANDLE, {handle});
    const product = lookup?.productByHandle;
    if (!product?.id) {
      console.warn(`Skip ${handle}: not found`);
      continue;
    }

    const html = `<p>${copy}</p>`;
    const data = await adminGQL(PRODUCT_UPDATE, {
      input: {id: product.id, descriptionHtml: html},
    });
    const errors = data?.productUpdate?.userErrors ?? [];
    if (errors.length) {
      throw new Error(`${handle}: ${errors.map((e) => e.message).join('; ')}`);
    }
    console.log(`Updated ${handle}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
