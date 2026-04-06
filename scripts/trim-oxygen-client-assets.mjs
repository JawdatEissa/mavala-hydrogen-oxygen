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
  // mavala-cares-images kept for MavalaCares component (about page)
  // keep diagnosis/, face-concerns/, nail-concerns/, skin-concerns/ for PLP + quiz
  'diagnosis-tiles',
];

function safeRelPath(p) {
  return String(p || '').replace(/\\/g, '/').replace(/^\/+/, '');
}

function listFilesRecursive(rootDir) {
  /** @type {string[]} */
  const out = [];
  if (!fs.existsSync(rootDir)) return out;
  /** @type {string[]} */
  const stack = [rootDir];
  while (stack.length) {
    const dir = stack.pop();
    const entries = fs.readdirSync(dir, {withFileTypes: true});
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) stack.push(full);
      else if (ent.isFile()) out.push(full);
    }
  }
  return out;
}

function removeEmptyDirs(rootDir) {
  if (!fs.existsSync(rootDir)) return;
  const entries = fs.readdirSync(rootDir, {withFileTypes: true});
  for (const ent of entries) {
    if (!ent.isDirectory()) continue;
    const full = path.join(rootDir, ent.name);
    removeEmptyDirs(full);
  }
  // After cleaning children, remove self if empty.
  const remaining = fs.readdirSync(rootDir);
  if (remaining.length === 0) {
    fs.rmdirSync(rootDir);
  }
}

function trimImagesDir() {
  const imagesDir = path.join(clientDir, 'images');
  if (!fs.existsSync(imagesDir)) return {kept: 0, removed: 0};

  const manifestPath = path.resolve(__dirname, '../app/data/image-manifest.json');
  if (!fs.existsSync(manifestPath)) {
    console.warn('trim-oxygen-client-assets: image-manifest.json missing; skip images trimming');
    return {kept: 0, removed: 0};
  }

  /** @type {{products?: Record<string, string[]>}} */
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const products = manifest?.products || {};

  // Keep only the first 3 images per product (Remix parity for PDP grid).
  /** @type {Set<string>} */
  const keep = new Set();
  for (const handle of Object.keys(products)) {
    const paths = Array.isArray(products[handle]) ? products[handle] : [];
    for (const p of paths.slice(0, 3)) {
      // Manifest paths look like "/images/<handle>/<file>"
      keep.add(safeRelPath(p));
    }
  }

  let kept = 0;
  let removed = 0;
  const files = listFilesRecursive(imagesDir);
  for (const fullPath of files) {
    const relFromClient = safeRelPath(path.relative(clientDir, fullPath));
    if (keep.has(relFromClient)) {
      kept++;
      continue;
    }
    fs.rmSync(fullPath, {force: true});
    removed++;
  }

  removeEmptyDirs(imagesDir);
  return {kept, removed};
}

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
  const img = trimImagesDir();
  if (img.kept || img.removed) {
    console.log(
      `trim-oxygen-client-assets: images/ kept ${img.kept}, removed ${img.removed}`,
    );
  }
  if (removed === 0) {
    console.log('trim-oxygen-client-assets: nothing to remove');
  }
}

main();
