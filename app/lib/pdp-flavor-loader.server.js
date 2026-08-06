import {
  TINTED_LIP_BALM_FLAVORS,
  TINTED_LIP_BALM_HANDLE,
} from '~/data/tinted-lip-balm-flavors.js';
import {
  MAVALA_LIPSTICK_SHADES,
  MAVALA_LIPSTICK_HANDLE,
} from '~/data/mavala-lipstick-shades.js';

/**
 * @param {Array<{name: string; hex: string; images: string[]; inStock?: boolean; nameFr?: string; displayName?: string; displayNameFr?: string; shadeNumber?: string}>} items
 * @param {'flavor' | 'lipstick'} pickerType
 */
function buildVariantPickerData(items, pickerType) {
  /** @type {Record<string, string>} */
  const flavorColors = {};
  /** @type {Record<string, string[]>} */
  const flavorImagesMap = {};

  for (const item of items) {
    flavorColors[item.name] = item.hex;
    flavorImagesMap[item.name] = item.images.slice(0, 3);
  }

  return {
    pickerType,
    flavors: items.map((item) => ({
      name: item.name,
      nameFr: item.nameFr || item.displayNameFr || item.displayName,
      displayName: item.displayName,
      shadeNumber: item.shadeNumber,
      inStock: item.inStock,
    })),
    flavorColors,
    flavorImagesMap,
  };
}

const EMPTY_PICKER = {
  pickerType: null,
  flavors: [],
  flavorColors: {},
  flavorImagesMap: {},
};

/**
 * Variant picker data for lip balm flavours and lipstick shades (not nail-polish families).
 * @param {string} handle Product handle / slug
 */
export function buildPdpFlavorDataForHandle(handle) {
  if (handle === TINTED_LIP_BALM_HANDLE) {
    return buildVariantPickerData(TINTED_LIP_BALM_FLAVORS, 'flavor');
  }

  if (handle === MAVALA_LIPSTICK_HANDLE) {
    return buildVariantPickerData(MAVALA_LIPSTICK_SHADES, 'lipstick');
  }

  return EMPTY_PICKER;
}
