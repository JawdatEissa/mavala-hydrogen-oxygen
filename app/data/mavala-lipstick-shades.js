/** @typedef {{ name: string; displayName: string; displayNameFr?: string; shadeNumber: string; hex: string; inStock: boolean; images: string[] }} MavalaLipstickShade */

/** @type {MavalaLipstickShade[]} */
export const MAVALA_LIPSTICK_SHADES = [
  {
    name: '501 Corail',
    displayName: 'Corail',
    displayNameFr: 'Corail',
    shadeNumber: '501',
    hex: '#E76B5E',
    inStock: true,
    images: ['/images/mavala-lipstick/shades/501-corail/01_packshot.webp'],
  },
];

export const MAVALA_LIPSTICK_HANDLE = 'mavala-lipstick';

/**
 * @param {string} name Shopify variant / shade name
 * @param {'en' | 'fr'} [lang]
 */
export function getMavalaLipstickShadeLabel(name, lang = 'en') {
  const shade = MAVALA_LIPSTICK_SHADES.find((s) => s.name === name);
  if (!shade) return name;
  return lang === 'fr' ? shade.displayNameFr || shade.displayName : shade.displayName;
}
