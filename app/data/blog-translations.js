/**
 * French metadata for blog posts (titles, excerpts, optional display dates).
 * Full article bodies live in app/data/blog-content-fr/*.json
 */
export const BLOG_TRANSLATIONS = {
  // Guide pages: their bodies live in app/data/<slug>.js and render from their
  // own routes, so there is no blog-content-fr file for these slugs — only the
  // index-card metadata below.
  // Added 2026-09-19 with the two September guides. Written in French, not
  // translated, so the FR blog index and related-post cards carry French
  // titles rather than falling back to the English ones.
  'why-do-i-bite-my-nails': {
    title: 'Pourquoi vous vous rongez les ongles : un réflexe, pas un choix',
    excerpt:
      "Se ronger les ongles est un comportement automatique, pas une décision — et rarement un signe d'anxiété ou de TOC. Ce que dit la recherche sur les causes, pourquoi décider d'arrêter ne marche pas, et ce qui marche.",
    date: '19 SEPTEMBRE 2026',
    seoTitle: 'Pourquoi je me ronge les ongles ?',
  },
  'yellow-nails-after-polish': {
    title: 'Pourquoi les ongles jaunissent sous le vernis',
    excerpt:
      "Le pigment du vernis pénètre les couches superficielles de l'ongle et rien ne l'en dissout. Ce que le blanchiment fait vraiment, la version blanche et crayeuse qu'on confond avec une mycose, ce qui aggrave la tache suivante, et la seule habitude qui l'évite.",
    date: '19 SEPTEMBRE 2026',
    seoTitle: 'Ongles jaunes après le vernis : que faire',
  },
  'prostaglandin-free-lash-serum': {
    title: 'Un sérum à cils peut-il changer la couleur des yeux ?',
    excerpt:
      "Certains oui : ceux qui contiennent des analogues de prostaglandines, une classe d'ingrédients que Santé Canada interdit dans les cosmétiques. Ce qu'elle fait, quels effets s'inversent et lesquels non, comment lire une étiquette en trente secondes, et la routine de 8 semaines avec un sérum qui n'en contient pas.",
    date: '29 AOÛT 2026',
    seoTitle: 'Sérum à cils et couleur des yeux',
  },
  'nail-growth-plan': {
    title: 'Pourquoi vos ongles ne poussent pas : la cure de 6 semaines',
    excerpt:
      "Vos ongles poussent, presque à coup sûr : vous les perdez au bout plus vite que vous ne les gagnez à la racine. La cure du soir de 6 semaines pour la matrice, à quoi s'attendre quinzaine par quinzaine, et les cinq choses qui vous coûtent de la longueur sans bruit.",
    date: '26 AOÛT 2026',
    seoTitle: 'Ongles qui ne poussent pas : la cure de 6 semaines',
  },
  'strengthen-weak-nails-plan': {
    title: 'Ongles mous et cassants : le plan 12 semaines',
    excerpt:
      "Comment fortifier des ongles mous, cassants ou dédoublés en 12 semaines : la routine, à quoi s'attendre quatre semaines à la fois, les quatre erreurs qui empêchent un durcisseur d'agir, et la récupération après une pose de gel ou de faux ongles.",
    date: '26 AOÛT 2026',
    seoTitle: 'Ongles mous et cassants : le plan 12 semaines',
  },
  // Added 2026-09-04 alongside the two new nail-biting guides, so the French
  // blog index and related-post cards render French titles rather than falling
  // back to the English ones. Written in French, not translated.
  'nail-biting-in-children': {
    title: 'Ongles rongés et succion du pouce chez l’enfant : guide par âge',
    excerpt:
      "Ce qui est normal à chaque âge, pourquoi un vernis amer convient dès 3 ans et pas avant, quoi faire en dessous, la version pour la succion du pouce, et comment l'introduire sans que ce soit une punition.",
    date: '4 SEPTEMBRE 2026',
    seoTitle: 'Ongles rongés chez l’enfant : guide par âge',
  },
  'do-bitter-nail-polishes-work': {
    title: 'Les vernis amers fonctionnent-ils vraiment ? Une réponse honnête',
    excerpt:
      "Ce qu'un vernis amer fait réellement, pourquoi « lequel est le plus amer » est la mauvaise question, les quatre critères sur lesquels le juger à la place, et pour qui ça ne fonctionne pas.",
    date: '4 SEPTEMBRE 2026',
    seoTitle: 'Les vernis amers fonctionnent-ils vraiment ?',
  },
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
  'NAIL REPAIR': 'Réparation des ongles',
  'EYE CARE': 'Soin des yeux',
  'LASH SERUM': 'Sérum à cils',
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
