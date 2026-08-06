/**
 * French copy for the 19 /nail-concern/$slug pages.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * The concern pages were English-only for months. `hreflang` on the English
 * pages self-referenced (`enUrl === frUrl`) purely to avoid pointing at a 404 —
 * a workaround, documented as such in CONTENT-PLAN-2026-H2.md Phase 4b, that
 * told Google there was no French alternate at all. Quebec is a real market,
 * Bill 96 is a real expectation, and these pages are where research-intent
 * traffic is supposed to land. This file is the French half.
 *
 * WHAT LIVES HERE, AND WHY IT IS NOT IN nail-concerns.json
 * -------------------------------------------------------
 * `nail-concerns.json` is scraped source data. Keeping the French in a separate
 * hand-written module means a translator can work in one file without touching
 * the scrape, and a re-scrape cannot silently wipe the translations. Same
 * reasoning as `app/data/blog-content-fr/`.
 *
 * TRANSLATION RULES
 * -----------------
 * 1. Written in French, not translated word-for-word. The July pass established
 *    this the hard way: the "correct" translation is often not what people
 *    type. `ongles mous`, `ongles cassants`, `ongles dédoublés`, `mycose des
 *    ongles` and `ongles rongés` are the searched forms.
 * 2. Product names stay in English — they are proper nouns and appear that way
 *    on the packaging, the PDPs and the French blog.
 * 3. `titleTag` ≤ 70 chars, `metaDescription` ≤ 155. French runs roughly
 *    15–20% longer than English for the same meaning, so these were written to
 *    the limit rather than translated and trimmed afterwards. There is an
 *    assertion for both.
 * 4. `name` mirrors the English visible heading style (uppercase, question
 *    mark) so the EN and FR pages look like twins. `h1` holds the clean
 *    sentence-case version, ready for whenever the English design decision to
 *    stop shouting is made — see the loose end in GSC-CHECKLIST.md.
 * 5. **Medical caution is preserved exactly.** Where the English refers the
 *    reader to a dermatologist, the French does too. `nail-fungus` in
 *    particular keeps its conservative framing and makes no efficacy claim
 *    beyond what MAVALA's own copy states.
 */

export const NAIL_CONCERN_FR = {
  'healthy-nail': {
    name: 'ONGLE EN SANTÉ ?',
    h1: 'Ongles en santé',
    titleTag: 'Garder des ongles en santé : la routine | MAVALA',
    metaDescription:
      'Un ongle en santé est ferme et souple à la fois. La routine MAVALA pour préserver cet état : base protectrice, top coat et séchage rapide.',
    concern:
      "Un ongle en santé est ferme sans être rigide : assez résistant pour encaisser les chocs du quotidien sans se fendre ni s'ébrécher. Sa surface est lisse, avec un éclat naturel discret, son bord libre est net, et il ne pèle ni ne s'effrite au bout. C'est l'état de référence, celui qui vaut la peine d'être protégé.",
    solution:
      "Même des ongles en santé méritent une routine qui préserve l'acquis. Appliquez la base protectrice Mavala 002 avant toute couleur pour empêcher les pigments de tacher l'ongle et prolonger la tenue de la manucure. Terminez avec le top coat Colorfix, une couche de protection de plus contre l'écaillage. Quand le temps manque, Mavadry Spray donne un séchage express ; et pour celles qui veulent du soin en plus de la vitesse, Oil Seal Dryer nourrit les cuticules tout en fixant la manucure.",
    primaryTerms: [
      'ongles en santé',
      'routine soin des ongles',
      'base protectrice ongles',
      'top coat protecteur',
    ],
  },

  'dry-nail': {
    name: 'ONGLE SEC ?',
    h1: 'Ongles secs',
    titleTag: 'Ongles secs et cassants : quoi faire | MAVALA Canada',
    metaDescription:
      'Un ongle sec casse et pèle au lieu de plier. Nourrir la racine avec Nailactan, hydrater avec Mava-Flex et protéger avec Hydra-Base Coat.',
    concern:
      "Un ongle sec est cassant par nature : il casse, pèle et s'effrite au lieu de plier sous la pression. Cette condition traduit souvent une nutrition insuffisante au niveau de la matrice, que ce soit par des carences alimentaires ou par des contacts répétés avec des substances agressives — détergents et produits ménagers — qui dépouillent l'ongle de son hydratation naturelle.",
    solution:
      "Les ongles secs ont besoin d'être nourris là où ça compte. Massez la crème nutritive Nailactan sur la base de l'ongle chaque soir pour apporter à la racine les protéines et les vitamines qui reconstruisent souplesse et solidité de l'intérieur. Avant toute manucure, appliquez Hydra-Base Coat pour retenir l'hydratation et créer une barrière entre l'ongle et les agressions extérieures. Deux fois par semaine, passez le sérum Mava-Flex sur toute la surface de l'ongle pour un apport d'hydratation en profondeur, et terminez chaque manucure avec le top coat Colorfix.",
    primaryTerms: [
      'ongles secs',
      'ongles cassants que faire',
      'crème nutritive ongles',
      'hydrater les ongles',
    ],
  },

  'soft-nail': {
    name: 'ONGLE MOU ?',
    h1: 'Ongles mous',
    titleTag: 'Durcisseur pour ongles mous qui plient | MAVALA Canada',
    metaDescription:
      "Un ongle mou plie et se déchire au lieu de casser net. Comment un durcisseur sans formaldéhyde agit sur le bord libre, et quel soin MAVALA choisir.",
    concern:
      "Un ongle mou plie à la moindre pression et se déchire au lieu de casser net — une fragilité frustrante qui rend presque impossible de garder de la longueur. Les carences en vitamines et en minéraux sont la cause la plus fréquente, mais la maladie peut aussi, avec le temps, affecter la densité et la résistance de l'ongle.",
    solution:
      "Les ongles mous ont besoin d'un renfort structurel, de l'extérieur vers l'intérieur. Appliquez Mavala Scientifique K+ sur le bout des ongles pour durcir et fortifier le bord libre, là où la mollesse fait le plus de dégâts. Avant la manucure, utilisez la base fortifiante Mava-Strong pour renforcer et protéger l'ongle. Complétez avec la crème nourrissante Nailactan massée sur la base de l'ongle chaque soir : elle apporte les nutriments qui soutiennent la pousse d'ongles progressivement plus solides.",
    primaryTerms: [
      'ongles mous',
      'durcisseur ongles',
      'durcisseur ongles sans formaldéhyde',
      'ongles qui plient',
      'fortifiant ongles',
    ],
  },

  'thin-nail': {
    name: 'ONGLE MINCE ?',
    h1: 'Ongles minces',
    titleTag: 'Ongles minces et fragiles : les renforcer | MAVALA',
    metaDescription:
      'Des ongles minces cassent et se dédoublent au moindre geste. Renforcer le plateau avec Mava-Strong et nourrir la matrice avec Nailactan.',
    concern:
      "Les ongles minces sont fragiles par structure : ils cassent, se dédoublent et pèlent même lors d'activités quotidiennes anodines. La cause est le plus souvent une carence alimentaire en calcium, en minéraux et en vitamines, mais la maladie peut aussi réduire l'épaisseur et la résistance de l'ongle. Les ongles minces demandent un soin constant qui agit à la fois sur l'ongle et sur la matrice.",
    solution:
      "Reconstruire un ongle mince demande deux gestes : protéger au-dessus, nourrir en dessous. Utilisez la base fortifiante Mava-Strong avant chaque manucure pour renforcer l'ongle et le protéger des dédoublements et des cassures. Chaque soir, massez la crème nutritive Nailactan sur la base de l'ongle pour apporter à la racine les protéines et les vitamines nécessaires à une pousse plus dense. Terminez vos manucures avec le Gel Finish Top Coat : sa formule plus épaisse ajoute une résistance visible et une brillance intense.",
    primaryTerms: [
      'ongles minces',
      'ongles fragiles',
      'renforcer les ongles',
      'base fortifiante ongles',
    ],
  },

  'damaged-brittle-nail': {
    name: 'ONGLE ABÎMÉ, CASSANT ?',
    h1: 'Ongles abîmés et cassants',
    titleTag: 'Réparer des ongles abîmés après le gel | MAVALA',
    metaDescription:
      "Ongles abîmés après des faux ongles ou du gel : nourrir la racine avec Nailactan et protéger le plateau avec Hydra-Base Coat pendant la repousse.",
    concern:
      "Un ongle cassant a perdu ses trois qualités essentielles : l'éclat, l'élasticité et la résistance. Il casse au lieu de plier, paraît terne plutôt que lumineux, et se dégrade un peu plus à chaque contact avec l'eau ou les détergents. Les carences alimentaires en sont la cause la plus fréquente, mais l'exposition répétée à des substances agressives accélère nettement les dégâts.",
    solution:
      "Restaurer un ongle cassant, c'est traiter la racine et protéger le plateau en même temps. Chaque soir, massez la crème Nailactan sur la base de l'ongle pour contrer la sécheresse et reconstruire progressivement la souplesse en apportant les éléments nourrissants directement à la racine. Pour la protection quotidienne, appliquez Hydra-Base Coat comme base hydratante avant toute couleur : elle crée un bouclier qui préserve les ongles abîmés d'une déshydratation supplémentaire. Terminez avec le top coat Colorfix, une défense de plus qui garde la manucure — et les ongles — intacts plus longtemps.",
    primaryTerms: [
      'ongles abîmés',
      'réparer ongles après gel',
      'réparer ongles après faux ongles',
      'ongles cassants',
    ],
  },

  'lightly-ridged-nail': {
    name: 'ONGLE LÉGÈREMENT STRIÉ ?',
    h1: 'Ongles légèrement striés',
    titleTag: 'Ongles striés : nourrir la racine | MAVALA Canada',
    metaDescription:
      "Les stries de l'ongle se forment à la racine. Nourrir la matrice chaque soir avec Nailactan pour une repousse à la surface plus régulière.",
    concern:
      "Un ongle strié présente des irrégularités de surface visibles : de fines rainures qui courent dans le sens de la longueur, de la matrice vers le bout. Souvent purement esthétiques, elles peuvent aussi accompagner certaines affections dermatologiques ou simplement le vieillissement, quand le renouvellement cellulaire à la racine devient moins efficace.",
    solution:
      "Un ongle plus lisse se prépare à la racine. Appliquez la crème de soin Nailactan sur la base de l'ongle chaque soir pour apporter les nutriments concentrés qui soutiennent une meilleure formation de la kératine. Utilisée avec constance, la racine est mieux outillée pour produire un ongle à la surface plus régulière — une amélioration qui se construit application après application.",
    primaryTerms: [
      'ongles striés',
      'stries sur les ongles',
      'ongles rainurés',
    ],
  },

  'splitting-breaking-nail': {
    name: 'ONGLE QUI SE DÉDOUBLE, QUI CASSE ?',
    h1: 'Ongles qui se dédoublent et qui cassent',
    titleTag: 'Ongles qui se dédoublent et cassent | MAVALA Canada',
    metaDescription:
      'Le bord libre casse avant de pouvoir pousser. Durcir le bout avec Scientifique K+, renforcer avec Mava-Strong, nourrir avec Nailactan.',
    concern:
      "Un ongle au bord libre fragile est en danger permanent : il accroche partout, se dédouble à la moindre pression et casse avant d'avoir atteint la longueur souhaitée. Les carences alimentaires et l'exposition excessive à l'eau et aux produits nettoyants forts sont les déclencheurs les plus fréquents ; ils érodent la structure de l'ongle en partant du bout.",
    solution:
      "Un bout d'ongle fragile demande un renfort ciblé là où la casse commence. Appliquez Mavala Scientifique K+ directement sur le bout des ongles pour durcir et fortifier le bord libre. Avant chaque manucure, utilisez la base fortifiante Mava-Strong pour renforcer l'ongle sur toute sa surface et prévenir le dédoublement par en dessous. Complétez avec la crème nourrissante Nailactan massée sur la base chaque soir : elle améliore la souplesse et l'élasticité à la racine, une réparation durable qui pousse avec l'ongle.",
    primaryTerms: [
      'ongles qui se dédoublent',
      'ongles qui cassent',
      'ongles dédoublés',
      'renforcer le bord libre',
    ],
  },

  'bitten-nail': {
    name: 'ONGLE RONGÉ ?',
    h1: 'Ongles rongés',
    titleTag: 'Arrêter de se ronger les ongles (onychophagie) | MAVALA',
    metaDescription:
      "Se ronger les ongles est un réflexe, pas une décision. Comment le vernis amer Mavala Stop interrompt l'habitude, et comment réparer les dégâts.",
    concern:
      "Se ronger les ongles n'est presque jamais un choix conscient : c'est une habitude ancrée, souvent depuis l'enfance, qui refait surface automatiquement dans les moments de stress, de concentration ou de simple réflexe — à un feu rouge, au téléphone, ou dès que les mains ne font rien. Le résultat : des ongles chroniquement courts et abîmés, et une peau irritée autour de l'ongle. Le terme clinique est l'onychophagie.",
    solution:
      "Briser l'habitude commence par le bon dissuasif. Mavala Stop est le vernis amer suisse d'origine : il s'applique comme un soin incolore et agit par son goût amer persistant (Bitrex), une réponse immédiate et sans danger qui rend le geste de porter les doigts à la bouche profondément désagréable. Convient aux adultes et aux enfants à partir de 3 ans ; testé dermatologiquement, végane, sans formaldéhyde ni parabènes. À mesure que les ongles repoussent, Nail Shield les renforce mécaniquement grâce à des fibres de nylon. Enfin, un massage quotidien de l'huile nutritive Mavaderma sur la base de l'ongle stimule la circulation et favorise une repousse plus solide.",
    primaryTerms: [
      'ongles rongés',
      'arrêter de se ronger les ongles',
      'onychophagie',
      'vernis amer',
      'stop ongles rongés',
    ],
  },

  'slow-growing-nail': {
    name: 'ONGLE À POUSSE LENTE ?',
    h1: 'Ongles à pousse lente',
    titleTag: 'Faire pousser les ongles plus vite | MAVALA Canada',
    metaDescription:
      "La pousse part de la racine, nourrie par la circulation. Masser l'huile Mavaderma sous la lunule chaque jour pour stimuler la matrice.",
    concern:
      "Quand les ongles poussent lentement, le moindre dommage met beaucoup plus de temps à disparaître — et le chemin vers des ongles sains paraît interminable. La cause peut être héréditaire, mais une pousse lente est aussi fréquemment liée à une mauvaise circulation, à la maladie ou à des carences qui empêchent la matrice de travailler à plein régime.",
    solution:
      "Les ongles à pousse lente répondent bien à une stimulation régulière de la base, là où la pousse commence. Appliquez l'huile nutritive Mavaderma chaque jour sur la base de l'ongle et le contour des cuticules, en massant doucement pour activer la circulation et la matrice. Sa formule nourrissante concentrée apporte les nutriments essentiels directement là où l'ongle se forme, pour une pousse progressivement plus active et plus saine.",
    primaryTerms: [
      'faire pousser les ongles',
      'pousse lente des ongles',
      'huile stimulatrice ongles',
      'accélérer la pousse des ongles',
    ],
  },

  'lightly-stained-or-yellow-nail': {
    name: 'ONGLE LÉGÈREMENT TACHÉ OU JAUNI ?',
    h1: 'Ongles légèrement tachés ou jaunis',
    titleTag: 'Éviter les ongles jaunis par le vernis | MAVALA',
    metaDescription:
      "Le jaunissement vient presque toujours du vernis appliqué sans base. La base protectrice Mavala 002 empêche les pigments d'atteindre l'ongle.",
    concern:
      "Les taches légères et le jaunissement de l'ongle sont presque toujours évitables. Les causes les plus fréquentes : l'exposition au tabac et l'habitude d'appliquer le vernis directement sur l'ongle nu, sans barrière protectrice — ce qui laisse les pigments teinter la kératine à chaque application.",
    solution:
      "La prévention est la solution la plus simple. Appliquez toujours la base protectrice Mavala 002 avant toute couleur : sa formule à double action crée une barrière nette entre l'ongle et les pigments, garde les ongles naturellement clairs et prolonge la tenue de la manucure. Faites-en la première étape de chaque manucure, sans exception.",
    primaryTerms: [
      'ongles jaunis',
      'ongles jaunis par le vernis',
      'base protectrice ongles',
      'ongles tachés',
    ],
  },

  'yellow-stained-dull-nail': {
    name: 'ONGLE JAUNE, TACHÉ, TERNE ?',
    h1: 'Ongles jaunes, tachés et ternes',
    titleTag: 'Ongles jaunes et ternes : les régénérer | MAVALA',
    metaDescription:
      "Un ongle jauni fausse le rendu des couleurs. Nourrir la racine chaque soir avec Nailactan pour qu'un ongle clair remplace la partie tachée.",
    concern:
      "Un ongle jauni et taché qui a perdu son éclat naturel n'est pas qu'un problème esthétique : la décoloration modifie le rendu du vernis, transformant les teintes en beiges troubles, en rouges plats ou en tons éteints qui ne reflètent pas la vraie couleur. Le tabac et le vernis appliqué sans base protectrice en sont les causes les plus courantes.",
    solution:
      "Redonner de la clarté à un ongle taché passe par la régénération à la source. Chaque soir, massez la crème de soin Nailactan sur la base de l'ongle pour nourrir la racine en acides aminés et en vitamines qui favorisent la pousse d'un ongle neuf et clair. Avec de la constance, l'ongle sain remplace progressivement la partie décolorée, et l'aspect lumineux revient de la base vers le bout.",
    primaryTerms: [
      'ongles jaunes',
      'ongles ternes',
      'ongles tachés',
      'redonner de l’éclat aux ongles',
    ],
  },

  'overgrown-cuticles': {
    name: 'CUTICULES ENVAHISSANTES ?',
    h1: 'Cuticules envahissantes',
    titleTag: 'Repousser les cuticules sans les couper | MAVALA',
    metaDescription:
      'Cuticules envahissantes et envies : les dissoudre avec Cuticle Remover, les repousser en douceur, puis nourrir avec Cuticle Cream et Cuticle Oil.',
    concern:
      "Des cuticules envahissantes masquent le contour naturel de l'ongle et donnent une allure moins soignée. Laissé sans entretien, l'excès de peau finit par se fendre en envies douloureuses. Certaines personnes y sont prédisposées, mais le plus souvent le problème vient d'un manque d'hydratation et d'un entretien irrégulier.",
    solution:
      "Une routine cuticules constante suffit à garder le contour de l'ongle net et sain. Appliquez Cuticle Remover pour dissoudre l'excès de peau en toute sécurité : les cuticules se repoussent ensuite en douceur, sans forcer et sans couper. Enchaînez avec Cuticle Cream pour assouplir et nourrir la peau autour de l'ongle, puis Cuticle Oil pour retenir l'hydratation et prévenir la sécheresse qui mène aux envies. Faites-en un rituel hebdomadaire : la différence se voit vite.",
    primaryTerms: [
      'cuticules envahissantes',
      'repousser les cuticules',
      'envies aux ongles',
      'soin des cuticules',
    ],
  },

  'thick-inflexible-nail': {
    name: 'ONGLE ÉPAIS, PEU FLEXIBLE ?',
    h1: 'Ongles épais et peu flexibles',
    titleTag: 'Ongles épais et rigides : les assouplir | MAVALA',
    metaDescription:
      "Un ongle trop dur n'est pas un ongle fort. Le sérum hydratant Mava-Flex, deux fois par semaine, redonne de la souplesse au plateau.",
    concern:
      "Un ongle épais et rigide se forme quand la kératine s'imprègne d'un excès de calcium ou de silicium — un état parfois associé à des changements circulatoires ou à l'artériosclérose, et fréquent chez les personnes qui effectuent des travaux manuels intensifs. L'ongle perd sa souplesse et devient de plus en plus difficile à entretenir.",
    solution:
      "Un ongle épais et peu flexible répond avant tout à un traitement hydratant ciblé et régulier. Passez le sérum hydratant Mava-Flex sur toute la surface de l'ongle deux fois par semaine, massez doucement et laissez pénétrer toute la nuit : l'hydratation en profondeur restaure progressivement la souplesse. Pour la manucure, appliquez Hydra-Base Coat afin de protéger et d'hydrater l'ongle avant la couleur, puis terminez avec le top coat Colorfix. Utilisez Oil Seal Dryer pour fixer la manucure rapidement, sans ajouter d'épaisseur à des ongles déjà naturellement épais.",
    primaryTerms: [
      'ongles épais',
      'ongles trop durs',
      'assouplir les ongles',
      'sérum hydratant ongles urée',
    ],
  },

  'nail-with-longitudinal-grooves': {
    name: 'ONGLE AVEC SILLONS LONGITUDINAUX ?',
    h1: 'Ongles avec sillons longitudinaux',
    titleTag: 'Sillons longitudinaux sur les ongles | MAVALA Canada',
    metaDescription:
      "Des sillons dans le sens de la longueur qui fendent au bout. Nourrir la matrice avec Nailactan, et consulter si les sillons persistent.",
    concern:
      "Les sillons longitudinaux sont des rainures parallèles qui parcourent l'ongle sur toute sa longueur, de la matrice au bord libre. Quand elles atteignent le bout, elles peuvent se fendre et donner un aspect irrégulier. Plus fréquents avec l'âge, à mesure que le renouvellement cellulaire ralentit, ils peuvent aussi signaler certaines affections, dont le lichen plan ou une insuffisance rénale.",
    solution:
      "Améliorer des sillons longitudinaux commence par nourrir la racine, là où la forme de chaque nouvel ongle se décide. Appliquez la crème de soin Nailactan sur la base de l'ongle chaque soir pour apporter une nutrition ciblée qui soutient une formation plus régulière. Si les sillons persistent ou s'aggravent, nous vous recommandons de consulter un dermatologue pour un diagnostic complet et un traitement adapté.",
    primaryTerms: [
      'sillons longitudinaux ongles',
      'rainures sur les ongles',
      'ongles striés en longueur',
    ],
  },

  'nail-with-transversal-grooves': {
    name: 'ONGLE AVEC SILLONS TRANSVERSAUX ?',
    h1: 'Ongles avec sillons transversaux',
    titleTag: 'Sillons transversaux sur les ongles | MAVALA Canada',
    metaDescription:
      "Les sillons horizontaux gardent la trace d'un événement passé et repoussent avec l'ongle. Nourrir la matrice, et consulter s'ils reviennent.",
    concern:
      "Les sillons transversaux traversent l'ongle à l'horizontale et proviennent généralement d'un événement perturbateur au niveau de la matrice : une infection importante, un traumatisme ou une maladie. En cas d'affection récurrente comme l'eczéma, ou de traumatismes répétés lors des manucures, des ondulations peuvent apparaître, séparées par des zones de pousse normale.",
    solution:
      "Un sillon horizontal est la trace d'une perturbation passée — et il finira par pousser vers le bout, avec le bon soutien. Massez la crème de soin Nailactan sur la base de l'ongle chaque soir pour nourrir la matrice et favoriser une repousse plus régulière. Si les sillons persistent ou reviennent, nous vous recommandons de consulter un dermatologue pour un diagnostic complet et un plan de traitement personnalisé.",
    primaryTerms: [
      'sillons transversaux ongles',
      'lignes horizontales ongles',
      'ongles ondulés',
    ],
  },

  'nail-with-spotted-erosion': {
    name: 'ONGLE AVEC ÉROSION PONCTUÉE ?',
    h1: 'Ongles avec érosion ponctuée',
    titleTag: 'Érosion ponctuée des ongles (psoriasis) | MAVALA',
    metaDescription:
      "De petites dépressions à la surface de l'ongle, souvent liées au psoriasis. Soutenir la pousse avec Nailactan et consulter un dermatologue.",
    concern:
      "L'érosion ponctuée se présente sous forme de petites dépressions dispersées à la surface de l'ongle, variables en taille, en nombre et en emplacement. Elle est fréquemment associée à des affections cutanées comme le psoriasis, et peut aller de presque imperceptible à très visible selon la condition sous-jacente.",
    solution:
      "Même si l'érosion ponctuée reflète souvent une affection générale, soutenir une pousse saine depuis la racine reste toujours utile. Appliquez la crème nourrissante Nailactan sur la base de l'ongle chaque soir pour favoriser le développement d'un ongle plus sain à partir de la matrice. Si la situation persiste ou s'aggrave, nous vous recommandons de consulter un dermatologue pour un diagnostic complet et un traitement approprié.",
    primaryTerms: [
      'érosion ponctuée ongles',
      'ongles psoriasis',
      'petits trous dans les ongles',
    ],
  },

  'white-or-white-spotted-nail': {
    name: 'ONGLE BLANC OU TACHETÉ DE BLANC ?',
    h1: 'Ongles blancs ou tachetés de blanc',
    titleTag: 'Taches blanches sur les ongles (leuconychie) | MAVALA',
    metaDescription:
      "Les taches blanches viennent le plus souvent d'un petit choc et repoussent d'elles-mêmes. Soutenir le renouvellement avec Nailactan.",
    concern:
      "Connues médicalement sous le nom de leuconychie, les taches blanches sur l'ongle sont très courantes — le plus souvent le résultat d'un petit traumatisme, comme un choc ou une manucure trop appuyée. L'hérédité et, plus rarement, des causes internes comme les menstruations ou une maladie générale peuvent aussi être en cause.",
    solution:
      "Les taches blanches disparaissent généralement d'elles-mêmes en repoussant, mais une routine de soin aide l'ongle à ressortir en meilleure santé. Massez la crème nutritive Nailactan sur la base de l'ongle chaque soir pour soutenir un renouvellement sain. Pour la manucure, appliquez la base protectrice Mavala 002, posez ensuite votre couleur, et terminez avec le top coat Colorfix pour une tenue durable et une belle brillance.",
    primaryTerms: [
      'taches blanches ongles',
      'leuconychie',
      'points blancs sur les ongles',
    ],
  },

  'black-or-brown-nail': {
    name: 'ONGLE NOIR OU BRUN ?',
    h1: 'Ongles noirs ou bruns',
    titleTag: 'Ongle noir ou brun : identifier la cause | MAVALA',
    metaDescription:
      "Une coloration noire ou brune peut être chimique, liée au tabac, à une maladie ou à une mycose. Identifier l'origine avant de traiter.",
    concern:
      "Une coloration noire ou brune de l'ongle peut résulter d'une exposition professionnelle à des substances comme le permanganate de potassium, le nitrate d'argent, les teintures capillaires ou des vernis très pigmentés. Le tabac, une maladie générale et les infections fongiques peuvent aussi en être la cause. Comme l'origine varie beaucoup, il est important de l'identifier avant de traiter.",
    solution:
      "Quand la coloration est d'origine cosmétique, un soin ciblé et une couleur protectrice aident à gérer l'apparence pendant que l'ongle neuf pousse. Appliquez la base protectrice Mavala 002 pour isoler l'ongle avant toute couleur, posez ensuite la teinte de votre choix, et scellez avec le top coat Colorfix. Si la coloration pourrait être liée à une maladie ou à une affection générale, nous vous recommandons de consulter un dermatologue pour un diagnostic et un traitement appropriés.",
    primaryTerms: [
      'ongle noir',
      'ongle brun',
      'coloration des ongles',
      'ongle qui noircit',
    ],
  },

  // Kept deliberately conservative, exactly as the English is. No efficacy or
  // cure claim beyond MAVALA's own product copy, and the referral to a
  // professional stays. See SEO-RESEARCH-PASS-2.md — `nail fungus` is a paid
  // negative keyword while this page stays indexable, which is intentional.
  'nail-fungus': {
    name: 'MYCOSE DES ONGLES ?',
    h1: 'Mycose des ongles',
    titleTag: 'Mycose des ongles : traiter tôt | MAVALA Canada',
    metaDescription:
      "La mycose épaissit et décolore l'ongle et se propage facilement. Comment MAVA-MED s'applique, et quand consulter plutôt que de traiter seul.",
    concern:
      "La mycose des ongles — appelée cliniquement onychomycose — est une infection courante qui touche l'ongle et provoque décoloration, épaississement et fragilité progressive. L'ongle peut virer au jaune, au brun ou au blanc, et devenir friable ou déformé avec le temps. Les champignons prospèrent dans les milieux chauds et humides et se transmettent facilement d'un ongle à l'autre. On les contracte souvent dans les espaces partagés : piscines, vestiaires de gym, ou chaussures prêtées. Sans traitement, l'infection peut s'aggraver, devenir douloureuse et se révéler de plus en plus difficile à résoudre.",
    solution:
      "MAVA-MED est une solution antifongique conçue spécifiquement pour les infections fongiques de l'ongle. Son complexe « Instant Killer » agit directement sur les champignons, freine la propagation et soutient la guérison de l'ongle. Enrichie d'huiles essentielles de lavande et d'eucalyptus, d'acide lactique et d'urée, elle crée un environnement hostile à la prolifération fongique tout en nourrissant et en protégeant l'ongle pendant le traitement. Appliquez MAVA-MED deux fois par jour sur des ongles propres et bien secs. Poursuivez avec constance pendant plusieurs semaines, jusqu'à ce que l'infection soit résorbée et qu'une repousse saine soit clairement visible. En cas d'infection sévère ou persistante, nous vous recommandons de consulter un dermatologue pour un diagnostic complet et un suivi professionnel.",
    primaryTerms: [
      'mycose des ongles',
      'onychomycose',
      'champignon ongle',
      'traitement mycose ongle',
      'mycose ongle pied',
    ],
  },
};
