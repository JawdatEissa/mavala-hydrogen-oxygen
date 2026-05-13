/**
 * inventorySetOnHandQuantities in batches (≤250) with idempotency key.
 *
 * Usage:
 *   node scripts/inventory/apply-actions.mjs
 *   node scripts/inventory/apply-actions.mjs --execute
 *   node scripts/inventory/apply-actions.mjs --execute --include-restock
 *   node scripts/inventory/apply-actions.mjs --execute --restock-only   (only to-mark-in-stock; does not re-apply to-mark-oos)
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { adminGQL, requireCreds } from './lib/admin-client.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ACTIONS = join(__dirname, 'actions');
const RUNS = join(__dirname, 'runs');

const args = process.argv.slice(2);
const EXECUTE = args.includes('--execute');
const DRY = !EXECUTE;
const RESTOCK_ONLY = args.includes('--restock-only');
const RESTOCK = args.includes('--include-restock') || RESTOCK_ONLY;
const DELAY_MS = (() => {
  const i = args.indexOf('--delay');
  if (i >= 0 && args[i + 1]) return Math.max(0, parseInt(args[i + 1], 10) || 500);
  return 500;
})();

const MUT = `#graphql
  mutation SetOnHandPlain($input: InventorySetOnHandQuantitiesInput!) {
    inventorySetOnHandQuantities(input: $input) {
      userErrors { field message code }
      inventoryAdjustmentGroup {
        reason
        referenceDocumentUri
        changes { name delta }
      }
    }
  }
`;

/**
 * @param {number} ms
 */
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * @param {any} json
 */
function isThrottled(json) {
  return (
    json.errors?.some(
      (e) =>
        e.message?.includes('Throttled') ||
        e.extensions?.code === 'THROTTLED',
    ) || false
  );
}

async function main() {
  const loc = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim();
  if (EXECUTE) {
    requireCreds(() => {});
    if (!loc) {
      console.error('Set SHOPIFY_PRIMARY_LOCATION_ID in .env.local');
      process.exit(1);
    }
  }

  const oos = JSON.parse(
    readFileSync(join(ACTIONS, 'to-mark-oos.json'), 'utf-8'),
  );
  const rest = RESTOCK
    ? JSON.parse(
        readFileSync(join(ACTIONS, 'to-mark-in-stock.json'), 'utf-8'),
      )
    : { items: [] };

  const oosPicked = RESTOCK_ONLY ? [] : oos.items;
  const restPicked = RESTOCK
    ? rest.items.map(
        (/** @type {any} */ r) => ({
          ...r,
          setQuantity: r.setQuantity ?? 5,
        }),
      )
    : [];

  const items = [...oosPicked, ...restPicked].filter((it) => it.inventoryItemId);
  if (items.length < oosPicked.length + restPicked.length) {
    console.warn('Skipped rows missing inventoryItemId');
  }

  if (!items.length) {
    if (RESTOCK_ONLY) {
      console.log('No items in to-mark-in-stock.json (restock-only). Re-run inventory:actions after a fresh snapshot.');
    } else {
      console.log('No items in to-mark-oos' + (RESTOCK ? ' or to-mark-in-stock' : '') + '.');
    }
    return;
  }

  const day = new Date().toISOString().slice(0, 10);
  const ref = `mavala://inventory-sync/${day}`;

  const effLoc = loc || 'SET_SHOPIFY_PRIMARY_LOCATION_ID_IN_ENV';
  const setQuantities = items.map(
    (/** @type {any} */ it) => ({
      inventoryItemId: it.inventoryItemId,
      locationId: effLoc,
      quantity: it.setQuantity,
    }),
  );

  const batches = [];
  const size = 250;
  for (let i = 0; i < setQuantities.length; i += size) {
    batches.push(setQuantities.slice(i, i + size));
  }

  mkdirSync(RUNS, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const plannedPath = join(RUNS, `${ts}-planned.json`);
  const planned = {
    dryRun: DRY,
    includeRestock: RESTOCK,
    restockOnly: RESTOCK_ONLY,
    referenceDocumentUri: ref,
    reason: 'correction',
    batchCount: batches.length,
    batches: batches.map((b, i) => ({ index: i, setQuantities: b })),
  };
  writeFileSync(plannedPath, JSON.stringify(planned, null, 2) + '\n', 'utf-8');
  console.log(`Wrote plan: ${plannedPath}`);

  if (DRY) {
    console.log('Dry run: no API mutations sent. Re-run with --execute to write inventory.');
    return;
  }

  const results = [];
  let attempt = 0;
  for (let bi = 0; bi < batches.length; bi++) {
    const b = batches[bi].map((x) => ({
      inventoryItemId: x.inventoryItemId,
      locationId: loc,
      quantity: x.quantity,
    }));
    const input = {
      reason: 'correction',
      referenceDocumentUri: ref,
      setQuantities: b,
    };
    for (;;) {
      const json = await adminGQL(MUT, { input });
      if (isThrottled(json) && attempt < 6) {
        const wait = Math.min(120000, 2000 * 2 ** attempt);
        console.warn(`Throttled, waiting ${wait}ms…`);
        await sleep(wait);
        attempt += 1;
        continue;
      }
      attempt = 0;
      results.push({ batchIndex: bi, response: json });
      const uerr = json.data?.inventorySetOnHandQuantities?.userErrors;
      if (uerr?.length) {
        const errPath = join(RUNS, `${ts}-result.json`);
        writeFileSync(
          errPath,
          JSON.stringify({ results, lastError: uerr }, null, 2) + '\n',
          'utf-8',
        );
        console.error('userErrors — stopped:', JSON.stringify(uerr, null, 2));
        process.exit(1);
      }
      if (json.errors?.length) {
        const errPath = join(RUNS, `${ts}-result.json`);
        writeFileSync(
          errPath,
          JSON.stringify({ results, lastError: json.errors }, null, 2) + '\n',
          'utf-8',
        );
        console.error('GraphQL errors — stopped:', JSON.stringify(json.errors, null, 2));
        process.exit(1);
      }
      break;
    }
    await sleep(DELAY_MS);
  }

  const okPath = join(RUNS, `${ts}-result.json`);
  writeFileSync(
    okPath,
    JSON.stringify({ ok: true, results }, null, 2) + '\n',
    'utf-8',
  );
  console.log(`Done. Log: ${okPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
