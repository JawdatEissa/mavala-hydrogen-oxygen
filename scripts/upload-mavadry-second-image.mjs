/**
 * Upload Mavadry + Oil Seal Dryer composite to Shopify and set as 2nd product image.
 *
 * Usage: node scripts/upload-mavadry-second-image.mjs
 */
import dotenv from 'dotenv';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { adminGQL, getAdminToken } from './inventory/lib/admin-client.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
dotenv.config({ path: join(ROOT, '.env.local') });

const HANDLE = 'mavadry';
const IMAGE_CANDIDATES = [
  join(ROOT, 'public', 'images', 'mavadry', '02_Mavadry+and+Oil+Seal+Dryer.jpg'),
  join(process.env.USERPROFILE || '', 'Downloads', 'Mavadry and Oil Seal Dryer.jpg'),
];

const PRODUCT_QUERY = `#graphql
  query MavadryProduct($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      handle
      media(first: 20) {
        nodes {
          id
          alt
          mediaContentType
          ... on MediaImage {
            id
            image {
              url
              altText
            }
          }
        }
      }
    }
  }
`;

const STAGED_UPLOADS_CREATE = `#graphql
  mutation stagedUploadsCreate($input: [StagedUploadInput!]!) {
    stagedUploadsCreate(input: $input) {
      stagedTargets {
        url
        resourceUrl
        parameters { name value }
      }
      userErrors { field message }
    }
  }
`;

const PRODUCT_CREATE_MEDIA = `#graphql
  mutation productCreateMedia($productId: ID!, $media: [CreateMediaInput!]!) {
    productCreateMedia(productId: $productId, media: $media) {
      media {
        id
        ... on MediaImage {
          image { url altText }
        }
      }
      mediaUserErrors { field message code }
    }
  }
`;

const PRODUCT_REORDER_MEDIA = `#graphql
  mutation productReorderMedia($id: ID!, $moves: [MoveInput!]!) {
    productReorderMedia(id: $id, moves: $moves) {
      job { id done }
      userErrors { field message }
    }
  }
`;

function resolveImagePath() {
  for (const p of IMAGE_CANDIDATES) {
    if (p && existsSync(p)) return p;
  }
  throw new Error(`Image not found. Tried:\n${IMAGE_CANDIDATES.join('\n')}`);
}

async function stageUploadFile(absPath) {
  const ext = absPath.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
  const filename = basename(absPath);
  const fileSize = String(statSync(absPath).size);

  const result = await adminGQL(STAGED_UPLOADS_CREATE, {
    input: [
      {
        filename,
        mimeType: ext,
        resource: 'IMAGE',
        fileSize,
        httpMethod: 'POST',
      },
    ],
  });

  const targets = result.data?.stagedUploadsCreate?.stagedTargets || [];
  const errors = result.data?.stagedUploadsCreate?.userErrors || [];
  if (errors.length) {
    throw new Error(`stagedUploadsCreate: ${errors.map((e) => e.message).join('; ')}`);
  }
  if (!targets[0]) throw new Error('No staged target returned');

  const target = targets[0];
  const formData = new FormData();
  for (const param of target.parameters) {
    formData.append(param.name, param.value);
  }
  const buf = readFileSync(absPath);
  formData.append('file', new Blob([buf], { type: ext }), filename);

  const uploadRes = await fetch(target.url, { method: 'POST', body: formData });
  if (!uploadRes.ok && uploadRes.status >= 400) {
    throw new Error(`Staged upload failed HTTP ${uploadRes.status} for ${filename}`);
  }
  return target.resourceUrl;
}

function mediaLabel(node) {
  const url = node?.image?.url || '';
  const alt = node?.alt || node?.image?.altText || '';
  const file = decodeURIComponent(url.split('/').pop()?.split('?')[0] || '');
  return `${file || alt || node?.id}`.slice(0, 80);
}

function isCompositeMedia(node) {
  const hay = `${node?.alt || ''} ${node?.image?.altText || ''} ${node?.image?.url || ''}`.toLowerCase();
  return (
    hay.includes('oil seal') ||
    hay.includes('oil_seal') ||
    hay.includes('oil+seal') ||
    hay.includes('mavadry and oil') ||
    hay.includes('mavadry-and-oil')
  );
}

function isPrimaryPackshot(node) {
  const hay = `${node?.alt || ''} ${node?.image?.altText || ''} ${node?.image?.url || ''}`.toLowerCase();
  if (isCompositeMedia(node)) return false;
  return (
    hay.includes('mava-dry') ||
    hay.includes('mavadry_5ml') ||
    hay.includes('mavadry+5ml') ||
    hay.includes('02_mavadry_5ml') ||
    hay.includes('packaging') ||
    hay.includes('01_mava')
  );
}

async function ensureCompositeMedia(productId, existingNodes) {
  const found = existingNodes.find(isCompositeMedia);
  if (found) {
    console.log(`  Composite already on product: ${mediaLabel(found)}`);
    return found;
  }

  const absPath = resolveImagePath();
  console.log(`  Uploading: ${absPath}`);
  const resourceUrl = await stageUploadFile(absPath);

  const result = await adminGQL(PRODUCT_CREATE_MEDIA, {
    productId,
    media: [
      {
        originalSource: resourceUrl,
        alt: 'MAVADRY and Oil Seal Dryer — fast-drying manicure essentials',
        mediaContentType: 'IMAGE',
      },
    ],
  });

  const errors = result.data?.productCreateMedia?.mediaUserErrors || [];
  if (errors.length) {
    throw new Error(`productCreateMedia: ${errors.map((e) => e.message).join('; ')}`);
  }

  const created = result.data?.productCreateMedia?.media?.[0];
  if (!created?.id) {
    console.log(JSON.stringify(result, null, 2));
    throw new Error('productCreateMedia returned no media id');
  }
  console.log(`  Uploaded: ${created.image?.url || created.id}`);
  return created;
}

async function reorderGallery(productId, nodes, compositeId) {
  const composite = nodes.find((n) => n.id === compositeId);
  const others = nodes.filter((n) => n.id !== compositeId);

  // Prefer 02_Mavadry_5ml as hero; else first non-composite image.
  const primary =
    others.find((n) => /02_mavadry_5ml|02_mavadry\+5ml/i.test(`${n.image?.url || ''}`)) ||
    others.find((n) => /mava-dry|01_mava/i.test(`${n.image?.url || ''}${n.alt || ''}`)) ||
    others[0];

  if (!primary || !composite) {
    throw new Error('Could not identify primary packshot and composite media');
  }

  const desired = [primary, composite, ...others.filter((n) => n.id !== primary.id)];
  const moves = [];
  desired.forEach((node, idx) => {
    const currentIdx = nodes.findIndex((n) => n.id === node.id);
    const targetPos = String(idx + 1);
    if (currentIdx !== idx) {
      moves.push({ id: node.id, newPosition: targetPos });
    }
  });

  if (moves.length === 0) {
    console.log('  Gallery order already correct (composite is 2nd).');
    return desired;
  }

  console.log('  Reordering media:');
  for (const m of moves) {
    const label = mediaLabel(nodes.find((n) => n.id === m.id) || { id: m.id });
    console.log(`    → position ${m.newPosition}: ${label}`);
  }

  const result = await adminGQL(PRODUCT_REORDER_MEDIA, {
    id: productId,
    moves,
  });

  const errors = result.data?.productReorderMedia?.userErrors || [];
  if (errors.length) {
    throw new Error(`productReorderMedia: ${errors.map((e) => e.message).join('; ')}`);
  }
  console.log('  Reorder job:', result.data?.productReorderMedia?.job?.id || 'ok');
  return desired;
}

async function main() {
  await getAdminToken();
  console.log(`\n🔍 Fetching product "${HANDLE}"…`);

  const { data, errors } = await adminGQL(PRODUCT_QUERY, { handle: HANDLE });
  if (errors?.length) throw new Error(JSON.stringify(errors));

  const product = data?.productByHandle;
  if (!product?.id) throw new Error(`Product not found: ${HANDLE}`);

  const nodes = product.media?.nodes || [];
  console.log(`  Product: ${product.title} (${product.id})`);
  console.log(`  Current media (${nodes.length}):`);
  nodes.forEach((n, i) => {
    console.log(`    ${i + 1}. ${mediaLabel(n)}${isCompositeMedia(n) ? ' [composite]' : ''}`);
  });

  const composite = await ensureCompositeMedia(product.id, nodes);

  const refreshed = await adminGQL(PRODUCT_QUERY, { handle: HANDLE });
  const allNodes = refreshed.data?.productByHandle?.media?.nodes || [];
  await reorderGallery(product.id, allNodes, composite.id);

  const final = await adminGQL(PRODUCT_QUERY, { handle: HANDLE });
  const finalNodes = final.data?.productByHandle?.media?.nodes || [];
  console.log('\n✅ Final gallery order:');
  finalNodes.forEach((n, i) => {
    console.log(`    ${i + 1}. ${mediaLabel(n)}`);
    if (n.image?.url) console.log(`       ${n.image.url}`);
  });
}

main().catch((err) => {
  console.error('\n❌', err.message || err);
  process.exit(1);
});
