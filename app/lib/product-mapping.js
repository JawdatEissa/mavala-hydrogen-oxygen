/**
 * Product mapping for blog images to product URLs (Remix parity).
 * @typedef {{ keywords: string[]; handle: string; title: string }} ProductMapping
 */

/** @type {ProductMapping[]} */
export const PRODUCT_MAPPINGS = [
  // Pantone article shades — link to the shade-family browsing page with the
  // featured shade preselected (?shade=…). Availability verified Jul 20, 2026.
  {keywords: ['49 white', '49white'], handle: 'white-shades?shade=mavala-shade-49-white', title: 'Mavala 49 White'},
  {keywords: ['geneve', '22 geneve', '022', '22geneve'], handle: 'white-shades?shade=mavala-shade-22-geneve', title: 'Mavala 22 Geneve'},
  {keywords: ['pure diamond', 'purediamond', '213purediamond'], handle: 'grey-shades?shade=mavala-shade-213-pure-diamond', title: 'Mavala 213 Pure Diamond'},
  {keywords: ['abu dhabi', 'abudhabi', '4abudhabi'], handle: 'white-shades?shade=mavala-shade-4-abu-dhabi', title: 'Mavala 4 Abu Dhabi'},
  {keywords: ['minsk', '218minsk'], handle: 'cream-colors?shade=mavala-shade-218-minsk', title: 'Mavala 218 Minsk'},
  {keywords: ['duchess rose', 'duchessrose', '132duchessrose'], handle: 'cream-colors?shade=mavala-shade-132-duchess-rose', title: 'Mavala 132 Duchess Rose'},
  {keywords: ['lisboa', '9lisboa'], handle: 'pearl-colors?shade=mavala-shade-9-lisboa', title: 'Mavala 9 Lisboa'},
  {keywords: ['bordeaux', '69bordeaux'], handle: 'red-shades?shade=mavala-shade-69-bordeaux', title: 'Mavala 69 Bordeaux'},
  // Legacy article shades — OOS or absent PDPs; route to the White Shades family page
  {keywords: ['white orchid', '257', 'orchid', 'whiteorchid'], handle: 'white-shades', title: 'White Shades'},
  {keywords: ['izmir', '47 izmir', '047', '47izmir'], handle: 'white-shades', title: 'White Shades'},
  {keywords: ['lotus', '399', '399 lotus', '399lotus'], handle: 'white-shades', title: 'White Shades'},
  {keywords: ['windsor', '993', '993windsor'], handle: 'nude-shades', title: 'Nude Shades'},
  {keywords: ['mava-strong', 'mava strong', 'mavastrong', 'mava-strong-1'], handle: 'mava-strong', title: 'Mava-Strong'},
  {keywords: ['nailactan'], handle: 'nailactan-1', title: 'Nailactan'},
  {keywords: ['scientifique', 'nail hardener', 'mavalascientifique', 'scientifiquekplus'], handle: 'mavala-scientifique-k', title: 'Mavala Scientifique K+'},
  {keywords: ['cuticleremover', 'cuticle remover', 'mavalacuticleremover'], handle: 'cuticle-remover', title: 'Cuticle Remover'},
  {keywords: ['cuticle oil', 'cuticleoil'], handle: 'cuticle-oil', title: 'Cuticle Oil'},
  // Correcteur Pen and the nail-polish removers 404 on the Hydrogen storefront
  // (verified against mavala.ca, not the Shopify admin API) — send to the
  // Manicure Essentials category instead of a dead PDP.
  {keywords: ['correcteur', 'correcteurpen'], handle: '/nail-care', title: 'Manicure Essentials'},
  {keywords: ['nailpolishremoverpink', 'pink remover', 'pinkremover', 'removerpink'], handle: '/nail-care', title: 'Manicure Essentials'},
  {keywords: ['nailpolishremoverblue', 'blue remover', 'blueremover'], handle: '/nail-care', title: 'Manicure Essentials'},
  {keywords: ['crystalnailpolishremover', 'crystal remover'], handle: '/nail-care', title: 'Manicure Essentials'},
  {keywords: ['prebiotichandcream', 'prebiotic hand cream', 'prebiotichand'], handle: 'prebiotic-hand-cream', title: 'Prebiotic Hand Cream'},
  {keywords: ['mava+extreme', 'mavaextreme', 'mava+ hand', 'mava+handcream', 'extremecareforhands'], handle: 'mava-hand-cream-1', title: 'Mava+ Hand Cream'},
  {keywords: ['smoothingscrubcream', 'smoothing scrub', 'scrubcreamforfeet', 'footscrub'], handle: 'smoothing-foot-scrub', title: 'Smoothing Scrub Cream'},
  // The whole "Complexion" range (Serum Foundation, Perfect Concealer, Magic
  // Powder, Kabuki Brush) is archived and 404s on mavala.ca — verified against
  // the storefront, not the Shopify admin API, on Jul 20 2026. Route that
  // imagery to the live Skincare equivalents instead.
  {keywords: ['serumfoundation', 'serum foundation', 'serumfoundationaward'], handle: 'hydra-matt-fluid', title: 'Perfecting Hydra-Matt Fluid'},
  {keywords: ['perfectconcealer', 'perfect concealer', 'concealer2'], handle: 'hydra-matt-fluid', title: 'Perfecting Hydra-Matt Fluid'},
  {keywords: ['foamingcleanser', 'foaming cleanser'], handle: 'foaming-cleanser', title: 'Perfecting Foaming Cleanser'},
  {keywords: ['toninglotion', 'toning lotion', 'perfectingtoning'], handle: 'perfecting-toning-lotion', title: 'Perfecting Toning Lotion'},
  {keywords: ['tintedlipbalm', 'tinted lip balm', 'lipbalm'], handle: 'tinted-lip-balm', title: 'Tinted Lip Balm'},
  {keywords: ['doublelash', 'double-lash', 'double lash'], handle: 'double-lash', title: 'Double-Lash'},
  {keywords: ['poredetox', 'pore detox', 'purifyingmask', 'poredetoxpurifying'], handle: 'purifying-mask', title: 'Purifying Mask'},
  {keywords: ['hydra-mat', 'hydramat', 'hydramatt', 'hydra-matt', 'usingporedetoxhydra'], handle: 'hydra-matt-fluid', title: 'Hydra-Matt Fluid'},
  // Magic Powder / Kabuki Brush are archived (404) — send to the live eye-beauty
  // bestseller that the rewritten article features instead.
  {keywords: ['magicpowder', 'magic powder', 'kabuki', 'kabukibrush'], handle: 'double-lash', title: 'Double-Lash'},
  // Scissors / manicure pill / manicure tray PDPs are archived on the storefront.
  {keywords: ['manicurescissors', 'nail scissors', 'manicurepill', 'manicuretray'], handle: '/nail-care', title: 'Manicure Essentials'},
  {keywords: ['aquaplus', 'aqua plus', 'sleepingmask', 'aq2bsleepingmask', 'moisturizingsleeping'], handle: 'sleeping-mask', title: 'Sleeping Mask'},
  {keywords: ['eyecontourgel', 'eye contour gel', 'eye gel'], handle: 'eye-contour-gel', title: 'Eye Contour Gel'},
  {keywords: ['eyecontourcream', 'eye contour cream', 'doublecream'], handle: 'eye-contour-double-cream', title: 'Eye Contour Cream'},
  {keywords: ['double-brow', 'doublebrow', 'double brow'], handle: 'double-brow', title: 'Double-Brow'},
  {keywords: ['double-lash', 'doublelash', 'double lash'], handle: 'double-lash', title: 'Double-Lash'},
  {keywords: ['satineyelid', 'satin eyelid', 'eyelidpowder'], handle: 'satin-eyelid-powder', title: 'Satin Eyelid Powder'},
  {keywords: ['kholkajal', 'khol kajal', 'kohl kajal', 'kajal'], handle: 'khol-kajal-eye-contour-pencil', title: 'Khol-Kajal Pencil'},
  // `i-love-mini-colors` 404s and `pop-wave` is a hidden/zero-stock collection.
  // Send Mini Color imagery to Cream Colors — the largest in-stock 5ml family.
  {keywords: ['minicolor', 'mini color', 'popwave', 'newcollection'], handle: 'cream-colors', title: "Cream Color's"},
];

/**
 * @param {string} [altText]
 * @param {string} [filename]
 * @returns {string | null}
 */
export function getProductLink(altText, filename) {
  const searchText = `${altText || ''} ${filename || ''}`.toLowerCase();
  for (const mapping of PRODUCT_MAPPINGS) {
    for (const keyword of mapping.keywords) {
      if (searchText.includes(keyword.toLowerCase())) {
        // A leading slash means the target is a category//landing page rather
        // than a PDP (used when a product is archived on the storefront).
        return mapping.handle.startsWith('/')
          ? mapping.handle
          : `/products/${mapping.handle}`;
      }
    }
  }
  return null;
}

/**
 * @param {string} [altText]
 * @param {string} [filename]
 * @returns {string | null}
 */
export function getProductTitle(altText, filename) {
  const searchText = `${altText || ''} ${filename || ''}`.toLowerCase();
  for (const mapping of PRODUCT_MAPPINGS) {
    for (const keyword of mapping.keywords) {
      if (searchText.includes(keyword.toLowerCase())) {
        return mapping.title;
      }
    }
  }
  return null;
}
