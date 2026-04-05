/**
 * Oxygen uploads every file under dist/client (except *.map). A full Remix-era
 * public/ tree (10k+ images) makes uploads time out ("The user aborted a request").
 * This keeps Vite output + small static files; remove bulky folders not used by
 * the current Hydrogen route set. Re-enable paths when those routes are ported.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '../dist/client');

/** @type {string[]} */
const REMOVE_DIRS = [
  'images',
  // mavala-cares-images kept for MavalaCares component (about page)
  // keep diagnosis/, face-concerns/, nail-concerns/, skin-concerns/ for PLP + quiz
  'diagnosis-tiles',
];

function main() {
  if (!fs.existsSync(clientDir)) {
    console.warn('trim-oxygen-client-assets: dist/client missing, skip');
    return;
  }
  let removed = 0;
  for (const name of REMOVE_DIRS) {
    const full = path.join(clientDir, name);
    if (fs.existsSync(full)) {
      fs.rmSync(full, { recursive: true, force: true });
      removed++;
      console.log(`trim-oxygen-client-assets: removed ${name}/`);
    }
  }
  if (removed === 0) {
    console.log('trim-oxygen-client-assets: nothing to remove');
  }
}

main();
