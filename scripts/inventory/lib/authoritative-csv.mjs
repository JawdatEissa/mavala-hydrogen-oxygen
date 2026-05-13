/**
 * Parse `mavala_inventory_authoritative*.csv` (reconciled warehouse + app catalog).
 * @see INVENTORY-SYNC-CONTEXT.md — Phase 5 authoritative export.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeHandleForMatch } from './match-handles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Handles excluded from automated Admin writes (identity / mapping risk). */
export const DEFAULT_PHASE5_BLOCKLIST = new Set(['mava-clear', 'hydra-base-coat']);

/**
 * @param {string} line
 * @returns {string[]}
 */
function parseOneCsvLine(line) {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuotes) {
      if (c === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cur += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
}

/**
 * @param {string} text
 * @returns {Generator<string>}
 */
function* iteratePhysicalLines(text) {
  const n = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  let s = 0;
  let i = 0;
  let inQuotes = false;
  while (i < n.length) {
    const c = n[i];
    if (c === '"') {
      if (inQuotes && n[i + 1] === '"') {
        i += 2;
        continue;
      }
      inQuotes = !inQuotes;
    } else if (c === '\n' && !inQuotes) {
      yield n.slice(s, i);
      s = i + 1;
    }
    i++;
  }
  if (s < n.length) yield n.slice(s);
}

/**
 * @param {string} text
 * @returns {{ headers: string[], rows: Record<string, string>[] }}
 */
export function parseAuthoritativeCsv(text) {
  const phys = [];
  for (const line of iteratePhysicalLines(text.trimEnd() + (text.endsWith('\n') ? '' : '\n'))) {
    const t = line.trim();
    if (t) phys.push(t);
  }
  if (phys.length === 0) return { headers: [], rows: [] };
  const headers = parseOneCsvLine(phys[0]);
  const rows = [];
  for (let r = 1; r < phys.length; r++) {
    const cells = parseOneCsvLine(phys[r]);
    const row = {};
    for (let j = 0; j < headers.length; j++) {
      row[headers[j]] = (cells[j] ?? '').trim();
    }
    rows.push(row);
  }
  return { headers, rows };
}

/**
 * @param {string} path
 */
export function loadAuthoritativeCsvFile(path) {
  const text = readFileSync(path, 'utf-8');
  return { path, ...parseAuthoritativeCsv(text) };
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
 * @param {string} handle
 * @param {Set<string> | undefined} blocklist
 * @returns {boolean}
 */
export function isPhase5BlockedForHandle(handle, blocklist) {
  const b = blocklist || DEFAULT_PHASE5_BLOCKLIST;
  return b.has((handle || '').trim().toLowerCase());
}

/**
 * @param {Record<string, string>} row
 * @returns {boolean}
 */
function isHighRow(row) {
  return (row.match_confidence || '').trim().toUpperCase() === 'HIGH';
}

/**
 * @param {Record<string, string>[]} rows
 * @param {{ blocklist?: Set<string> }} [opt]
 * @returns {{ inventoryInStock: string[], highHandlesForSnapshot: string[] }}
 */
export function phase5AllowlistHandles(rows, opt) {
  const bl = opt?.blocklist
    ? new Set([...DEFAULT_PHASE5_BLOCKLIST, ...opt.blocklist])
    : new Set(DEFAULT_PHASE5_BLOCKLIST);

  const inventoryInStock = [];
  const highHandles = new Set();

  for (const row of rows) {
    const h = (row.shopify_handle || '').trim();
    if (!h) continue;
    if (!isHighRow(row)) continue;
    highHandles.add(h);
    const blocked = isPhase5BlockedForHandle(h, bl);
    if (blocked) continue;
    if (rowBoolInStock(row.in_stock)) {
      inventoryInStock.push(h);
    }
  }

  return { inventoryInStock, highHandlesForSnapshot: [...highHandles] };
}

/**
 * @param {Record<string, string>[]} rows
 * @param {Set<string>} [blocklist]
 * @returns {{ items: { shopify_handle: string, price_cad: string, compare_at_price_cad: string }[] }}
 */
export function phase5PriceAllowlist(rows, blocklist) {
  const bl = blocklist
    ? new Set([...DEFAULT_PHASE5_BLOCKLIST, ...blocklist])
    : new Set(DEFAULT_PHASE5_BLOCKLIST);
  const items = [];
  for (const row of rows) {
    if (!isHighRow(row)) continue;
    const h = (row.shopify_handle || '').trim();
    if (!h) continue;
    if (isPhase5BlockedForHandle(h, bl)) continue;
    const p = (row.price_cad || '').trim();
    if (!p) continue;
    const cat = (row.compare_at_price_cad || '').trim();
    items.push({
      shopify_handle: h,
      price_cad: p,
      compare_at_price_cad: cat,
    });
  }
  return { items };
}

/**
 * @param {string} inventoryDir
 * @param {string} [globPrefix]
 * @returns {string | null}
 */
export function findLatestAuthoritativeExport(
  inventoryDir = join(__dirname, '..', 'exports'),
  globPrefix = 'mavala_inventory_authoritative',
) {
  if (!existsSync(inventoryDir)) return null;
  const files = readdirSync(inventoryDir).filter(
    (f) => f.startsWith(globPrefix) && f.endsWith('.csv'),
  );
  if (files.length === 0) return null;
  files.sort();
  return join(inventoryDir, files[files.length - 1]);
}

/**
 * @param {string} [csvPath] — if missing, use latest in exports
 * @returns {{ rows: Record<string, string>[], path: string }}
 */
export function loadAuthoritativeForPhase5(csvPath) {
  const p =
    csvPath ||
    findLatestAuthoritativeExport() ||
    (() => {
      throw new Error(
        'No mavala_inventory_authoritative-*.csv in scripts/inventory/exports. Pass --csv <path>.',
      );
    })();
  return loadAuthoritativeCsvFile(p);
}
