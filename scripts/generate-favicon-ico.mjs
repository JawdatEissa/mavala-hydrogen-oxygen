/**
 * Generates Google-Search-friendly favicons from the 512px brand mark.
 *
 * Google SERP favicons must be square, ideally a multiple of 48px, and render
 * poorly from transparent PNGs (the SERP badge can appear blank). So we
 * flatten onto white and emit:
 *   - public/favicon.ico            (16 + 32 + 48 px, multi-size)
 *   - public/brand/mavala-m-favicon-96.png (96x96, declared with sizes="96x96")
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const sourcePng = path.join(root, 'public', 'brand', 'mavala-m-favicon-512.png');

const WHITE = {r: 255, g: 255, b: 255};

function renderSize(size) {
  return sharp(sourcePng)
    .resize(size, size, {fit: 'contain', background: WHITE})
    .flatten({background: WHITE})
    .png()
    .toBuffer();
}

const [png16, png32, png48, png96] = await Promise.all(
  [16, 32, 48, 96].map(renderSize),
);

const ico = await pngToIco([png16, png32, png48]);
const icoOut = path.join(root, 'public', 'favicon.ico');
fs.writeFileSync(icoOut, ico);
console.log('Wrote', icoOut);

const png96Out = path.join(root, 'public', 'brand', 'mavala-m-favicon-96.png');
fs.writeFileSync(png96Out, png96);
console.log('Wrote', png96Out);
