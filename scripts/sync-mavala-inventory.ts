#!/usr/bin/env node
/**
 * Mavala inventory bulk sync — reads both CSVs and sets absolute Shopify inventory.
 *
 * Sample commands:
 *   npm run sync:inventory -- --dry-run
 *   npm run sync:inventory
 *   npm run sync:inventory -- --only=colorfix,double-brow
 *   npm run sync:inventory -- --file=./scripts/data/mavala-shades-qty.csv --dry-run
 *
 * Before first run:
 *   1. Admin API scopes: read_products, read_inventory, write_inventory, read_locations
 *   2. Confirm SHOPIFY_PRIMARY_LOCATION_ID in .env.local (or it will be fetched automatically)
 *   3. Run with --dry-run first and review output
 *   4. Run without --dry-run to apply
 */

import {readFileSync, existsSync} from 'node:fs';
import {resolve, dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

dotenv.config({path: join(ROOT, '.env.local')});

// ─── Types ────────────────────────────────────────────────────────────────────

interface CsvRow {
  slug: string;
  variant: string; // empty for single-variant / shade products
  qty: number;
  source: string;
}

interface ShopifyVariant {
  id: string;
  title: string;
  selectedOptions: {name: string; value: string}[];
  inventoryItem: {id: string; tracked: boolean} | null;
}

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlySet = new Set<string>(
  args
    .filter((a) => a.startsWith('--only='))
    .flatMap((a) => a.slice('--only='.length).split(','))
    .map((s) => s.trim())
    .filter(Boolean),
);
const fileArgs = args
  .filter((a) => a.startsWith('--file='))
  .map((a) => resolve(a.slice('--file='.length).trim()));

const DEFAULT_FILES = [
  join(ROOT, 'scripts', 'data', 'mavala-shades-qty.csv'),
  join(ROOT, 'scripts', 'data', 'mavala-non-nail-polish-qty.csv'),
];

const inputFiles = fileArgs.length > 0 ? fileArgs : DEFAULT_FILES;

// ─── CSV parsing ──────────────────────────────────────────────────────────────

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function parseCsv(filePath: string): CsvRow[] {
  if (!existsSync(filePath)) {
    console.error(`✗ CSV file not found: ${filePath}`);
    return [];
  }
  const text = readFileSync(filePath, 'utf-8');
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const header = splitCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
  const rows: CsvRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    const obj: Record<string, string> = {};
    header.forEach((h, idx) => {
      obj[h] = (cols[idx] ?? '').trim();
    });

    const slug = obj['slug'];
    const qty = parseInt(obj['qty'] ?? '0', 10);
    const variant = obj['variant'] ?? '';

    if (!slug || isNaN(qty)) continue;
    rows.push({slug, variant, qty, source: filePath});
  }
  return rows;
}

// ─── Admin API ────────────────────────────────────────────────────────────────

const rawDomain = (process.env.PUBLIC_STORE_DOMAIN ?? '')
  .replace(/^https?:\/\//, '')
  .trim();
const host = rawDomain.endsWith('.myshopify.com')
  ? rawDomain
  : `${rawDomain}.myshopify.com`;
const clientId = process.env.SHOPIFY_CLIENT_ID?.trim() ?? '';
const clientSecret = process.env.SHOPIFY_CLIENT_SECRET?.trim() ?? '';
const apiVersion =
  process.env.SHOPIFY_API_VERSION?.trim() ||
  process.env.PUBLIC_STOREFRONT_API_VERSION?.trim() ||
  '2026-01';
const envLocationId = process.env.SHOPIFY_PRIMARY_LOCATION_ID?.trim() ?? '';

let _adminToken: string | null = null;

async function getToken(): Promise<string> {
  if (_adminToken) return _adminToken;
  const res = await fetch(`https://${host}/admin/oauth/access_token`, {
    method: 'POST',
    headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const json = (await res.json()) as {access_token?: string};
  if (!res.ok || !json.access_token) {
    throw new Error(`Token exchange failed: HTTP ${res.status}`);
  }
  _adminToken = json.access_token;
  return _adminToken!;
}

interface AdminResult {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  headers: Headers;
}

async function adminFetch(
  query: string,
  variables?: Record<string, unknown>,
): Promise<AdminResult> {
  const token = await getToken();
  const url = `https://${host}/admin/api/${apiVersion}/graphql.json`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': token,
    },
    body: JSON.stringify({query, variables}),
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = (await res.json()) as any;
  if (!res.ok) {
    throw new Error(`Admin API HTTP ${res.status}: ${JSON.stringify(json)}`);
  }
  if (json.errors) {
    const isThrottle = json.errors.some(
      (e: {extensions?: {code?: string}}) => e.extensions?.code === 'THROTTLED',
    );
    if (isThrottle) throw new Error('THROTTLED');
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }
  return {data: json.data, headers: res.headers};
}

async function throttleCheck(headers: Headers): Promise<void> {
  const header = headers.get('x-shopify-shop-api-call-limit');
  if (!header) return;
  const [used, max] = header.split('/').map(Number);
  if (used / max > 0.75) await sleep(1000);
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

// ─── GraphQL ──────────────────────────────────────────────────────────────────

const GET_PRODUCT = `#graphql
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      options { id name values }
      variants(first: 50) {
        nodes {
          id
          title
          selectedOptions { name value }
          inventoryItem { id tracked }
        }
      }
    }
  }
`;

const GET_PRIMARY_LOCATION = `#graphql
  query GetPrimaryLocation {
    locations(first: 1) {
      nodes { id name }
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

const SET_INVENTORY = `#graphql
  mutation SetInventory($input: InventorySetQuantitiesInput!) {
    inventorySetQuantities(input: $input) {
      inventoryAdjustmentGroup { id }
      userErrors { field message code }
    }
  }
`;

// ─── Variant matching ─────────────────────────────────────────────────────────

function matchVariant(
  variants: ShopifyVariant[],
  csvVariant: string,
): ShopifyVariant | null {
  if (!csvVariant) return variants[0] ?? null;

  const norm = (s: string) => s.toLowerCase().trim();
  const stripParens = (s: string) => s.replace(/\s*\(.*?\)\s*/g, '').trim();
  const csv = norm(csvVariant);
  const csvStripped = norm(stripParens(csvVariant));

  // 1. Match selectedOptions[].value (any option, case-insensitive)
  for (const v of variants) {
    if (v.selectedOptions?.some((o) => norm(o.value) === csv)) return v;
  }
  // 2. Match variant title
  for (const v of variants) {
    if (norm(v.title) === csv) return v;
  }
  // 3. Fuzzy: strip parenthetical suffixes and retry steps 1–2
  for (const v of variants) {
    if (v.selectedOptions?.some((o) => norm(stripParens(o.value)) === csvStripped))
      return v;
  }
  for (const v of variants) {
    if (norm(stripParens(v.title)) === csvStripped) return v;
  }
  return null;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  if (!host || !clientId || !clientSecret) {
    console.error(
      '✗ Missing env vars: PUBLIC_STORE_DOMAIN, SHOPIFY_CLIENT_ID, SHOPIFY_CLIENT_SECRET in .env.local',
    );
    process.exit(1);
  }

  // Resolve primary location ID
  let locationId = envLocationId;
  if (!locationId) {
    console.log('→ SHOPIFY_PRIMARY_LOCATION_ID not set — fetching primary location…');
    const {data, headers} = await adminFetch(GET_PRIMARY_LOCATION);
    await throttleCheck(headers);
    locationId = data?.locations?.nodes?.[0]?.id ?? '';
    if (!locationId) {
      console.error('✗ Could not determine primary location ID.');
      process.exit(1);
    }
    console.log(
      `  Found: ${data.locations.nodes[0].name} (${locationId})\n`,
    );
  }

  // Load + filter CSV rows
  const allRows: CsvRow[] = inputFiles.flatMap((f) => parseCsv(f));
  const rows =
    onlySet.size > 0 ? allRows.filter((r) => onlySet.has(r.slug)) : allRows;

  console.log(`\nMavala Inventory Sync${dryRun ? ' [DRY RUN]' : ''}`);
  console.log(`Files : ${inputFiles.join(', ')}`);
  console.log(`Rows  : ${rows.length}\n`);

  let updated = 0,
    skipped = 0,
    errored = 0,
    dryRuns = 0;

  for (const row of rows) {
    const label = row.variant ? `${row.slug} [${row.variant}]` : row.slug;

    // --- Fetch product ---
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let product: any;
    try {
      const {data, headers} = await adminFetch(GET_PRODUCT, {handle: row.slug});
      await throttleCheck(headers);
      product = data?.productByHandle;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.log(`✗ ${label}: API error — ${msg}`);
      errored++;
      continue;
    }

    if (!product) {
      console.log(`✗ ${label}: product not found`);
      skipped++;
      continue;
    }

    const variants: ShopifyVariant[] = product.variants?.nodes ?? [];

    // --- Match variant ---
    const matched = matchVariant(variants, row.variant);
    if (!matched) {
      const available = variants.map((v) => v.title).join(', ');
      console.log(
        `✗ ${label}: variant not found. Available variants: [${available}]`,
      );
      skipped++;
      continue;
    }

    if (!row.variant && variants.length > 1) {
      console.warn(
        `  ⚠ ${label}: product has ${variants.length} variants — using first ("${matched.title}")`,
      );
    }

    const inventoryItemId = matched.inventoryItem?.id;
    if (!inventoryItemId) {
      console.log(`✗ ${label}: no inventoryItem.id found`);
      skipped++;
      continue;
    }

    // --- Dry run ---
    if (dryRun) {
      const needsTracking = matched.inventoryItem?.tracked === false;
      console.log(
        `  [dry-run] ${label}: qty → ${row.qty}${needsTracking ? ' (will enable tracking first)' : ''}`,
      );
      dryRuns++;
      continue;
    }

    // --- Enable inventory tracking if needed ---
    if (matched.inventoryItem?.tracked === false) {
      try {
        const {data: td, headers: th} = await adminFetch(ENABLE_TRACKING, {
          id: inventoryItemId,
        });
        await throttleCheck(th);
        const trackErrors: {field: string; message: string}[] =
          td?.inventoryItemUpdate?.userErrors ?? [];
        if (trackErrors.length > 0) {
          console.log(
            `✗ ${label}: could not enable tracking — ${trackErrors.map((e) => e.message).join('; ')}`,
          );
          errored++;
          continue;
        }
        console.log(`  ↳ ${label}: inventory tracking enabled`);
        await sleep(500);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        console.log(`✗ ${label}: tracking enable error — ${msg}`);
        errored++;
        continue;
      }
    }

    // --- Set inventory with retry ---
    let attempt = 0;
    let done = false;
    while (!done) {
      try {
        const {data, headers} = await adminFetch(SET_INVENTORY, {
          input: {
            reason: 'correction',
            name: 'available',
            ignoreCompareQuantity: true,
            quantities: [
              {
                inventoryItemId,
                locationId,
                quantity: row.qty,
              },
            ],
          },
        });
        await throttleCheck(headers);

        const userErrors: {field: string; message: string}[] =
          data?.inventorySetQuantities?.userErrors ?? [];
        if (userErrors.length > 0) {
          const msg = userErrors
            .map((e) => `${e.field}: ${e.message}`)
            .join('; ');
          console.log(`✗ ${label}: ${msg}`);
          errored++;
        } else {
          console.log(`✓ ${label}: qty → ${row.qty}`);
          updated++;
        }
        done = true;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        const isThrottle =
          msg.includes('THROTTLED') || msg.includes('429');
        if (isThrottle && attempt < 2) {
          const wait = 1000 * Math.pow(2, attempt);
          console.warn(
            `  ⚠ ${label}: throttled — retrying in ${wait}ms (${attempt + 1}/3)`,
          );
          await sleep(wait);
          attempt++;
        } else {
          console.log(
            `✗ ${label}: ${attempt >= 2 ? 'throttled after 3 retries' : msg}`,
          );
          errored++;
          done = true;
        }
      }
    }

    // ~2 req/sec pacing
    await sleep(500);
  }

  console.log('\n─────────────────────────────────────────────────────');
  console.log(
    `${updated} updated | ${skipped} skipped | ${errored} errored | ${dryRuns} dry-runs printed`,
  );
  if (dryRun) console.log('Run without --dry-run to apply changes.');
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
