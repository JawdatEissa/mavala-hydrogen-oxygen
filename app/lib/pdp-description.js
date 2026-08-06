/**
 * Split Shopify descriptionHtml into a short sidebar overview and extended tab copy.
 * Overview = content before the first <h3>; details = everything from first <h3> onward.
 */

import {isCorruptLegacyPdpCopy} from '~/lib/pdp-copy';

/**
 * @param {string | null | undefined} html
 * @returns {string}
 */
export function getSafeDescriptionOverview(html) {
  if (!html || typeof html !== 'string' || isCorruptLegacyPdpCopy(html)) {
    return '';
  }
  const {overview} = splitDescriptionHtml(html);
  if (!overview || isCorruptLegacyPdpCopy(overview)) return '';
  return overview;
}

/**
 * @param {string | null | undefined} html
 * @returns {string}
 */
export function getSafeExtendedDetailsHtml(html) {
  if (!html || typeof html !== 'string' || isCorruptLegacyPdpCopy(html)) {
    return '';
  }
  const {details} = splitDescriptionHtml(html);
  if (!details || isCorruptLegacyPdpCopy(details)) return '';
  return details;
}

/**
 * @param {string | null | undefined} html
 * @returns {{ overview: string; details: string }}
 */
export function splitDescriptionHtml(html) {
  if (!html || typeof html !== 'string') {
    return {overview: '', details: ''};
  }

  const trimmed = html.trim();
  if (!trimmed) return {overview: '', details: ''};

  const h3Index = trimmed.search(/<h3[\s>]/i);
  if (h3Index === -1) {
    return {overview: trimmed, details: ''};
  }

  return {
    overview: trimmed.slice(0, h3Index).trim(),
    details: trimmed.slice(h3Index).trim(),
  };
}

/**
 * Extended PDP copy: metafield first, else trailing sections from descriptionHtml.
 * @param {{
 *   descriptionHtml?: string | null;
 *   pdpDetailsMetafield?: { value?: string | null } | null;
 * }} opts
 * @returns {string}
 */
export function getPdpExtendedDetailsHtml({
  descriptionHtml,
  pdpDetailsMetafield,
}) {
  const fromMeta = pdpDetailsMetafield?.value;
  if (typeof fromMeta === 'string' && fromMeta.trim()) {
    const meta = fromMeta.trim();
    if (!isCorruptLegacyPdpCopy(meta)) return meta;
  }
  return getSafeExtendedDetailsHtml(descriptionHtml);
}

/**
 * @param {string} html
 * @returns {string}
 */
export function applyDescriptionParagraphClasses(html) {
  if (!html || typeof html !== 'string') return html;
  return html.replace(/<p(\s[^>]*)?>/gi, (match, attrs) => {
    const attrStr = attrs ?? '';
    if (/class\s*=/.test(attrStr)) {
      return match.replace(
        /class\s*=\s*(["'])([^"']*)\1/i,
        (_, q, classes) =>
          `class=${q}${classes} product-page-description-p mb-0${q}`,
      );
    }
    return `<p class="product-page-description-p mb-0"${attrStr}>`;
  });
}

/**
 * @param {string | null | undefined} html
 * @returns {boolean}
 */
export function hasPdpHtmlContent(html) {
  if (!html || typeof html !== 'string') return false;
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > 0;
}
