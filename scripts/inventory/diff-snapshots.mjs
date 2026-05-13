/**
 * Compare two snapshot-*.json files: print handle / variant delta for primary available qty.
 *
 * Usage: node scripts/inventory/diff-snapshots.mjs <before.json> <after.json>
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeHandleForMatch } from './lib/match-handles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const a = process.argv[2] || join(__dirname, 'snapshot-before.json');
const b = process.argv[3] || join(__dirname, 'snapshot-after.json');

/**
 * @param {any} s
 * @param {any} s2
 * @param {any} s3
 * @param {any} s4
 */
function load(path) {
  const j = JSON.parse(readFileSync(path, 'utf-8'));
  /** @type {Map<string, { handle: string, v: { id: string, q: number|undefined }[] }>} */
  const m = new Map();
  for (const p of j.products || []) {
    const h = normalizeHandleForMatch(p.handle);
    m.set(
      h,
      {
        handle: p.handle,
        v: (p.variants || []).map(
          (/** @type {any} */ v) => ({
            id: v.id,
            q: v.availableAtPrimaryLocation,
          }),
        ),
      },
    );
  }
  return { m, meta: { capturedAt: j.capturedAt, primary: j.primaryLocationId } };
}

const before = load(a);
const after = load(b);
const changes = [];
for (const [k, row] of after.m) {
  const pre = before.m.get(k);
  if (!pre) {
    changes.push({ handle: row.handle, kind: 'new_product' });
    continue;
  }
  for (let i = 0; i < row.v.length; i++) {
    const q1 = pre.v[i]?.q;
    const q2 = row.v[i]?.q;
    if (q1 !== q2) {
      changes.push({
        handle: row.handle,
        variantId: row.v[i].id,
        was: q1,
        now: q2,
      });
    }
  }
}
for (const k of before.m.keys()) {
  if (!after.m.has(k)) changes.push({ handle: k, kind: 'removed' });
}
console.log(JSON.stringify({ fileA: a, fileB: b, beforeAt: before.meta, afterAt: after.meta, changes }, null, 2));
