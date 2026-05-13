/**
 * One-shot: enable inventory tracking for the Free Gift product and set
 * a high on-hand quantity at the primary location (default 1000).
 *
 * Uses the same .env.local as other inventory scripts.
 *
 *   node scripts/inventory/enable-free-gift-inventory.mjs
 *   node scripts/inventory/enable-free-gift-inventory.mjs --dry-run
 *   FREE_GIFT_QTY=2000 node scripts/inventory/enable-free-gift-inventory.mjs
 *
 * Override handle if yours differs:
 *   FREE_GIFT_HANDLE=my-handle node scripts/inventory/enable-free-gift-inventory.mjs
 */

import {adminGQL} from './lib/admin-client.mjs';

const PRODUCT_GID = 'gid://shopify/Product/10358003269931';
const DEFAULT_HANDLE =
  process.env.FREE_GIFT_HANDLE?.trim() || 'free-gift';
const QTY = Math.max(
  0,
  parseInt(process.env.FREE_GIFT_QTY ?? '1000', 10) || 1000,
);
const dryRun = process.argv.includes('--dry-run');

const QUERY_BY_ID = `#graphql
  query FreeGiftProduct($id: ID!) {
    product(id: $id) {
      id
      handle
      title
      variants(first: 5) {
        nodes {
          id
          title
          inventoryItem { id tracked }
        }
      }
    }
  }
`;

const QUERY_BY_HANDLE = `#graphql
  query FreeGiftByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
      variants(first: 5) {
        nodes {
          id
          title
          inventoryItem { id tracked }
        }
      }
    }
  }
`;

const ENABLE_TRACKING = `#graphql
  mutation EnableTracking($id: ID!) {
    inventoryItemUpdate(id: $id, input: { tracked: true }) {
      inventoryItem { id tracked }
      userErrors { field message }
    }
  }
`;

const SET_QTY = `#graphql
  mutation SetInventory($input: InventorySetQuantitiesInput!) {
    inventorySetQuantities(input: $input) {
      inventoryAdjustmentGroup { id }
      userErrors { field message code }
    }
  }
`;

const GET_LOCATION = `#graphql
  query Loc {
    locations(first: 1) {
      nodes { id name }
    }
  }
`;

async function main() {
  console.log('Free Gift — enable tracking + set quantity');
  console.log(`  Target qty: ${QTY}${dryRun ? ' [dry-run]' : ''}\n`);

  let data = (await adminGQL(QUERY_BY_ID, {id: PRODUCT_GID}))?.data;
  let product = data?.product;

  if (!product) {
    console.log(`  product(id) not found — trying handle "${DEFAULT_HANDLE}"…`);
    data = (await adminGQL(QUERY_BY_HANDLE, {handle: DEFAULT_HANDLE}))?.data;
    product = data?.productByHandle;
  }

  if (!product) {
    console.error(
      '✗ Free Gift product not found. Set FREE_GIFT_HANDLE in env or fix PRODUCT_GID in this script.',
    );
    process.exit(1);
  }

  const variant = product.variants?.nodes?.[0];
  const invId = variant?.inventoryItem?.id;
  if (!invId) {
    console.error('✗ No inventory item on first variant.');
    process.exit(1);
  }

  console.log(`  Product: ${product.title} (${product.handle})`);
  console.log(`  Variant: ${variant.title}`);
  console.log(`  Inventory item: ${invId}`);
  console.log(`  Tracked (before): ${variant.inventoryItem?.tracked}`);

  let locId = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim();
  if (!locId) {
    const locData = (await adminGQL(GET_LOCATION))?.data;
    locId = locData?.locations?.nodes?.[0]?.id;
    if (!locId) {
      console.error('✗ Set SHOPIFY_PRIMARY_LOCATION_ID or ensure a location exists.');
      process.exit(1);
    }
    console.log(`  Location: ${locData.locations.nodes[0].name} (${locId})`);
  }

  if (dryRun) {
    console.log('\n  [dry-run] Would enable tracking (if needed) and set qty →', QTY);
    return;
  }

  if (variant.inventoryItem?.tracked === false) {
    const t = (await adminGQL(ENABLE_TRACKING, {id: invId}))?.data;
    const errs = t?.inventoryItemUpdate?.userErrors ?? [];
    if (errs.length) {
      console.error('✗ inventoryItemUpdate:', errs);
      process.exit(1);
    }
    console.log('  ✓ Inventory tracking enabled');
  } else {
    console.log('  (already tracked)');
  }

  const setRes = (await adminGQL(SET_QTY, {
    input: {
      reason: 'correction',
      name: 'available',
      ignoreCompareQuantity: true,
      quantities: [
        {
          inventoryItemId: invId,
          locationId: locId,
          quantity: QTY,
        },
      ],
    },
  }))?.data;

  const setErrs = setRes?.inventorySetQuantities?.userErrors ?? [];
  if (setErrs.length) {
    console.error('✗ inventorySetQuantities:', setErrs);
    process.exit(1);
  }

  console.log(`  ✓ Available quantity set → ${QTY}`);
  console.log('\nDone. Refresh Products in Shopify Admin to see inventory.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
