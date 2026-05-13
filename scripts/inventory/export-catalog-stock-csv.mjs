/**
 * Export all rows from app/data/all_products_new.json to CSV (slug, title, stock status).
 *
 * For **customer-visible** live availability (what the storefront shows), use instead:
 *   npm run inventory:export-csv:live
 * (`export-live-storefront-stock-csv.mjs` — Storefront `Product.availableForSale`).
 *
 * By default, if `scripts/inventory/snapshot-YYYY-MM-DD.json` exists (from
 * `npm run inventory:snapshot`), **site_status** is derived from Admin inventory
 * (same rules as `sync-json-flag.mjs`). That snapshot only indexes `query:"mavala"`
 * plus handles from in-stock.json / authoritative CSV — many catalog slugs will be
 * **Not in snapshot**. Prefer **inventory:export-csv:live** for a full catalog view.
 *
 * Otherwise use **out_of_stock** on each JSON row (often mostly empty / Unknown).
 *
 * Usage:
 *   node scripts/inventory/export-catalog-stock-csv.mjs
 *   node scripts/inventory/export-catalog-stock-csv.mjs --out path/to/file.csv
 *   node scripts/inventory/export-catalog-stock-csv.mjs --json-only
 *   node scripts/inventory/export-catalog-stock-csv.mjs --snapshot path/to/snapshot.json
 */
import {readFileSync, writeFileSync, mkdirSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {normalizeHandleForMatch} from './lib/match-handles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
const CATALOG = join(ROOT, 'app', 'data', 'all_products_new.json');

const args = process.argv.slice(2);
const oi = args.indexOf('--out');
const outPath =
  oi >= 0 && args[oi + 1]
    ? join(process.cwd(), args[oi + 1])
    : join(
        __dirname,
        'exports',
        `inventory-catalog-status-${new Date().toISOString().slice(0, 10)}.csv`,
      );
const jsonOnly = args.includes('--json-only');
const si = args.indexOf('--snapshot');
const snapshotArg =
  si >= 0 && args[si + 1] ? join(process.cwd(), args[si + 1]) : null;

/**
 * @param {string | null} explicit
 * @returns {string | null} path or null
 */
function findSnapshotPath(explicit) {
  if (explicit) return explicit;
  const d = __dirname;
  const files = readdirSync(d).filter((f) =>
    /^snapshot-\d{4}-\d{2}-\d{2}\.json$/.test(f),
  );
  if (!files.length) return null;
  files.sort();
  return join(d, files[files.length - 1]);
}

/**
 * When a product does not track inventory, treat as available (see sync-json-flag.mjs).
 *
 * @param {any} p
 * @returns {boolean}
 */
function isAvailable(p) {
  if (p && p.tracksInventory === false) {
    return true;
  }
  for (const v of p.variants || []) {
    if (
      typeof v.availableAtPrimaryLocation === 'number' &&
      v.availableAtPrimaryLocation > 0
    ) {
      return true;
    }
    if (typeof v.inventoryQuantity === 'number' && v.inventoryQuantity > 0) {
      return true;
    }
  }
  return false;
}

/**
 * @param {string} s
 */
function csvCell(s) {
  const t = String(s ?? '');
  if (/[",\n\r]/.test(t)) return `"${t.replace(/"/g, '""')}"`;
  return t;
}

function main() {
  const raw = readFileSync(CATALOG, 'utf-8');
  const arr = JSON.parse(raw);
  if (!Array.isArray(arr)) {
    throw new Error('Expected array in all_products_new.json');
  }

  const snapPath = jsonOnly ? null : findSnapshotPath(snapshotArg);
  /** @type {Map<string, any> | null} */
  let byHandle = null;
  /** @type {string} */
  let dataSource = 'catalog_json';
  /** @type {string} */
  let snapshotMeta = '';

  if (snapPath) {
    const snap = JSON.parse(readFileSync(snapPath, 'utf-8'));
    byHandle = new Map();
    for (const p of snap.products || []) {
      byHandle.set(normalizeHandleForMatch(p.handle), p);
    }
    const rel = snapPath.replace(/\\/g, '/').split('/').pop() || snapPath;
    const cap = snap.capturedAt ? String(snap.capturedAt) : '';
    dataSource = `shopify_admin:${rel}`;
    snapshotMeta = cap;
  } else if (!jsonOnly) {
    console.warn(
      'No snapshot-*.json in scripts/inventory; using catalog out_of_stock fields only. ' +
        'For live stock, run: npm run inventory:snapshot (then re-run this export), ' +
        'or pass: --snapshot path/to/snapshot.json',
    );
  }

  const header = [
    'index',
    'shopify_handle',
    'title',
    'primary_category',
    'categories',
    'out_of_stock_json',
    'site_status',
    'in_shopify_snapshot',
    'data_source',
  ];

  const lines = [header.join(',')];
  let inStock = 0;
  let outOfStock = 0;
  let notInSnapshot = 0;
  let unknown = 0;
  let i = 0;

  for (const row of arr) {
    i += 1;
    const slug = String(row.slug ?? '').trim();
    const title = String(row.title ?? '').trim();
    const cats = Array.isArray(row.categories) ? row.categories : [];
    const primary = cats[0] != null ? String(cats[0]) : '';
    const catsJoined = cats.map((c) => String(c)).join(' | ');
    const oos =
      row.out_of_stock === true
        ? 'true'
        : row.out_of_stock === false
          ? 'false'
          : '';

    let status;
    let inSnap = '';
    let rowDataSource = dataSource;

    if (byHandle && slug) {
      const p = byHandle.get(normalizeHandleForMatch(slug));
      if (p) {
        inSnap = 'true';
        status = isAvailable(p) ? 'In stock' : 'Out of stock';
        if (isAvailable(p)) inStock += 1;
        else outOfStock += 1;
      } else {
        inSnap = 'false';
        status = 'Not in snapshot';
        notInSnapshot += 1;
        rowDataSource = dataSource;
      }
    } else {
      rowDataSource = 'catalog_json';
      status =
        row.out_of_stock === true
          ? 'Out of stock'
          : row.out_of_stock === false
            ? 'In stock'
            : 'Unknown';
      inSnap = '';
      if (row.out_of_stock === true) outOfStock += 1;
      else if (row.out_of_stock === false) inStock += 1;
      else unknown += 1;
    }

    lines.push(
      [
        i,
        csvCell(slug),
        csvCell(title),
        csvCell(primary),
        csvCell(catsJoined),
        oos,
        csvCell(status),
        inSnap,
        csvCell(rowDataSource),
      ].join(','),
    );
  }

  const summaryHeader = 'section,metric,value';
  lines.push('');
  lines.push(summaryHeader);
  lines.push(
    [
      'totals',
      'total_products',
      i,
    ].join(','),
  );
  if (byHandle) {
    lines.push(['totals', csvCell('in_stock_count'), inStock].join(','));
    lines.push(['totals', csvCell('out_of_stock_count'), outOfStock].join(','));
    lines.push(
      ['totals', csvCell('not_in_snapshot_count'), notInSnapshot].join(','),
    );
    if (snapshotMeta) {
      lines.push(
        [
          'meta',
          'snapshot_captured_at',
          csvCell(snapshotMeta),
        ].join(','),
      );
    }
  } else {
    lines.push(['totals', csvCell('in_stock_count'), inStock].join(','));
    lines.push(['totals', csvCell('out_of_stock_count'), outOfStock].join(','));
    lines.push(['totals', csvCell('unknown_count'), unknown].join(','));
  }

  mkdirSync(dirname(outPath), {recursive: true});
  writeFileSync(outPath, lines.join('\n') + '\n', 'utf-8');
  const total = i;
  if (byHandle) {
    console.log(
      `Wrote ${total} product rows to ${outPath} (in stock: ${inStock}, out of stock: ${outOfStock}, not in snapshot: ${notInSnapshot}) — ${dataSource}`,
    );
  } else {
    console.log(
      `Wrote ${total} product rows to ${outPath} (in stock: ${inStock}, out of stock: ${outOfStock}, unknown: ${unknown})`,
    );
  }
}

main();
