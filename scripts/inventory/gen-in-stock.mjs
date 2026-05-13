/**
 * One-off: regenerate in-stock from embedded PDF-derived list
 * (run: node scripts/inventory/gen-in-stock.mjs) — or edit in-stock.json directly
 */
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, 'in-stock.json');

/** @typedef {{ category: string, raw_name: string, expected_handle: string, notes: string }} Row */

const treatments = [
  { raw_name: 'Mavala Stop Nail Biting Polish 10ml (manu/seller FNSKU variants)', expected_handle: 'mavala-stop', notes: 'Lines 1–2 & 5; Amazon FNSKU collapse to one Shopify product' },
  { raw_name: 'Mavala Stop Nail Biting Pen 4.4ml', expected_handle: 'mavala-stop-pen', notes: 'Line 3' },
  { raw_name: 'Mavala Stop Dual Pack (2 x 10ml)', expected_handle: 'mavala-stop-dual-pack', notes: 'Line 4; not in au catalog—confirm handle on live Shopify' },
  { raw_name: 'MAVALA Scientifique K+ Nail Hardener 5ml', expected_handle: 'mavala-scientifique-k', notes: 'Line 6' },
  { raw_name: 'Scientifique K+ Applicator Pen 4.5ml', expected_handle: 'mavala-scientifique-k-pen', notes: 'Line 7' },
  { raw_name: 'MAVALA Scientifique Original Nail Hardener 5ml', expected_handle: 'mavala-scientifique-1', notes: 'Lines 8–9 variants collapsed' },
  { raw_name: 'Scientifique Original Applicator Pen', expected_handle: 'mavala-scientifique-pen', notes: 'Line 7 duplicate line no—Original pen' },
  { raw_name: 'Double Nail Shield', expected_handle: 'nail-shield', notes: 'Line 10' },
  { raw_name: 'MavaDERMA Nail Growth Oil', expected_handle: 'mavaderma', notes: 'Lines 11–12 variants collapsed' },
  { raw_name: 'Nailactan Jar 15ml', expected_handle: 'nailactan-1', notes: 'Lines 13–14' },
  { raw_name: 'Nailactan Tube 15ml', expected_handle: 'nailactan-tube', notes: 'Line 15' },
  { raw_name: 'Colorfix Clear Top Coat 10ml', expected_handle: 'colorfix', notes: 'Line 16' },
  { raw_name: 'MAVA-STRONG Fortifying Base Coat 10ml', expected_handle: 'mava-strong', notes: 'Line 17' },
  { raw_name: 'MavaFLEX Serum 10ml', expected_handle: 'mava-flex-1', notes: 'Line 18' },
  { raw_name: 'Ridge Filler 10ml', expected_handle: 'ridge-filler', notes: 'Lines 19–20' },
  { raw_name: 'MAVALA 002 Protective Base Coat 10ml', expected_handle: 'mavala-002-protective-base-coat', notes: 'Lines 21–22' },
  { raw_name: 'Barrier-Base Coat 10ml (Hydra-Base)', expected_handle: 'hydra-base-coat', notes: 'Line 23; Barrier renamed Hydra-Base in marketing' },
  { raw_name: 'Ongle-Lisse 10ml', expected_handle: 'ongle-lisse', notes: 'Line 24; not in au catalog' },
  { raw_name: 'MavaDRY Quick Nail Polish Dryer 10ml', expected_handle: 'mavadry', notes: 'Lines 25–26' },
  { raw_name: 'Gel Finish Top Coat 10ml', expected_handle: 'gel-finish-top-coat', notes: 'Line 27' },
  { raw_name: 'Oil Seal Dryer', expected_handle: 'oil-seal-dryer', notes: 'Line 28' },
  { raw_name: 'Nail Polish Thinner 10ml', expected_handle: 'thinner-for-nail-polish', notes: 'Lines 29–30' },
  { raw_name: 'MAVA-WHITE Nail Whitener 10ml', expected_handle: 'mava-white', notes: 'Line 31' },
  { raw_name: 'MavaMED Antifungal Solution 5ml', expected_handle: 'mava-med', notes: 'Line 32' },
  { raw_name: 'Lightening Nail Scrub 15ml', expected_handle: 'lightening-nail-scrub', notes: 'Line 33' },
  { raw_name: 'Double-Brow Eyebrow Serum 4.5ml', expected_handle: 'double-brow', notes: 'Lines 34 & 45 duplicate; single row' },
  { raw_name: 'Cuticle Cream 15ml', expected_handle: 'cuticle-cream', notes: 'Line 35' },
  { raw_name: 'Cuticle Oil', expected_handle: 'cuticle-oil', notes: 'Line 36' },
  { raw_name: 'Mavapen Cuticle Pen', expected_handle: 'mavapen', notes: 'Line 37' },
  { raw_name: 'Cuticle Remover 10ml', expected_handle: 'cuticle-remover', notes: 'Lines 38–39' },
  { raw_name: 'Double Lash / EYE-LITE Lash Serums (variants)', expected_handle: 'double-lash', notes: 'Lines 40–42 collapsed to one Shopify product' },
  { raw_name: 'EYE-LITE Eye Contour Double Cream 0.5oz', expected_handle: 'eye-contour-double-cream', notes: 'Line 43' },
  { raw_name: 'Eye Contour Gel 0.5oz', expected_handle: 'eye-contour-gel', notes: 'Line 44' },
  { raw_name: 'MAVA+ Hand Cream 50ml', expected_handle: 'mava-hand-cream-1', notes: 'Line 46' },
  { raw_name: 'Anti-Spot Cream for Hands 30ml', expected_handle: 'anti-spot-cream-for-hands', notes: 'Line 47' },
  { raw_name: 'Collagen Hand Cream 50ml', expected_handle: 'hand-cream', notes: 'Line 48; catalog generic HAND CREAM' },
  { raw_name: 'Prebiotic Hand Cream 50ml', expected_handle: 'prebiotic-hand-cream', notes: 'Line 49' },
  { raw_name: 'Revitalizing Hand Milk 150ml', expected_handle: 'revitalising-hand-milk', notes: 'Line 50' },
  { raw_name: 'Active Hand Gel 150ml', expected_handle: 'active-hand-gel', notes: 'Line 51' },
  { raw_name: 'White Nail Crayon Pencil', expected_handle: 'nail-white-crayon', notes: 'Line 52' },
  { raw_name: 'Hoof Stick', expected_handle: 'hoofstick', notes: 'Line 53' },
  { raw_name: 'Manicure Sticks (5 pack)', expected_handle: 'manicure-sticks', notes: 'Line 54' },
  { raw_name: 'Double Sided Nail File / Emery Boards (8 pack)', expected_handle: 'emery-boards', notes: 'Line 55' },
  { raw_name: 'Nail Buffer Kit', expected_handle: 'nail-buffer-kit', notes: 'Line 56' },
  { raw_name: 'Nail Polish Remover Pads (30)', expected_handle: 'nail-polish-remover-pads', notes: 'Line 57' },
  { raw_name: 'Crystal Nail Polish Remover 100ml (acetone-free)', expected_handle: 'crystal-nail-polish-remover', notes: 'Line 58' },
  { raw_name: 'Double Sided Cotton Pads 80 / 240 count', expected_handle: 'make-up-remover-cotton-pads', notes: 'Line 59–60; 1- vs 3-pack' },
  { raw_name: 'SPF15 Lip Balm (clear)', expected_handle: 'lip-balm', notes: 'Line 61' },
  { raw_name: 'Tinted Lip Balm (Vanilla / Berry / Candy / Peach)', expected_handle: 'tinted-lip-balm', notes: 'Lines 62–65; single product variants on Shopify' },
  { raw_name: 'Minute Quick Finish 5ml', expected_handle: 'mavala-minute-quick-finish', notes: 'Line 66' },
  { raw_name: 'Super Base 5ml', expected_handle: 'mavala-super-base', notes: 'Line 67' },
  { raw_name: 'Top Coat Fixateur 5ml', expected_handle: 'mavala-top-coat-fixateur', notes: 'Line 68' },
  { raw_name: 'French Manicure Set', expected_handle: 'french-manicure-kit', notes: 'Line 69' },
];

const shadeNames = [
  'osaka', 'toronto', 'windsor', 'london', 'las-vegas', 'los-angeles', 'santa-monica', 'miami', 'quebec', 'geneve', 'paris', 'nice', 'bordeaux', 'lisboa', 'madrid', 'st-tropez', 'toulouse', 'la-paz', 'ankara', 'abu-dhabi', 'maputo', 'hanoi', 'berlin', 'milano', 'roma', 'montevideo', 'honolulu', 'new-delhi', 'karachi', 'phuket', 'sapporo', 'jaipur', 'samarkand', 'fiji', 'tahiti', 'celebration', 'iris-orchid', 'blue-curacao', 'duchess-rose', 'feminine', 'velvet', 'black-oyster', 'pure-diamond', 'bruges', 'minsk',
  'vegas-pink', 'curitiba', 'marron-glace', 'firenze', 'havana', 'elegance', 'copenhagen', 'basel',
];

// PDF listed Osaka at lines 70 and 115 — second listing dropped; single shade row

const row = (/** @type {Row} */ r) => ({
  category: r.category,
  raw_name: r.raw_name,
  expected_handle: r.expected_handle,
  notes: r.notes,
});

const rows = [
  ...treatments.map((t) =>
    row({
      category: 'treatment',
      ...t,
    })),
  ...shadeNames.map((kebab) => {
    const name = kebab
      .split('-')
      .map((p) => (p === 'st' ? 'St.' : p.charAt(0).toUpperCase() + p.slice(1)))
      .join(' ');
    return row({
      category: 'shade',
      raw_name: `Mini Color ${name}`,
      expected_handle: `mavala-shade-${kebab}`,
      notes:
        kebab === 'osaka'
          ? 'PDF also lists Osaka at line 115; duplicate line dropped (same SKU)'
          : 'Numeric prefix in Shopify (e.g. 991) resolved in build-actions from snapshot',
    });
  }),
];

writeFileSync(OUT, JSON.stringify(rows, null, 2) + '\n', 'utf-8');
console.log(`Wrote ${rows.length} rows to in-stock.json`);
