import {getSitemap} from '@shopify/hydrogen';
import {isUnservablePdpHandle} from '~/lib/retired-products';

/**
 * Child sitemaps for Shopify-managed resources (products, collections, pages…).
 *
 * ---------------------------------------------------------------------------
 * HISTORY — read this before editing the products branch
 * ---------------------------------------------------------------------------
 * Until 2026-07-26 BOTH product sitemaps served invalid XML and Google
 * discovered ZERO product URLs from them:
 *
 *   "Sitemap can be read, but has errors — Parsing error — Line 2"
 *
 * Cause: Hydrogen's own SITEMAP_PREFIX is
 *
 *   <?xml version="1.0" encoding="UTF-8"?>
 *   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
 *
 * — it ALREADY declares xmlns:xhtml. The old code added the namespace again,
 * unconditionally, producing a root element carrying xmlns:xhtml twice.
 * A duplicate attribute is a fatal well-formedness error, and the root element
 * is on line 2 — precisely what GSC reported.
 *
 * Two lessons are encoded below:
 *
 *   1. Do not touch the root element. Hydrogen declares the namespace, so we
 *      verify it rather than re-adding it. `assertXhtmlNamespace` fails loudly
 *      if a Hydrogen upgrade ever drops it.
 *
 *   2. String surgery on XML never throws — it just produces something wrong.
 *      A try/catch cannot save you, which is why the old one did not. Every
 *      transform is therefore checked by `validateSitemapXml()` before being
 *      returned, and any failure falls back to Hydrogen's untouched output.
 *      A sitemap missing hreflang is a minor loss; a sitemap that will not
 *      parse costs the entire product crawl.
 *
 * @param {Route.LoaderArgs}
 */
export async function loader({request, params, context: {storefront}}) {
  const response = await getSitemap({
    storefront,
    request,
    params,
    getLink: ({type, baseUrl, handle}) => {
      return `${baseUrl}/${type}/${handle}`;
    },
  });

  response.headers.set('Cache-Control', `max-age=${60 * 60 * 24}`);

  // Only products have deployed French routes today. Collections, pages, blogs
  // and articles have no /fr-ca equivalent, so annotating them would point
  // hreflang at 404s.
  if (params.type !== 'products') return response;

  const original = await response.text();

  // ── Step 1: drop retired products ────────────────────────────────────────
  //
  // getSitemap() lists every product Shopify publishes to this sales channel.
  // 103 of those handles are permanently discontinued (410) and a further ~13
  // are zero-stock Mini Color families (404). Leaving either here submits
  // Google a list of URLs we know are dead — the single largest source of
  // wasted crawl on the site, and the one thing in a sitemap that is a genuine
  // quality signal rather than a neutral report.
  //
  // `isUnservablePdpHandle` covers BOTH populations. Checking only the retired
  // map missed the zero-stock families, because those come from the dynamic
  // availability file rather than the generated static map — that gap was real
  // and shipped in the first pass of this work.
  //
  // Unpublishing them in Shopify would fix this at the source and remains the
  // better long-term move. This filter is the safety net for the window before
  // that happens, and for anything that gets re-published by accident.
  const pruned = pruneRetiredProducts(original);

  // ── Step 2: annotate the survivors with hreflang ─────────────────────────
  let annotated = null;
  try {
    annotated = addHreflangAlternates(pruned.xml);
  } catch (error) {
    console.error('[sitemap] hreflang injection threw; serving original', error);
  }

  // Validate against `pruned.xml`, not `original`: validateSitemapXml() fails a
  // transform that changes the <url> count, which is exactly what pruning does
  // on purpose. Pruning has already been checked by pruneRetiredProducts().
  const problem = annotated
    ? validateSitemapXml(annotated, pruned.xml)
    : 'transform did not run';

  if (problem) {
    // Loud, because this is the exact failure mode that went unnoticed.
    console.error(
      `[sitemap] hreflang injection produced invalid XML (${problem}) — ` +
        'serving pruned output so product URLs stay discoverable.',
    );
    return new Response(pruned.xml, {
      status: response.status,
      headers: response.headers,
    });
  }

  return new Response(annotated, {
    status: response.status,
    headers: response.headers,
  });
}

/**
 * Remove `<url>` blocks whose handle is a retired product.
 *
 * Conservative by construction: if the transform removes nothing, removes
 * everything, or leaves unbalanced tags, the original is returned untouched.
 * A sitemap carrying some dead URLs is a minor quality problem; an empty or
 * malformed one costs the entire product crawl, which is precisely the outage
 * described at the top of this file.
 *
 * @param {string} xml Sitemap XML as produced by Hydrogen's getSitemap()
 * @returns {{xml: string, removed: number}}
 */
export function pruneRetiredProducts(xml) {
  let removed = 0;

  const filtered = xml.replace(/<url>[\s\S]*?<\/url>\s*/g, (block) => {
    const loc = /<loc>([^<]+)<\/loc>/.exec(block);
    if (!loc) return block;

    const match = /\/products\/([^/?#"]+)/.exec(loc[1]);
    if (!match) return block;

    if (!isUnservablePdpHandle(decodeURIComponent(match[1]))) return block;

    removed += 1;
    return '';
  });

  if (removed === 0) return {xml, removed: 0};

  const opens = (filtered.match(/<url>/g) || []).length;
  const closes = (filtered.match(/<\/url>/g) || []).length;
  const originalOpens = (xml.match(/<url>/g) || []).length;

  if (opens !== closes) {
    console.error(
      `[sitemap] pruning left unbalanced <url> tags (${opens}/${closes}) — ` +
        'serving unpruned output.',
    );
    return {xml, removed: 0};
  }

  if (opens === 0 && originalOpens > 0) {
    console.error(
      '[sitemap] pruning removed every URL — serving unpruned output. Check ' +
        'the retired handle list against the live catalogue.',
    );
    return {xml, removed: 0};
  }

  if (opens !== originalOpens - removed) {
    console.error(
      `[sitemap] pruning url count mismatch (${originalOpens} - ${removed} ` +
        `!= ${opens}) — serving unpruned output.`,
    );
    return {xml, removed: 0};
  }

  return {xml: filtered, removed};
}

/**
 * Inject paired en-CA / fr-CA / x-default alternates into each product <url>.
 *
 * Does NOT modify the root element — see the note at the top of this file.
 *
 * @param {string} xml Sitemap XML as produced by Hydrogen's getSitemap()
 * @returns {string}
 */
export function addHreflangAlternates(xml) {
  assertXhtmlNamespace(xml);

  return xml.replace(
    /(<url>[\s\S]*?<loc>([^<]+)<\/loc>)([\s\S]*?)(<\/url>)/g,
    (whole, locOpen, locHref, middle, close) => {
      // Skip anything that is not a PDP.
      if (!locHref.includes('/products/')) return whole;

      // Idempotency guard: if Hydrogen ever starts emitting alternates itself
      // (via its `locales` option) do not add a second, conflicting set.
      if (middle.includes('xhtml:link')) return whole;

      const frHref = locHref.replace(
        /^(https?:\/\/[^/]+)(\/products\/)/,
        '$1/fr-ca$2',
      );

      // If the substitution did not take, the URL was not the shape we
      // expected. Leave the block alone rather than emit a bad alternate.
      if (frHref === locHref) return whole;

      const alternates = [
        `    <xhtml:link rel="alternate" hreflang="en-CA" href="${locHref}"/>`,
        `    <xhtml:link rel="alternate" hreflang="fr-CA" href="${frHref}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${locHref}"/>`,
      ].join('\n');

      return `${locOpen}${middle}${alternates}\n  ${close}`;
    },
  );
}

/**
 * Verify Hydrogen still declares the xhtml namespace on the root element.
 *
 * We rely on its declaration rather than adding our own, so if an upgrade ever
 * drops it we want to fail into the fallback path — not emit <xhtml:link>
 * elements against an undeclared prefix, which is also a parse error.
 *
 * @param {string} xml
 */
function assertXhtmlNamespace(xml) {
  if (!/<urlset[^>]*xmlns:xhtml=/.test(xml)) {
    throw new Error(
      'Hydrogen sitemap no longer declares xmlns:xhtml on <urlset>. Add it to ' +
        'the root element here before injecting <xhtml:link> elements.',
    );
  }
}

/**
 * Cheap structural validation of the transformed sitemap.
 *
 * Not a full XML parser — it targets the specific ways this transform can go
 * wrong, all of which are otherwise silent.
 *
 * @param {string} xml       Transformed output
 * @param {string} original  Untouched Hydrogen output, for comparison
 * @returns {string | null}  Description of the problem, or null when valid
 */
export function validateSitemapXml(xml, original) {
  if (!xml.startsWith('<?xml')) return 'missing XML declaration';

  const root = /<urlset[^>]*>/.exec(xml);
  if (!root) return 'missing <urlset> root element';

  // The bug that caused the outage: a duplicate attribute on the root element.
  const attrNames = [...root[0].matchAll(/(\b[\w:.-]+)\s*=/g)].map((m) => m[1]);
  const duplicate = attrNames.find((a, i) => attrNames.indexOf(a) !== i);
  if (duplicate) return `duplicate attribute "${duplicate}" on <urlset>`;

  // Tag balance.
  const opens = (xml.match(/<url>/g) || []).length;
  const closes = (xml.match(/<\/url>/g) || []).length;
  if (opens !== closes) {
    return `unbalanced <url> tags (${opens} open, ${closes} close)`;
  }

  // We must never lose or invent entries.
  const originalOpens = (original.match(/<url>/g) || []).length;
  if (opens !== originalOpens) {
    return `url count changed (${originalOpens} → ${opens})`;
  }

  // Unescaped ampersands in hrefs are the other classic sitemap parse error.
  if (/href="[^"]*&(?!amp;|lt;|gt;|quot;|apos;|#)/.test(xml)) {
    return 'unescaped ampersand in an href attribute';
  }

  return null;
}

/** @typedef {import('./+types/sitemap.$type.$page[.xml]').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
