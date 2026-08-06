/**
 * PDP benefit badges — Shopify metafield, scraped catalog, or per-handle defaults.
 */

/** @type {Record<string, string[]>} */
const HANDLE_BENEFIT_DEFAULTS = {
  'nailactan-1': [
    'Vegan formula',
    'Nourishes nails & cuticles',
    'Restores strength & elasticity',
  ],
};

const GENERIC_BENEFIT_DEFAULTS = [
  'Vegan formula',
  'Long-lasting hold and shine',
];

/**
 * @param {{ value?: string | null; type?: string | null } | null | undefined} metafield
 * @returns {string[]}
 */
export function parseBenefitsMetafield(metafield) {
  const raw = metafield?.value;
  if (!raw || typeof raw !== 'string') return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];

  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) {
      return parsed.map((b) => String(b).trim()).filter(Boolean);
    }
  } catch {
    // not JSON — try comma-separated or single line
  }

  if (trimmed.includes(',')) {
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  return [trimmed];
}

/**
 * @param {string | null | undefined} html
 * @returns {boolean}
 */
export function hasShopifyDescriptionHtml(html) {
  if (!html || typeof html !== 'string') return false;
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > 0;
}

/**
 * @param {{
 *   handle: string;
 *   scraped?: { key_benefits?: unknown } | null;
 *   benefitsMetafield?: { value?: string | null; type?: string | null } | null;
 * }} opts
 * @returns {string[]}
 */
export function getPdpBenefitBadges({handle, scraped, benefitsMetafield}) {
  const fromMetafield = parseBenefitsMetafield(benefitsMetafield);
  if (fromMetafield.length > 0) return fromMetafield;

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

  const handleDefaults = HANDLE_BENEFIT_DEFAULTS[handle];
  if (handleDefaults?.length) return handleDefaults;

  return GENERIC_BENEFIT_DEFAULTS;
}
