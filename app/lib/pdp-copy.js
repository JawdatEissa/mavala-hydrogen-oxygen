/**
 * PDP title / volume / description / bullets — mirrors Remix
 * `legacy-reference/mavala-hydrogen/app/routes/products.$handle.tsx` (formatTitle, volumeLabel,
 * mainDescription cleanup, feature blocks).
 */

/**
 * @param {string | undefined} rawTitle
 */
export function formatPdpTitle(rawTitle) {
  if (!rawTitle) return '';
  const trimmed = String(rawTitle).trim();
  if (trimmed === 'THE BASICS') return 'The Basics';
  const isAllCaps = trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed);
  if (isAllCaps) {
    const lower = trimmed.toLowerCase();
    return lower.replace(/\b([a-z])/g, (m) => m.toUpperCase());
  }
  return trimmed;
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
  const raw =
    scraped && typeof scraped.main_description === 'string'
      ? scraped.main_description
      : '';
  const isPopupScript =
    /\bfunction\s+MakePopup\b|window\.createPopup|var\s+popupWindow\s*=/i.test(
      raw,
    );

  if (raw && !isPopupScript) return raw;

  if (isPopupScript) {
    const slug =
      scraped && typeof scraped.slug === 'string' ? scraped.slug : '';
    if (slug === 'mavadry-spray') {
      return (
        'MAVADRY SPRAY dries nail polish quickly to help prevent smudging and ' +
        'flaking, while enhancing colour and adding shine. A manicure time-saver ' +
        'for a fast, glossy finish.'
      );
    }
    if (
      scraped &&
      typeof scraped.tagline === 'string' &&
      scraped.tagline.trim()
    ) {
      return scraped.tagline.trim();
    }
  }

  return typeof shopifyDescription === 'string' ? shopifyDescription.trim() : '';
}

/**
 * @param {string} handle
 * @param {object | null | undefined} scraped
 * @returns {string[]}
 */
export function getPdpFeatureLines(handle, scraped) {
  if (handle === 'mavala-stop') {
    return [
      'Bitter nail polish for beautiful nails',
      'Dermatologically tested',
    ];
  }
  const kb = scraped?.key_benefits;
  if (Array.isArray(kb) && kb.length > 0) {
    return kb.map((b) => String(b).trim()).filter(Boolean);
  }
  return ['Vegan formula', 'Long-lasting hold and shine'];
}
