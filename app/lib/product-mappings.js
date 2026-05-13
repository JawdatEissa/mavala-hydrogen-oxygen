/**
 * Smart Product Mapping System (chatbot keyword -> product-handle fallback).
 *
 * 1:1 port of legacy-reference/mavala-hydrogen/app/lib/product-mappings.ts. File name is
 * `product-mappings.js` (plural) to avoid colliding with the existing
 * `app/lib/product-mapping.js` in this repo, which is an unrelated helper.
 */

export const CATEGORY_PRODUCTS = {
  'nail strengthening': [
    'mavala-scientifique-1',
    'mava-strong',
    'mava-flex-1',
    'hydra-base-coat',
  ],
  'weak nails': ['mavala-scientifique-1', 'mava-strong', 'hydra-base-coat'],
  'brittle nails': ['mava-flex-1', 'mavala-scientifique-1', 'cuticle-oil'],
  'soft nails': ['mava-strong', 'mavala-scientifique-1'],
  'nail hardener': ['mavala-scientifique-1', 'mava-strong'],
  'nail growth': ['mavaderma', 'mavala-scientifique-1', 'cuticle-oil'],
  'nail biting': ['mavala-stop'],
  'stop biting': ['mavala-stop'],

  cuticle: ['cuticle-oil', 'cuticle-cream', 'cuticle-remover'],
  'cuticle oil': ['cuticle-oil'],
  'cuticle cream': ['cuticle-cream'],
  'cuticle remover': ['cuticle-remover'],
  'dry cuticles': ['cuticle-oil', 'cuticle-cream'],
  'hard cuticles': ['cuticle-remover', 'cuticle-oil'],

  'nail camouflage': ['mava-white', 'mavala-scientifique-1'],
  'yellow nails': ['mava-white', 'hydra-base-coat'],
  'stained nails': ['mava-white', 'hydra-base-coat'],
  'nail whitening': ['mava-white'],

  'base coat': ['hydra-base-coat', '002-base-coat', 'protective-base-coat'],
  'top coat': ['colorfix', 'gel-finish-top-coat', 'star-top-coat'],
  'nail shine': ['colorfix', 'gel-finish-top-coat', 'star-top-coat'],
  'matte finish': ['matte-top-coat'],
  'quick dry': ['speed-dry-silicium-top-coat', 'mavadry'],

  'manicure tools': [
    'emery-boards',
    'nail-file-1',
    'nail-scissors-1',
    'clippers',
    'cuticle-nippers',
  ],
  'nail file': [
    'emery-boards',
    'nail-file-1',
    'sapphire-nail-file',
    'glass-nail-file',
  ],
  'nail scissors': ['nail-scissors-1', 'baby-nail-scissors'],
  'nail clippers': ['clippers'],

  'nail polish remover': [
    'blue-nail-polish-remover',
    'crystal-nail-polish-remover',
    'pink-nail-polish-remover',
    'nail-polish-remover-pads',
  ],
  remover: [
    'blue-nail-polish-remover',
    'crystal-nail-polish-remover',
    'pink-nail-polish-remover',
  ],
  acetone: ['blue-nail-polish-remover', 'pink-nail-polish-remover'],
  'acetone free': ['crystal-nail-polish-remover'],
  'gentle remover': ['crystal-nail-polish-remover'],

  'grey nail polish': ['grey-shades'],
  'gray nail polish': ['grey-shades'],
  'red nail polish': ['red-shades'],
  'pink nail polish': ['pink-shades'],
  'nude nail polish': ['nude-shades'],
  'blue nail polish': ['blue-shades'],
  'purple nail polish': ['purple-shades'],
  'green nail polish': ['green-shades'],
  'brown nail polish': ['brown-shades'],
  'black nail polish': ['black-shades'],
  'white nail polish': ['white-shades'],
  'coral nail polish': ['coral-shades'],
  'orange nail polish': ['orange-shades'],
  'gold nail polish': ['gold-shades'],
  'burgundy nail polish': ['burgundy-shades'],

  'hand cream': ['hand-cream', 'mava-hand-cream-1'],
  'dry hands': ['hand-cream', 'mava-hand-cream-1', 'cotton-gloves'],
  'hand moisturizer': ['hand-cream', 'mava-hand-cream-1'],
  'age spots': ['anti-spot-cream-for-hands'],
  'hand spots': ['anti-spot-cream-for-hands'],
  'hand protection': ['hand-cream', 'cotton-gloves'],

  'foot care': [
    'foot-bath-salts',
    'repairing-night-cream-for-feet',
    'conditioning-foot-moisturiser',
  ],
  'dry feet': [
    'repairing-night-cream-for-feet',
    'conditioning-foot-moisturiser',
  ],
  'cracked heels': ['repairing-night-cream-for-feet', 'foot-scrub-mask'],
  'foot cream': [
    'repairing-night-cream-for-feet',
    'conditioning-foot-moisturiser',
  ],
  'foot bath': ['foot-bath-salts', 'concentrated-foot-bath'],
  'foot odor': ['deodorising-foot-gel'],
  pedicure: [
    'foot-bath-salts',
    'foot-scrub-mask',
    'repairing-night-cream-for-feet',
  ],

  cleanser: ['cleansing-milk', 'foaming-cleanser'],
  cleansing: ['cleansing-milk', 'foaming-cleanser', 'cleansing-gel'],
  toner: ['caress-toning-lotion'],
  'makeup remover': [
    'bi-phase-make-up-remover',
    'eye-make-up-remover-lotion',
    'remover-gel',
    'remover-pads',
  ],
  'eye makeup remover': [
    'eye-make-up-remover-lotion',
    'remover-gel',
    'remover-pads',
  ],

  moisturizer: [
    'featherlight-cream',
    'nourishing-cream',
    'chronobiological-cream',
  ],
  'face cream': [
    'featherlight-cream',
    'nourishing-cream',
    'chronobiological-cream',
  ],
  'dry skin': ['nourishing-cream', 'featherlight-cream'],
  hydration: ['featherlight-cream', 'healthy-glow-serum'],
  serum: ['healthy-glow-serum', 'chronobiological-serum'],

  'anti aging': [
    'chronobiological-cream',
    'chronobiological-serum',
    'nutrition-absolute-night-balm',
  ],
  'anti-aging': [
    'chronobiological-cream',
    'chronobiological-serum',
    'nutrition-absolute-night-balm',
  ],
  wrinkles: ['chronobiological-cream', 'chronobiological-serum'],
  'night cream': ['nutrition-absolute-night-balm', 'nourishing-cream'],

  eyeshadow: ['duo-satin-eye-shadow-powder', 'eye-shadow-crayon'],
  'eye shadow': ['duo-satin-eye-shadow-powder', 'eye-shadow-crayon'],
  eyeliner: ['khol-kajal-eye-contour-pencil', 'eye-liner-pencil'],
  'eye pencil': ['khol-kajal-eye-contour-pencil', 'eye-liner-pencil'],

  mascara: ['creamy-mascara', 'mascara-volume-longueur'],
  lashes: ['double-lash', 'creamy-mascara'],
  'lash growth': ['double-lash'],
  eyebrow: ['double-brow', 'eyebrow-pencil', 'eyebrow-gel'],
  brow: ['double-brow', 'eyebrow-pencil', 'eyebrow-gel'],
  'brow growth': ['double-brow'],

  foundation: ['serum-foundation', 'fluid-foundation'],
  concealer: ['cover-stick-concealer'],
  powder: ['silk-effect-powder', 'blotting-powder'],
  blush: ['blush-powder'],

  lipstick: ['mavala-lipstick', 'mavalip-lipstick', 'lip-shine'],
  'lip gloss': ['lip-gloss'],
  'lip balm': ['lip-balm', 'lip-base-balm'],
  'lip liner': ['lip-liner-pencil'],
  'dry lips': ['lip-balm', 'lip-base-balm'],

  'gift set': [
    'cube',
    'delightful',
    'nail-essentials-box',
    'a-rose-by-any-other-name',
  ],
  gift: ['cube', 'delightful', 'nail-essentials-box'],
  'starter kit': ['nail-essentials-box', 'cuticle-care'],
};

export const KEYWORD_SYNONYMS = {
  peeling: 'brittle nails',
  breaking: 'weak nails',
  splitting: 'brittle nails',
  'thin nails': 'weak nails',
  'damaged nails': 'weak nails',
  'nail damage': 'weak nails',
  strengthen: 'nail strengthening',
  'stronger nails': 'nail strengthening',
  'grow nails': 'nail growth',
  'grow faster': 'nail growth',
  'stop biting nails': 'nail biting',

  moisturize: 'moisturizer',
  hydrate: 'hydration',
  aging: 'anti aging',
  'fine lines': 'wrinkles',
  'oily skin': 'cleanser',

  'rough hands': 'dry hands',
  'cracked hands': 'dry hands',
  'tired feet': 'foot care',
  'rough feet': 'dry feet',

  'eye makeup': 'eyeshadow',
  'lip color': 'lipstick',
  'lip colour': 'lipstick',

  'nail color': 'nail polish',
  'nail colour': 'nail polish',
  polish: 'nail polish',
  varnish: 'nail polish',
  lacquer: 'nail polish',
};

/**
 * Find relevant products based on user question/text.
 * @param {string} text
 * @returns {string[]}
 */
export function findRelevantProducts(text) {
  const normalizedText = text.toLowerCase();
  const foundProducts = [];

  let searchText = normalizedText;
  for (const [synonym, keyword] of Object.entries(KEYWORD_SYNONYMS)) {
    if (normalizedText.includes(synonym)) {
      searchText = searchText.replace(synonym, keyword);
    }
  }

  for (const [keyword, products] of Object.entries(CATEGORY_PRODUCTS)) {
    if (searchText.includes(keyword) || normalizedText.includes(keyword)) {
      foundProducts.push(...products);
    }
  }

  return [...new Set(foundProducts)].slice(0, 5);
}

/**
 * Get products for a specific category (direct or partial match).
 * @param {string} category
 * @returns {string[]}
 */
export function getProductsForCategory(category) {
  const normalizedCategory = category.toLowerCase();
  if (CATEGORY_PRODUCTS[normalizedCategory]) {
    return CATEGORY_PRODUCTS[normalizedCategory];
  }
  for (const [key, products] of Object.entries(CATEGORY_PRODUCTS)) {
    if (key.includes(normalizedCategory) || normalizedCategory.includes(key)) {
      return products;
    }
  }
  return [];
}
