/**
 * Fetches the shop privacy policy via Storefront API.
 * - Loads env from ../.env (local dev convenience)
 * - Does NOT print any secrets/tokens
 */
import dotenv from 'dotenv';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {writeFileSync} from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({path: join(__dirname, '..', '.env')});

const domain =
  process.env.PUBLIC_STORE_DOMAIN?.replace(/^https?:\/\//, '').trim() || '';
const sfVersion = process.env.PUBLIC_STOREFRONT_API_VERSION?.trim() || '2026-01';
const sfToken =
  // Storefront API requires a Storefront access token (public headless token).
  // Do NOT use Admin tokens (e.g. shpat_*) here.
  process.env.PUBLIC_STOREFRONT_API_TOKEN?.trim() ||
  process.env.PRIVATE_STOREFRONT_API_TOKEN?.trim() ||
  '';

function htmlToText(html) {
  return (
    String(html || '')
      // remove script/style
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      // structure
      .replace(/<\s*br\s*\/?>/gi, '\n')
      .replace(/<\s*\/p\s*>/gi, '\n\n')
      .replace(/<\s*\/h[1-6]\s*>/gi, '\n\n')
      .replace(/<\s*li\s*>/gi, '• ')
      .replace(/<\s*\/li\s*>/gi, '\n')
      // strip remaining tags
      .replace(/<[^>]+>/g, '')
      // decode common entities
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      // collapse whitespace
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  );
}

async function main() {
  if (!domain || !sfToken) {
    console.error(
      '[fetch-privacy-policy] Missing PUBLIC_STORE_DOMAIN or storefront token in .env',
    );
    process.exit(1);
  }

  const url = `https://${domain}/api/${sfVersion}/graphql.json`;
  const query = `#graphql
    query GetPrivacyPolicy {
      shop {
        privacyPolicy {
          title
          body
        }
      }
    }
  `;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': sfToken,
    },
    body: JSON.stringify({query}),
  });

  const json = await res.json();
  if (!res.ok) {
    console.error('[fetch-privacy-policy] HTTP', res.status);
    console.error(JSON.stringify(json, null, 2));
    process.exit(1);
  }
  if (json.errors?.length) {
    console.error(
      '[fetch-privacy-policy] GraphQL errors:',
      JSON.stringify(json.errors, null, 2),
    );
    process.exit(1);
  }

  const policy = json.data?.shop?.privacyPolicy;
  if (!policy?.body) {
    console.error('[fetch-privacy-policy] No privacyPolicy.body returned');
    process.exit(1);
  }

  // Write full outputs to disk (avoids terminal truncation).
  const outHtmlPath = join(__dirname, 'privacy-policy.export.html');
  const outTextPath = join(__dirname, 'privacy-policy.export.txt');

  writeFileSync(outHtmlPath, policy.body, 'utf8');
  writeFileSync(outTextPath, htmlToText(policy.body) + '\n', 'utf8');

  console.log(policy.title || 'Privacy Policy');
  console.log('WROTE_HTML:', outHtmlPath);
  console.log('WROTE_TEXT:', outTextPath);
}

main().catch((e) => {
  console.error('[fetch-privacy-policy] Unexpected error:', e?.message || e);
  process.exit(1);
});

