/**
 * Slug → French product title. Only entries that differ from the English title
 * are listed here; unlisted slugs keep their original title.
 */
const PRODUCT_TITLE_FR = {
  // ── Nail Polish / Color families ──
  'cream-colors': "CREAM COLOR'S",
  'pearl-colors': "PEARL COLOR'S",
  'white-shades': 'Teintes blanches',
  'nude-shades': 'Teintes nudes',
  'pink-shades': 'Teintes roses',
  'red-shades': 'Teintes rouges',
  'coral-shades': 'Teintes corail',
  'orange-shades': 'Teintes orange',
  'purple-shades': 'Teintes violettes',
  'burgundy-shades': 'Teintes bordeaux',
  'blue-shades': 'Teintes bleues',
  'green-shades': 'Teintes vertes',
  'yellow-shades': 'Teintes jaunes',
  'gold-shades': 'Teintes dorées',
  'brown-shades': 'Teintes brunes',
  'grey-shades': 'Teintes grises',
  'black-shades': 'Teintes noires',
  'sparkly-shades': 'Teintes scintillantes',
  'the-basics': 'Les essentiels',
  'bio-colors': 'BIO COLOR\'S',

  // ── Collections ──
  'timeless': 'TIMELESS COLORS',
  'whisper': 'WHISPER COLORS',
  'terra-topia': 'TERRA TOPIA COLORS',
  'yummy': 'YUMMY COLORS',

  // ── Nail polish accessories ──
  'hydra-base-coat': 'BASE PROTECTRICE HYDRA',
  'mavala-002-protective-base-coat': 'MAVALA 002 BASE PROTECTRICE',
  'gel-finish-top-coat': 'TOP COAT FINI GEL',
  'star-top-coat': 'TOP COAT ÉTOILÉ',
  'colorfix': 'COLORFIX',
  'mavadry': 'MAVADRY',
  'mavadry-spray': 'MAVADRY SPRAY',
  'oil-seal-dryer': 'SÉCHEUR OIL SEAL',
  'blue-nail-polish-remover': 'DISSOLVANT BLEU',
  'pink-nail-polish-remover': 'DISSOLVANT ROSE',
  'crystal-nail-polish-remover': 'DISSOLVANT CRYSTAL',
  'thinner-for-nail-polish': 'DILUANT POUR VERNIS',
  'nail-polish-remover-pads': 'LINGETTES DISSOLVANTES',
  'correcteur-pen': 'STYLO CORRECTEUR',

  // ── Nail care / treatment ──
  'mavala-scientifique-k': 'MAVALA SCIENTIFIQUE K+',
  'mavala-scientifique-k-pen': 'MAVALA SCIENTIFIQUE K+ STYLO',
  'mavala-scientifique-1': 'MAVALA SCIENTIFIQUE',
  'mavala-scientifique-pen': 'MAVALA SCIENTIFIQUE STYLO',
  'nailactan-1': 'NAILACTAN',
  'mava-flex-1': 'MAVA-FLEX',
  'mavaderma': 'MAVADERMA',
  'nail-shield': 'NAIL SHIELD',
  'ridge-filler': 'COMBLE-STRIES',
  'mava-white': 'MAVA-WHITE',
  'mava-strong': 'MAVA-STRONG',
  'mavapen': 'MAVAPEN',
  'cuticle-remover': 'ADOUCISSANT CUTICULES',
  'cuticle-cream': 'CRÈME CUTICULES',
  'cuticle-oil': 'HUILE CUTICULES',
  'cuticle-care': 'KIT SOINS CUTICULES',
  'lightening-nail-scrub': 'MASQUE GOMMAGE ÉCLAIRCISSANT',
  'mavala-stop': 'MAVALA STOP',
  'mavala-stop-pen': 'MAVALA STOP STYLO',
  'post-artificial-kit': 'KIT POST-ONGLES ARTIFICIELS',
  'nail-white-crayon': 'CRAYON BLANC ONGLES',
  'hoofstick': 'HOOFSTICK',
  'manicure-pill': 'COMPRIMÉ DE MANUCURE',
  'mava-clear': 'MAVA-CLEAR',
  'mava-med': 'MAVA-MED',

  // ── Manicure tools ──
  'emery-boards': 'LIMES À ONGLES',
  'mini-emery-boards': 'MINI LIMES À ONGLES EMOJI',
  'nail-buffer-kit': 'KIT POLISSOIR',
  'nail-brush': 'BROSSE À ONGLES',
  'clippers': 'COUPE-ONGLES',
  'nail-nippers': 'PINCE À ONGLES',
  'scissors': 'CISEAUX À ONGLES',
  'baby-nail-scissors': 'CISEAUX À ONGLES BÉBÉ',
  'straight-cuticle-scissors': 'CISEAUX À CUTICULES',
  'cuticle-nippers': 'PINCE À CUTICULES',
  'manicure-sticks': 'BÂTONNETS DE MANUCURE',
  'manicure-bowl': 'BOL DE MANUCURE',
  'cotton-gloves': 'GANTS DE COTON',
  'french-manicure-kit': 'KIT MANUCURE FRANÇAISE',
  'french-manicure-stickers': 'GUIDES AUTOCOLLANTS MANUCURE FRANÇAISE',
  'professional-manicure-tray': 'PLATEAU DE MANUCURE PROFESSIONNEL',
  'perfect-manicure': 'KIT MANUCURE PARFAITE',
  'mini-manicure-coffret': 'MINI COFFRET MANUCURE',

  // ── Hand care ──
  'hand-cream': 'CRÈME POUR LES MAINS',
  'mava-hand-cream-1': 'MAVA+ CRÈME MAINS',
  'prebiotic-hand-cream': 'CRÈME MAINS PRÉBIOTIQUE',
  'anti-spot-cream-for-hands': 'CRÈME ANTI-TACHES POUR LES MAINS',

  // ── Foot care ──
  'concentrated-foot-bath': 'BAIN DE PIEDS CONCENTRÉ',
  'foot-bath-salts': 'SELS DE BAIN APAISANTS POUR LES PIEDS',
  'smoothing-foot-scrub': 'CRÈME GOMMANTE POUR LES PIEDS',
  'refreshing-foot-gel': 'GEL RAFRAÎCHISSANT POUR LES PIEDS',
  'conditioning-foot-moisturiser': 'CRÈME HYDRATANTE POUR LES PIEDS',
  'hydro-repairing-foot-care': 'SOIN HYDRO-RÉPARATEUR POUR LES PIEDS',
  'deodorising-foot-gel': 'GEL DÉODORISANT POUR LES PIEDS',
  'extra-soft-foot-care': 'DUO SOIN EXTRA DOUX POUR LES PIEDS',
  'talcum-powder': 'TALC POUR LES PIEDS',
  'pedi-pads': 'PEDI-PADS',
  'revitalising-leg-emulsion': 'ÉMULSION REVITALISANTE POUR LES JAMBES',
  'toenail-nippers': 'PINCE À ONGLES D\'ORTEIL',

  // ── Eye beauty ──
  'double-lash': 'DOUBLE-CILS',
  'double-brow': 'DOUBLE-SOURCILS',
  'creamy-mascara': 'MASCARA CRÉMEUX',
  'waterproof-mascara': 'MASCARA WATERPROOF',
  'vl-mascara-waterproof': 'VL MASCARA WATERPROOF',
  'eye-base': 'BASE PAUPIÈRES',
  'satin-eyelid-powder': 'POUDRE SATINÉE PAUPIÈRES',
  'duo-satin-eye-shadow-powder': 'DUO POUDRE SATINÉE PAUPIÈRES',
  'eye-shadow-crayon': 'CRAYON OMBRE À PAUPIÈRES',
  'silky-eye-shadow-waterproof': 'OMBRE À PAUPIÈRES SOYEUSE WATERPROOF',
  'eyebrow-pencil': 'CRAYON À SOURCILS',
  'soft-khol-pencil': 'CRAYON CONTOUR DES YEUX SOFT KHOL',
  'khol-kajal-eye-contour-pencil': 'CRAYON CONTOUR DES YEUX KHOL-KAJAL',
  'liquid-eye-liner': 'EYE LINER LIQUIDE',
  'eye-contour-gel': 'GEL CONTOUR DES YEUX',
  'eye-contour-double-cream': 'DOUBLE CRÈME CONTOUR DES YEUX',
  'bi-phase-make-up-remover': 'DÉMAQUILLANT BI-PHASÉ TOTAL',
  'eye-make-up-remover-lotion': 'LOTION DÉMAQUILLANTE',
  'remover-pads': 'DISQUES DÉMAQUILLANTS YEUX',
  'remover-gel': 'GEL DÉMAQUILLANT',
  'make-up-remover-cotton-pads': 'DISQUES DE COTON DÉMAQUILLANTS',
  'cosmetic-pencil-sharpener': 'TAILLE-CRAYON COSMÉTIQUE',

  // ── Face & Lips ──
  'bb-cream': 'BB CRÈME',
  'dream-foundation': 'FOND DE TEINT DREAM',
  'serum-foundation': 'FOND DE TEINT SÉRUM',
  'mavalia-concealer': 'CORRECTEUR PARFAIT',
  'makeup-corrector': 'STYLO CORRECTEUR MAQUILLAGE',
  'pressed-powder': 'POUDRE COMPACTE',
  'wet-and-dry-powder': 'POUDRE SÈCHE ET HUMIDE',
  'magic-powder': 'POUDRE MAGIQUE',
  'kabuki-brush': 'PINCEAU KABUKI',
  'lip-balm': 'BAUME À LÈVRES',
  'tinted-lip-balm': 'BAUME À LÈVRES TEINTÉ',
  'lip-gloss': 'BRILLANT À LÈVRES',
  'lip-liner-pencil': 'CRAYON CONTOUR DES LÈVRES',
  'lip-shine': 'ROUGE À LÈVRES LIP-SHINE',
  'mavala-lipstick': 'ROUGE À LÈVRES MAVALA',
  'mavalip-lipstick': 'ROUGE À LÈVRES MAVALIP',
  'straight-tweezers': 'PINCE À ÉPILER DORÉE',
  'foaming-cleanser': 'MOUSSE NETTOYANTE PERFECTRICE',
  'cleansing-milk': 'LAIT DÉMAQUILLANT CARESS',
  'caress-toning-lotion': 'LOTION TONIQUE CARESS',
  'perfecting-toning-lotion': 'LOTION TONIQUE PERFECTRICE',
  'micellar-water': 'EAU MICELLAIRE DOUCEUR ALPINE',
  'purifying-mask': 'MASQUE PURIFIANT PERFECTEUR',
  'micro-peel': 'MICRO-PEELING EMBELLISSEUR',
  'sleeping-mask': 'MASQUE DE NUIT MULTI-HYDRATANT',
  'sleeping-mask-baby-skin': 'MASQUE DE NUIT « PEAU DE BÉBÉ » ÉCLAT',
  'snow-mask': 'MASQUE DES NEIGES MULTI-HYDRATANT',
  'rejuvinating-mask': 'MASQUE RAJEUNISSANT',
  'featherlight-cream': 'CRÈME PLUME MULTI-HYDRATANTE',
  'hydra-matt-fluid': 'FLUIDE HYDRA-MAT PERFECTEUR',
  'multi-moisturizing-serum': 'SÉRUM INTENSIF MULTI-HYDRATANT',
  'time-release-system': 'SOIN DE NUIT TIME RELEASE SYSTEM',
  'healthy-glow-serum': 'SÉRUM ÉCLAT VITALISANT',
  'healthy-glow-cream': 'CRÈME DE JOUR ÉCLAT VITALISANT',
  'micro-mist': 'MICRO-BRUME ALPINE VITALISANTE',
  'chronobiological-serum': 'SÉRUM DE JOUR CHRONOBIOLOGIQUE',
  'chronobiological-cream': 'CRÈME DE JOUR CHRONOBIOLOGIQUE',
  'nutrition-essential-serum': 'SÉRUM ESSENTIEL ANTI-ÂGE NUTRITION',
  'nutrition-ultimate-cream': 'CRÈME ULTIME ANTI-ÂGE NUTRITION',
  'nutrition-absolute-night-balm': 'BAUME NUIT ABSOLU ANTI-ÂGE NUTRITION',
  'repairing-night-cream': 'CRÈME RÉPARATRICE DE NUIT',

  // ── Kits & Gift sets ──
  'healthy-glow-kit': 'KIT ESSENTIELS ÉCLAT VITALISANT',
  'multi-moisturizing-kit': 'KIT ESSENTIELS MULTI-HYDRATANT',
  'nutri-elixir-kit-e6dml': 'KIT CHRONOBIOLOGIE LE SECRET DE JEUNESSE',
  'delightful': 'KIT DELIGHTFUL',
  'i-love-mini-colors': "I LOVE MINI COLOR'S",
  'mini-colors-collection-set': "COFFRET COLLECTION MINI COLOR'S",
  'cube': "CUBE 4 COLOR'S",
  'lash-party': 'LASH PARTY POCHETTE',
  'gift-card': 'CARTE CADEAU',
  'magic-tree': 'KIT SAPIN MAGIQUE DE NOËL',

  // ── Body / hair ──
  'tanoa-oil-tiare': 'TANOA HUILE TIARÉ CORPS ET CHEVEUX',

  // ── Size bottles ──
  '10ml-bottles': 'FLACONS 10 ML',
};

/**
 * Return the French product title for a given slug, or null if no
 * translation is available (caller should fall back to English title).
 * @param {string} slug
 * @returns {string | null}
 */
export function getFrTitle(slug) {
  return PRODUCT_TITLE_FR[slug] ?? null;
}

/**
 * Category subtitle translations.
 */
const CATEGORY_FR = {
  'Nail Colour': 'Vernis à ongles',
  'Nail Care': 'Soins des ongles',
  'Eye Beauty': 'Soins des yeux',
  'Face & Lips': 'Visage et lèvres',
  'Hand care': 'Soins des mains',
  'Foot Care': 'Soins des pieds',
  'Gift Sets': 'Coffrets cadeaux',
  'Skincare': 'Soins de la peau',
  'Lip Colour': 'Couleurs lèvres',
  'Lip balm': 'Baume à lèvres',
  'Eyebrows & Lashes': 'Sourcils et cils',
  'Eye Colour': 'Couleurs yeux',
  'Complexion': 'Teint',
  'Manicure Essentials': 'Essentiels de manucure',
  'Nail Repair': 'Réparation des ongles',
  'Cuticle Care': 'Soins des cuticules',
  'Nail Polish Removers': 'Dissolvants',
  'Nail Polish Collections': 'Collections de vernis',
  'Makeup Removers': 'Démaquillants',
  'Hair & Body': 'Cheveux et corps',
};

/**
 * @param {string} category
 * @returns {string | null}
 */
export function getFrCategory(category) {
  return CATEGORY_FR[category] ?? null;
}
