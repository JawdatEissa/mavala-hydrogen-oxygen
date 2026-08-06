/**
 * French metadata for blog posts (titles, excerpts, optional display dates).
 * Full article bodies live in app/data/blog-content-fr/*.json
 */
export const BLOG_TRANSLATIONS = {
  // Guide page: the body lives in app/data/stop-nail-biting-plan.js and renders
  // from its own route, so there is no blog-content-fr file for this slug —
  // only the index-card metadata below.
  'stop-nail-biting-plan': {
    title: 'Comment arrêter de se ronger les ongles : le plan 33 jours',
    excerpt:
      "Comment arrêter de se ronger les ongles en 33 jours : le plan étape par étape avec un vernis amer, à quoi s'attendre semaine par semaine, quoi faire en cas de rechute, et la version pour les enfants et la succion du pouce.",
    date: '6 AOÛT 2026',
    seoTitle: 'Arrêter de se ronger les ongles : plan 33 jours',
  },
  'pantone-color-of-the-year': {
    title:
      'Sophistiqué. Apaisant. Élégamment discret. Couleur Pantone de l\u2019année',
    excerpt:
      'La couleur Pantone 2026 est Cloud Dancer. Découvrez les vernis à ongles blancs et neutres MAVALA en stock, et le durcisseur Scientifique K+.',
    date: '29 DÉC. 2025',
    seoTitle: 'Pantone 2026 Cloud Dancer : vernis blancs',
  },
  'your-care-your-style': {
    title: 'Votre soin. Votre style. Depuis 1959.',
    excerpt:
      'MAVALA, marque de beauté suisse primée de Genève depuis 1959. Découvrez son héritage : soin des ongles, soin des mains et vernis Mini Color.',
    date: '24 DÉC. 2025',
    seoTitle: 'Votre soin. Votre style. MAVALA depuis 1959',
  },
  'power-of-pink': {
    title: 'La campagne The Power of Pink\u2026 unissons nos forces',
    excerpt:
      'MAVALA Canada témoigne sa solidarité pendant le mois Octobre rose. Vernis à ongles roses et soins doux, sécuritaires pendant les traitements.',
    date: '21 OCT. 2025',
    seoTitle: 'The Power of Pink : cancer du sein',
  },
  'breaking-up-with-synthetic-nails': {
    title: 'Rompre avec les ongles synthétiques !',
    excerpt:
      'Après les ongles en gel ou acrylique ? Redonnez force à vos ongles naturels avec les soins suisses MAVALA : durcisseur, huile à cuticules, teintes nude.',
    date: '3 OCT. 2025',
    seoTitle: 'Rompre avec les ongles synthétiques',
  },
  'polka-dot-nails': {
    title: 'L\u2019art des ongles à pois',
    excerpt:
      'Nail art à pois étape par étape : base, vernis Mini Color MAVALA, outil à pois et top coat Colorfix. Un tutoriel manucure facile à faire à la maison.',
    date: '25 SEP. 2025',
    seoTitle: 'L’art des ongles à pois : guide nail art',
  },
  'nail-trends': {
    title: 'Tendances ongles de la nouvelle saison',
    excerpt:
      'Les tendances ongles de la saison : nus, laiteux, néons et pédicures orange — avec les teintes de vernis à ongles suisses MAVALA pour les réaliser.',
    date: '19 AOÛT 2025',
    seoTitle: 'Tendances ongles : nude, laiteux et néon',
  },
  'beauty-myths': {
    title: 'Les règles beauté d\u2019autrefois',
    excerpt:
      'Sept mythes beauté sur le correcteur, les pores, la poudre et les soins des yeux — démystifiés, avec les soins suisses MAVALA qui fonctionnent vraiment.',
    date: '7 AOÛT 2025',
    seoTitle: 'Règles beauté d’autrefois : 7 mythes',
  },
  'a-manicure-for-me': {
    title: 'Plus qu\u2019une manucure, un moment pour moi',
    excerpt:
      'Une manucure maison étape par étape avec les soins suisses MAVALA : limage, cuticules, durcisseur Scientifique K+, couleur et crème pour les mains.',
    date: '3 JUIL. 2025',
    seoTitle: 'Plus qu’une manucure : un moment pour moi',
  },
};

/** Homepage featured six (newest blog posts on landing, excluding index-only newest). */
export const HOMEPAGE_BLOG_SLUGS = [
  'power-of-pink',
  'breaking-up-with-synthetic-nails',
  'polka-dot-nails',
  'nail-trends',
  'beauty-myths',
  'a-manicure-for-me',
];

/** English tag (as stored in blogs.json) → French label for filters and cards. */
export const BLOG_TAG_TRANSLATIONS = {
  BEAUTY: 'Beauté',
  CANCER: 'Cancer',
  GUIDE: 'Guide',
  'NAIL BITING': 'Ongles rongés',
  CHEMOTHERAPY: 'Chimiothérapie',
  FASHION: 'Mode',
  GROOMING: 'Soins personnels',
  HERITAGE: 'Héritage',
  LIFESTYLE: 'Style de vie',
  'MAKE-UP': 'Maquillage',
  'NAIL ART': 'Nail art',
  'NAIL CARE': 'Soins des ongles',
  'NAIL POLISH': 'Vernis à ongles',
  'NEW PRODUCT': 'Nouveau produit',
  PROFESSIONAL: 'Professionnel',
  'SKIN CARE': 'Soins du visage',
  SPRING: 'Printemps',
  SWITZERLAND: 'Suisse',
  TIPS: 'Conseils',
  TRENDS: 'Tendances',
  TUTORIAL: 'Tutoriel',
  WELLNESS: 'Bien-être',
};

export const HOMEPAGE_BLOG_IMAGES = {
  'power-of-pink': '/blog-power-of-pink.jpg',
  'breaking-up-with-synthetic-nails': '/blog-breaking-up-with-synthetics.jpg',
  'polka-dot-nails': '/blog-polka-dots.jpg',
  'nail-trends': '/blog-nail-trends.jpg',
  'beauty-myths': '/blog-beauty-myths.jpg',
  'a-manicure-for-me': '/blog-manicure-for-me.jpg',
};
