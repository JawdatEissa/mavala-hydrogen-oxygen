/**
 * One-shot: add Flavour variants to tinted-lip-balm in Shopify.
 *
 * Usage:
 *   node scripts/setup-tinted-lip-balm-variants.mjs
 *   node scripts/setup-tinted-lip-balm-variants.mjs --dry-run
 */
import { adminGQL, requireCreds } from './inventory/lib/admin-client.mjs';

const DRY_RUN = process.argv.includes('--dry-run');
const HANDLE = 'tinted-lip-balm';
const PRICE = '19.99';

/** @type {Array<{name: string; qty: number}>} */
const FLAVOURS = [
  { name: 'Vanilla', qty: 15 },
  { name: 'Peach', qty: 0 },
  { name: 'Candy', qty: 1 },
  { name: 'Berry', qty: 10 },
  { name: 'Cherry', qty: 0 },
  { name: 'Chocolate', qty: 0 },
];

const PRODUCT_SET = `#graphql
  mutation productSet($input: ProductSetInput!, $identifier: ProductSetIdentifiers) {
    productSet(synchronous: true, input: $input, identifier: $identifier) {
      product {
        id
        handle
        options { name values }
        variants(first: 20) {
          nodes {
            id
            title
            price
            inventoryQuantity
            selectedOptions { name value }
          }
        }
      }
      userErrors { field message }
    }
  }
`;

const LOCATIONS_QUERY = `#graphql
  query locations {
    locations(first: 1) {
      nodes { id name }
    }
  }
`;

const PRODUCT_BY_HANDLE = `#graphql
  query productByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
    }
  }
`;

async function main() {
  requireCreds(() => {});

  const productRes = await adminGQL(PRODUCT_BY_HANDLE, { handle: HANDLE });
  const productId = productRes?.data?.productByHandle?.id;
  if (!productId) {
    throw new Error(`Product not found: ${HANDLE}`);
  }
  console.log(`Product: ${productRes.data.productByHandle.title} (${productId})`);

  const locRes = await adminGQL(LOCATIONS_QUERY);
  const locationId = locRes?.data?.locations?.nodes?.[0]?.id;
  if (!locationId) {
    throw new Error('No Shopify location found');
  }
  console.log(`Location: ${locRes.data.locations.nodes[0].name}`);

  const input = {
    productOptions: [
      {
        name: 'Flavour',
        values: FLAVOURS.map((f) => ({ name: f.name })),
      },
    ],
    variants: FLAVOURS.map((f) => ({
      optionValues: [{ optionName: 'Flavour', name: f.name }],
      price: PRICE,
      inventoryItem: { tracked: true },
      inventoryQuantities: [
        {
          locationId,
          name: 'available',
          quantity: f.qty,
        },
      ],
    })),
  };

  if (DRY_RUN) {
    console.log('Dry run — would send productSet:', JSON.stringify(input, null, 2));
    return;
  }

  const result = await adminGQL(PRODUCT_SET, {
    identifier: { id: productId },
    input,
  });

  const payload = result?.data?.productSet;
  const errors = payload?.userErrors ?? [];
  if (errors.length) {
    console.error('productSet userErrors:', errors);
    process.exit(1);
  }

  const product = payload?.product;
  console.log(`Updated ${product?.handle} (${product?.id})`);
  for (const v of product?.variants?.nodes ?? []) {
    const opts = v.selectedOptions?.map((o) => o.value).join(', ') ?? v.title;
    console.log(`  - ${opts}: $${v.price} qty=${v.inventoryQuantity}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
