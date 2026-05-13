/**
 * Count how many catalog products would show the ProductCard "Out of Stock" chip
 * (same as ProductCard: `out_of_stock` OR listing merch forced OOS), excluding
 * nail polish (see `isNailPolishCatalogProduct` in `app/lib/listing-merch.js`).
 *
 * Note: `out_of_stock` comes from `all_products_new.json` and may be refreshed via
 * `npm run inventory:sync-json` from an Admin snapshot; PLPs can also apply a
 * Storefront override at runtime. This count matches static JSON + merch list.
 *
 * Usage: node scripts/inventory/count-listing-oos-badges.mjs
 *        node scripts/inventory/count-listing-oos-badges.mjs --csv path/oos.csv
 *        node scripts/inventory/count-listing-oos-badges.mjs --csv-in-stock path/in-stock.csv
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isListingForcedOutOfStock,
  isNailPolishCatalogProduct,
} from '../../app/lib/listing-merch.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
const CATALOG = join(ROOT, 'app', 'data', 'all_products_new.json');

const args = process.argv.slice(2);
const ci = args.indexOf('--csv');
const csvPath =
  ci >= 0 && args[ci + 1]
    ? resolve(process.cwd(), args[ci + 1])
    : null;
const cii = args.indexOf('--csv-in-stock');
const csvInStockPath =
  cii >= 0 && args[cii + 1]
    ? resolve(process.cwd(), args[cii + 1])
    : null;

function main() {
  const arr = JSON.parse(readFileSync(CATALOG, 'utf-8'));
  if (!Array.isArray(arr)) {
    throw new Error('Expected array in all_products_new.json');
  }

  let total = 0;
  let nailExcluded = 0;
  let eligible = 0;
  let withBadge = 0;
  let withoutBadge = 0;
  /** @type {Array<{slug: string, title: string, reasons: string[]}>} */
  const detail = [];
  /** @type {Array<{slug: string, title: string}>} */
  const inStockDetail = [];

  for (const row of arr) {
    total += 1;
    if (isNailPolishCatalogProduct(row)) {
      nailExcluded += 1;
      continue;
    }
    eligible += 1;
    const slug = String(row?.slug || '').trim();
    const title = String(row?.title || '').trim();
    const reasons = [];
    if (isListingForcedOutOfStock(slug)) reasons.push('merch_list');
    if (row?.out_of_stock === true) reasons.push('json_out_of_stock');
    if (reasons.length) {
      withBadge += 1;
      detail.push({
        slug,
        title,
        reasons,
      });
    } else {
      withoutBadge += 1;
      inStockDetail.push({ slug, title });
    }
  }

  /** Merch-forced OOS can apply to rows classified as nail polish; include them in CSV for ops. */
  let nailCategoryMerchOos = 0;
  for (const row of arr) {
    if (!isNailPolishCatalogProduct(row)) continue;
    const slug = String(row?.slug || '').trim();
    if (!isListingForcedOutOfStock(slug)) continue;
    if (detail.some((d) => d.slug === slug)) continue;
    nailCategoryMerchOos += 1;
    const title = String(row?.title || '').trim();
    const reasons = ['merch_list', 'nail_category'];
    if (row?.out_of_stock === true) reasons.push('json_out_of_stock');
    detail.push({ slug, title, reasons });
  }

  console.log('=== Listing "Out of Stock" badge (ProductCard rules, nail polish excluded) ===\n');
  console.log('Definition — nail polish excluded:');
  console.log('  • categories include "Nail Colour" or "Nail Polish Collections", or');
  console.log('  • handle starts with "mavala-shade-"\n');
  console.log(`Total rows in catalog JSON:     ${total}`);
  console.log(`Nail polish rows excluded:         ${nailExcluded}`);
  console.log(`Eligible (non–nail-polish) rows:  ${eligible}`);
  console.log(`With OOS badge:                    ${withBadge}`);
  console.log(`No OOS badge (in-stock listing):  ${withoutBadge}`);
  console.log(`Share of eligible:                 ${
    eligible > 0 ? ((withBadge / eligible) * 100).toFixed(1) : 0
  }%`);
  if (nailCategoryMerchOos > 0) {
    console.log(
      `Also merch OOS in nail category (in CSV only):  ${nailCategoryMerchOos}`,
    );
  }
  console.log(`Total OOS rows in export (if CSV):  ${detail.length}\n`);

  if (detail.length) {
    console.log('Handles (eligible + badge):');
    for (const d of detail) {
      console.log(`  • ${d.slug}  [${d.reasons.join(' + ')}]`);
    }
  } else {
    console.log('No eligible products with the OOS chip under current JSON + merch list.');
  }

  if (csvPath) {
    const lines = ['slug,title,reasons'];
    for (const d of detail) {
      const safe = d.reasons.join(' | ').replace(/"/g, '""');
      lines.push(`"${d.slug.replace(/"/g, '""')}","${d.title.replace(/"/g, '""')}","${safe}"`);
    }
    mkdirSync(dirname(csvPath), { recursive: true });
    writeFileSync(csvPath, lines.join('\n') + '\n', 'utf-8');
    console.log(`\nWrote ${detail.length} rows to ${csvPath}`);
  }

  if (csvInStockPath) {
    const lines = ['slug,title'];
    for (const d of inStockDetail) {
      lines.push(
        `"${d.slug.replace(/"/g, '""')}","${d.title.replace(/"/g, '""')}"`,
      );
    }
    mkdirSync(dirname(csvInStockPath), { recursive: true });
    writeFileSync(csvInStockPath, lines.join('\n') + '\n', 'utf-8');
    console.log(
      `Wrote ${inStockDetail.length} rows to ${csvInStockPath}`,
    );
  }
}

main();
