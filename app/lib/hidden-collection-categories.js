/**
 * Handles used by the "Mini Color's Collection" section on `/color`.
 *
 * We intentionally keep these inaccessible (404) to external visitors and treat
 * them as not-for-sale in the storefront experience.
 */
export const HIDDEN_COLLECTION_CATEGORY_HANDLES = [
  'pop-wave',
  'neo-nudes',
  'terra-topia',
  'yummy',
  'whisper',
  'timeless',
  'color-block',
  'digital-art',
  'bio-colors',
  'tandem',
  'delight',
  'sofuture',
  'prismatic',
  'color-vibe',
  'iconic',
  'bubble-gum',
  'cyber-chic',
  'blush-colors',
  'new-look',
  'cosmic',
  'chill-relax',
  'heritage',
  'pastel-fiesta',
  'solaris',
];

export function isHiddenCollectionCategoryHandle(handle) {
  return HIDDEN_COLLECTION_CATEGORY_HANDLES.includes(String(handle || ''));
}

