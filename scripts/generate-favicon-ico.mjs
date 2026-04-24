import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const sourcePng = path.join(root, 'public', 'brand', 'mavala-m-favicon-512.png');

const png = await sharp(sourcePng)
  .resize(32, 32, {fit: 'cover'})
  .png()
  .toBuffer();
const ico = await pngToIco([png]);
const out = path.join(root, 'public', 'favicon.ico');
fs.writeFileSync(out, ico);
console.log('Wrote', out);
