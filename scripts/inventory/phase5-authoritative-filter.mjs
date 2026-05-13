/**
 * Read authoritative warehouse CSV, print confidence counts, write Phase 5 allowlists.
 *
 * Usage:
 *   node scripts/inventory/phase5-authoritative-filter.mjs
 *   node scripts/inventory/phase5-authoritative-filter.mjs --csv path/to/mavala_inventory_authoritative-*.csv
 *   node scripts/inventory/phase5-authoritative-filter.mjs --blocklist foo,bar
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadAuthoritativeForPhase5,
  loadAuthoritativeCsvFile,
  phase5AllowlistHandles,
  phase5PriceAllowlist,
  DEFAULT_PHASE5_BLOCKLIST,
  isPhase5BlockedForHandle,
} from './lib/authoritative-csv.mjs';
import { normalizeHandleForMatch } from './lib/match-handles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ACTIONS = join(__dirname, 'actions');

const args = process.argv.slice(2);
const csvArg = (() => {
  const i = args.indexOf('--csv');
  return i >= 0 && args[i + 1] ? args[i + 1] : null;
})();
const blockExtra = (() => {
  const i = args.indexOf('--blocklist');
  if (i < 0 || !args[i + 1]) return new Set();
  return new Set(
    args[i + 1]
      .split(/[,;]/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  );
})();

const bl = new Set([...DEFAULT_PHASE5_BLOCKLIST, ...blockExtra]);

const { rows, path: usedPath } = (() => {
  if (csvArg) {
    return loadAuthoritativeCsvFile(join(process.cwd(), csvArg));
  }
  return loadAuthoritativeForPhase5();
})();

function main() {
  const counts = { HIGH: 0, MEDIUM: 0, LOW: 0, NONE: 0, other: 0 };
  const reviewQueue = [];

  for (const row of rows) {
    let c = (row.match_confidence || '').trim().toUpperCase();
    if (!c) c = 'NONE';
    if (c === 'HIGH' || c === 'MEDIUM' || c === 'LOW' || c === 'NONE') {
      counts[c] = (counts[c] || 0) + 1;
    } else {
      counts.other = (counts.other || 0) + 1;
    }
    const h = (row.shopify_handle || '').trim();
    if (c !== 'HIGH' || isPhase5BlockedForHandle(h, bl)) {
      reviewQueue.push({
        shopify_handle: row.shopify_handle,
        match_confidence: isPhase5BlockedForHandle(h, bl) && c === 'HIGH' ? 'HIGH (blocklisted)' : row.match_confidence,
        in_stock: row.in_stock,
        title: row.title,
        notes: row.notes,
      });
    }
  }

  const { inventoryInStock, highHandlesForSnapshot } = phase5AllowlistHandles(rows, {
    blocklist: bl,
  });
  const { items: priceItems } = phase5PriceAllowlist(rows, bl);

  mkdirSync(ACTIONS, { recursive: true });
  const meta = {
    sourceCsv: usedPath,
    generatedAt: new Date().toISOString(),
    blocklist: [...bl],
  };

  writeFileSync(
    join(ACTIONS, 'phase5-inventory-allowed.json'),
    JSON.stringify(
      {
        ...meta,
        policy: 'shopify_handle values that are HIGH, not blocklisted, in_stock=true — the authorative "in PDF" set for build-actions --from-authoritative',
        count: inventoryInStock.length,
        shopify_handles: inventoryInStock,
        high_handles_for_snapshot: highHandlesForSnapshot,
      },
      null,
      2,
    ) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'phase5-price-allowed.json'),
    JSON.stringify(
      {
        ...meta,
        policy: 'HIGH + non-empty price_cad + not blocklisted',
        count: priceItems.length,
        items: priceItems,
      },
      null,
      2,
    ) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'phase5-merchant-review-queue.json'),
    JSON.stringify(
      {
        ...meta,
        policy: 'MEDIUM, LOW, NONE, and blocklisted — no automated Admin writes; resolve with merchant',
        count: reviewQueue.length,
        items: reviewQueue,
      },
      null,
      2,
    ) + '\n',
    'utf-8',
  );

  const uniqueNorm = new Set(
    inventoryInStock.map((h) => normalizeHandleForMatch(h)),
  ).size;

  console.log(`Source: ${usedPath}`);
  console.log(`Blocklist (${bl.size}): ${[...bl].join(', ')}`);
  console.log('Rows by match_confidence:', { ...counts });
  console.log(
    `Phase 5 inventory in-stock set: ${uniqueNorm} unique (norm) handles, ${inventoryInStock.length} rows`,
  );
  console.log(`Phase 5 price batch (HIGH + price_cad): ${priceItems.length}`);
  console.log(`Wrote ${ACTIONS}/(phase5-inventory-allowed|phase5-price-allowed|phase5-merchant-review-queue).json`);
}

main();
