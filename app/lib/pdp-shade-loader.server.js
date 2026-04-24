import imageManifest from '~/data/image-manifest.json';
import shadeColorsData from '~/data/shade_colors.json';
import {COLOR_MAPPINGS} from '~/lib/color-mappings-data.js';

/**
 * @param {string} str
 */
function normalizeForMatching(str) {
  return String(str || '')
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[*\.]/g, '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Build shade list + manifest image map for PDP (Remix `products.$handle` loader parity).
 * @param {string} handle Product handle / slug
 */
export function buildPdpShadeDataForHandle(handle) {
  const colorMapping = COLOR_MAPPINGS[handle] || null;
  if (!colorMapping?.shade_details) {
    return {
      colorMapping: null,
      shades: [],
      shadeColors: shadeColorsData,
      shadeImagesMap: {},
    };
  }

  const shades = colorMapping.shade_details.map((s) => ({
    name: s.name,
    image: s.image,
  }));

  /** @type {Record<string, string[]>} */
  const shadeImagesMap = {};
  const manifest = imageManifest;
  const shadeFolderNames = Object.keys(manifest.shades || {});

  if (shades.length > 0 && shadeFolderNames.length > 0) {
    for (const shade of shades) {
      const shadeName = normalizeForMatching(shade.name);
      const matchingFolder = shadeFolderNames.find((folder) => {
        const folderName = normalizeForMatching(folder);
        if (folderName === shadeName) return true;
        if (folderName.includes(shadeName) || shadeName.includes(folderName))
          return true;
        const shadeWords = shadeName.split(/\s+/);
        return shadeWords.every((word) => word && folderName.includes(word));
      });

      if (matchingFolder) {
        const folderImages = manifest.shades[matchingFolder];
        if (folderImages && folderImages.length > 0) {
          shadeImagesMap[shade.name] = folderImages.slice(0, 3);
        }
      }
    }
  }

  return {
    colorMapping,
    shades,
    shadeColors: shadeColorsData,
    shadeImagesMap,
  };
}
