/**
 * Oxygen uploads every file under dist/client (except *.map). A full Remix-era
 * public/ tree (10k+ images) makes uploads time out ("The user aborted a request").
 * This keeps Vite output + small static files; remove bulky folders not used by
 * the current Hydrogen route set. Re-enable paths when those routes are ported.
 *
 * Must retain `image-manifest.json` → `products` (PDP grid) AND `shades` (color PDP
 * hero + shade drawer URLs from `pdp-shade-loader.server.js`), or shade images 404.
 *
 * `blogs.json` → `images/blog/<slug>/...` for Remix-parity blog index/cards (`blog._index`).
 *
 * Shade files under `images/shades/` are limited to folders referenced by
 * `app/data/color_mapping_*.json` (same name→folder matching as
 * `pdp-shade-loader.server.js`). If no mapping files or no matches, all manifest
 * shade folders are kept (safe fallback).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TINTED_LIP_BALM_FLAVORS } from '../app/data/tinted-lip-balm-flavors.js';
import { MAVALA_LIPSTICK_SHADES } from '../app/data/mavala-lipstick-shades.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '../dist/client');
const appDataDir = path.resolve(__dirname, '../app/data');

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

/**
 * Mirrors `normalizeForMatching` in `app/lib/pdp-shade-loader.server.js`.
 * @param {string} str
 */
function normalizeForMatching(str) {
  return String(str || '')
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[*\.]/g, '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Same folder pick as `buildPdpShadeDataForHandle` for one shade name.
 * @param {string} shadeName
 * @param {string[]} shadeFolderNames
 */
function findMatchingShadeFolder(shadeName, shadeFolderNames) {
  const shadeNorm = normalizeForMatching(shadeName);
  return (
    shadeFolderNames.find((folder) => {
      const folderName = normalizeForMatching(folder);
      if (folderName === shadeNorm) return true;
      if (folderName.includes(shadeNorm) || shadeNorm.includes(folderName))
        return true;
      const shadeWords = shadeNorm.split(/\s+/);
      return shadeWords.every((word) => word && folderName.includes(word));
    }) ?? null
  );
}

/**
 * Union of manifest shade folder keys used by any `color_mapping_*.json` shade_details name.
 * @param {Record<string, string[]>} shades
 * @returns {Set<string> | null} null = use every folder in `shades` (fallback)
 */
function referencedShadeFoldersFromColorMappings(shades) {
  const shadeFolderNames = Object.keys(shades);
  if (shadeFolderNames.length === 0) return null;
  if (!fs.existsSync(appDataDir)) return null;

  const mappingFiles = fs
    .readdirSync(appDataDir)
    .filter((f) => f.startsWith('color_mapping_') && f.endsWith('.json'));
  if (mappingFiles.length === 0) return null;

  /** @type {string[]} */
  const shadeNames = [];
  for (const file of mappingFiles) {
    try {
      const raw = fs.readFileSync(path.join(appDataDir, file), 'utf8');
      const data = JSON.parse(raw);
      const details = data?.shade_details;
      if (!Array.isArray(details)) continue;
      for (const row of details) {
        if (row?.name) shadeNames.push(String(row.name));
      }
    } catch {
      // skip invalid mapping file
    }
  }
  if (shadeNames.length === 0) return null;

  /** @type {Set<string>} */
  const folders = new Set();
  for (const name of shadeNames) {
    const folder = findMatchingShadeFolder(name, shadeFolderNames);
    if (folder) folders.add(folder);
  }
  if (folders.size === 0) return null;
  return folders;
}

/**
 * Client-relative paths (no leading slash) for blog assets referenced in `blogs.json`.
 * Matches `getLocalImagePath` in `app/lib/blog-types.js`.
 * @returns {string[]}
 */
function collectBlogImageRelPaths() {
  const blogsPath = path.join(appDataDir, 'blogs.json');
  if (!fs.existsSync(blogsPath)) return [];

  let data;
  try {
    data = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));
  } catch {
    return [];
  }
  const blogs = data?.blogs;
  if (!Array.isArray(blogs)) return [];

  /** @type {Set<string>} */
  const out = new Set();
  for (const blog of blogs) {
    const slug = blog?.slug;
    if (!slug || typeof slug !== 'string') continue;

    // Keep EVERY file in the post's image folder, not just the ones reachable
    // through `featured_image_local` / `content_blocks[].local_file`.
    //
    // Guide pages (the 33-day plan, and any future one) render from a data
    // module through their own route, so their images are referenced from JSX
    // and never appear in the scraped block structure. The old filename-derived
    // list dropped them from the build, and the failure was invisible until a
    // human loaded /blog and saw an alt-text placeholder where the cover should
    // be — nothing errors, the files are simply not there.
    //
    // Blog folders hold a handful of images each, so keeping the folder whole
    // costs almost nothing and removes a whole class of silent breakage.
    // Scan the built output, which is what this script prunes.
    const folder = path.join(clientDir, 'images', 'blog', slug);
    if (fs.existsSync(folder)) {
      for (const entry of fs.readdirSync(folder, {withFileTypes: true})) {
        if (entry.isFile()) {
          out.add(safeRelPath(`images/blog/${slug}/${entry.name}`));
        }
      }
    }

    // Still honour the explicit references, so a post whose folder was pruned
    // from `public/` on disk keeps whatever the data says it needs.
    const featured = blog?.featured_image_local;
    if (featured?.filename) {
      out.add(safeRelPath(`images/blog/${slug}/${featured.filename}`));
    }

    const blocks = blog?.content_blocks;
    if (!Array.isArray(blocks)) continue;
    for (const block of blocks) {
      if (block?.type !== 'image') continue;
      const lf = block.local_file;
      if (lf?.filename) {
        out.add(safeRelPath(`images/blog/${slug}/${lf.filename}`));
      }
    }
  }
  return [...out];
}

/** @returns {string[]} */
function collectTintedLipBalmFlavorRelPaths() {
  /** @type {Set<string>} */
  const out = new Set();
  for (const flavor of TINTED_LIP_BALM_FLAVORS) {
    for (const p of flavor.images || []) {
      out.add(safeRelPath(p));
    }
  }
  return [...out];
}

/** @returns {string[]} */
function collectMavalaLipstickShadeRelPaths() {
  /** @type {Set<string>} */
  const out = new Set();
  for (const shade of MAVALA_LIPSTICK_SHADES) {
    for (const p of shade.images || []) {
      out.add(safeRelPath(p));
    }
  }
  return [...out];
}

function trimImagesDir() {
  const imagesDir = path.join(clientDir, 'images');
  if (!fs.existsSync(imagesDir)) return {kept: 0, removed: 0};

  const manifestPath = path.resolve(__dirname, '../app/data/image-manifest.json');
  if (!fs.existsSync(manifestPath)) {
    console.warn('trim-oxygen-client-assets: image-manifest.json missing; skip images trimming');
    return {kept: 0, removed: 0};
  }

  /** @type {{products?: Record<string, string[]>; shades?: Record<string, string[]>}} */
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const products = manifest?.products || {};
  const shades = manifest?.shades || {};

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

  // PDP shade picker + drawer use manifest.shades (pdp-shade-loader.server.js). Without
  // this, production strips every file under images/shades/ and hero URLs 404.
  const scopedShadeFolders = referencedShadeFoldersFromColorMappings(shades);
  const shadeFolderKeys =
    scopedShadeFolders ?? new Set(Object.keys(shades));
  if (scopedShadeFolders) {
    console.log(
      `trim-oxygen-client-assets: shades scoped to ${scopedShadeFolders.size} folders (color_mapping_*.json)`,
    );
  }
  for (const folder of shadeFolderKeys) {
    const paths = Array.isArray(shades[folder]) ? shades[folder] : [];
    for (const p of paths.slice(0, 3)) {
      keep.add(safeRelPath(p));
    }
  }

  const blogRelPaths = collectBlogImageRelPaths();
  for (const p of blogRelPaths) {
    keep.add(p);
  }
  if (blogRelPaths.length > 0) {
    console.log(
      `trim-oxygen-client-assets: blogs.json → keep ${blogRelPaths.length} image path(s)`,
    );
  }

  const flavorRelPaths = collectTintedLipBalmFlavorRelPaths();
  for (const p of flavorRelPaths) {
    keep.add(p);
  }
  if (flavorRelPaths.length > 0) {
    console.log(
      `trim-oxygen-client-assets: tinted-lip-balm flavors → keep ${flavorRelPaths.length} image path(s)`,
    );
  }

  const lipstickShadeRelPaths = collectMavalaLipstickShadeRelPaths();
  for (const p of lipstickShadeRelPaths) {
    keep.add(p);
  }
  if (lipstickShadeRelPaths.length > 0) {
    console.log(
      `trim-oxygen-client-assets: mavala-lipstick shades → keep ${lipstickShadeRelPaths.length} image path(s)`,
    );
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
