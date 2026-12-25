/**
 * FAQ data for hero product PDPs.
 *
 * Every entry carries both EN and FR fields:
 *   question / question_fr  — displayed in the accordion; also used for FAQPage JSON-LD
 *   answer   / answer_fr    — faqJsonLd(qas, 'fr') filters out entries missing FR fields
 *
 * Bill 96 angle: each hero product includes at least one Quebec shipping / French
 * customer-service FAQ, plus answers are kept snippet-ready (lead with the direct
 * answer, then detail) for Google AI Overviews.
 *
 * Sourced from public mavala.com packaging copy and product descriptions.
 * REVIEW BEFORE LAUNCH — all copy below must be reviewed by the brand/distributor team.
 */

const FAQS_BY_HANDLE = {
  // ─────────────────────────────────────────────────────────────────────────
  'mavala-scientifique': [
    {
      question: 'What is Mavala Scientifique?',
      question_fr: 'Qu\'est-ce que MAVALA Scientifique ?',
      answer:
        'Mavala Scientifique is the original nail hardener from MAVALA Switzerland, formulated to help penetrate and harden soft, peeling nails. It has been a signature product since 1959.',
      answer_fr:
        'MAVALA Scientifique est le durcisseur d\'ongles original de MAVALA Suisse, formulé pour pénétrer et durcir les ongles mous et dédoublés. C\'est un soin emblématique de la marque depuis 1959.',
    },
    {
      question: 'How do I use Mavala Scientifique?',
      question_fr: 'Comment utiliser MAVALA Scientifique ?',
      answer:
        'Apply once a week to bare, unpolished nails. Use the built-in applicator to coat each nail tip and free edge. Do not apply to cuticles or skin.',
      answer_fr:
        'Appliquez une fois par semaine sur des ongles nus, sans vernis. Utilisez l\'applicateur intégré pour enduire le bout de chaque ongle et le bord libre. N\'appliquez pas sur les cuticules ni sur la peau.',
    },
    {
      question: 'Is Mavala Scientifique suitable for sensitive nails?',
      question_fr: 'MAVALA Scientifique convient-il aux ongles sensibles ?',
      answer:
        'Yes. Mavala Scientifique is formulated to be gentle yet effective. If you experience any irritation, reduce frequency of use.',
      answer_fr:
        'Oui. MAVALA Scientifique est formulé pour être doux mais efficace. Si vous ressentez une irritation, réduisez la fréquence d\'application.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe répond en français.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'mavala-scientifique-k': [
    {
      question: 'What is the difference between Mavala Scientifique and Scientifique K+?',
      question_fr: 'Quelle est la différence entre MAVALA Scientifique et Scientifique K+ ?',
      answer:
        'Mavala Scientifique K+ contains added keratin to help strengthen and protect nails that are particularly soft or prone to splitting. The original Scientifique focuses on hardening.',
      answer_fr:
        'MAVALA Scientifique K+ contient de la kératine ajoutée pour renforcer et protéger les ongles particulièrement mous ou sujets aux dédoublements. Le Scientifique original se concentre sur le durcissement.',
    },
    {
      question: 'How often should I apply Scientifique K+?',
      question_fr: 'À quelle fréquence dois-je appliquer le Scientifique K+ ?',
      answer:
        'Apply once a week to bare nails, following the same method as the original Scientifique. Allow it to dry completely before applying nail polish.',
      answer_fr:
        'Appliquez une fois par semaine sur des ongles nus, de la même façon que le Scientifique original. Laissez sécher complètement avant d\'appliquer un vernis.',
    },
    {
      question: 'Can I use Scientifique K+ with nail polish?',
      question_fr: 'Puis-je utiliser le Scientifique K+ sous un vernis à ongles ?',
      answer:
        'Yes. Apply Scientifique K+ to bare nails first, let it dry, then apply your base coat and nail polish as usual.',
      answer_fr:
        'Oui. Appliquez d\'abord le Scientifique K+ sur des ongles nus, laissez sécher, puis appliquez votre base et votre vernis à ongles comme à l\'habitude.',
    },
    {
      question: 'Is MAVALA customer service available in French?',
      question_fr: 'Le service à la clientèle MAVALA est-il disponible en français ?',
      answer:
        'Yes. You can reach our team in French by email for any question about your order or our products.',
      answer_fr:
        'Oui. Vous pouvez joindre notre équipe en français par courriel pour toute question sur votre commande ou nos produits.',
    },
    // ── Added 2026-07-24. "mavala nail hardener" is the highest-click branded
    // term in the account (433 clicks / 66 orders). This page is the canonical
    // landing page for it.
    {
      question: 'Which MAVALA nail hardener should I use — Scientifique or Scientifique K+?',
      question_fr:
        'Quel durcisseur MAVALA choisir : Scientifique ou Scientifique K+ ?',
      answer:
        'Both are MAVALA nail hardeners applied only to the free edge of the nail. Scientifique is the original 1959 formula. Scientifique K+ is the keratin-based evolution of it and is the one most people start with today for weak, soft, splitting or peeling nails. Neither is a base coat: they penetrate and harden the nail plate rather than coating it, so they are used once or twice a week on bare nails, not daily.',
      answer_fr:
        'Les deux sont des durcisseurs MAVALA appliqués uniquement sur le bord libre de l\'ongle. Le Scientifique est la formule originale de 1959. Le Scientifique K+ en est l\'évolution à la kératine, et c\'est celui par lequel on commence aujourd\'hui pour des ongles mous, cassants, dédoublés ou qui pèlent. Ce ne sont pas des bases : ils pénètrent et durcissent l\'ongle au lieu de le recouvrir, et s\'utilisent une à deux fois par semaine sur ongles nus.',
    },
    {
      question: 'Is a nail hardener the same as a nail strengthener?',
      question_fr: 'Un durcisseur est-il la même chose qu\'un fortifiant ?',
      answer:
        'They are often used interchangeably, but at MAVALA they are different steps. A nail hardener such as Scientifique K+ acts on the free edge to make the nail plate harder. A strengthening base coat such as Mava-Strong coats the whole nail to reinforce it and support polish. Nails that are hard but brittle and snapping need the opposite of a hardener — Mava-Flex restores flexibility instead.',
      answer_fr:
        'Les deux termes sont souvent confondus, mais chez MAVALA ce sont des étapes différentes. Un durcisseur comme le Scientifique K+ agit sur le bord libre pour rendre l\'ongle plus dur. Une base fortifiante comme Mava-Strong recouvre tout l\'ongle pour le renforcer et soutenir le vernis. Des ongles durs mais cassants ont besoin de l\'inverse d\'un durcisseur : Mava-Flex leur redonne de la souplesse.',
    },
    {
      question: 'How do I fix damaged nails after acrylics or gels?',
      question_fr: 'Comment réparer des ongles abîmés après des faux ongles ou du gel ?',
      answer:
        'Nothing repairs the damaged part of the nail — it has to grow out, which takes about six months for a fingernail. What you can do is protect what is there and harden the new growth. Apply MAVALA Scientifique K+ to the free edge, keep the nails short while they rebuild so there is less leverage to snap them, use a protective base coat under any polish, and nourish the nail root nightly with Nailactan. Avoid another set of enhancements until the natural nail has fully grown back.',
      answer_fr:
        'Rien ne répare la partie abîmée de l\'ongle : elle doit repousser, ce qui prend environ six mois pour un ongle de main. Ce que vous pouvez faire, c\'est protéger l\'existant et durcir la repousse. Appliquez MAVALA Scientifique K+ sur le bord libre, gardez les ongles courts le temps de la reconstruction afin de limiter les effets de levier qui les cassent, utilisez une base protectrice sous tout vernis et nourrissez la racine chaque soir avec Nailactan. Évitez une nouvelle pose tant que l\'ongle naturel n\'a pas entièrement repoussé.',
    },
    {
      // `vegan nail hardener` was dropped in the July pass for want of
      // confirmation. Confirmed by MAVALA Canada 2026-08-26; the live PDP
      // states "Vegan formula". Kept on the PDP rather than the 12-week guide,
      // because product attributes belong to the product page — two identical
      // FAQPage entities on one site help neither.
      question: 'Is Scientifique K+ a vegan nail hardener?',
      question_fr: 'Le Scientifique K+ est-il un durcisseur d\'ongles végane ?',
      answer:
        'Yes. Scientifique K+ is a vegan formula and, like everything MAVALA makes, cruelty-free. It is also formaldehyde-free, phthalate-free, paraben-free and fragrance-free, with 90% of its ingredients of natural origin. Worth noting that vegan is not a blanket claim across the MAVALA range — Double-Lash, for example, contains snail secretion filtrate, so it is cruelty-free but not vegan.',
      answer_fr:
        'Oui. Le Scientifique K+ est une formule végane et, comme tout ce que fabrique MAVALA, non testée sur les animaux. Il est également sans formaldéhyde, sans phtalates, sans paraben et sans parfum, avec 90 % d\'ingrédients d\'origine naturelle. À noter que « végane » n\'est pas une mention générale sur toute la gamme MAVALA : le Double-Lash, par exemple, contient du filtrat de sécrétion d\'escargot — il est non testé sur les animaux, mais pas végane.',
    },
    {
      question: 'Is Scientifique K+ a formaldehyde-free nail hardener?',
      question_fr: 'Scientifique K+ est-il un durcisseur d\'ongles sans formaldéhyde ?',
      answer:
        'Yes. Scientifique K+ is formaldehyde-free. It is also water-based rather than a lacquer, which is why it is described as a penetrating nail hardener: it works inside the nail plate instead of laying a hard film on top of it. Many traditional hardeners rely on formaldehyde to stiffen the nail surface, which can leave nails brittle over time. Scientifique K+ takes the opposite approach — it uses keratin to strengthen the nail as it grows.',
      answer_fr:
        'Oui. Scientifique K+ est sans formaldéhyde. Sa formule est également aqueuse plutôt que vernissante, d\'où son statut de durcisseur pénétrant : il agit à l\'intérieur de la tablette unguéale au lieu de déposer un film rigide en surface. De nombreux durcisseurs traditionnels utilisent du formaldéhyde pour raidir la surface de l\'ongle, ce qui peut le rendre cassant à la longue. Scientifique K+ prend le parti inverse : il s\'appuie sur la kératine pour renforcer l\'ongle au fil de sa pousse.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'mava-strong': [
    {
      question: 'What does Mava-Strong do?',
      question_fr: 'À quoi sert MAVALA Mava-Strong ?',
      answer:
        'Mava-Strong is a fortifying and protective base coat designed to strengthen fragile nails and help prevent breakage. It also provides a smooth foundation for nail polish.',
      answer_fr:
        'Mava-Strong est une base fortifiante et protectrice conçue pour renforcer les ongles fragiles et prévenir les cassures. Elle offre également une surface lisse pour le vernis à ongles.',
    },
    {
      question: 'Can I use Mava-Strong on its own?',
      question_fr: 'Puis-je utiliser Mava-Strong seul, sans vernis ?',
      answer:
        'Yes. Mava-Strong can be worn alone as a clear protective treatment or used as a base coat underneath nail colour.',
      answer_fr:
        'Oui. Mava-Strong peut s\'utiliser seul comme soin protecteur transparent ou comme base sous un vernis de couleur.',
    },
    {
      question: 'Is Mava-Strong cruelty-free?',
      question_fr: 'Mava-Strong est-il testé sans cruauté envers les animaux ?',
      answer:
        'Yes. All MAVALA products, including Mava-Strong, are cruelty-free. MAVALA does not test on animals.',
      answer_fr:
        'Oui. Tous les produits MAVALA, y compris Mava-Strong, sont sans cruauté envers les animaux. MAVALA ne teste pas sur les animaux.',
    },
    {
      question: 'Does MAVALA deliver to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'nailactan-cream': [
    {
      question: 'What is Nailactan?',
      question_fr: 'Qu\'est-ce que MAVALA Nailactan ?',
      answer:
        'Nailactan is a nutritive nail cream from MAVALA designed for damaged, dry, and brittle nails. It helps nourish the nail plate and surrounding cuticles.',
      answer_fr:
        'Nailactan est une crème nutritive pour ongles de MAVALA, conçue pour les ongles abîmés, secs et cassants. Elle nourrit la lame de l\'ongle et les cuticules environnantes.',
    },
    {
      question: 'How do I apply Nailactan?',
      question_fr: 'Comment appliquer MAVALA Nailactan ?',
      answer:
        'Massage a small amount into each nail and cuticle area daily, preferably at night. For best results, use consistently over several weeks.',
      answer_fr:
        'Massez une petite quantité sur chaque ongle et sur la zone des cuticules quotidiennement, de préférence le soir. Pour de meilleurs résultats, utilisez régulièrement pendant plusieurs semaines.',
    },
    {
      question: 'Does Nailactan contain parabens?',
      question_fr: 'Nailactan contient-il des parabènes ?',
      answer:
        'Check the product packaging for the full ingredient list. MAVALA formulas are developed in Switzerland with a focus on gentle, effective ingredients.',
      answer_fr:
        'Consultez l\'emballage du produit pour la liste complète des ingrédients. Les formules MAVALA sont développées en Suisse avec un souci d\'ingrédients doux et efficaces.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'nailactan-1': [
    {
      question: 'What is Nailactan?',
      question_fr: 'Qu\'est-ce que MAVALA Nailactan ?',
      answer:
        'Nailactan is a nutritive nail cream from MAVALA designed for damaged, dry, and brittle nails. It helps nourish the nail plate and surrounding cuticles.',
      answer_fr:
        'Nailactan est une crème nutritive pour ongles de MAVALA, conçue pour les ongles abîmés, secs et cassants. Elle nourrit l\'ongle et les cuticules en profondeur.',
    },
    {
      question: 'How do I apply Nailactan?',
      question_fr: 'Comment appliquer MAVALA Nailactan ?',
      answer:
        'Massage a small amount into each nail and cuticle area daily, preferably at night. For best results, use consistently over several weeks.',
      answer_fr:
        'Massez une noisette sur chaque ongle et sur les cuticules quotidiennement, de préférence le soir. Pour une cure, portez les doigtiers MAVALA par-dessus pendant 15 minutes.',
    },
    {
      question: 'What is the difference between a cuticle cream and a cuticle oil?',
      question_fr: 'Quelle est la différence entre une crème pour cuticules et une huile pour cuticules ?',
      answer:
        'Cuticle creams like Nailactan provide intensive nourishment and repair for damaged nail plates and cuticles. Cuticle oils focus on softening cuticles and adding moisture. Nailactan is formulated to address both nail damage and cuticle dryness in one product.',
      answer_fr:
        'Les crèmes comme Nailactan offrent une nutrition intensive et réparent la lame de l\'ongle et les cuticules. Les huiles se concentrent sur l\'assouplissement et l\'hydratation des cuticules. Nailactan traite à la fois les ongles endommagés et les cuticules sèches en un seul produit.',
    },
    {
      question: 'Can I use Nailactan with other MAVALA nail care products?',
      question_fr: 'Puis-je utiliser Nailactan avec d\'autres soins pour ongles MAVALA ?',
      answer:
        'Yes. Nailactan pairs well with Scientifique K+ nail hardener for a complete repair and strengthening routine. Apply Nailactan at night, then use Scientifique K+ once a week on bare nails.',
      answer_fr:
        'Oui. Nailactan se marie bien avec le durcisseur d\'ongles Scientifique K+ pour une routine complète de réparation et de renforcement. Appliquez Nailactan le soir, puis le Scientifique K+ une fois par semaine sur des ongles nus.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
    // ── Added 2026-07-24. Nailactan owns "nail repair for damaged nails"
    // (P2, 16 orders). The question below also disambiguates it from the
    // separate Cuticle Cream SKU, so the two pages do not compete.
    {
      question:
        'What is the difference between Nailactan and MAVALA Cuticle Cream?',
      question_fr:
        'Quelle est la différence entre Nailactan et la Crème Cuticules MAVALA ?',
      answer:
        'They treat different things. Nailactan is a nutritive nail cream for nail repair on damaged nails — it feeds the nail matrix, where new nail is formed, so the nail grows back stronger and more elastic. MAVALA Cuticle Cream treats the skin around the nail, softening and conditioning cuticles that have hardened or split. If your nails are brittle, dry or splitting, start with Nailactan. If the skin around your nails is the problem, use Cuticle Cream. They work well together.',
      answer_fr:
        'Ils traitent des choses différentes. Nailactan est une crème nutritive pour la réparation des ongles abîmés : elle nourrit la matrice, là où l\'ongle se forme, pour qu\'il repousse plus fort et plus souple. La Crème Cuticules MAVALA traite la peau autour de l\'ongle, en assouplissant les cuticules durcies ou fendillées. Si vos ongles sont cassants, secs ou dédoublés, commencez par Nailactan. Si c\'est la peau autour des ongles qui pose problème, utilisez la Crème Cuticules. Les deux se complètent.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  mavaderma: [
    {
      question: 'What is Mavaderma?',
      question_fr: 'Qu\'est-ce que MAVALA Mavaderma ?',
      answer:
        'Mavaderma is a nail growth massage oil designed to support and stimulate natural nail growth through regular massage application to the cuticle and nail base.',
      answer_fr:
        'Mavaderma est une huile de massage pour la pousse des ongles, conçue pour stimuler la croissance naturelle des ongles grâce à une application régulière en massage sur la cuticule et la base de l\'ongle.',
    },
    {
      question: 'How should I use Mavaderma?',
      question_fr: 'Comment utiliser MAVALA Mavaderma ?',
      answer:
        'Apply a drop to each cuticle and massage gently in circular motions. Use daily for best results, ideally before bed.',
      answer_fr:
        'Appliquez une goutte sur chaque cuticule et massez doucement en mouvements circulaires. Utilisez quotidiennement pour de meilleurs résultats, idéalement avant le coucher.',
    },
    {
      question: 'How long until I see results with Mavaderma?',
      question_fr: 'Combien de temps avant de voir des résultats avec Mavaderma ?',
      answer:
        'Nail growth varies by individual. Most users notice a difference after consistent daily use for 4 to 6 weeks.',
      answer_fr:
        'La pousse des ongles varie selon les personnes. La plupart des utilisateurs constatent une différence après une utilisation quotidienne régulière pendant 4 à 6 semaines.',
    },
    {
      question: 'Is MAVALA Mavaderma available in Quebec?',
      question_fr: 'MAVALA Mavaderma est-il disponible au Québec ?',
      answer:
        'Yes. Mavaderma ships to all of Quebec from mavala.ca. Free shipping on orders $74.99 and above.',
      answer_fr:
        'Oui. Mavaderma est livré partout au Québec depuis mavala.ca. Livraison gratuite dès 74,99 $.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'mavala-stop': [
    {
      question: 'How do I stop biting my nails with MAVALA Stop?',
      question_fr: 'Comment arrêter de se ronger les ongles avec MAVALA Stop ?',
      answer:
        'Apply Mavala Stop like a clear polish on clean, dry nails and reapply every two days. Its bitter taste discourages biting each time fingers reach the mouth.',
      answer_fr:
        'Appliquez MAVALA Stop comme un vernis transparent sur des ongles propres et secs, puis renouvelez tous les deux jours. Son goût amer décourage le rongement dès qu\'on porte les doigts à la bouche.',
    },
    {
      question: 'Does Mavala ship to Quebec, and is the polish safe for kids?',
      question_fr: 'MAVALA livre-t-il au Québec, et le produit convient-il aux enfants ?',
      answer:
        'Yes, we ship across Canada including Quebec, free on orders $74.99 and above. Mavala Stop is suitable for children and adults; the bitter agent is unpleasant but harmless.',
      answer_fr:
        'Oui, nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. MAVALA Stop convient aux enfants comme aux adultes : l\'agent amer est désagréable mais inoffensif.',
    },
    {
      question: 'Is customer support available in French?',
      question_fr: 'Le service à la clientèle est-il offert en français ?',
      answer:
        'Yes. You can reach our team in French by email for any question about your order or our products.',
      answer_fr:
        'Oui. Vous pouvez joindre notre équipe en français par courriel pour toute question sur votre commande ou nos produits.',
    },
    {
      question: 'What is the best nail biting deterrent?',
      question_fr: 'Quel est le meilleur traitement anti-ongles rongés ?',
      answer:
        'MAVALA Stop is widely regarded as the best nail biting deterrent available. It is a clear, bitter-tasting nail polish formulated with Denatonium Benzoate (Bitrex) — the most intensely bitter substance in the world — which creates an immediate, unpleasant taste every time nails reach the mouth.',
      answer_fr:
        'MAVALA Stop est largement reconnu comme le meilleur traitement anti-rongement disponible. C\'est un vernis transparent au goût amer, formulé avec du dénatonium benzoate (Bitrex) — la substance la plus amère au monde — qui crée un goût désagréable immédiat chaque fois que les ongles atteignent la bouche.',
    },
    {
      question: 'How does a nail biting deterrent work?',
      question_fr: 'Comment fonctionne un vernis anti-ongles rongés ?',
      answer:
        'A nail biting deterrent works by making the taste or sensation of biting nails deeply unpleasant, breaking the habit through negative reinforcement. MAVALA Stop uses Denatonium Benzoate (Bitrex) — an intensely bitter compound — which activates on contact with the tongue and mouth.',
      answer_fr:
        'Un vernis anti-rongement fonctionne en rendant le goût ou la sensation de se ronger les ongles profondément désagréable, brisant l\'habitude par renforcement négatif. MAVALA Stop utilise le dénatonium benzoate (Bitrex), un composé intensément amer, qui s\'active au contact de la langue et de la bouche.',
    },
    {
      question: 'How do I use MAVALA Stop nail biting deterrent?',
      question_fr: 'Comment utiliser MAVALA Stop ?',
      answer:
        'Apply MAVALA Stop like a regular clear top coat to clean, bare nails. Reapply every two days, removing the previous layer with nail polish remover before each application. This keeps the bitter Bitrex taste active.',
      answer_fr:
        'Appliquez MAVALA Stop comme un top coat transparent sur des ongles propres et nus. Renouvelez tous les deux jours, en retirant la couche précédente avec un dissolvant MAVALA avant chaque application. Cela maintient le goût amer actif.',
    },
    {
      question: 'Does nail biting deterrent work for adults?',
      question_fr: 'Le vernis anti-rongement est-il efficace pour les adultes ?',
      answer:
        'Yes. MAVALA Stop is effective for adults, teenagers, and children aged 3 and older. The Bitrex formula works regardless of age.',
      answer_fr:
        'Oui. MAVALA Stop est efficace pour les adultes, les adolescents et les enfants de 3 ans et plus. La formule au Bitrex agit quel que soit l\'âge.',
    },
    {
      question: 'Is Mavala Stop safe for children and toddlers?',
      question_fr: 'MAVALA Stop est-il sûr pour les enfants ?',
      answer:
        'Mavala Stop is dermatologically tested and safe for children aged 3 and older. It is free from formaldehyde, phthalates, parabens, SLS, and fragrance.',
      answer_fr:
        'MAVALA Stop est testé dermatologiquement et sans danger pour les enfants de 3 ans et plus. Il est exempt de formaldéhyde, phtalates, parabènes, SLS et parfum.',
    },
    {
      question: 'How long does it take Mavala Stop to stop nail biting?',
      question_fr: 'Combien de temps faut-il pour arrêter de se ronger les ongles avec MAVALA Stop ?',
      answer:
        'Many users notice a significant reduction in nail biting within the first week. MAVALA recommends a 33-day course — a fresh coat every two days, roughly sixteen applications — because that is how long an automatic habit generally takes to break. Stopping early is the most common reason it does not stick.',
      answer_fr:
        'De nombreux utilisateurs constatent une réduction significative dès la première semaine. MAVALA recommande une cure de 33 jours, en appliquant une nouvelle couche tous les deux jours.',
    },
    {
      // Phrasing chosen so the sentence reads naturally while containing the
      // exact query "mavala stop thumb sucking" (P1, 8 orders).
      question: 'Does MAVALA Stop thumb sucking as well as nail biting?',
      question_fr: 'MAVALA Stop agit-il aussi contre la succion du pouce ?',
      answer:
        'Yes. Mavala Stop is effective for discouraging thumb sucking in children over 3 years old. Apply to the nails on the hand the child typically sucks.',
      answer_fr:
        'Oui. MAVALA Stop est efficace pour décourager la succion du pouce chez les enfants de plus de 3 ans. Appliquez-le sur les ongles de la main que l\'enfant suce habituellement.',
    },
    // ── Added 2026-07-24 from the Amazon CA search term report. Each question
    // below is phrased the way buyers actually search, so the FAQPage schema
    // matches the query rather than paraphrasing it.
    {
      question: 'What is the best nail biting deterrent for kids?',
      question_fr:
        'Quel est le meilleur vernis anti ronge ongle pour les enfants ?',
      answer:
        'MAVALA Stop is a nail biting deterrent for kids aged 3 and over. It goes on like a clear polish, so a child can wear it to school without it being visible, and its bitter Bitrex taste interrupts the habit each time fingers reach the mouth. It is dermatologically tested, vegan, and free from formaldehyde, phthalates, parabens, SLS and fragrance. It is not recommended below age 3, because taste buds are not fully developed and a very young child can get used to the bitter taste.',
      answer_fr:
        'MAVALA Stop est un vernis anti ronge ongle pour les enfants de 3 ans et plus. Il s\'applique comme un vernis transparent, donc l\'enfant peut le porter à l\'école sans que cela se voie, et son goût amer au Bitrex interrompt l\'habitude chaque fois que les doigts arrivent à la bouche. Il est testé dermatologiquement, végane et sans formaldéhyde, phtalates, parabènes, SLS ni parfum. Il n\'est pas recommandé avant 3 ans, car les papilles ne sont pas pleinement développées et l\'enfant peut s\'habituer au goût amer.',
    },
    {
      question: 'Is there a nail biting deterrent for adults that actually works?',
      question_fr:
        'Existe-t-il un vernis anti-rongement vraiment efficace pour les adultes ?',
      answer:
        'Yes. MAVALA Stop is used as a nail biting deterrent by adults as often as by children — the Denatonium Benzoate (Bitrex) formula does not depend on age. Adults can apply it over coloured nail polish, so it fits into a normal manicure. Reapply every two days, removing the previous coat first, and follow the 33-day plan to give the habit time to break.',
      answer_fr:
        'Oui. MAVALA Stop est utilisé par les adultes aussi souvent que par les enfants : la formule au dénatonium benzoate (Bitrex) ne dépend pas de l\'âge. Les adultes peuvent l\'appliquer par-dessus un vernis de couleur, ce qui s\'intègre à une manucure normale. Renouvelez tous les deux jours, en retirant d\'abord la couche précédente, et suivez la cure de 33 jours.',
    },
    {
      question:
        'Is Mavala Stop a bitter nail polish for nail biting, or a medication?',
      question_fr:
        'MAVALA Stop est-il un vernis amer contre le rongement, ou un médicament ?',
      answer:
        'It is a bitter nail polish for nail biting, not a medication. MAVALA Stop is a cosmetic clear lacquer whose active ingredient, Denatonium Benzoate, is a taste deterrent. It is harmless if tasted or swallowed in the small amounts involved; it simply tastes intensely unpleasant. You may see it described as an anti bite nail polish or a no bite nail polish — these all refer to the same category of product.',
      answer_fr:
        'C\'est un vernis au goût amer contre le rongement des ongles, pas un médicament. MAVALA Stop est un vernis transparent cosmétique dont l\'ingrédient actif, le dénatonium benzoate, est un agent de goût dissuasif. Il est inoffensif s\'il est goûté ou avalé dans les quantités concernées : il a simplement un goût très désagréable.',
    },
    {
      question:
        'Can I use a nail polish to stop thumb sucking or finger sucking in my child?',
      question_fr:
        'Peut-on utiliser un vernis pour arrêter la succion du pouce ou des doigts chez l\'enfant ?',
      answer:
        'Yes — that is one of the main uses of MAVALA Stop. For thumb sucking prevention in kids, paint it on the nails of the thumb or fingers the child actually sucks, not necessarily every nail. The bitter taste is what breaks the association. It works the same way for finger sucking. Suitable from age 3 and up; reapply every two days until the habit stops.',
      answer_fr:
        'Oui, c\'est l\'un des principaux usages de MAVALA Stop. Pour prévenir la succion du pouce chez l\'enfant, appliquez-le sur les ongles du pouce ou des doigts que l\'enfant suce réellement, pas forcément sur tous les ongles. C\'est le goût amer qui rompt l\'association. Cela fonctionne de la même façon pour la succion des doigts. Convient dès 3 ans ; renouvelez tous les deux jours.',
    },
    {
      question: 'Will Mavala Stop stop thumb sucking for a toddler?',
      question_fr: 'MAVALA Stop arrête-t-il la succion du pouce chez un tout-petit ?',
      answer:
        'Only from age 3 upward. MAVALA does not recommend Mavala Stop for children under 3, because their taste buds are still developing and a very young toddler may simply adapt to the bitter taste rather than stop. From 3 years old it is suitable and widely used for exactly this.',
      answer_fr:
        'Seulement à partir de 3 ans. MAVALA ne recommande pas MAVALA Stop pour les enfants de moins de 3 ans, car leurs papilles gustatives sont encore en développement et un tout-petit peut s\'adapter au goût amer plutôt que d\'arrêter. Dès 3 ans, il convient et est largement utilisé pour cela.',
    },
    {
      question: 'Can I wear nail polish over Mavala Stop?',
      question_fr: 'Puis-je porter du vernis par-dessus MAVALA Stop ?',
      answer:
        'Yes. Mavala Stop can be worn on bare nails or over your nail polish — it is clear, so it does not change the colour. Applying it as the final layer over polish keeps the bitter taste on the surface where it is needed.',
      answer_fr:
        'Oui. MAVALA Stop peut se porter sur ongles nus ou par-dessus votre vernis : il est transparent et ne modifie pas la couleur. L\'appliquer en dernière couche par-dessus le vernis maintient le goût amer en surface, là où il agit.',
    },
    {
      question: 'What is onychophagia, and is Mavala Stop an onychophagia treatment?',
      question_fr: 'Qu\'est-ce que l\'onychophagie, et MAVALA Stop est-il un traitement contre l\'onychophagie ?',
      answer:
        'Onychophagia is the clinical term for chronic, compulsive nail biting. Mavala Stop is used as an onychophagia treatment: it is a bitter-tasting clear polish, not a medication, and it works by interrupting the reflex — the taste registers before you are consciously aware your hand is at your mouth. That interruption is what breaks the habit loop. MAVALA describes it as a 33-day course, roughly sixteen applications, reapplying every two days.',
      answer_fr:
        'L\'onychophagie est le terme clinique désignant le fait de se ronger les ongles de façon chronique et compulsive. MAVALA Stop s\'utilise comme traitement de l\'onychophagie : c\'est un vernis transparent au goût amer, et non un médicament. Il agit en interrompant le réflexe — le goût se manifeste avant même que vous ayez conscience d\'avoir porté la main à la bouche. C\'est cette interruption qui brise l\'habitude. MAVALA parle d\'une cure de 33 jours, soit environ seize applications, à raison d\'une tous les deux jours.',
    },
    {
      question: 'Is Mavala Stop an invisible nail biting polish, and does it have fumes?',
      question_fr: 'MAVALA Stop est-il un vernis anti ronge ongle invisible, et dégage-t-il des odeurs ?',
      answer:
        'Yes on both counts. Mavala Stop dries clear and is not glossy, so it reads as a bare nail rather than as a treatment — which matters to adults who do not want a visible product on their hands at work. It has no strong odour or fumes on application, and it can be worn under or over coloured nail polish.',
      answer_fr:
        'Oui, sur les deux points. MAVALA Stop sèche transparent et n\'est pas brillant : l\'ongle paraît nu plutôt que traité, ce qui compte pour les adultes qui ne souhaitent pas de produit visible sur les mains au travail. Il ne dégage pas d\'odeur forte à l\'application et peut se porter sous ou sur un vernis de couleur.',
    },
    {
      question: 'What can I do about the damage years of nail biting have left?',
      question_fr: 'Que faire pour réparer les dégâts causés par des années d\'onychophagie ?',
      answer:
        'Stop the biting first — no repair treatment can outpace ongoing damage. Once the habit is interrupted, the nail rebuilds from the matrix, which takes about six months for a full fingernail. MAVALA Scientifique K+ hardens the new nail as it grows out, Nailactan nourishes the nail root and cuticle overnight, and Mavaderma is massaged into the skin below the half-moon to support circulation at the root. Bitten cuticles benefit from MAVALA Cuticle Cream daily.',
      answer_fr:
        'Commencez par arrêter de vous ronger les ongles : aucun soin réparateur ne peut compenser des dégâts qui se poursuivent. Une fois l\'habitude interrompue, l\'ongle se reconstruit depuis la matrice, ce qui prend environ six mois pour un ongle de main complet. MAVALA Scientifique K+ durcit l\'ongle neuf à mesure qu\'il pousse, Nailactan nourrit la racine et les cuticules pendant la nuit, et Mavaderma se masse sous la lunule pour soutenir la circulation à la racine. Les cuticules abîmées profitent d\'une application quotidienne de Crème Cuticules MAVALA.',
    },
    // ---------------------------------------------------------------------
    // AI Mode answer layer — added 2026-09-04.
    //
    // GSC (3 months to 2026-09-02) shows ~50 conversational fragments on this
    // page sitting at position 1–3 with zero clicks: "is it safe", "is it safe
    // to eat", "for a 2 year old", "how often do you have to apply", "how long
    // does it last", "ingredients", "how much is it", "where can i buy it in
    // canada", "cuantas horas dura", "من سن كام", "מתאים לילדים". That shape —
    // ultra-short follow-ups and multilingual fragments ranking at 1 and never
    // clicked — is Google AI Mode fan-out: the page is already being used to
    // ground an AI answer, and the answer is being given without the click.
    //
    // The existing 19 FAQs answer the *course* (33 days, how it works, who it
    // is for). None of them answer the questions above, which are about a
    // single coat, the exact age floor, what is in it, what happens if a child
    // swallows some, how to take it off, and where to buy it. Those are the
    // questions being asked. Each answer below is written to stand alone when
    // quoted out of context, because that is how it will be used.
    //
    // Every claim here comes from MAVALA's own copy in all_products_new.json.
    // Nothing is strengthened: no efficacy guarantee, and the age floor stays
    // at 3.
    // ---------------------------------------------------------------------
    {
      question: 'How often do you have to apply Mavala Stop, and how long does one coat last?',
      question_fr: "À quelle fréquence appliquer MAVALA Stop, et combien de temps dure une couche ?",
      answer:
        'One coat of Mavala Stop stays bitter for about two days of normal wear, so it is reapplied every second day — not daily. Before each new coat, take the previous one off with a nail polish remover; layers build up unevenly and the bitterness fades underneath them. Applying more often does not make it work faster.',
      answer_fr:
        "Une couche de MAVALA Stop reste amère environ deux jours à l'usage normal : on la renouvelle donc tous les deux jours, et non tous les jours. Avant chaque nouvelle couche, retirez la précédente au dissolvant — les couches s'accumulent de façon inégale et l'amertume s'estompe en dessous. Appliquer plus souvent n'accélère rien.",
    },
    {
      question: 'From what age can children use Mavala Stop? Can I use it on a 1 or 2 year old?',
      question_fr: "À partir de quel âge un enfant peut-il utiliser MAVALA Stop ? Et pour un enfant de 1 ou 2 ans ?",
      answer:
        'Mavala Stop is suitable from age 3. It should not be used on children under 3 — at that age taste buds are not fully developed and a toddler can simply get used to the bitter taste, which means the product stops working rather than being unsafe. For a 1 or 2 year old, speak to a pharmacist or your child’s doctor about other approaches instead. From age 3 upwards the method is the same as for adults: one coat every two days, removing the previous coat first.',
      answer_fr:
        "MAVALA Stop convient à partir de 3 ans. Il ne doit pas être utilisé chez les enfants de moins de 3 ans : à cet âge, les papilles gustatives ne sont pas complètement développées et l'enfant peut simplement s'habituer au goût amer — le produit cesse alors d'agir, plutôt que de présenter un danger. Pour un enfant de 1 ou 2 ans, parlez-en plutôt à un pharmacien ou au médecin de votre enfant. Dès 3 ans, la méthode est la même que pour les adultes : une couche tous les deux jours, en retirant d'abord la couche précédente.",
    },
    {
      question: 'Is Mavala Stop safe? What happens if my child licks or swallows some?',
      question_fr: "MAVALA Stop est-il sécuritaire ? Que se passe-t-il si mon enfant en lèche ou en avale ?",
      answer:
        'Mavala Stop is dermatologically tested and its bitter taste is described by MAVALA as unpleasant but harmless. The bitterness is the safeguard: the taste registers the moment a finger reaches the mouth, which is what makes swallowing any real quantity unlikely. It is meant to be tasted, not eaten. If a child does swallow more than a lick, or if you see any reaction, contact your local poison control centre or your doctor — as you would with any cosmetic product. It is free from formaldehyde, phthalates, sodium laureth sulfate, parabens and fragrance.',
      answer_fr:
        "MAVALA Stop est testé dermatologiquement et MAVALA décrit son goût amer comme désagréable mais inoffensif. C'est justement l'amertume qui protège : le goût se manifeste dès que le doigt arrive à la bouche, ce qui rend improbable l'ingestion d'une quantité réelle. Il est fait pour être goûté, pas avalé. Si un enfant en avale plus qu'un léchage, ou en cas de réaction, communiquez avec votre centre antipoison ou votre médecin — comme pour tout produit cosmétique. Il est sans formaldéhyde, sans phtalates, sans laureth sulfate de sodium, sans paraben et sans parfum.",
    },
    {
      question: 'What are the ingredients in Mavala Stop?',
      question_fr: "Quels sont les ingrédients de MAVALA Stop ?",
      answer:
        'The active ingredient is denatonium benzoate — a bittering agent, sold under the name Bitrex, that releases an intensely bitter taste on contact with saliva. It is carried in a clear film-forming lacquer base, which is why the product looks and applies like a clear nail enamel. Mavala Stop is free from formaldehyde, phthalates, sodium laureth sulfate, parabens and fragrance. Denatonium benzoate is the same bittering agent widely used to make household products unpalatable, which is why it works at very low concentrations.',
      answer_fr:
        "L'ingrédient actif est le dénatonium benzoate — un agent amérisant, commercialisé sous le nom de Bitrex, qui libère un goût très amer au contact de la salive. Il est porté par une base filmogène transparente, ce qui explique que le produit ait l'aspect et l'application d'un vernis incolore. MAVALA Stop est sans formaldéhyde, sans phtalates, sans laureth sulfate de sodium, sans paraben et sans parfum. Le dénatonium benzoate est le même agent amérisant utilisé couramment pour rendre des produits ménagers imbuvables, ce qui explique son efficacité à très faible concentration.",
    },
    {
      question: 'How do you remove Mavala Stop?',
      question_fr: "Comment enlever MAVALA Stop ?",
      answer:
        'Mavala Stop comes off with an ordinary nail polish remover, exactly like a clear polish — there is no special remover and no soaking required. You remove it before every reapplication, which on this course means every two days. If a trace of bitterness lingers after removing, wash your hands with soap and it goes.',
      answer_fr:
        "MAVALA Stop s'enlève avec un dissolvant ordinaire, exactement comme un vernis incolore — aucun dissolvant spécial, aucun trempage. On le retire avant chaque nouvelle application, soit tous les deux jours pendant le traitement. S'il reste une trace d'amertume après le retrait, un lavage des mains au savon suffit.",
    },
    {
      question: 'How long should I keep using it, and what happens when I stop?',
      question_fr: "Combien de temps faut-il continuer, et que se passe-t-il quand on arrête ?",
      answer:
        'MAVALA’s own instruction is to continue until the biting has ended — the structured version of that is the 33-day plan, roughly sixteen applications. Stopping early is the most common reason the habit comes back, because the bitter taste interrupts the reflex but it is time that dismantles it. If biting returns weeks or months later, restarting a short course is normal and does not mean the first one failed.',
      answer_fr:
        "La consigne de MAVALA est de poursuivre jusqu'à ce que l'habitude ait cessé — la version structurée de cette consigne, c'est le plan 33 jours, soit environ seize applications. Arrêter trop tôt est la première cause de rechute : le goût amer interrompt le réflexe, mais c'est le temps qui le démonte. Si l'habitude revient des semaines ou des mois plus tard, reprendre un court traitement est normal et ne signifie pas que le premier a échoué.",
    },
    {
      question: 'Where can I buy Mavala Stop in Canada, and how much is it?',
      question_fr: "Où acheter MAVALA Stop au Canada, et à quel prix ?",
      answer:
        'Mavala.ca is the official MAVALA Switzerland store for Canada, shipping to every province including Quebec, in Canadian dollars, with free shipping on orders of $74.99 and above. Mavala Stop comes in a 10ml and a 5ml bottle; current pricing is shown on this page. Customer support is available in English and French.',
      answer_fr:
        "Mavala.ca est la boutique officielle de MAVALA Switzerland pour le Canada : livraison dans toutes les provinces, Québec compris, en dollars canadiens, gratuite dès 74,99 $. MAVALA Stop existe en flacon de 10 ml et de 5 ml ; le prix courant est affiché sur cette page. Le service à la clientèle est offert en français comme en anglais.",
    },
    {
      question: 'Which is the most bitter nail polish — is Mavala Stop the strongest one?',
      question_fr: "Quel est le vernis le plus amer — MAVALA Stop est-il le plus fort ?",
      answer:
        'No bitter nail polish publishes its denatonium benzoate concentration, so no honest ranking by bitterness exists — anyone claiming one is guessing. What separates products in practice is not peak bitterness but whether the bitterness survives two days of hand-washing and typing, and whether the finish is discreet enough that an adult will actually keep wearing it. Mavala Stop dries clear and without a shine, has no fumes, and can be worn over coloured polish, which is why it tends to be completed rather than abandoned. MAVALA has made it in Switzerland since 1959.',
      answer_fr:
        "Aucun vernis amer ne publie sa concentration en dénatonium benzoate : aucun classement honnête par amertume n'existe donc, et quiconque en propose un devine. Ce qui distingue réellement les produits, ce n'est pas le pic d'amertume mais la capacité de celle-ci à survivre à deux jours de lavages de mains, et la discrétion du fini — un adulte ne continue que ce qui ne se voit pas. MAVALA Stop sèche incolore et sans brillance, ne dégage aucune odeur et s'applique par-dessus un vernis coloré, ce qui explique qu'on aille souvent au bout du traitement. MAVALA le fabrique en Suisse depuis 1959.",
    },
    {
      question: 'Does Mavala Stop smell, and does it expire?',
      question_fr: "MAVALA Stop a-t-il une odeur, et se périme-t-il ?",
      answer:
        'It gives off no fumes and has no added fragrance — the faint solvent note on application is the clear lacquer base drying, and it goes within a minute. Like any nail lacquer it keeps best tightly capped and away from heat; if the liquid has thickened in the bottle it has been open a long time, and a MAVALA nail polish thinner restores it rather than a remover, which would ruin it.',
      answer_fr:
        "Il ne dégage aucune vapeur et ne contient aucun parfum ajouté — la légère note de solvant à l'application, c'est la base transparente qui sèche, et elle disparaît en une minute. Comme tout vernis, il se conserve bien refermé et à l'abri de la chaleur ; si le liquide a épaissi dans le flacon, c'est qu'il est ouvert depuis longtemps, et c'est un diluant à vernis MAVALA qui le récupère, pas un dissolvant, qui le gâcherait.",
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'double-lash': [
    {
      question: 'What is Double-Lash?',
      question_fr: 'Qu\'est-ce que MAVALA Double-Lash ?',
      answer:
        'Double-Lash is an overnight treatment for lashes and brows, formulated with proteins and nutrients to help support the natural growth and health of lash and brow hair.',
      answer_fr:
        'Double-Lash est un soin de nuit pour les cils et les sourcils, formulé avec des protéines et des nutriments pour soutenir la croissance naturelle et la santé des cils et des sourcils.',
    },
    {
      question: 'How do I apply Double-Lash?',
      question_fr: 'Comment appliquer MAVALA Double-Lash ?',
      answer:
        'Apply a thin line along the base of clean lashes every evening before bed. Avoid contact with eyes.',
      answer_fr:
        'Appliquez une fine ligne à la base des cils démaquillés chaque soir avant le coucher, avec la brosse, comme un mascara incolore. Évitez le contact avec les yeux.',
    },
    {
      question: 'Is Double-Lash ophthalmologically tested?',
      question_fr: 'MAVALA Double-Lash est-il testé ophtalmologiquement ?',
      answer:
        'Yes. Double-Lash is ophthalmologically tested for safety and is suitable for sensitive eyes and contact lens wearers.',
      answer_fr:
        'Oui. Double-Lash est testé ophtalmologiquement pour la sécurité et convient aux yeux sensibles et aux porteurs de lentilles de contact.',
    },
    {
      question: 'Is MAVALA Double-Lash available in Quebec?',
      question_fr: 'MAVALA Double-Lash est-il disponible au Québec ?',
      answer:
        'Yes. Double-Lash ships to all of Quebec from mavala.ca. Free shipping on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Double-Lash est livré partout au Québec depuis mavala.ca. Livraison gratuite dès 74,99 $. Notre équipe est disponible en français.',
    },
    // ── Added 2026-07-24. "mavala lash serum" (3.1% ACOS) and "mavala eyelash
    // serum" (8.0%) are the most efficient branded terms outside the Stop
    // cluster; the exact phrasing was previously absent from the page.
    {
      question: 'What is the difference between a MAVALA lash serum and other eyelash serums?',
      question_fr:
        'Quelle est la différence entre le sérum MAVALA et les autres sérums pour cils ?',
      answer:
        'The main difference is what is not in it. Many eyelash serums rely on prostaglandin analogues, the ingredient class associated with iris discolouration, eyelid darkening and orbital fat loss. The MAVALA eyelash serum, Double-Lash, is prostaglandin-free: it conditions and strengthens the lashes you already have with a nourishing formula, so lashes look longer and fuller without that risk profile. It is ophthalmologically tested and suitable for contact lens wearers.',
      answer_fr:
        'La principale différence tient à ce qu\'il ne contient pas. Beaucoup de sérums pour cils reposent sur des analogues de prostaglandines, la classe d\'ingrédients associée à la décoloration de l\'iris, l\'assombrissement des paupières et la perte de graisse orbitaire. Le sérum MAVALA Double-Lash en est exempt : il nourrit et fortifie les cils existants, pour un regard plus fourni sans ce profil de risque. Il est testé ophtalmologiquement et convient aux porteurs de lentilles.',
    },
    {
      question: 'Will Double-Lash change my eye colour?',
      question_fr: 'Double-Lash peut-il modifier la couleur de mes yeux ?',
      answer:
        'No. Iris darkening is associated with prostaglandin analogues — ingredients such as bimatoprost, isopropyl cloprostenate and latanoprost, which are used in prescription-style lash serums. Double-Lash contains none of them, so there is no mechanism for it to change eye colour. The same ingredient class is linked to eyelid discolouration and periorbital fat loss, and those risks do not apply either. Double-Lash is ophthalmologically tested.',
      answer_fr:
        'Non. L\'assombrissement de l\'iris est associé aux analogues de prostaglandines — des ingrédients comme le bimatoprost, l\'isopropyl cloprostenate ou le latanoprost, utilisés dans les sérums pour cils de type ordonnance. Double-Lash n\'en contient aucun : il n\'existe donc aucun mécanisme par lequel il pourrait modifier la couleur des yeux. Cette même classe d\'ingrédients est liée à la coloration des paupières et à la perte de graisse péri-orbitaire; ces risques ne s\'appliquent pas non plus. Double-Lash est testé ophtalmologiquement.',
    },
    {
      question: 'Is Double-Lash a lash serum without prostaglandin, and is it hormone-free?',
      question_fr: 'Double-Lash est-il un sérum pour cils sans prostaglandine et sans hormones ?',
      answer:
        'Yes to both. Double-Lash is prostaglandin-free and hormone-free. It is formulated with 96% natural origin ingredients and works by nourishing and conditioning the lash rather than by acting on the hair growth cycle pharmacologically. It is free from mineral oil, phthalates, sodium laureth sulfate, parabens and fragrance, and is ophthalmologically tested — which is why it suits people with sensitive eyes who have reacted to other serums.',
      answer_fr:
        'Oui, dans les deux cas. Double-Lash est sans prostaglandine et sans hormones. Il est formulé avec 96 % d\'ingrédients d\'origine naturelle et agit en nourrissant et en gainant le cil, et non en intervenant pharmacologiquement sur le cycle pilaire. Il est sans huile minérale, sans phtalates, sans sodium laureth sulfate, sans paraben et sans parfum, et il est testé ophtalmologiquement — ce qui explique qu\'il convienne aux yeux sensibles ayant mal réagi à d\'autres sérums.',
    },
    {
      question: 'How long before I see results with Double-Lash?',
      question_fr: 'Au bout de combien de temps voit-on des résultats avec Double-Lash ?',
      answer:
        'MAVALA states first results from 30 days of daily use, and efficacy clinically proven from 7 weeks. Both numbers are set by the lash growth cycle rather than by the formula: an eyelash spends only about four to ten weeks in its active growing phase, and at any moment your lash line is a mix of lashes growing, resting and about to fall — so in the first month the serum is only influencing the minority currently growing. Because it conditions the lash rather than forcing the growth cycle, the change is gradual: lashes look stronger and less prone to falling first, longer and denser after that. Consistency matters more than quantity; one careful pass along the lash line each night is enough.',
      answer_fr:
        'MAVALA annonce des premiers résultats après 30 jours d\'utilisation quotidienne, et une efficacité cliniquement prouvée dès 7 semaines. Ces deux chiffres sont fixés par le cycle de pousse du cil et non par la formule : un cil ne passe qu\'environ quatre à dix semaines en phase de croissance active, et votre ligne de cils est à tout moment un mélange de cils qui poussent, se reposent ou vont tomber — le premier mois, le sérum n\'agit donc que sur la minorité en croissance. Comme il gaine le cil plutôt que de forcer le cycle pilaire, l\'évolution est progressive : les cils paraissent d\'abord plus résistants et moins sujets à la chute, puis plus longs et plus fournis. La régularité compte davantage que la quantité — un passage soigné le long de la ligne des cils chaque soir suffit.',
    },
    {
      // GSC on /products/double-lash logs "ingredient" at position 1 as a
      // standalone query — an assistant asking the page what is in it. The
      // actives below are read off the current carton, which is a later
      // formulation than the description in all_products_new.json.
      question: 'What are the active ingredients in Double-Lash?',
      question_fr: 'Quels sont les actifs du Double-Lash ?',
      answer:
        'The formula is 96% ingredients of natural origin and is built on two things: a vitamin tripeptide combined with panthenol, and a nutritive extract rich in proteins, hyaluronic acid and collagen, which together strengthen the lashes and help slow their loss. It is free from mineral oil, phthalates, sodium laureth sulfate, parabens and fragrance, and contains no prostaglandin analogue of any kind. One point of accuracy worth stating: the nutritive extract is snail secretion filtrate, so Double-Lash is cruelty-free but it is not vegan.',
      answer_fr:
        "La formule contient 96 % d'ingrédients d'origine naturelle et repose sur deux éléments : un tripeptide vitaminé associé au panthénol, et un extrait nutritif riche en protéines, acide hyaluronique et collagène, qui renforcent les cils et aident à freiner leur chute. Elle est sans huile minérale, phtalates, sodium laureth sulfate, paraben ni parfum, et ne contient aucun analogue de prostaglandine. Une précision qui mérite d'être dite : l'extrait nutritif est un filtrat de sécrétion d'escargot — le Double-Lash est donc non testé sur les animaux, mais il n'est pas végane.",
    },
    {
      // "is this original?" and "is this the original?" both appear in GSC at
      // positions 8 and 20. Buyers arriving from marketplace listings are
      // checking authenticity, and nothing on the page answered them.
      question: 'Is this the original MAVALA Double-Lash?',
      question_fr: 'Est-ce le véritable MAVALA Double-Lash ?',
      answer:
        'Yes. MAVALA Canada is the official Canadian distributor for MAVALA Switzerland, and every product sold here comes from MAVALA S.A. in Geneva, where Double-Lash is made. The current pack is a 10 ml bottle with a mascara-style brush, marked EYE-LITE DIVISION and "Made in Switzerland by MAVALA S.A., CH-1211 Geneva 26". Marketplace listings from third-party sellers are a different supply chain and MAVALA Canada cannot vouch for what is in the box; if you are checking a bottle you already own, the carton should carry an ingredient list and a batch code.',
      answer_fr:
        "Oui. MAVALA Canada est le distributeur officiel de MAVALA Suisse au Canada, et tous les produits vendus ici proviennent de MAVALA S.A. à Genève, où le Double-Lash est fabriqué. Le format actuel est un flacon de 10 ml avec une brosse de type mascara, portant la mention EYE-LITE DIVISION et « Made in Switzerland by MAVALA S.A., CH-1211 Geneva 26 ». Les annonces de vendeurs tiers sur les places de marché relèvent d'une autre chaîne d'approvisionnement et MAVALA Canada ne peut pas répondre de leur contenu ; si vous vérifiez un flacon que vous possédez déjà, l'étui doit porter une liste d'ingrédients et un code de lot.",
    },
    {
      // "why is there 2" and "which is best" in GSC — people landing on the
      // lash serum and finding a near-identical brow serum next to it.
      question: 'Should I buy Double-Lash or Double-Brow?',
      question_fr: 'Faut-il choisir le Double-Lash ou le Double-Brow ?',
      answer:
        'They are two different products for two different hairs, not two versions of the same one. Double-Lash is for eyelashes: 10 ml, a mascara-style brush, applied once a day in the evening on make-up-free lashes. Double-Brow is for eyebrows: 4.5 ml, a patented applicator, applied morning and evening, with a different formula built around turmeric-derived plant exosomes, resurrection plant extract and mastic tree resin at 93% ingredients of natural origin. If your brows are thinned from years of plucking or waxing, that is the brow serum. If it is lashes, it is Double-Lash. Both are prostaglandin-free, and they can be used together.',
      answer_fr:
        "Ce sont deux produits différents pour deux poils différents, pas deux versions du même. Le Double-Lash est pour les cils : 10 ml, brosse de type mascara, une application par jour le soir sur des cils démaquillés. Le Double-Brow est pour les sourcils : 4,5 ml, applicateur breveté, matin et soir, avec une autre formule bâtie autour d'exosomes végétaux issus de cellules souches de curcuma, d'extrait de plante de résurrection et de résine de lentisque, à 93 % d'ingrédients d'origine naturelle. Si vos sourcils se sont clairsemés après des années d'épilation, c'est le sérum sourcils. S'il s'agit des cils, c'est le Double-Lash. Les deux sont sans prostaglandine et peuvent s'utiliser ensemble.",
    },
    {
      // "i have sensitive eyes" at position 2 in GSC, as a bare query.
      question: 'Can I use Double-Lash if I have sensitive eyes or wear contact lenses?',
      question_fr: 'Puis-je utiliser le Double-Lash avec des yeux sensibles ou des lentilles ?',
      answer:
        'Double-Lash is tested under ophthalmological control and is free from fragrance, mineral oil, phthalates, SLS and parabens, which is the relevant starting point — redness and irritation are among the effects most often reported with prostaglandin-analogue serums, and this formula contains none. Two practical points: apply one pass per eye rather than a generous amount, because most irritation comes from excess migrating into the eye, and apply it to clean lashes with lenses out, putting lenses back in the morning. If you have an existing eye condition, are being treated for glaucoma, or are pregnant or breastfeeding, ask your optometrist, ophthalmologist or pharmacist before starting any lash product.',
      answer_fr:
        "Le Double-Lash est testé sous contrôle ophtalmologique et ne contient ni parfum, ni huile minérale, ni phtalates, ni SLS, ni paraben — c'est le bon point de départ, la rougeur et l'irritation figurant parmi les effets les plus souvent rapportés avec les sérums à base d'analogues de prostaglandines, absents de cette formule. Deux points pratiques : un seul passage par œil plutôt qu'une quantité généreuse, la plupart des irritations venant de l'excédent qui migre dans l'œil ; et appliquez sur des cils propres, lentilles retirées, en les remettant le matin. Si vous avez une affection oculaire, êtes suivi pour un glaucome, ou êtes enceinte ou allaitante, demandez conseil à votre optométriste, ophtalmologiste ou pharmacien avant de commencer tout soin des cils.",
    },
    {
      question: 'Can I use Double-Lash with lash extensions?',
      question_fr: 'Puis-je utiliser Double-Lash avec des extensions de cils ?',
      answer:
        'Yes. What damages lash extensions is oil — it breaks down the cyanoacrylate adhesive that holds them on. Double-Lash is water-based and contains no mineral or plant oils, so it will not loosen the bond. That said, where it earns its place is afterwards. Extensions leave natural lashes thin, sparse and brittle, and Double-Lash is at its best as a recovery treatment once they are removed. Apply it nightly to clean lashes and give it at least 30 days.',
      answer_fr:
        'Oui. Ce qui abîme les extensions de cils, ce sont les huiles : elles dégradent la colle cyanoacrylate qui les maintient. Double-Lash est à base aqueuse et ne contient ni huile minérale ni huile végétale : il ne décollera donc pas les extensions. Cela dit, c\'est après la dépose qu\'il donne le meilleur de lui-même. Les extensions laissent les cils naturels fins, clairsemés et cassants, et Double-Lash s\'utilise idéalement comme soin de récupération une fois qu\'elles sont retirées. Appliquez-le chaque soir sur des cils propres et comptez au moins 30 jours.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'mava-flex-serum': [
    {
      question: 'What is Mava-Flex Serum?',
      question_fr: 'Qu\'est-ce que MAVALA Mava-Flex ?',
      answer:
        'Mava-Flex Serum is a nail care serum designed for dry, brittle nails. It helps promote flexibility and reduce splitting.',
      answer_fr:
        'Mava-Flex est un soin pour ongles conçu pour les ongles secs et cassants. Il aide à rétablir la souplesse et à réduire les dédoublements.',
    },
    {
      question: 'How do I use Mava-Flex Serum?',
      question_fr: 'Comment utiliser MAVALA Mava-Flex ?',
      answer:
        'Apply the serum to each nail and cuticle daily. Massage gently until absorbed. Can be used alone or before applying nail polish.',
      answer_fr:
        'Appliquez le soin sur chaque ongle et cuticule quotidiennement. Massez doucement jusqu\'à absorption. Peut s\'utiliser seul ou avant le vernis.',
    },
    {
      question: 'Can I use Mava-Flex Serum with other MAVALA products?',
      question_fr: 'Puis-je utiliser Mava-Flex avec d\'autres produits MAVALA ?',
      answer:
        'Yes. Mava-Flex Serum can be combined with other MAVALA nail care products as part of your daily nail care routine.',
      answer_fr:
        'Oui. Mava-Flex peut se combiner avec d\'autres soins pour ongles MAVALA dans le cadre de votre routine quotidienne.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'nail-white-crayon': [
    {
      question: 'How does the Nail White Crayon create a French manicure look?',
      question_fr: 'Comment le Crayon Blanc crée-t-il un effet manucure française ?',
      answer:
        'Dampen the tip and glide it under the free edge of the nail to whiten it instantly — no polish needed for a clean French-manicure finish.',
      answer_fr:
        'Humectez la mine et passez-la sous le bord libre de l\'ongle pour le blanchir instantanément — un effet manucure française net, sans vernis.',
    },
    {
      question: 'Can I order to Quebec and pay in Canadian dollars?',
      question_fr: 'Puis-je commander au Québec et payer en dollars canadiens ?',
      answer:
        'Yes. Prices are in CAD and shipping is free across Canada on orders $74.99 and above, Quebec included.',
      answer_fr:
        'Oui. Les prix sont en dollars canadiens et la livraison est gratuite partout au Canada dès 74,99 $, Québec inclus.',
    },
    {
      question: 'How do I use the Nail White Crayon?',
      question_fr: 'Comment utiliser le Crayon Blanc MAVALA ?',
      answer:
        'Dampen the tip of the crayon with water, then apply it under the free edge of each nail. The wax-based formula adheres naturally and instantly brightens nail tips.',
      answer_fr:
        'Humectez la mine avec de l\'eau, puis passez-la sous le bord libre de chaque ongle. La formule à base de cire adhère naturellement et avive instantanément le bout des ongles.',
    },
    {
      question: 'Is the Nail White Crayon better than white nail polish for a French manicure?',
      question_fr: 'Le Crayon Blanc est-il mieux qu\'un vernis blanc pour une manucure française ?',
      answer:
        'The Nail White Crayon gives a natural, subtle white tip without the effort of painting a precise line. There is no drying time, no risk of smudging, and it looks more natural than polish.',
      answer_fr:
        'Le Crayon Blanc donne un bout d\'ongle blanc naturel et subtil, sans avoir à tracer une ligne précise. Pas de séchage, pas de risque de bavure, et le rendu est plus naturel qu\'un vernis.',
    },
    {
      question: 'How long does the whitening effect last?',
      question_fr: 'Combien de temps dure l\'effet blanchissant ?',
      answer:
        'The effect lasts several hours under normal conditions. Reapply after washing your hands or when the effect fades.',
      answer_fr:
        'L\'effet dure plusieurs heures dans des conditions normales. Réappliquez après vous être lavé les mains ou lorsque l\'effet s\'estompe.',
    },
    {
      question: 'Can I travel with the Nail White Crayon?',
      question_fr: 'Puis-je voyager avec le Crayon Blanc ?',
      answer:
        'Yes. At 1.6 g it is compact and solid, so there are no liquid restrictions for air travel. It fits easily in a purse or carry-on bag.',
      answer_fr:
        'Oui. À 1,6 g, il est compact et solide, donc sans restriction de liquides en avion. Il tient facilement dans un sac à main ou un bagage cabine.',
    },
    // ── Added 2026-07-24 from the Amazon CA search term report. The pencil
    // cluster ("white nail pencil", "white nail pencil under your nail tips",
    // "nail whitening pencil under nails") is the second-largest order cluster
    // in the account and converts at single-digit ACOS.
    {
      question: 'How do you use a white nail pencil under your nail tips?',
      question_fr:
        'Comment utiliser un crayon blanc sous le bout des ongles ?',
      answer:
        'Slightly dampen the tip of the crayon, then draw it along the underside of the nail free edge — under your nail tips — and press gently so the wax transfers. The white deposit sits under the nail rather than on top of it, which is what makes the effect look like a natural French manicure instead of painted-on polish. Wipe away any excess with a tissue.',
      answer_fr:
        'Humectez légèrement la pointe du crayon, puis passez-le sous le bord libre de l\'ongle — sous le bout des ongles — en appuyant doucement pour que la cire se dépose. Le blanc se place sous l\'ongle et non dessus, ce qui donne un effet de manucure française naturelle plutôt qu\'un vernis peint. Essuyez l\'excédent avec un mouchoir.',
    },
    {
      question:
        'Is the MAVALA white crayon pencil the same as a nail whitening pencil?',
      question_fr:
        'Le crayon blanc MAVALA est-il la même chose qu\'un crayon blanchissant ?',
      answer:
        'Yes — the MAVALA white crayon pencil is what is usually meant by a nail whitening pencil or a white pencil for nails. It brightens the free edge cosmetically and washes off; it does not bleach or chemically alter the nail. If your nails are yellowed and you want the discolouration itself treated rather than covered, Mava-White is the treatment product for that.',
      answer_fr:
        'Oui : le crayon blanc MAVALA correspond à ce qu\'on appelle un crayon blanchissant pour ongles. Il avive le bord libre de façon cosmétique et se retire au lavage ; il ne décolore pas et ne modifie pas chimiquement l\'ongle. Si vos ongles sont jaunis et que vous souhaitez traiter la coloration plutôt que la masquer, Mava-White est le produit de soin adapté.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  'double-brow': [
    {
      question: 'What is Double-Brow?',
      question_fr: 'Qu\'est-ce que MAVALA Double-Brow ?',
      answer:
        'Double-Brow is a peptide-based eyebrow serum from MAVALA designed to help revive thin, over-plucked, or naturally sparse brows. It contains no prostaglandin analogues.',
      answer_fr:
        'Double-Brow est un sérum pour sourcils à base de peptides de MAVALA, conçu pour redonner de la densité aux sourcils clairsemés ou trop épilés. Il ne contient pas d\'analogues de prostaglandine.',
    },
    {
      question: 'Is Double-Brow prostaglandin-free?',
      question_fr: 'Double-Brow est-il sans prostaglandine ?',
      answer:
        'Yes. Double-Brow contains no prostaglandin analogues such as bimatoprost or isopropyl cloprostenate. It uses peptides, vitamins, and proteins to support natural brow hair health.',
      answer_fr:
        'Oui. Double-Brow ne contient pas d\'analogues de prostaglandine comme le bimatoprost ou le cloprosténate d\'isopropyle. Il utilise des peptides, des vitamines et des protéines pour soutenir la santé naturelle des sourcils.',
    },
    {
      question: 'How long until I see thicker brows with Double-Brow?',
      question_fr: 'Combien de temps avant d\'avoir des sourcils plus épais avec Double-Brow ?',
      answer:
        'Brow hair growth varies by individual. Most users notice a visible difference after consistent daily use for 4 to 8 weeks. Apply every evening along the brow line for best results.',
      answer_fr:
        'La pousse des sourcils varie selon les personnes. La plupart des utilisateurs constatent une différence visible après une utilisation quotidienne régulière pendant 4 à 8 semaines. Appliquez chaque soir le long du contour des sourcils.',
    },
    {
      question: 'Can I use Double-Brow and Double-Lash together?',
      question_fr: 'Puis-je utiliser Double-Brow et Double-Lash ensemble ?',
      answer:
        'Yes. Many users apply Double-Brow to the brow line and Double Lash to the lash line as part of the same evening routine. Both products are ophthalmologically tested.',
      answer_fr:
        'Oui. De nombreux utilisateurs appliquent Double-Brow sur le contour des sourcils et Double-Lash à la base des cils dans le cadre de la même routine du soir. Les deux produits sont testés ophtalmologiquement.',
    },
    {
      question: 'Is MAVALA Double-Brow available in Quebec?',
      question_fr: 'MAVALA Double-Brow est-il disponible au Québec ?',
      answer:
        'Yes. Double-Brow ships to all of Quebec from mavala.ca, free on orders $74.99 and above. Our team is available to assist in French.',
      answer_fr:
        'Oui. Double-Brow est livré partout au Québec depuis mavala.ca, gratuitement dès 74,99 $. Notre équipe est disponible pour vous aider en français.',
    },
    {
      question: 'Is Double-Brow an eyebrow growth serum without hormones?',
      question_fr: 'Double-Brow est-il un sérum pousse sourcils sans hormones ?',
      answer:
        'Yes. Double-Brow is hormone-free and prostaglandin-free, so it carries none of the iris-darkening or eyelid-discolouration risk associated with prescription-style brow and lash serums. It is a peptide-based formula: 93% natural origin ingredients, built around plant exosomes from turmeric stem cells that are rich in peptides, resurrection plant extract for hair strength, and mastic tree resin to support keratin synthesis. Ophthalmologically and dermatologically tested.',
      answer_fr:
        'Oui. Double-Brow est sans hormones et sans prostaglandine : il ne présente donc aucun des risques d\'assombrissement de l\'iris ou de coloration des paupières associés aux sérums sourcils et cils de type ordonnance. Sa formule repose sur des peptides : 93 % d\'ingrédients d\'origine naturelle, avec des exosomes végétaux issus de cellules souches de curcuma riches en peptides, un extrait de plante de résurrection pour la résistance du poil et de la résine de lentisque pour soutenir la synthèse de kératine. Testé ophtalmologiquement et dermatologiquement.',
    },
    {
      question: 'Can Double-Brow help over-plucked or sparse eyebrows?',
      question_fr: 'Double-Brow peut-il aider des sourcils clairsemés ou trop épilés ?',
      answer:
        'That is what it is designed for. Double-Brow works from the root across the phases of the eyebrow growth cycle, supporting density and natural pigmentation as well as length. Apply morning and evening to clean brows with the patented applicator and let it absorb before make-up. Brows regrow slowly, so give it a consistent run of several weeks rather than judging it early.',
      answer_fr:
        'C\'est précisément sa vocation. Double-Brow agit dès la racine sur les différentes phases du cycle de croissance du sourcil, en soutenant la densité et la pigmentation naturelle autant que la longueur. Appliquez matin et soir sur des sourcils propres à l\'aide de l\'applicateur breveté et laissez pénétrer avant le maquillage. Les sourcils repoussent lentement : accordez-lui plusieurs semaines de régularité avant de juger.',
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // Priority 2 additions (2026-07-24). These four products previously had no
  // FAQ block, so their PDPs rendered no accordion and no FAQPage JSON-LD.
  // ─────────────────────────────────────────────────────────────────────────

  'cuticle-cream': [
    {
      question: 'What does MAVALA Cuticle Cream do?',
      question_fr: 'À quoi sert la Crème Cuticules MAVALA ?',
      answer:
        'It softens and conditions the skin around the nail. Cuticles harden and split when they get no daily care, and that is what makes otherwise healthy nails look neglected. Massaged in daily, the cream keeps the cuticle supple and the nail contour neat.',
      answer_fr:
        'Elle assouplit et nourrit la peau autour de l\'ongle. Les cuticules durcissent et se fendillent faute de soin quotidien, et c\'est ce qui donne un air négligé à des ongles pourtant sains. Massée chaque jour, la crème garde la cuticule souple et le contour net.',
    },
    {
      question: 'Should I use Cuticle Cream or Cuticle Remover?',
      question_fr: 'Crème Cuticules ou Émollient Cuticules : lequel choisir ?',
      answer:
        'They do opposite jobs. Cuticle Cream is daily maintenance — it keeps healthy cuticles soft. Cuticle Remover is corrective — it softens cuticles that have already overgrown so they can be rolled back during a manicure. Most people use the Remover occasionally and the Cream every day.',
      answer_fr:
        'Ils ont des rôles opposés. La Crème Cuticules est un entretien quotidien : elle garde des cuticules saines et souples. L\'Émollient Cuticules est correctif : il assouplit les cuticules déjà envahissantes pour les repousser lors de la manucure. La plupart des gens utilisent l\'émollient de temps en temps et la crème tous les jours.',
    },
    {
      question: 'Is this the same as Nailactan?',
      question_fr: 'Est-ce la même chose que Nailactan ?',
      answer:
        'No. Cuticle Cream treats the skin around the nail. Nailactan is a nutritive nail cream that feeds the nail matrix to repair damaged, brittle nails. If the nail itself is the problem, choose Nailactan; if the surrounding skin is, choose Cuticle Cream.',
      answer_fr:
        'Non. La Crème Cuticules traite la peau autour de l\'ongle. Nailactan est une crème nutritive qui nourrit la matrice pour réparer les ongles abîmés et cassants. Si le problème vient de l\'ongle, choisissez Nailactan ; s\'il vient de la peau autour, choisissez la Crème Cuticules.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
    {
      question: 'How do I heal torn cuticles and hangnails?',
      question_fr: 'Comment soigner des cuticules déchirées et des envies ?',
      answer:
        'Do not pull or bite a hangnail — that tears living skin and is how the area gets infected. Trim the loose piece flush with clean nippers, then keep the whole contour soft so it stops splitting in the first place. MAVALA Cuticle Cream is designed for exactly this: its lanolin and vaseline base is applied to the nail contour and massaged in with a firm rotating motion, ideally at bedtime so it works overnight. Cuticles split because they are dry, so daily use prevents far more damage than any repair step.',
      answer_fr:
        'Ne tirez pas et ne mordez pas une envie : cela déchire la peau vivante et c\'est ainsi que la zone s\'infecte. Coupez le morceau qui dépasse à ras avec une pince propre, puis maintenez tout le contour souple pour qu\'il cesse de se fendiller. La Crème Cuticules MAVALA est faite pour cela : sa base de lanoline et de vaseline s\'applique sur le contour de l\'ongle et se masse par mouvements rotatifs fermes, idéalement au coucher pour agir pendant la nuit. Les cuticules se fendillent parce qu\'elles sont sèches : un usage quotidien prévient bien plus de dégâts que n\'importe quelle réparation.',
    },
  ],

  'cuticle-remover': [
    {
      question: 'How do you use a cuticle remover?',
      question_fr: 'Comment utiliser un émollient cuticules ?',
      answer:
        'Brush one coat around the clean nail contour and leave it for one minute. The overgrown cuticle softens and can then be gently rolled back with a manicure stick wrapped in cotton wool. Wash with soapy water and dry before continuing your manicure. Never push cuticles back with a metal instrument — it can injure the matrix where new nail forms.',
      answer_fr:
        'Appliquez une couche au pinceau autour du contour propre de l\'ongle et laissez agir une minute. La cuticule envahissante s\'assouplit et se repousse doucement avec un bâtonnet entouré de coton. Rincez à l\'eau savonneuse et séchez avant de poursuivre la manucure. Ne repoussez jamais les cuticules avec un instrument métallique : cela peut blesser la matrice.',
    },
    {
      question: 'Does cuticle remover actually dissolve the cuticle?',
      question_fr: 'L\'émollient dissout-il vraiment la cuticule ?',
      answer:
        'It softens rather than dissolves. The alkali agent (potassium hydroxide at 1.65%) raises the pH enough to break down the dead, overgrown tissue so it lifts away with a manicure stick. Living cuticle is not removed. This is why it needs only one minute of contact and should not be left on longer.',
      answer_fr:
        'Il assouplit plutôt qu\'il ne dissout. L\'agent alcalin (hydroxyde de potassium à 1,65 %) élève le pH juste assez pour désagréger le tissu mort et envahissant, qui s\'efface au bâtonnet. La cuticule vivante n\'est pas retirée. C\'est pourquoi une minute suffit et qu\'il ne faut pas prolonger la pose.',
    },
    {
      question: 'Is MAVALA Cuticle Remover safe?',
      question_fr: 'L\'Émollient Cuticules MAVALA est-il sans danger ?',
      answer:
        'It is safe when used as directed, but it is an alkaline product and must be treated as one. Do not use it on inflamed or broken skin, avoid contact with eyes, do not swallow it, and rinse thoroughly after the one-minute application. It is formulated with 93% natural origin ingredients and is vegan and free from formaldehyde, phthalates, SLS, parabens and fragrance.',
      answer_fr:
        'Il est sûr s\'il est utilisé conformément au mode d\'emploi, mais c\'est un produit alcalin et il doit être traité comme tel. Ne l\'utilisez pas sur une peau irritée ou lésée, évitez le contact avec les yeux, ne l\'avalez pas, et rincez bien après la pose d\'une minute. Il est formulé avec 93 % d\'ingrédients d\'origine naturelle, végane et sans formaldéhyde, phtalates, SLS, parabènes ni parfum.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],

  'thinner-for-nail-polish': [
    {
      question: 'What does a nail polish thinner do?',
      question_fr: 'À quoi sert un diluant pour vernis à ongles ?',
      answer:
        'It restores thickened polish to its original consistency. Nail polish thickens as solvent evaporates from an opened bottle, and goes stringy or gloopy. A few drops of thinner re-fluidify it so it brushes on in thin, even coats again. Two or three fine coats last longer than one thick coat, which flakes or peels within days.',
      answer_fr:
        'Il redonne au vernis épaissi sa consistance d\'origine. Un vernis s\'épaissit à mesure que le solvant s\'évapore du flacon ouvert et devient filant ou pâteux. Quelques gouttes de diluant le refluidifient pour l\'appliquer de nouveau en couches fines et régulières. Deux ou trois couches fines tiennent plus longtemps qu\'une couche épaisse, qui s\'écaille en quelques jours.',
    },
    {
      question: 'Can I use nail polish remover or acetone to thin my polish?',
      question_fr: 'Puis-je utiliser du dissolvant ou de l\'acétone pour diluer un vernis ?',
      answer:
        'No. A remover is designed to dissolve and break down polish; a thinner is designed to re-fluidify it while leaving the film intact. Adding remover or acetone to a bottle changes the formula and usually ruins the polish — the colour separates, the finish goes dull, and wear time drops. Use a purpose-made nail polish thinner instead.',
      answer_fr:
        'Non. Un dissolvant est conçu pour dissoudre et décomposer le vernis ; un diluant est conçu pour le refluidifier en préservant le film. Ajouter du dissolvant ou de l\'acétone dans le flacon modifie la formule et gâche généralement le vernis : la couleur se sépare, le fini se ternit et la tenue diminue. Utilisez un diluant conçu pour cet usage.',
    },
    {
      question: 'How many drops of thinner should I add?',
      question_fr: 'Combien de gouttes de diluant faut-il ajouter ?',
      answer:
        'Start with two or three drops, cap the bottle and roll it slowly between your palms rather than shaking it — shaking introduces air bubbles that show up in the finish. Add more only if it is still thick. It is easier to add another drop than to fix an over-thinned bottle.',
      answer_fr:
        'Commencez par deux ou trois gouttes, refermez le flacon et roulez-le lentement entre les paumes plutôt que de le secouer : secouer introduit des bulles d\'air qui se voient sur le fini. N\'en ajoutez davantage que si le vernis reste épais. Il est plus facile d\'ajouter une goutte que de rattraper un vernis trop dilué.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],

  'french-manicure-kit': [
    {
      question: 'What is in the MAVALA French Manicure Kit?',
      question_fr: 'Que contient le Coffret Manucure Française MAVALA ?',
      answer:
        'A white shade for the free edge of the nail, a nude shade for the nail surface, and the guide stickers and tools that keep the white line even. The guides are the part that matters — freehanding a straight smile line is what most people find hardest about a french manicure at home.',
      answer_fr:
        'Une teinte blanche pour le bord libre de l\'ongle, un nude pour la surface de l\'ongle, et les guides autocollants et accessoires qui gardent la ligne blanche régulière. Ce sont les guides qui font la différence : tracer une ligne nette à main levée est ce qui pose le plus de difficulté à la maison.',
    },
    {
      question:
        'Do I need a french manicure kit, or is the Nail White Crayon enough?',
      question_fr:
        'Faut-il un coffret manucure française, ou le Crayon Blanc suffit-il ?',
      answer:
        'It depends how long you need it to last. The french manicure nail polish kit gives a painted finish that lasts like any manicure, but takes time to apply and dry. The Nail White Crayon is a white nail pencil applied under the nail tips — it takes seconds, needs no drying time and washes off, so it suits a natural everyday look or a last-minute fix. Many people own both.',
      answer_fr:
        'Cela dépend de la tenue recherchée. Le coffret manucure française donne un fini peint qui tient comme une manucure classique, mais demande du temps de pose et de séchage. Le Crayon Blanc s\'applique sous le bord libre de l\'ongle : quelques secondes, aucun séchage, et il part au lavage — idéal pour un rendu naturel au quotidien ou une retouche de dernière minute. Beaucoup possèdent les deux.',
    },
    {
      question: 'How do I get a clean white line on a french manicure?',
      question_fr: 'Comment obtenir une ligne blanche nette en manucure française ?',
      answer:
        'Use the guide stickers rather than trying to freehand it. Place the guide so the curve follows your natural smile line, press the edge down firmly so polish cannot seep under it, apply the white in two thin coats rather than one thick one, and peel the guide away while the second coat is still slightly wet. Let it dry fully before applying the nude shade over the whole nail.',
      answer_fr:
        'Servez-vous des guides autocollants plutôt que de tracer à main levée. Placez le guide pour que la courbe suive votre ligne naturelle, pressez bien le bord pour que le vernis ne s\'infiltre pas dessous, appliquez le blanc en deux couches fines plutôt qu\'une épaisse, et retirez le guide pendant que la seconde couche est encore légèrement humide. Laissez sécher complètement avant d\'appliquer le nude sur tout l\'ongle.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],
  // ─────────────────────────────────────────────────────────────────────────
  // Added 2026-07-26. Mavaderma had no FAQ block, so the PDP rendered no
  // accordion and no FAQPage schema. It is the only page that answers
  // "how to make nails grow faster", which is a large informational cluster.
  'mavaderma': [
    {
      question: 'How do I make my nails grow faster?',
      question_fr: 'Comment faire pousser les ongles plus vite ?',
      answer:
        'You cannot change your genetic growth rate, but slow-growing nails are often a circulation problem rather than a fixed limit — the nail root is fed by blood supply, and poor circulation at the fingertips shows up as nails that barely seem to move. MAVALA Mavaderma is massaged into the skin just below the half-moon of the nail to support that supply. The massage matters as much as the oil; work it in with your thumb until fully absorbed. Keeping nails from breaking is the other half — length you keep is length you gain.',
      answer_fr:
        'Vous ne pouvez pas modifier votre rythme de pousse génétique, mais des ongles qui poussent lentement relèvent souvent d\'un problème de circulation plutôt que d\'une limite figée : la racine de l\'ongle est nourrie par le sang, et une mauvaise circulation au bout des doigts se traduit par des ongles qui semblent stagner. MAVALA Mavaderma se masse sur la peau juste sous la lunule pour soutenir cet apport. Le massage compte autant que l\'huile : faites pénétrer avec le pouce jusqu\'à absorption complète. L\'autre moitié du travail consiste à éviter la casse — la longueur conservée est de la longueur gagnée.',
    },
    {
      question: 'What is in Mavaderma, and why wheat germ oil?',
      question_fr: 'Que contient Mavaderma, et pourquoi de l\'huile de germe de blé ?',
      answer:
        'Mavaderma combines three oils. Wheat germ oil is rich in vitamin E and is the nourishing, strengthening component. Olive oil improves the structure of the nail. Sweet almond oil is emollient, regenerating and remineralising, and is what makes the blend comfortable to massage into the skin around the root. It is free from formaldehyde, phthalates, sodium laureth sulfate and parabens.',
      answer_fr:
        'Mavaderma associe trois huiles. L\'huile de germe de blé, riche en vitamine E, apporte l\'action nourrissante et fortifiante. L\'huile d\'olive améliore la structure de l\'ongle. L\'huile d\'amande douce, émolliente, régénérante et reminéralisante, rend le mélange agréable à masser sur la peau autour de la racine. La formule est sans formaldéhyde, sans phtalates, sans sodium laureth sulfate et sans paraben.',
    },
    {
      question: 'How is Mavaderma different from a cuticle oil?',
      question_fr: 'En quoi Mavaderma diffère-t-il d\'une huile à cuticules ?',
      answer:
        'A cuticle oil conditions the skin at the nail contour so it stays supple and does not split. Mavaderma is aimed lower and deeper — it is applied below the half-moon and massaged in to support circulation at the nail root, where new nail is actually formed. They are complementary rather than interchangeable: use MAVALA Cuticle Cream for the contour and Mavaderma for growth.',
      answer_fr:
        'Une huile à cuticules assouplit la peau du contour de l\'ongle pour qu\'elle ne se fendille pas. Mavaderma vise plus bas et plus en profondeur : il s\'applique sous la lunule et se masse pour soutenir la circulation à la racine, là où l\'ongle neuf se forme réellement. Les deux sont complémentaires plutôt qu\'interchangeables : la Crème Cuticules MAVALA pour le contour, Mavaderma pour la pousse.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],
  // ─────────────────────────────────────────────────────────────────────────
  // Blocks added 2026-07-26. These six PDPs previously rendered no FAQ
  // accordion and emitted no FAQPage JSON-LD at all.
  'mava-med': [
    {
      question: 'How do I treat toenail fungus early?',
      question_fr: 'Comment traiter une mycose de l\'ongle de pied dès le début ?',
      answer:
        'Start as soon as you notice the first change — a white or yellow patch at the free edge, or a nail that has begun to thicken. Early infection sits in a small area of nail and is far easier to clear than one that has reached the matrix. Apply MAVALA Mava-Med to the affected nail twice daily and let it dry fully before socks or shoes. Keep the nail short and filed thin so the solution can reach the nail bed, keep feet dry, and do not share files or clippers between healthy and infected nails.',
      answer_fr:
        'Agissez dès les premiers signes : une tache blanche ou jaune au bord libre, ou un ongle qui commence à s\'épaissir. Une infection débutante ne touche qu\'une petite zone et se traite bien plus facilement qu\'une atteinte parvenue jusqu\'à la matrice. Appliquez MAVALA Mava-Med deux fois par jour sur l\'ongle atteint et laissez sécher complètement avant d\'enfiler chaussettes ou chaussures. Gardez l\'ongle court et limé finement pour que la solution atteigne le lit de l\'ongle, gardez les pieds au sec, et n\'utilisez pas les mêmes limes ou coupe-ongles pour les ongles sains et les ongles atteints.',
    },
    {
      question: 'How long does nail fungus take to clear?',
      question_fr: 'Combien de temps faut-il pour venir à bout d\'une mycose des ongles ?',
      answer:
        'Longer than most people expect, because the infected part of the nail cannot be repaired — it has to grow out and be replaced. A fingernail takes roughly six months to renew completely, a toenail up to twelve. Treatment continues for that whole period, not until the nail looks better. Stopping early is the most common reason an infection comes back: the visible edge clears first while fungus is still present closer to the root.',
      answer_fr:
        'Plus longtemps qu\'on ne l\'imagine, car la partie atteinte de l\'ongle ne se répare pas : elle doit repousser et être remplacée. Un ongle de main se renouvelle entièrement en six mois environ, un ongle de pied jusqu\'à douze. Le traitement se poursuit pendant toute cette durée, et non jusqu\'à ce que l\'ongle paraisse plus beau. Arrêter trop tôt est la première cause de récidive : le bord visible s\'éclaircit en premier alors que le champignon est encore présent près de la racine.',
    },
    {
      question: 'Can nail fungus spread to my other nails?',
      question_fr: 'La mycose peut-elle se propager à mes autres ongles ?',
      answer:
        'Yes, and it usually does if left alone. That is the main argument for treating early rather than waiting to see whether it settles. Mava-Med contains an Instant Killer complex formulated to stop fungi spreading, alongside lavender and eucalyptus essential oils, lactic acid and urea, which create conditions that deter fungal growth. Alongside treatment: dry between the toes, rotate footwear so shoes dry out fully, and treat athlete\'s foot at the same time, since it is the usual source.',
      answer_fr:
        'Oui, et c\'est généralement ce qui se produit si on ne fait rien. C\'est le principal argument pour traiter tôt plutôt que d\'attendre de voir si cela s\'améliore. Mava-Med contient un complexe « Instant Killer » formulé pour stopper la propagation des champignons, ainsi que des huiles essentielles de lavande et d\'eucalyptus, de l\'acide lactique et de l\'urée, qui créent un environnement défavorable à leur développement. En parallèle : séchez bien entre les orteils, alternez vos chaussures pour qu\'elles sèchent complètement, et traitez en même temps un éventuel pied d\'athlète, qui en est la source habituelle.',
    },
    {
      question: 'When should I see a doctor about a nail infection instead?',
      question_fr: 'Quand faut-il plutôt consulter un médecin pour une infection de l\'ongle ?',
      answer:
        'See a doctor or pharmacist if the nail is painful, if the surrounding skin is red, swollen or weeping, if the infection is spreading quickly or affects several nails at once, or if you have diabetes or a condition affecting circulation or immunity — nail infections carry more risk in those cases. Also see someone if there is no improvement in the new growth after a few months, since not every discoloured or thickened nail is fungal, and treating the wrong thing wastes time.',
      answer_fr:
        'Consultez un médecin ou un pharmacien si l\'ongle est douloureux, si la peau autour est rouge, gonflée ou suintante, si l\'infection s\'étend rapidement ou touche plusieurs ongles à la fois, ou si vous êtes diabétique ou souffrez d\'un trouble de la circulation ou de l\'immunité — les infections unguéales y sont plus à risque. Consultez également en l\'absence d\'amélioration de la repousse après quelques mois : tout ongle décoloré ou épaissi n\'est pas nécessairement mycosique, et traiter la mauvaise chose fait perdre du temps.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },

  ],

  'mavala-stop-pen': [
    {
      question: 'What is the difference between MAVALA Stop and the Stop Pen?',
      question_fr: 'Quelle est la différence entre MAVALA Stop et le Stop Pen ?',
      answer:
        'Same bitter active — Denatonium Benzoate — but a different job. The bottle is a clear polish brushed over the whole nail and reapplied every two days. The pen has a felt tip, is applied to the nail tips and the skin around them, and is used two to three times a day. The pen also contains Bulbine frutescens extract, which nourishes and soothes the skin around the nail, so it suits people who bite their cuticles as well as their nails. It travels without a brush or liquid, which is the other reason people choose it.',
      answer_fr:
        'Le même actif amer — le benzoate de dénatonium — mais un usage différent. Le flacon est un vernis transparent qui s\'applique au pinceau sur tout l\'ongle et se renouvelle tous les deux jours. Le stylo, doté d\'une pointe feutre, s\'applique sur le bout des ongles et la peau autour, deux à trois fois par jour. Le stylo contient en plus un extrait de Bulbine frutescens qui nourrit et apaise la peau du contour de l\'ongle : il convient donc aussi à ceux qui se rongent les cuticules. Il se transporte sans pinceau ni liquide, ce qui est l\'autre raison de le choisir.',
    },
    {
      question: 'How often do I apply the Stop Pen?',
      question_fr: 'À quelle fréquence appliquer le Stop Pen ?',
      answer:
        'Two to three times a day as needed, until the habit of putting fingers in the mouth has stopped. Apply to the nail tips — polished or bare — and to the contour, then let it dry. Avoid washing your hands straight after application, and use cutlery or gloves when handling food so the bitter taste does not transfer to what you are eating.',
      answer_fr:
        'Deux à trois fois par jour selon les besoins, jusqu\'à ce que l\'habitude de porter les doigts à la bouche ait cessé. Appliquez sur le bout des ongles — vernis ou non — et sur le contour, puis laissez sécher. Évitez de vous laver les mains juste après l\'application, et utilisez des couverts ou des gants pour manipuler les aliments afin que le goût amer ne se transmette pas à ce que vous mangez.',
    },
    {
      question: 'Does the Stop Pen help with cuticle biting too?',
      question_fr: 'Le Stop Pen aide-t-il aussi contre le fait de se ronger les cuticules ?',
      answer:
        'Yes — that is where it has the advantage over the bottle. It is applied to the nail contour as well as the nail itself, so the bitter deterrent covers the skin people actually bite. It is also formulated with 72% natural origin ingredients including Bulbine frutescens extract, which nourishes and soothes that skin while the habit is being broken. Free from formaldehyde, phthalates, SLS, parabens and fragrance.',
      answer_fr:
        'Oui — c\'est là son avantage sur le flacon. Il s\'applique sur le contour de l\'ongle autant que sur l\'ongle lui-même : le goût amer couvre donc la peau que l\'on ronge réellement. Sa formule contient par ailleurs 72 % d\'ingrédients d\'origine naturelle, dont un extrait de Bulbine frutescens qui nourrit et apaise cette peau pendant que l\'habitude se perd. Sans formaldéhyde, phtalates, SLS, paraben ni parfum.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],

  'mava-white': [
    {
      question: 'What is the difference between Mava-White and the Nail White Crayon?',
      question_fr: 'Quelle est la différence entre Mava-White et le Crayon Blanc ?',
      answer:
        'They solve different problems. The Nail White Crayon is a wax pencil applied under the free edge to brighten the tip — a French manicure effect, cosmetic and instant. Mava-White is an optical nail whitener painted over the whole nail to counteract yellowing across the plate, caused by pigments, nicotine or dark polish worn without a base coat. Yellowed nails need Mava-White; white tips need the crayon.',
      answer_fr:
        'Ils répondent à deux problèmes distincts. Le Crayon Blanc est un crayon de cire qui s\'applique sous le bord libre pour aviver le bout de l\'ongle : effet manucure française, cosmétique et immédiat. Mava-White est un blanchissant optique qui se pose sur tout l\'ongle pour contrer le jaunissement de la tablette, dû aux pigments, à la nicotine ou à un vernis foncé porté sans base. Un ongle jauni appelle Mava-White; un bout d\'ongle à aviver appelle le crayon.',
    },
    {
      question: 'How do I use Mava-White?',
      question_fr: 'Comment utiliser Mava-White ?',
      answer:
        'Three ways. On its own on bare nails for a matt effect. With a base coat underneath and a top coat over it for longer hold and shine. Or as a corrective layer — base coat, then Mava-White, then your colour and top coat — so a light or bright shade is not distorted by the yellow underneath. That third method is the one most people miss, and it is why pale shades can look muddy on stained nails.',
      answer_fr:
        'De trois façons. Seul, sur ongles nus, pour un effet mat. Avec une base dessous et un top coat dessus, pour une meilleure tenue et de la brillance. Ou en couche correctrice — base, puis Mava-White, puis votre couleur et le top coat — afin qu\'une teinte claire ou vive ne soit pas altérée par le jaune sous-jacent. C\'est cette troisième méthode que l\'on oublie le plus souvent, et elle explique pourquoi les teintes pâles paraissent ternes sur des ongles tachés.',
    },
    {
      question: 'How do I stop my nails yellowing in the first place?',
      question_fr: 'Comment éviter que mes ongles jaunissent ?',
      answer:
        'Almost all polish-related yellowing comes from applying pigmented colour straight onto the bare nail. A protective base coat such as MAVALA 002 keeps the pigment off the nail plate, which prevents the staining rather than covering it afterwards. Tobacco is the other common cause and no base coat will help with that one.',
      answer_fr:
        'La quasi-totalité du jaunissement lié au vernis vient de l\'application d\'une couleur pigmentée directement sur l\'ongle nu. Une base protectrice comme MAVALA 002 empêche le pigment d\'atteindre la tablette : elle prévient la coloration au lieu de la masquer après coup. Le tabac est l\'autre cause fréquente, et aucune base n\'y changera rien.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],

  'gel-finish-top-coat': [
    {
      question: 'Can I get a gel shine at home without a UV lamp?',
      question_fr: 'Peut-on obtenir un effet gel à la maison sans lampe UV ?',
      answer:
        'Yes. MAVALA Gel Finish Top Coat is a gel effect top coat that air-dries — no lamp curing and no soak-off removal, which is the part of a salon gel manicure that damages the nail. Its transparent gel texture is thicker than a classic top coat and creates a volumising, domed, ultra-glossy finish that seals the colour underneath. It comes off with ordinary nail polish remover.',
      answer_fr:
        'Oui. Le Gel Finish Top Coat MAVALA est un top coat effet gel qui sèche à l\'air : ni catalyse sous lampe, ni dépose par trempage — c\'est précisément cette étape du gel en salon qui abîme l\'ongle. Sa texture gel transparente, plus épaisse qu\'un top coat classique, crée un fini bombé, volumateur et ultra-brillant qui scelle la couleur. Il se retire avec un dissolvant ordinaire.',
    },
    {
      question: 'How do I apply Gel Finish without it going lumpy?',
      question_fr: 'Comment appliquer Gel Finish sans surépaisseur ?',
      answer:
        'The formula is deliberately thicker than a normal top coat, so the technique differs. Wipe the excess off the brush and stem against the inside of the bottle neck, vertically, before you apply — that is the step people skip. Apply after your second colour coat has settled for a few moments, over the whole nail surface. Wipe the bottle neck clean afterwards and close it firmly, or the cap will seize.',
      answer_fr:
        'La formule est volontairement plus épaisse qu\'un top coat classique : le geste change donc. Essuyez l\'excédent du pinceau et de la tige verticalement contre l\'intérieur du goulot avant d\'appliquer — c\'est l\'étape que l\'on saute. Appliquez après que la deuxième couche de couleur a reposé quelques instants, sur toute la surface de l\'ongle. Nettoyez ensuite le goulot et refermez fermement, sinon le bouchon se bloquera.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],

  'mavadry': [
    {
      question: 'What is the fastest way to dry nail polish?',
      question_fr: 'Quelle est la façon la plus rapide de faire sécher un vernis ?',
      answer:
        'Wait one minute after your final colour coat, then brush a thin layer of MAVALA Mavadry over the whole nail. It dries the polish in a few seconds and prevents flaking, while enhancing the shade and leaving a brilliant sheen. Mavadry is brushed on, not sprayed. You can also reapply it a few days later to bring the shine back to a manicure that has dulled.',
      answer_fr:
        'Attendez une minute après la dernière couche de couleur, puis appliquez au pinceau une fine couche de MAVALA Mavadry sur tout l\'ongle. Le vernis sèche en quelques secondes, sans marques, tandis que la teinte est ravivée et le brillant intensifié. Mavadry s\'applique au pinceau, et non en spray. Vous pouvez aussi le réappliquer quelques jours plus tard pour redonner de l\'éclat à une manucure qui s\'est ternie.',
    },
    {
      question: 'What is the difference between Mavadry, Colorfix and Gel Finish?',
      question_fr: 'Quelle différence entre Mavadry, Colorfix et Gel Finish ?',
      answer:
        'All three go on last, but for different reasons. Mavadry is about speed — it dries the polish in seconds and prevents smudging. Colorfix is about longevity — it seals the colour so the manicure lasts. Gel Finish is about appearance — a thick, domed, ultra-glossy gel effect without a UV lamp. Pick the one that matches the problem you actually have.',
      answer_fr:
        'Les trois s\'appliquent en dernier, mais pour des raisons différentes. Mavadry joue sur la rapidité : il sèche le vernis en quelques secondes et évite les marques. Colorfix joue sur la durée : il scelle la couleur pour prolonger la manucure. Gel Finish joue sur l\'aspect : un fini gel épais, bombé et ultra-brillant, sans lampe UV. Choisissez celui qui correspond au problème que vous avez réellement.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],

  // Added 2026-09-04 with the return to stock. Neither SKU had any FAQs.
  //
  // The spray's questions are all really one question -- why buy the aerosol
  // when the brush-on exists -- plus the aerosol-specific practicalities
  // (distance, fumes, flying with it) a shopper cannot get from product copy.
  // Ridge Filler's are symptom-shaped, because people search the symptom
  // ("vertical lines on my nails") long before they know the product category.
  //
  // Every claim is sourced from all_products_new.json. Note that phthalates
  // are NOT listed as excluded for Ridge Filler, and fragrance is NOT listed
  // as excluded for the spray -- neither claim is made below.
  'mavadry-spray': [
    {
      question: 'How do you use a quick dry nail polish spray?',
      question_fr: "Comment utiliser un spray sechage express pour vernis ?",
      answer:
        'Finish your manicure as usual, wait about one minute for the final coat to set, then hold the can roughly 30 cm from your nails and mist lightly over the whole nail surface. Wait a few seconds. Holding it closer than 30 cm puts too much product on at once and can pool on the nail, which is the one mistake worth avoiding.',
      answer_fr:
        "Terminez votre manucure comme d'habitude, attendez environ une minute que la derniere couche prenne, puis tenez le flacon a environ 30 cm des ongles et vaporisez legerement toute la surface. Patientez quelques secondes. Vaporiser de plus pres depose trop de produit d'un coup et peut faire des accumulations sur l'ongle : c'est la seule erreur a eviter.",
    },
    {
      question: 'What is the difference between Mavadry Spray and Mavadry?',
      question_fr: 'Quelle est la difference entre MAVADRY Spray et MAVADRY ?',
      answer:
        'Same purpose, different applicator, and the difference matters more than it sounds. Mavadry is brushed over the nail; Mavadry Spray is misted on from about 30 cm, so nothing makes physical contact with polish that is still soft. If you have ever dragged a brush across a not-quite-set coat and ruined it, that is the problem the spray solves. Choose the brush-on for precision, for travelling and for touching up a single nail; choose the spray when you have just done all ten and do not want to touch them.',
      answer_fr:
        "Meme fonction, applicateur different, et la difference compte plus qu'il n'y parait. MAVADRY s'applique au pinceau ; MAVADRY Spray se vaporise a environ 30 cm, donc rien ne touche un vernis encore mou. Si vous avez deja gache une couche presque seche d'un coup de pinceau, c'est exactement le probleme que le spray regle. Choisissez le pinceau pour la precision, le voyage et la retouche d'un seul ongle ; choisissez le spray quand vous venez de faire les dix et que vous ne voulez rien toucher.",
    },
    {
      question: 'Does a drying spray actually dry the polish all the way through?',
      question_fr: 'Un spray sechant fait-il vraiment secher le vernis en profondeur ?',
      answer:
        'It sets the surface in seconds, which is what stops smudges, sheet marks and fingerprints, the damage that happens in the first few minutes. Polish underneath continues to harden for a while after that, as it does with any drying product, so it is still worth being careful with a fresh manicure for the first half hour. What the spray buys you is the ability to use your hands again straight away.',
      answer_fr:
        "Il fixe la surface en quelques secondes, ce qui evite les traces, les marques de drap et les empreintes : les degats qui surviennent dans les premieres minutes. Le vernis en dessous continue de durcir un moment apres, comme avec tout produit sechant : il reste donc prudent de menager une manucure fraiche la premiere demi-heure. Ce que le spray vous rend, c'est l'usage immediat de vos mains.",
    },
    {
      question: 'Does it smell, and can I take the aerosol on a plane?',
      question_fr: "Est-ce que ca sent, et puis-je emporter l'aerosol en avion ?",
      answer:
        'There is a brief solvent note as it flashes off, and it clears within a minute. On flying: this is a 150ml aerosol, which is over the 100ml limit for carry-on liquids and aerosols in Canada and most other countries, so it needs to go in checked baggage, and airlines cap the total aerosols you may check. If you want a dryer for a carry-on, the brush-on Mavadry in the 5ml bottle is the one that travels.',
      answer_fr:
        "Il y a une breve note de solvant a l'evaporation, qui disparait en une minute. Pour l'avion : c'est un aerosol de 150 ml, au-dela de la limite de 100 ml pour les liquides et aerosols en cabine au Canada comme dans la plupart des pays. Il doit donc voyager en bagage enregistre, et les compagnies plafonnent le total d'aerosols enregistres. Pour un sechant en cabine, c'est MAVADRY au pinceau en flacon de 5 ml qui voyage.",
    },
    {
      question: 'Can I use it over any nail polish?',
      question_fr: "Peut-on l'utiliser sur n'importe quel vernis ?",
      answer:
        'Yes. It goes over the final coat of any conventional nail polish, MAVALA or otherwise, including over a top coat. It is not intended for curing gel polish, which sets under a UV or LED lamp rather than by evaporation, so a drying spray does nothing there. It also freshens a manicure that has gone dull after a few days.',
      answer_fr:
        "Oui. Il s'applique sur la derniere couche de n'importe quel vernis classique, MAVALA ou non, y compris par-dessus un top coat. Il n'est pas destine aux vernis gel, qui polymerisent sous lampe UV ou LED et non par evaporation : un spray sechant n'y change rien. Il ravive aussi une manucure devenue terne apres quelques jours.",
    },
    {
      question: 'What is in it, and is it CFC-free?',
      question_fr: 'Que contient-il, et est-il sans CFC ?',
      answer:
        'It is a blend of propellant gas that speeds up drying, and it is free from CFCs, formaldehyde, phthalates, sodium laureth sulfate and parabens. MAVALA is cruelty-free. It is a 150ml aerosol made in Switzerland.',
      answer_fr:
        "C'est un melange de gaz propulseur qui accelere le sechage, sans CFC, sans formaldehyde, sans phtalates, sans laureth sulfate de sodium et sans paraben. MAVALA ne teste pas sur les animaux. Aerosol de 150 ml fabrique en Suisse.",
    },
  ],

  'ridge-filler': [
    {
      question: 'What causes vertical ridges on nails?',
      question_fr: 'Quelle est la cause des stries verticales sur les ongles ?',
      answer:
        'Lengthways ridges running from cuticle to tip are common and become more pronounced with age, as the nail matrix produces a slightly less even nail plate. On their own they are usually nothing to treat. What is worth attention is a change: ridges that appear suddenly, a single deep groove in one nail, or ridges that run across the nail rather than lengthways. Those are worth showing to a doctor or pharmacist rather than covering up.',
      answer_fr:
        "Les stries dans le sens de la longueur, du cuticule vers le bout, sont frequentes et s'accentuent avec l'age, la matrice produisant une tablette un peu moins reguliere. En elles-memes, elles ne demandent generalement aucun traitement. Ce qui merite attention, c'est un changement : des stries apparues soudainement, un sillon profond sur un seul ongle, ou des stries en travers de l'ongle plutot que dans la longueur. Mieux vaut les montrer a un medecin ou un pharmacien que les masquer.",
    },
    {
      question: 'How do I stop nail polish looking streaky over ridged nails?',
      question_fr: 'Comment eviter un vernis strie sur des ongles canneles ?',
      answer:
        'The streaking is the surface, not the polish. Colour laid over a ridged nail pools in the grooves and thins over the raised lines, so it reads as patchy however carefully you apply it, and a second coat usually makes it worse. A ridge-filling base coat solves it by flattening the surface first: one coat over the whole nail, left to dry fully, then colour as normal. Deep ridges may need a second coat of the base before you start.',
      answer_fr:
        "Le probleme vient de la surface, pas du vernis. La couleur posee sur un ongle strie s'accumule dans les creux et s'amincit sur les reliefs : le resultat parait irregulier quel que soit le soin apporte, et une deuxieme couche aggrave souvent les choses. Une base comble-stries regle ca en aplanissant d'abord la surface : une couche sur tout l'ongle, sechage complet, puis la couleur normalement. Les stries profondes peuvent demander une deuxieme couche de base avant de commencer.",
    },
    {
      question: 'Should I buff my ridges out instead?',
      question_fr: 'Vaut-il mieux limer les stries ?',
      answer:
        'Buffing ridges flat works by removing nail plate, and the nail does not grow back thicker, so a habit of buffing leaves nails thinner, weaker and more prone to splitting, and the ridges return with the new growth anyway. Filling them is the reversible version of the same result: it sits on top, comes off with remover, and takes nothing away. If you do buff, do it rarely and lightly.',
      answer_fr:
        "Limer les stries revient a retirer de la tablette, et l'ongle ne repousse pas plus epais : l'habitude du polissage laisse des ongles plus fins, plus fragiles et plus enclins a se dedoubler, et les stries reviennent de toute facon avec la repousse. Les combler, c'est la version reversible du meme resultat : ca se pose dessus, ca s'enleve au dissolvant, et ca ne retire rien. Si vous polissez, faites-le rarement et legerement.",
    },
    {
      question: 'Does Ridge Filler treat the ridges, or just cover them?',
      question_fr: 'Le Ridge Filler traite-t-il les stries ou les masque-t-il ?',
      answer:
        'It covers them. Ridge Filler is a cosmetic smoothing base coat: matifying pigments and a filling agent sit in the grooves so the surface reads as flat under polish. It does not change the nail the matrix is producing, and it makes no claim to. That is worth stating plainly, because lengthways ridges are a normal feature of ageing nails rather than a condition with a cure, and the useful thing to do about them is make polish sit properly.',
      answer_fr:
        "Il les masque. Le Ridge Filler est une base lissante cosmetique : des pigments matifiants et un agent de remplissage se logent dans les creux pour que la surface paraisse plane sous le vernis. Il ne modifie pas l'ongle produit par la matrice, et ne le pretend pas. Autant le dire clairement : les stries longitudinales sont une caracteristique normale du vieillissement de l'ongle plutot qu'une pathologie a guerir, et ce qu'on peut utilement en faire, c'est permettre au vernis de bien se poser.",
    },
    {
      question: 'Can I wear Ridge Filler on its own, without colour?',
      question_fr: 'Peut-on porter le Ridge Filler seul, sans couleur ?',
      answer:
        'Yes. Because it contains matifying pigments it evens the look of the bare nail and gives a soft, natural finish rather than a shine, which suits anyone who wants tidy nails without a manicure. Worn on its own it also gives ridged nails a smoother appearance in daylight, where ridges are most visible.',
      answer_fr:
        "Oui. Comme il contient des pigments matifiants, il unifie l'aspect de l'ongle nu et donne un fini doux et naturel plutot que brillant, ce qui convient a qui veut des ongles nets sans manucure. Porte seul, il rend aussi les ongles stries plus lisses a la lumiere du jour, la ou les stries se voient le plus.",
    },
    {
      question: 'Which MAVALA base coat should I use?',
      question_fr: 'Quelle base MAVALA choisir ?',
      answer:
        'They are chosen by problem, not stacked. Ridge Filler is for an uneven, ridged surface that shows through polish. MAVALA 002 is the general protective base, for staining and polish wear. Mava-Strong is for nails that split and break. Hydra-Base is for dry, dehydrated nails. If your nails are both ridged and weak, Ridge Filler handles the appearance while a treatment works on the nail itself.',
      answer_fr:
        "On les choisit selon le probleme, on ne les superpose pas. Le Ridge Filler s'adresse a une surface irreguliere et striee qui transparait sous le vernis. MAVALA 002 est la base protectrice generale, contre les taches et l'usure du vernis. Mava-Strong s'adresse aux ongles qui se dedoublent et cassent. Hydra-Base aux ongles secs et deshydrates. Si vos ongles sont a la fois stries et fragiles, le Ridge Filler s'occupe de l'apparence pendant qu'un soin travaille sur l'ongle lui-meme.",
    },
  ],


  'mavala-002-protective-base-coat': [
    {
      question: 'Does a base coat really stop nails yellowing?',
      question_fr: 'Une base empêche-t-elle vraiment les ongles de jaunir ?',
      answer:
        'Yes, and it is the only thing that prevents it rather than covering it up. Yellowing from polish happens when pigment sits directly against the nail plate. MAVALA 002 forms a barrier so the pigment never touches the nail, which is why dark reds and blues stain bare nails but not based ones. Its slightly tacky finish also grips the polish, so the manicure lasts longer as a side effect.',
      answer_fr:
        'Oui, et c\'est la seule chose qui prévienne le jaunissement au lieu de le masquer. Le jaunissement dû au vernis survient quand le pigment est directement en contact avec la tablette de l\'ongle. MAVALA 002 forme une barrière qui empêche ce contact — d\'où le fait que les rouges foncés et les bleus tachent les ongles nus mais pas les ongles basés. Sa finition légèrement collante retient par ailleurs le vernis, ce qui prolonge la manucure.',
    },
    {
      question: 'Which MAVALA base coat should I use?',
      question_fr: 'Quelle base MAVALA choisir ?',
      answer:
        'It depends what the nail needs. MAVALA 002 is the general protective base — use it if your concern is staining and polish wear. Mava-Strong is for nails that split and break, and works as a fortifying base. Hydra-Base is for dry, dehydrated nails. Ridge Filler is for uneven, ridged surfaces that show through polish. They are chosen by problem, not stacked.',
      answer_fr:
        'Cela dépend du besoin de l\'ongle. MAVALA 002 est la base protectrice généraliste : choisissez-la si votre souci est la coloration et la tenue du vernis. Mava-Strong s\'adresse aux ongles qui se dédoublent et cassent, et fait office de base fortifiante. Hydra-Base s\'adresse aux ongles secs et déshydratés. Ridge Filler traite les surfaces striées et irrégulières qui se voient sous le vernis. On les choisit selon le problème, on ne les superpose pas.',
    },
    {
      question: 'Does MAVALA ship to Quebec?',
      question_fr: 'MAVALA livre-t-il au Québec ?',
      answer:
        'Yes. We ship across Canada including Quebec, free on orders $74.99 and above. Our customer service team is available in French.',
      answer_fr:
        'Oui. Nous livrons partout au Canada, y compris au Québec, gratuitement dès 74,99 $. Notre équipe est disponible en français.',
    },
  ],
};

/**
 * Handle aliases.
 *
 * Three FAQ blocks above were keyed to handles that do not exist in the
 * Storefront — 'mavala-scientifique', 'nailactan-cream' and 'mava-flex-serum'.
 * The real handles are 'mavala-scientifique-1', 'nailactan-1' and
 * 'mava-flex-1'. Because the PDP does a plain key lookup, those products were
 * silently rendering with no FAQ accordion and no FAQPage JSON-LD.
 *
 * Aliasing rather than renaming keeps the old keys working for anything else
 * that still references them.
 */
const HANDLE_ALIASES = {
  'mavala-scientifique-1': 'mavala-scientifique',
  'mava-flex-1': 'mava-flex-serum',
};

export const HERO_PRODUCT_FAQS = {
  ...FAQS_BY_HANDLE,
  ...Object.fromEntries(
    Object.entries(HANDLE_ALIASES)
      .filter(([liveHandle, sourceKey]) =>
        FAQS_BY_HANDLE[sourceKey] && !FAQS_BY_HANDLE[liveHandle],
      )
      .map(([liveHandle, sourceKey]) => [liveHandle, FAQS_BY_HANDLE[sourceKey]]),
  ),
};
