/**
 * Merge French text overrides into English content_blocks and write
 * app/data/blog-content-fr/<slug>.json
 *
 * Run: node scripts/build-blog-content-fr.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import blogs from '../app/data/blogs.json' with {type: 'json'};
import {BLOG_BODY_FR} from '../app/data/blog-body-fr-translations.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../app/data/blog-content-fr');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, {recursive: true});

for (const blog of blogs.blogs) {
  const overrides = BLOG_BODY_FR[blog.slug];
  if (!overrides) {
    console.warn(`skip ${blog.slug}: no BLOG_BODY_FR entry`);
    continue;
  }

  const content_blocks = blog.content_blocks.map((block) => {
    const order = block.order;
    const patch = overrides[order];
    if (!patch) return block;

    if (
      block.type === 'unordered_list' ||
      block.type === 'ordered_list'
    ) {
      return {...block, items: patch.items ?? block.items};
    }

    return {
      ...block,
      content: patch.content ?? block.content,
      html: patch.html ?? patch.content ?? block.html,
    };
  });

  const outPath = path.join(outDir, `${blog.slug}.json`);
  fs.writeFileSync(
    outPath,
    JSON.stringify({content_blocks}, null, 2) + '\n',
    'utf8',
  );
  console.log(`wrote ${outPath}`);
}
