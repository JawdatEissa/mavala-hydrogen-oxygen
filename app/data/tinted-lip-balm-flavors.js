/** @typedef {{ name: string; nameFr: string; slug: string; hex: string; inStock: boolean; images: string[] }} TintedLipBalmFlavor */

/** @type {TintedLipBalmFlavor[]} */
export const TINTED_LIP_BALM_FLAVORS = [
  {
    name: 'Vanilla',
    nameFr: 'Vanille',
    slug: 'vanilla',
    hex: '#F5E6A8',
    inStock: true,
    images: [
      '/images/tinted-lip-balm/flavors/vanilla/01_packshot.webp',
      '/images/tinted-lip-balm/flavors/vanilla/02_lifestyle.webp',
    ],
  },
  {
    name: 'Peach',
    nameFr: 'Pêche',
    slug: 'peach',
    hex: '#F4A574',
    inStock: false,
    images: [
      '/images/tinted-lip-balm/flavors/peach/01_packshot.webp',
      '/images/tinted-lip-balm/flavors/peach/02_lifestyle.webp',
    ],
  },
  {
    name: 'Candy',
    nameFr: 'Bonbon',
    slug: 'candy',
    hex: '#E85A8A',
    inStock: true,
    images: [
      '/images/tinted-lip-balm/flavors/candy/01_packshot.webp',
      '/images/tinted-lip-balm/flavors/candy/02_lifestyle.webp',
    ],
  },
  {
    name: 'Berry',
    nameFr: 'Baie',
    slug: 'berry',
    hex: '#9B6B8E',
    inStock: true,
    images: [
      '/images/tinted-lip-balm/flavors/berry/01_packshot.webp',
      '/images/tinted-lip-balm/flavors/berry/02_lifestyle.webp',
    ],
  },
  {
    name: 'Cherry',
    nameFr: 'Cerise',
    slug: 'cherry',
    hex: '#C41E3A',
    inStock: false,
    images: [
      '/images/tinted-lip-balm/flavors/cherry/01_packshot.webp',
      '/images/tinted-lip-balm/flavors/cherry/02_lifestyle.webp',
    ],
  },
  {
    name: 'Chocolate',
    nameFr: 'Chocolat',
    slug: 'chocolate',
    hex: '#5C3D2E',
    inStock: false,
    images: ['/images/tinted-lip-balm/flavors/chocolate/01_packshot.webp'],
  },
];

export const TINTED_LIP_BALM_HANDLE = 'tinted-lip-balm';

/**
 * @param {string} name Shopify variant / English flavor name
 * @param {'en' | 'fr'} [lang]
 */
export function getTintedLipBalmFlavorLabel(name, lang = 'en') {
  const flavor = TINTED_LIP_BALM_FLAVORS.find((f) => f.name === name);
  if (!flavor) return name;
  return lang === 'fr' ? flavor.nameFr : flavor.name;
}
