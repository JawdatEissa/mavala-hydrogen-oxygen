/**
 * Push Nailactan PDP copy to Shopify Admin (description, SEO, custom.benefits).
 *
 * Usage:
 *   node scripts/update-nailactan-shopify.mjs           # apply
 *   node scripts/update-nailactan-shopify.mjs --dry-run # preview only
 */
import dotenv from 'dotenv';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {
  BENEFITS,
  DESCRIPTION_HTML,
  DETAILS_HTML,
  HANDLE,
  SEO_DESCRIPTION,
  SEO_TITLE,
} from './data/nailactan-pdp-content.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({path: join(__dirname, '..', '.env.local')});
dotenv.config({path: join(__dirname, '..', '.env')});

const DRY_RUN = process.argv.includes('--dry-run');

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
  console.error(
    'Missing SHOPIFY_CLIENT_ID / SHOPIFY_CLIENT_SECRET / PUBLIC_STORE_DOMAIN',
  );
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
  if (!res.ok) {
    throw new Error(`Admin API HTTP ${res.status}: ${JSON.stringify(json)}`);
  }
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join('; '));
  }
  return json.data;
}

const PRODUCT_BY_HANDLE = `#graphql
  query ProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
      seo {
        title
        description
      }
      metafield(namespace: "custom", key: "benefits") {
        id
        value
      }
    }
  }
`;

const PRODUCT_UPDATE = `#graphql
  mutation ProductUpdateNailactan($input: ProductInput!) {
    productUpdate(input: $input) {
      product {
        id
        handle
        seo {
          title
          description
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const METAFIELDS_SET = `#graphql
  mutation MetafieldsSetNailactan($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        id
        namespace
        key
        value
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const METAFIELD_DEFINITION_CREATE = `#graphql
  mutation BenefitsMetafieldDefinition($definition: MetafieldDefinitionInput!) {
    metafieldDefinitionCreate(definition: $definition) {
      createdDefinition {
        id
        name
      }
      userErrors {
        field
        message
      }
    }
  }
`;

async function ensureMetafieldDefinition(key, name, type) {
  const data = await adminGQL(METAFIELD_DEFINITION_CREATE, {
    definition: {
      name,
      namespace: 'custom',
      key,
      ownerType: 'PRODUCT',
      type,
      access: {storefront: 'PUBLIC_READ'},
    },
  });
  const errors = data?.metafieldDefinitionCreate?.userErrors ?? [];
  const benign = errors.every(
    (e) =>
      /already exists|taken|duplicate/i.test(String(e.message ?? '')) ||
      /key.*in use/i.test(String(e.message ?? '')),
  );
  if (errors.length && !benign) {
    throw new Error(
      `metafieldDefinitionCreate(${key}): ${errors.map((e) => e.message).join('; ')}`,
    );
  }
}

async function main() {
  console.log(`Store: ${shop}.myshopify.com`);
  console.log(`Handle: ${HANDLE}`);
  console.log(`Mode: ${DRY_RUN ? 'DRY RUN' : 'APPLY'}`);

  if (DRY_RUN) {
    console.log('\n--- SEO title ---\n', SEO_TITLE);
    console.log('\n--- SEO description ---\n', SEO_DESCRIPTION);
    console.log('\n--- Benefits ---\n', BENEFITS);
    console.log('\n--- descriptionHtml (sidebar) ---\n', DESCRIPTION_HTML);
    console.log('\n--- pdp_details (tab) ---\n', DETAILS_HTML);
    return;
  }

  const lookup = await adminGQL(PRODUCT_BY_HANDLE, {handle: HANDLE});
  const product = lookup?.productByHandle;
  if (!product?.id) {
    throw new Error(`Product not found for handle "${HANDLE}"`);
  }

  console.log(`Found product: ${product.title} (${product.id})`);

  await ensureMetafieldDefinition(
    'benefits',
    'Benefits',
    'list.single_line_text_field',
  );
  await ensureMetafieldDefinition(
    'pdp_details',
    'PDP extended details',
    'multi_line_text_field',
  );

  const updateData = await adminGQL(PRODUCT_UPDATE, {
    input: {
      id: product.id,
      descriptionHtml: DESCRIPTION_HTML,
      seo: {
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
      },
    },
  });
  const updateErrors = updateData?.productUpdate?.userErrors ?? [];
  if (updateErrors.length) {
    throw new Error(
      `productUpdate: ${updateErrors.map((e) => e.message).join('; ')}`,
    );
  }

  const metaData = await adminGQL(METAFIELDS_SET, {
    metafields: [
      {
        ownerId: product.id,
        namespace: 'custom',
        key: 'benefits',
        type: 'list.single_line_text_field',
        value: JSON.stringify(BENEFITS),
      },
      {
        ownerId: product.id,
        namespace: 'custom',
        key: 'pdp_details',
        type: 'multi_line_text_field',
        value: DETAILS_HTML,
      },
    ],
  });
  const metaErrors = metaData?.metafieldsSet?.userErrors ?? [];
  if (metaErrors.length) {
    throw new Error(
      `metafieldsSet: ${metaErrors.map((e) => e.message).join('; ')}`,
    );
  }

  const updated = updateData.productUpdate.product;
  console.log('\nUpdated successfully:');
  console.log('  seo.title:', updated?.seo?.title);
  console.log('  seo.description:', updated?.seo?.description);
  console.log('  custom.benefits:', BENEFITS.join(' | '));
  console.log('  descriptionHtml length:', DESCRIPTION_HTML.length, 'chars');
  console.log('  custom.pdp_details length:', DETAILS_HTML.length, 'chars');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
