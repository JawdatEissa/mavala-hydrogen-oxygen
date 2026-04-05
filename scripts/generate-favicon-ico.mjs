import fs from 'node:fs';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const png = await sharp('app/assets/favicon.svg').resize(32, 32).png().toBuffer();
const ico = await pngToIco([png]);
fs.writeFileSync('public/favicon.ico', ico);
console.log('Wrote public/favicon.ico');
