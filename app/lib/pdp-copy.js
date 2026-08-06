/**
 * PDP title / volume / description / bullets — mirrors Remix
 * `legacy-reference/mavala-hydrogen/app/routes/products.$handle.tsx` (formatTitle, volumeLabel,
 * mainDescription cleanup, feature blocks).
 */

import {getPdpBenefitBadges} from '~/lib/pdp-benefits';

/** Legacy Squarespace IE popup script was stored as "description" for some SKUs. */
export function isCorruptLegacyPdpCopy(text) {
  if (!text || typeof text !== 'string') return false;
  return /\bfunction\s+MakePopup\b|window\.createPopup|var\s+popupWindow\s*=/i.test(
    text,
  );
}

/** @type {Record<string, string>} */
export const POPUP_SCRIPT_DESCRIPTION_FALLBACKS = {
  'mavadry-spray':
    'MAVADRY SPRAY dries nail polish quickly to help prevent smudging and ' +
    'flaking, while enhancing colour and adding shine. A manicure time-saver ' +
    'for a fast, glossy finish.',
  'ridge-filler':
    'MAVALA Ridge Filler smooths ridges and uneven texture on the nail surface, ' +
    'creating an even base for colour. Matifying pigments help hide irregularities ' +
    'for a flawless manicure finish.',
};

/**
 * @param {string | undefined} rawTitle
 */
export function formatPdpTitle(rawTitle) {
  if (!rawTitle) return '';
  const trimmed = String(rawTitle).trim();
  if (trimmed === 'THE BASICS') return 'The Basics';
  const isAllCaps = trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed);
  let result;
  if (isAllCaps) {
    const lower = trimmed.toLowerCase();
    result = lower.replace(/\b([a-z])/g, (m) => m.toUpperCase());
  } else {
    result = trimmed;
  }
  return result.replace(/^MAVALA\b/i, 'Mavala');
}

/**
 * Prefer explicit volume, else first size; else 5ml when scraped has shades;
 * else Shopify variant title / size-like option; else optional `5ml` when the
 * PDP shows the shade picker (`treatAsShadeProduct` — shades from pdpShadeData).
 *
 * @param {object | null | undefined} scraped
 * @param {object | null | undefined} selectedVariant
 * @param {{ treatAsShadeProduct?: boolean }} [options]
 */
export function computePdpVolumeLabel(scraped, selectedVariant, options) {
  if (scraped && typeof scraped === 'object') {
    const vol =
      typeof scraped.volume === 'string' ? scraped.volume.trim() : '';
    const sizes = Array.isArray(scraped.sizes) ? scraped.sizes : [];
    const shades = Array.isArray(scraped.shades) ? scraped.shades : [];
    const fromScraped =
      vol ||
      (sizes.length > 0 ? String(sizes[0]).trim() : '') ||
      (shades.length > 0 ? '5ml' : '');
    if (fromScraped) return fromScraped;
  }

  const looksLikeVolume = (s) =>
    Boolean(s && /ml|mg|\bg\b|oz\b/i.test(s) && s.length < 48);

  const vt = selectedVariant?.title?.trim?.();
  if (vt && vt !== 'Default Title') {
    if (options?.treatAsShadeProduct) {
      if (looksLikeVolume(vt)) return vt;
    } else {
      return vt;
    }
  }

  const opts = selectedVariant?.selectedOptions;
  if (Array.isArray(opts)) {
    for (const o of opts) {
      const v = o?.value != null ? String(o.value) : '';
      if (v && looksLikeVolume(v)) return v;
    }
  }

  if (options?.treatAsShadeProduct) return '5ml';
  return '';
}

/**
 * @param {object | null | undefined} scraped
 * @param {string | undefined} shopifyDescription
 */
export function getPdpMainDescription(scraped, shopifyDescription) {
  const slug =
    scraped && typeof scraped.slug === 'string' ? scraped.slug.trim() : '';

  const shopify =
    typeof shopifyDescription === 'string' ? shopifyDescription.trim() : '';
  if (shopify && !isCorruptLegacyPdpCopy(shopify)) {
    return shopify;
  }

  const raw =
    scraped && typeof scraped.main_description === 'string'
      ? scraped.main_description
      : '';

  if (raw && !isCorruptLegacyPdpCopy(raw)) return raw;

  if (slug && POPUP_SCRIPT_DESCRIPTION_FALLBACKS[slug]) {
    return POPUP_SCRIPT_DESCRIPTION_FALLBACKS[slug];
  }

  if (
    scraped &&
    typeof scraped.tagline === 'string' &&
    scraped.tagline.trim()
  ) {
    return scraped.tagline.trim();
  }

  return '';
}

/**
 * @param {string} handle
 * @param {object | null | undefined} scraped
 * @param {{ value?: string | null; type?: string | null } | null | undefined} [benefitsMetafield]
 * @returns {string[]}
 */
export function getPdpFeatureLines(handle, scraped, benefitsMetafield) {
  return getPdpBenefitBadges({handle, scraped, benefitsMetafield});
}
