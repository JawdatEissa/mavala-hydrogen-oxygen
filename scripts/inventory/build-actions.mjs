/**
 * Read in-stock.json + latest (or --snapshot path) and emit four action JSON files.
 * Or: --from-authoritative <path.csv> to use the Phase 5 reconciled warehouse file (gated to HIGH, blocklist).
 *
 * Usage:
 *   node scripts/inventory/build-actions.mjs
 *   node scripts/inventory/build-actions.mjs --snapshot scripts/inventory/snapshot-2026-04-26.json
 *   node scripts/inventory/build-actions.mjs --from-authoritative scripts/inventory/exports/mavala_inventory_authoritative-2026-04-26.csv
 *   node scripts/inventory/build-actions.mjs --from-authoritative <path> --blocklist a,b
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeHandleForMatch } from './lib/match-handles.mjs';
import {
  loadAuthoritativeCsvFile,
  isPhase5BlockedForHandle,
  DEFAULT_PHASE5_BLOCKLIST,
  findLatestAuthoritativeExport,
} from './lib/authoritative-csv.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ACTIONS = join(__dirname, 'actions');
const IN_STOCK = join(__dirname, 'in-stock.json');

const args = process.argv.slice(2);
const snIdx = args.indexOf('--snapshot');
const snapshotPath =
  snIdx >= 0 && args[snIdx + 1] ? join(process.cwd(), args[snIdx + 1]) : null;
const fromAuthIdx = args.indexOf('--from-authoritative');
const hasFromAuthoritative = fromAuthIdx >= 0;
const nextAfterAuth = hasFromAuthoritative ? args[fromAuthIdx + 1] : null;
const fromAuthoritative = hasFromAuthoritative
  ? (nextAfterAuth && !String(nextAfterAuth).startsWith('--')
      ? join(process.cwd(), nextAfterAuth)
      : findLatestAuthoritativeExport())
  : null;
const blockIdx = args.indexOf('--blocklist');
const blockExtra =
  blockIdx >= 0 && args[blockIdx + 1]
    ? new Set(
        args[blockIdx + 1]
          .split(/[,;]/)
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean),
      )
    : new Set();

const mergedBlocklist = new Set([...DEFAULT_PHASE5_BLOCKLIST, ...blockExtra]);

/**
 * @param {string} path
 * @returns {any}
 */
function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf-8'));
}

/**
 * @returns {string}
 */
function findLatestSnapshot() {
  if (snapshotPath) return snapshotPath;
  const files = readdirSync(__dirname).filter((f) => /^snapshot-\d{4}-\d{2}-\d{2}\.json$/.test(f));
  if (!files.length) {
    throw new Error('No snapshot-*.json in scripts/inventory. Run fetch-shopify-snapshot.mjs first.');
  }
  files.sort();
  return join(__dirname, files[files.length - 1]);
}

/**
 * @param {any} v
 */
function variantQty(v) {
  if (typeof v.availableAtPrimaryLocation === 'number') {
    return v.availableAtPrimaryLocation;
  }
  if (typeof v.inventoryQuantity === 'number') return v.inventoryQuantity;
  return 0;
}

/**
 * @param {string} v
 * @returns {boolean}
 */
function rowBoolInStock(v) {
  if (!v) return false;
  const t = String(v).trim().toLowerCase();
  return t === 'true' || t === '1' || t === 'yes';
}

/**
 * @param {Record<string, string>[]} rows
 * @returns {Map<string, Record<string, string>>}
 */
function byNormFromRows(rows) {
  const m = new Map();
  for (const row of rows) {
    const h = (row.shopify_handle || '').trim();
    if (!h) continue;
    m.set(normalizeHandleForMatch(h), row);
  }
  return m;
}

function runAuthoritative() {
  if (!fromAuthoritative) {
    throw new Error(
      'No authoritative CSV. Pass --from-authoritative <path> or add mavala_inventory_authoritative-*.csv to scripts/inventory/exports',
    );
  }
  if (!existsSync(fromAuthoritative)) {
    throw new Error(`--from-authoritative file not found: ${fromAuthoritative}`);
  }
  const { path: authPath, rows: authRows } = loadAuthoritativeCsvFile(fromAuthoritative);
  const rowByNorm = byNormFromRows(authRows);
  const snapFile = findLatestSnapshot();
  const snap = readJson(snapFile);
  const products = snap.products || [];
  const primaryLocationId = snap.primaryLocationId;
  const seen = new Set(products.map((x) => normalizeHandleForMatch(x.handle)));

  const inPdf = new Set();
  for (const row of authRows) {
    const h = (row.shopify_handle || '').trim();
    if (!h) continue;
    const c = (row.match_confidence || '').trim().toUpperCase();
    if (c !== 'HIGH' || isPhase5BlockedForHandle(h, mergedBlocklist)) continue;
    if (rowBoolInStock(row.in_stock)) {
      inPdf.add(normalizeHandleForMatch(h));
    }
  }

  const toMarkOos = [];
  const toMarkInStock = [];
  let skippedUnmanaged = 0;

  for (const p of products) {
    const nh = normalizeHandleForMatch(p.handle);
    const row = rowByNorm.get(nh);
    if (!row) {
      /** No catalog row: do not change inventory. */
      skippedUnmanaged += 1;
      continue;
    }
    const conf = (row.match_confidence || '').trim().toUpperCase();
    if (conf !== 'HIGH') {
      skippedUnmanaged += 1;
      continue;
    }
    if (isPhase5BlockedForHandle(p.handle, mergedBlocklist)) {
      skippedUnmanaged += 1;
      continue;
    }

    const inCatalogInStock = inPdf.has(nh);
    if (!inCatalogInStock) {
      for (const v of p.variants || []) {
        const q = variantQty(v);
        if (q > 0) {
          toMarkOos.push({
            productHandle: p.handle,
            productId: p.id,
            variantId: v.id,
            inventoryItemId: v.inventoryItemId,
            currentQuantity: q,
            setQuantity: 0,
            note: 'Authoritative: HIGH, in_stock=false; zero at primary',
          });
        }
      }
      continue;
    }
    for (const v of p.variants || []) {
      const q = variantQty(v);
      if (q === 0) {
        toMarkInStock.push({
          productHandle: p.handle,
          productId: p.id,
          variantId: v.id,
          inventoryItemId: v.inventoryItemId,
          currentQuantity: q,
          setQuantity: 5,
          note: 'Authoritative: HIGH, in_stock=true; restock only with merchant flag in apply-actions',
        });
      }
    }
  }

  const unresolvedPdf = [];
  for (const h of inPdf) {
    if (seen.has(h)) continue;
    const orig = authRows.find((r) => normalizeHandleForMatch(r.shopify_handle || '') === h);
    unresolvedPdf.push({ expected_handle: orig?.shopify_handle || h, reason: 'HIGH in stock in CSV but not in Admin snapshot' });
  }

  const meta = {
    mode: 'authoritative-csv',
    generatedAt: new Date().toISOString(),
    sourceCsv: authPath,
    snapshot: snapFile,
    primaryLocationId,
    blocklist: [...mergedBlocklist],
    skippedShopifyProductsNoManage: skippedUnmanaged,
    policy: {
      oos: 'Authoritative: HIGH, not blocklisted, in_stock=false, had qty → set 0',
      restock: 'to-mark-in-stock when HIGH+in stock but 0 at primary; default apply still OOS only',
      noRowOrNonHigh: 'Products not in CSV or not HIGH or blocklisted are left unchanged in this run',
      unresolvedShopify: 'Intentionally empty; see legacy mode for "on Shopify, not in PDF" rows',
    },
  };

  writeFileSync(
    join(ACTIONS, 'to-mark-oos.json'),
    JSON.stringify({ ...meta, items: toMarkOos }, null, 2) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'to-mark-in-stock.json'),
    JSON.stringify({ ...meta, items: toMarkInStock }, null, 2) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'unresolved-pdf.json'),
    JSON.stringify({ ...meta, items: unresolvedPdf }, null, 2) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'unresolved-shopify.json'),
    JSON.stringify(
      { ...meta, items: [] },
      null,
      2,
    ) + '\n',
    'utf-8',
  );

  console.log(
    `Wrote (authoritative) ${ACTIONS}/(to-mark-oos|to-mark-in-stock|unresolved-*.json) — oos: ${toMarkOos.length}, restock: ${toMarkInStock.length}, unres PDF: ${unresolvedPdf.length}, unres shopify: (n/a) 0, csv: ${authPath}, skipped: ${skippedUnmanaged}`,
  );
}

function runLegacy() {
  mkdirSync(ACTIONS, { recursive: true });
  const inStock = readJson(IN_STOCK);
  const snapFile = findLatestSnapshot();
  const snap = readJson(snapFile);
  const products = snap.products || [];
  const primaryLocationId = snap.primaryLocationId;

  const pdf = new Set(
    inStock.map(
      (/** @type {{ expected_handle: string }} */ r) =>
        normalizeHandleForMatch(r.expected_handle),
    ),
  );

  const toMarkOos = [];
  const toMarkInStock = [];
  const unresolvedShopify = [];

  for (const p of products) {
    const nh = normalizeHandleForMatch(p.handle);
    const inPdfV = pdf.has(nh);
    if (!inPdfV) {
      const row = { handle: p.handle, id: p.id, reason: 'On Shopify, not in PDF in-stock list' };
      for (const v of p.variants || []) {
        const q = variantQty(v);
        if (q > 0) {
          toMarkOos.push({
            productHandle: p.handle,
            productId: p.id,
            variantId: v.id,
            inventoryItemId: v.inventoryItemId,
            currentQuantity: q,
            setQuantity: 0,
            note: 'Zero at primary—product not in PDF',
          });
        }
      }
      unresolvedShopify.push({ ...row, variantCount: (p.variants || []).length });
      continue;
    }
    for (const v of p.variants || []) {
      const q = variantQty(v);
      if (q === 0) {
        toMarkInStock.push({
          productHandle: p.handle,
          productId: p.id,
          variantId: v.id,
          inventoryItemId: v.inventoryItemId,
          currentQuantity: q,
          setQuantity: 5,
          note: 'In PDF but 0 at primary; restock only if merchant approves (-- in apply-actions)',
        });
      }
    }
  }

  const seen = new Set(products.map((x) => normalizeHandleForMatch(x.handle)));
  const unresolvedPdf = inStock.filter(
    (r) => !seen.has(normalizeHandleForMatch(r.expected_handle)),
  );

  const meta = {
    mode: 'in-stock-json',
    generatedAt: new Date().toISOString(),
    snapshot: snapFile,
    primaryLocationId,
    policy: {
      oos: 'Planned: set quantity 0 for to-mark-oos (not in PDF, had stock).',
      restock:
        'to-mark-in-stock is informational; apply-actions defaults to OOS only unless --include-restock.',
    },
  };

  writeFileSync(
    join(ACTIONS, 'to-mark-oos.json'),
    JSON.stringify({ ...meta, items: toMarkOos }, null, 2) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'to-mark-in-stock.json'),
    JSON.stringify({ ...meta, items: toMarkInStock }, null, 2) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'unresolved-pdf.json'),
    JSON.stringify({ ...meta, items: unresolvedPdf }, null, 2) + '\n',
    'utf-8',
  );
  writeFileSync(
    join(ACTIONS, 'unresolved-shopify.json'),
    JSON.stringify({ ...meta, items: unresolvedShopify }, null, 2) + '\n',
    'utf-8',
  );

  console.log(
    `Wrote ${ACTIONS}/(to-mark-oos|to-mark-in-stock|unresolved-*.json) — oos: ${toMarkOos.length}, restock: ${toMarkInStock.length}, unres PDF: ${unresolvedPdf.length}, unres shopify: ${unresolvedShopify.length}`,
  );
}

function main() {
  if (hasFromAuthoritative) {
    runAuthoritative();
  } else {
    runLegacy();
  }
}

main();
