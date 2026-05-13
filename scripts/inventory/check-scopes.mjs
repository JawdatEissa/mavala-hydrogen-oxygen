/**
 * Verifies client-credentials Admin access, granted scopes (write_inventory),
 * location list, and a smoke read on inventoryItem.
 *
 * Usage: node scripts/inventory/check-scopes.mjs
 *
 * Optional: SHOPIFY_PRIMARY_LOCATION_ID — if set, must be one of active locations
 *           SHOPIFY_SMOKE_INVENTORY_ITEM_ID — explicit InventoryItem GID for read smoke
 *           SHOPIFY_SMOKE_PRODUCTS_QUERY — e.g. "mavala" to pick first product from search
 */
import { adminGQL, getAdminApiVersion, requireCreds } from './lib/admin-client.mjs';

const REQUIRED = new Set(['write_inventory', 'read_products']);
const READ_INV = 'read_inventory';

const SCOPES_QUERY = `#graphql
  query AppScopes {
    currentAppInstallation {
      accessScopes { handle }
    }
  }
`;

const LOCATIONS_QUERY = `#graphql
  query ListLocations {
    locations(first: 20) {
      nodes { id }
    }
  }
`;

const FIRST_MAVALA_QUERY = `#graphql
  query MavalaSmoke($q: String) {
    products(first: 1, query: $q) {
      nodes {
        handle
        variants(first: 1) { nodes { id inventoryItem { id } } }
      }
    }
  }
`;

const ANY_PRODUCT_QUERY = `#graphql
  query AnyProduct {
    products(first: 1) {
      nodes {
        handle
        variants(first: 1) { nodes { id inventoryItem { id } } }
      }
    }
  }
`;

/**
 * @param {string} msg
 */
function fail(msg) {
  console.error(`FATAL: ${msg}`);
  process.exit(1);
}

async function main() {
  requireCreds(() => {});

  const v = await getAdminApiVersion();
  console.log(`Admin API version: ${v}`);

  const sc = await adminGQL(SCOPES_QUERY);
  if (sc.errors?.length) {
    fail(`Scopes query: ${JSON.stringify(sc.errors, null, 2)}`);
  }
  const handles = new Set(
    (sc.data?.currentAppInstallation?.accessScopes || []).map(
      (/** @type {{ handle: string }} */ a) => a.handle,
    ),
  );
  console.log('Granted access scopes:');
  for (const h of [...handles].sort()) console.log(`  - ${h}`);

  for (const r of REQUIRED) {
    if (!handles.has(r)) {
      fail(
        `Missing required scope: ${r} (reinstall / re-approve the app on the store)`,
      );
    }
  }
  if (!handles.has(READ_INV)) {
    console.warn(
      `Warning: ${READ_INV} not listed; inventory reads may fail until granted.\n`,
    );
  }
  console.log('Required scopes OK: write_inventory, read_products\n');

  const loc = await adminGQL(LOCATIONS_QUERY);
  if (loc.errors?.length) {
    fail(`Locations query: ${JSON.stringify(loc.errors, null, 2)}`);
  }
  const nodes = loc.data?.locations?.nodes || [];
  if (nodes.length === 0) {
    fail('No active locations found — cannot assign primary location.');
  }
  if (nodes.length > 1) {
    console.warn(
      'WARNING: Multiple active locations. Set SHOPIFY_PRIMARY_LOCATION_ID in .env.local to the one you will mutate. Candidates:',
    );
  } else {
    console.log('Single location:');
  }
  for (const n of nodes) {
    console.log(`  ${n.id}`);
  }
  const pinned = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim();
  if (pinned) {
    const found = nodes.some(
      (/** @type {{ id: string }} */ n) => n.id === pinned,
    );
    if (!found) {
      fail(
        `SHOPIFY_PRIMARY_LOCATION_ID=${pinned} is not in the active locations list above`,
      );
    }
    console.log(
      `\nSHOPIFY_PRIMARY_LOCATION_ID matches an active location: ${pinned}\n`,
    );
  } else if (nodes.length === 1) {
    console.log(
      `\nAdd to .env.local: SHOPIFY_PRIMARY_LOCATION_ID=${nodes[0].id} (the only active location)`,
    );
  } else {
    console.log(
      '\nSet SHOPIFY_PRIMARY_LOCATION_ID in .env.local to the location ID you will write inventory to.',
    );
  }

  // inventoryItem read smoke
  const overrideItem = process.env.SHOPIFY_SMOKE_INVENTORY_ITEM_ID?.trim();
  const searchQ = process.env.SHOPIFY_SMOKE_PRODUCTS_QUERY?.trim() ?? 'mavala';
  let first = null;
  if (overrideItem) {
    // skip
  } else {
    const prodMavala = await adminGQL(FIRST_MAVALA_QUERY, { q: searchQ });
    if (prodMavala.errors?.length) {
      fail(`Product search smoke: ${JSON.stringify(prodMavala.errors, null, 2)}`);
    }
    first = prodMavala.data?.products?.nodes?.[0] || null;
    if (!first) {
      const prodAny = await adminGQL(ANY_PRODUCT_QUERY);
      if (prodAny.errors?.length) {
        fail(`Products query: ${JSON.stringify(prodAny.errors, null, 2)}`);
      }
      first = prodAny.data?.products?.nodes?.[0] || null;
    }
  }
  const invId = overrideItem || first?.variants?.nodes?.[0]?.inventoryItem?.id;
  if (!invId) {
    fail(
      'Set SHOPIFY_SMOKE_INVENTORY_ITEM_ID or ensure at least one product with inventoryItem exists, or set SHOPIFY_SMOKE_PRODUCTS_QUERY',
    );
  }
  if (first) {
    console.log(`Smoking inventory for product: ${first.handle || '(n/a)'}`);
  }

  const itemQ = await adminGQL(
    `#graphql
    query ReadInvItem($id: ID!) {
      inventoryItem(id: $id) {
        id
        tracked
        variant { id product { id handle } }
      }
    }`,
    { id: invId },
  );
  if (itemQ.errors?.length) {
    const denied = itemQ.errors.some(
      (e) => e.extensions?.code === 'ACCESS_DENIED',
    );
    if (denied) {
      fail(
        `inventoryItem read ACCESS_DENIED: ${JSON.stringify(itemQ.errors, null, 2)}`,
      );
    }
    fail(`inventoryItem read: ${JSON.stringify(itemQ.errors, null, 2)}`);
  }
  const it = itemQ.data?.inventoryItem;
  if (!it?.id) {
    fail(
      `inventoryItem(${invId}) returned no data — check the id or permissions`,
    );
  }
  console.log(`inventoryItem read OK: ${it.id} (tracked: ${it.tracked})`);
  if (it.variant?.product?.handle) {
    console.log(`  linked product handle: ${it.variant.product.handle}`);
  }

  console.log(
    '\nNote: Admin API has no public dry run for inventorySetOnHandQuantities; scopes + read are the gate.\n',
  );
  console.log('Check complete. Ready for snapshot / apply steps.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
