/**
 * Content for /blog/stop-nail-biting-plan and /fr-ca/blog/stop-nail-biting-plan
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * The Mavala Stop product copy in `all-products.json` has, for a long time,
 * ended with: "Follow our detailed stop nail biting treatment plan to stop
 * biting your nails in 33 days!" — a page that did not exist. This is that
 * page. See docs/CONTENT-PLAN-2026-H2.md Phase 1 for the full rationale.
 *
 * KEYWORD ASSIGNMENT — do not let these drift (content plan, Phase 2 guardrail)
 *   PDP           /products/mavala-stop      commercial terms
 *                                            ("nail biting deterrent for kids",
 *                                             "bitter nail polish")
 *   Concern page  /nail-concern/bitten-nail  diagnosis and definition
 *                                            ("onychophagia", "why nails are bitten")
 *   THIS PAGE     /blog/stop-nail-biting-plan  protocol and process
 *                                            ("how to stop nail biting",
 *                                             "stop biting nails in 30 days")
 *
 * FR terms are the ones people actually type, not the grammatically correct
 * ones. The July pass established this: "vernis anti-ongles rongés" is better
 * French but nobody searches it. "vernis amer" and "stop ongles rongés" are.
 *
 * FACTUAL CONSTRAINTS — every claim below is sourced from MAVALA's own product
 * copy in all-products.json / all_products_new.json. Do not strengthen them.
 *   - Mavala Stop is a bitter-tasting clear polish, not a medication.
 *   - Active: Denatonium Benzoate (Bitrex). Dermatologically tested.
 *   - Suitable from age 3. Do not lower that.
 *   - 33-day course = ~16 applications, one every two days.
 *   - A nail takes about six months to grow out completely.
 *   - No efficacy guarantee is stated or implied anywhere in this file.
 */

/**
 * Publication metadata. Single source of truth for the route, the BlogPosting
 * schema, the `blogs.json` listing entry and the sitemap, so the page cannot
 * end up claiming one date in its schema and another on the index.
 *
 * URL note: this page was originally shipped at /stop-nail-biting-plan and
 * moved to /blog/stop-nail-biting-plan. The old paths 301 to the new ones —
 * do not delete those redirect routes, the old URL was live and crawlable.
 */
export const PLAN_META = {
  slug: 'stop-nail-biting-plan',
  path: '/blog/stop-nail-biting-plan',
  frPath: '/fr-ca/blog/stop-nail-biting-plan',
  legacyPath: '/stop-nail-biting-plan',
  legacyFrPath: '/fr-ca/stop-nail-biting-plan',
  datePublished: '2026-08-06',
  dateModified: '2026-08-06',
  displayDate: 'AUGUST 6, 2026',
  displayDateFr: '6 AOÛT 2026',
  author: 'MAVALA Canada',
  // Cover image — used by the /blog index card, the OG/Twitter card and the
  // BlogPosting schema. Change this one line to swap the cover everywhere.
  image: '/images/blog/stop-nail-biting-plan/mavala-stop-33-day-plan.jpg',
  tags: ['NAIL CARE', 'NAIL BITING', 'GUIDE', 'TIPS'],
  tagsFr: ['SOINS DES ONGLES', 'ONGLES RONGÉS', 'GUIDE', 'CONSEILS'],
};

/**
 * In-article images.
 *
 * Placed against the section each one actually illustrates rather than as
 * decoration — the mirror shot sits with the protocol because it shows the
 * application, and the still life sits with the repair section because the
 * second product in frame is a cuticle care pen, which is that section's point.
 *
 * `alt` describes what is in the photograph. It is not a keyword slot: alt text
 * that describes something the image does not show is worse than none, both for
 * screen readers and for image search.
 *
 * NOTE for the second image: the white pen in that shot is **MAVAPEN cuticle
 * oil**, not the Mavala Stop Pen. Do not relabel it — they are different
 * products and the Stop Pen is referenced elsewhere on this page.
 *
 * Every file must live in public/images/blog/stop-nail-biting-plan/. The build
 * prunes unreferenced images, and `scripts/trim-oxygen-client-assets.mjs` keeps
 * that folder whole precisely because these are referenced from JSX rather than
 * from the scraped block structure it normally reads.
 */
export const PLAN_IMAGES = {
  protocol: {
    src: '/images/blog/stop-nail-biting-plan/applying-mavala-stop-in-mirror.jpg',
    width: 1400,
    height: 1402,
    alt: {
      en: 'A bottle of Mavala Stop on a pink salt block, with a compact mirror reflecting a hand brushing the clear polish onto a nail.',
      fr: "Un flacon de Mavala Stop posé sur un bloc de sel rose, avec un miroir de poche qui reflète une main appliquant le vernis incolore sur un ongle.",
    },
    caption: {
      en: 'One coat over the whole nail, every two days — the previous coat removed first.',
      fr: "Une couche sur tout l'ongle, tous les deux jours — en retirant d'abord la couche précédente.",
    },
  },
  repair: {
    src: '/images/blog/stop-nail-biting-plan/mavala-stop-and-cuticle-care.jpg',
    width: 1400,
    height: 1400,
    alt: {
      en: 'A bottle of Mavala Stop on a peach-coloured block beside a MAVAPEN cuticle oil pen, with a gold mirror behind.',
      fr: "Un flacon de Mavala Stop sur un bloc pêche, à côté d'un stylo d'huile à cuticules MAVAPEN, devant un miroir doré.",
    },
    caption: {
      en: 'The deterrent handles the habit. A conditioning routine alongside it handles the nails.',
      fr: "Le vernis amer s'occupe de l'habitude. Une routine nourrissante en parallèle s'occupe des ongles.",
    },
  },
};

/** Product handles referenced. All verified against all-products.json. */
export const PLAN_PRODUCT_HANDLES = [
  'mavala-stop',
  'mavala-stop-pen',
  'mavala-scientifique-k',
  'nailactan-1',
  'mavaderma',
  'cuticle-cream',
];

export const PLAN_SEO = {
  en: {
    title: 'How to Stop Nail Biting — The 33-Day Plan | Mavala Canada',
    description:
      'How to stop nail biting in 33 days: a step-by-step plan using a bitter nail polish, what to expect week by week, and how to handle a relapse.',
    h1: 'How to Stop Nail Biting: The 33-Day Plan',
    ogType: 'article',
  },
  // FR title and description are kept under the SERP truncation window
  // (~70 chars / ~155 chars). French runs roughly 15–20% longer than English
  // for the same meaning, so the EN copy cannot simply be translated across —
  // both of these were over the limit on the first pass.
  fr: {
    title: "Comment arrêter de se ronger les ongles : plan 33 jours | MAVALA",
    description:
      "Comment arrêter de se ronger les ongles en 33 jours : le plan étape par étape avec un vernis amer, et quoi faire en cas de rechute.",
    h1: "Comment arrêter de se ronger les ongles : le plan 33 jours",
    ogType: 'article',
  },
};

/**
 * The direct answer. AEO rule from the content plan: every page opens with a
 * 2–3 sentence answer to its own title question, before any preamble. This is
 * the block most likely to be quoted by AI Overviews and assistants.
 */
export const PLAN_ANSWER = {
  en: 'Nail biting is a reflex, not a decision — which is why deciding to stop rarely works on its own. The approach below interrupts the reflex with a bitter-tasting clear polish applied every two days over 33 days, roughly sixteen applications, because that is about how long an automatic habit needs to lose its hold. Below is the full protocol, what each week tends to feel like, and what to do when you slip.',
  fr: "Se ronger les ongles est un réflexe, pas une décision — c'est pour ça que la volonté seule fonctionne rarement. La méthode ci-dessous interrompt le réflexe avec un vernis amer incolore appliqué tous les deux jours pendant 33 jours, soit environ seize applications, parce que c'est le temps qu'il faut à une habitude automatique pour perdre prise. Voici le protocole complet, ce à quoi ressemble chaque semaine, et quoi faire en cas de rechute.",
};

/**
 * Section 1 — why willpower alone fails.
 * This is the honest framing and it is also what makes the product make sense.
 */
export const PLAN_WHY = {
  en: {
    heading: 'Why willpower alone usually fails',
    paragraphs: [
      'Most people who bite their nails already know they do it and already want to stop. That is worth saying plainly, because the advice they usually get — "just stop", "use more self-control" — assumes the opposite.',
      'The difficulty is that nail biting is largely automatic. The hand reaches the mouth during a meeting, a film, a difficult email, and the biting has started before there is any conscious decision to bite. You cannot apply willpower to something you have not noticed yet.',
      'That is the gap a bitter-tasting polish closes. It does not require you to catch yourself in advance. The taste registers the moment the nail reaches your mouth, which turns an invisible habit into something you notice every single time. Noticing is the part willpower cannot supply on its own — once the reflex is interrupted often enough, it starts to weaken.',
      'This also explains why stopping the treatment early is the most common reason it does not stick. The bitter taste interrupts the habit; time is what dismantles it.',
    ],
  },
  fr: {
    heading: 'Pourquoi la volonté seule ne suffit pas',
    paragraphs: [
      "La plupart des gens qui se rongent les ongles le savent déjà et veulent déjà arrêter. Ça vaut la peine de le dire clairement, parce que les conseils qu'on leur donne — « arrête, c'est tout », « un peu de discipline » — supposent exactement le contraire.",
      "Le problème, c'est que se ronger les ongles est en grande partie automatique. La main monte à la bouche pendant une réunion, un film, un courriel difficile, et le geste est commencé avant même qu'il y ait eu une décision. On ne peut pas opposer sa volonté à quelque chose qu'on n'a pas encore remarqué.",
      "C'est précisément la faille que comble un vernis amer. Il n'exige pas que vous vous surpreniez à l'avance : le goût se manifeste dès que l'ongle arrive à la bouche, ce qui transforme une habitude invisible en quelque chose que vous remarquez chaque fois. Remarquer, c'est ce que la volonté seule n'arrive pas à faire — et une fois le réflexe interrompu assez souvent, il commence à s'affaiblir.",
      "Ça explique aussi pourquoi arrêter le traitement trop tôt est la raison numéro un des échecs. Le goût amer interrompt l'habitude ; c'est le temps qui la démonte.",
    ],
  },
};

/**
 * Section 2 — the protocol. This array is the HowTo JSON-LD payload as well as
 * the visible list, so the two can never drift apart.
 */
export const PLAN_STEPS = {
  en: [
    {
      name: 'Start with clean, bare nails',
      text: 'Remove any existing polish with a nail polish remover and let the nails dry. Day 1 of the plan is the first application, so pick a day you will remember — a Sunday evening works well because the count stays tidy.',
    },
    {
      name: 'Apply one coat over the whole nail',
      text: 'Brush a single coat over the entire nail surface and let it dry. It goes on clear and dries without a shine, so it is not visible in the way a coloured polish is. Adults can apply it over coloured nail polish instead, which means it fits into a normal manicure rather than replacing one.',
    },
    {
      name: 'Do not touch up between applications',
      text: 'The coat is meant to wear. Adding more does not speed anything up and makes it harder to keep track of where you are in the course.',
    },
    {
      name: 'Reapply every two days — removing the old coat first',
      text: 'Every second day, take the previous coat off with a nail polish remover, then apply a fresh one. Removing first matters: layers build up unevenly and the bitterness fades under them. This is the step people skip.',
    },
    {
      name: 'Repeat for 33 days — about sixteen applications',
      text: 'MAVALA describes the course as 33 days, which works out to roughly sixteen applications at one every two days. Mark the end date somewhere visible on day 1. The most common reason the habit returns is stopping once the nails start to look better, which usually happens well before day 33.',
    },
    {
      name: 'Treat the nails you already have while you go',
      text: 'The bitter polish addresses the habit, not the damage. Nails that have been bitten for years are usually thin, short and ragged at the edge, and a nail takes about six months to grow out completely. Running a strengthening and conditioning routine alongside the plan means that when the habit goes, the nails underneath are worth showing.',
    },
    {
      name: 'Keep going for a few weeks after you stop biting',
      text: 'If you reach day 33 and the urge has not fully gone, continue. There is no fixed limit on the course, and the cost of a few extra weeks is far lower than the cost of restarting from zero.',
    },
  ],
  fr: [
    {
      name: 'Commencer avec des ongles propres et nus',
      text: "Retirez tout vernis existant avec un dissolvant et laissez sécher les ongles. Le jour 1 du plan, c'est la première application — choisissez donc une journée facile à retenir. Le dimanche soir fonctionne bien : le décompte reste net.",
    },
    {
      name: 'Appliquer une couche sur tout l’ongle',
      text: "Appliquez une seule couche sur toute la surface de l'ongle et laissez sécher. Le produit est incolore et sèche sans brillance : il ne se voit pas comme un vernis de couleur. Les adultes peuvent aussi l'appliquer par-dessus un vernis coloré, ce qui lui permet de s'intégrer à une manucure normale au lieu de la remplacer.",
    },
    {
      name: 'Ne pas faire de retouches entre les applications',
      text: "La couche est faite pour s'user. En rajouter n'accélère rien et rend le suivi du traitement plus difficile.",
    },
    {
      name: 'Réappliquer tous les deux jours — en retirant d’abord l’ancienne couche',
      text: "Un jour sur deux, retirez la couche précédente avec un dissolvant, puis appliquez-en une nouvelle. Retirer d'abord, c'est important : les couches s'accumulent de façon inégale et l'amertume s'estompe en dessous. C'est l'étape que les gens sautent.",
    },
    {
      name: 'Répéter pendant 33 jours — environ seize applications',
      text: "MAVALA décrit le traitement comme un cycle de 33 jours, ce qui donne environ seize applications à raison d'une tous les deux jours. Notez la date de fin quelque part de visible dès le jour 1. La raison la plus fréquente d'une rechute, c'est d'arrêter dès que les ongles ont meilleure allure — ce qui arrive souvent bien avant le jour 33.",
    },
    {
      name: 'Soigner les ongles en même temps',
      text: "Le vernis amer s'attaque à l'habitude, pas aux dégâts. Des ongles rongés depuis des années sont généralement minces, courts et effrités sur le bord, et un ongle met environ six mois à repousser complètement. Mener une routine fortifiante et nourrissante en parallèle, c'est faire en sorte qu'au moment où l'habitude disparaît, les ongles en dessous valent la peine d'être montrés.",
    },
    {
      name: 'Continuer quelques semaines après l’arrêt',
      text: "Si vous arrivez au jour 33 et que l'envie n'a pas complètement disparu, continuez. Le traitement n'a pas de durée maximale, et quelques semaines de plus coûtent bien moins cher que de tout recommencer à zéro.",
    },
  ],
};

/** Section 3 — week by week. Sets expectations so people do not quit at week 2. */
export const PLAN_WEEKS = {
  en: [
    {
      label: 'Week 1',
      title: 'You find out how often you actually do it',
      text: 'The first week is mostly informational. Nearly everyone is surprised by the frequency — the taste catches the hand several times a day, including moments they would have sworn they were not biting. Many people notice a real drop in biting within this first week. That drop is encouraging, but it is not the habit breaking yet; it is the interruption working.',
    },
    {
      label: 'Weeks 2–3',
      title: 'The hard part',
      text: 'This is where most attempts fail, and it is worth knowing in advance. The novelty has worn off, the nails look somewhat better, and the reasoning "I have basically stopped, I can skip an application" becomes very persuasive. Skipping is what restarts the clock. If you only hold the line on one thing across the whole plan, hold it here.',
    },
    {
      label: 'Week 4 and beyond',
      title: 'The hand starts going somewhere else',
      text: 'By the fourth week the reflex has usually lost its automatic quality — the hand goes up and comes back down without anything happening. This is habit displacement, and it is the point of the exercise. Keep applying through day 33 anyway, and keep the nails conditioned; new growth is now visible at the base and that is the part worth protecting.',
    },
  ],
  fr: [
    {
      label: 'Semaine 1',
      title: 'Vous découvrez à quel point vous le faites',
      text: "La première semaine sert surtout à observer. Presque tout le monde est surpris par la fréquence : le goût surprend la main plusieurs fois par jour, y compris dans des moments où on aurait juré ne pas se ronger les ongles. Beaucoup de gens constatent une vraie diminution dès cette première semaine. C'est encourageant, mais ce n'est pas encore l'habitude qui se brise — c'est l'interruption qui fonctionne.",
    },
    {
      label: 'Semaines 2 et 3',
      title: 'Le passage difficile',
      text: "C'est là que la plupart des tentatives échouent, et ça vaut la peine de le savoir d'avance. L'effet de nouveauté est passé, les ongles ont meilleure mine, et le raisonnement « j'ai pratiquement arrêté, je peux sauter une application » devient très convaincant. Sauter une application, c'est remettre le compteur à zéro. S'il n'y a qu'un seul moment où tenir bon dans tout le plan, c'est celui-là.",
    },
    {
      label: 'Semaine 4 et après',
      title: 'La main se met à faire autre chose',
      text: "À la quatrième semaine, le réflexe a généralement perdu son caractère automatique : la main monte et redescend sans que rien ne se passe. C'est le déplacement de l'habitude, et c'est tout l'objectif de l'exercice. Continuez quand même jusqu'au jour 33 et gardez les ongles nourris : la repousse est maintenant visible à la base, et c'est elle qu'il faut protéger.",
    },
  ],
};

/** Section 4 — relapse. The most-searched follow-up and the usual quit point. */
export const PLAN_RELAPSE = {
  en: {
    heading: 'What to do when you slip',
    paragraphs: [
      'You will slip. A stressful week, a coat that wore through, a day the reapplication did not happen — and one nail gets bitten. This is normal and it is not a failed attempt.',
      'The practical response is unglamorous: remove whatever is left of the old coat, apply a fresh one that day rather than waiting for the next scheduled application, and carry on with the two-day rhythm from there. Do not restart the 33-day count from zero. The days already done were not wasted.',
      'The response that does cause failure is treating the slip as proof the plan is not working and abandoning it. Nail biting is strongly tied to stress, so the weeks when you slip are usually the weeks you were always going to find hardest. That is an argument for continuing, not for stopping.',
      'If the biting is concentrated on the skin and cuticles around the nail rather than the nail itself, the bottle is the wrong format. The pen version is applied two to three times a day to the nail contour as well as the nail, and contains Bulbine frutescens to soothe that skin.',
    ],
  },
  fr: {
    heading: 'Quoi faire en cas de rechute',
    paragraphs: [
      "Vous allez rechuter. Une semaine stressante, une couche qui s'est usée, une journée où la réapplication n'a pas eu lieu — et un ongle y passe. C'est normal, et ce n'est pas un échec.",
      "La réponse pratique n'a rien de spectaculaire : retirez ce qui reste de l'ancienne couche, appliquez-en une nouvelle le jour même plutôt que d'attendre la prochaine application prévue, et reprenez le rythme aux deux jours à partir de là. Ne recommencez pas le décompte des 33 jours à zéro. Les journées déjà faites n'ont pas été perdues.",
      "Ce qui fait vraiment échouer, c'est de voir la rechute comme la preuve que le plan ne marche pas et de tout abandonner. Se ronger les ongles est fortement lié au stress : les semaines où vous rechutez sont donc, en général, celles qui allaient de toute façon être les plus difficiles. C'est un argument pour continuer, pas pour arrêter.",
      "Si la personne s'attaque surtout à la peau et aux cuticules autour de l'ongle plutôt qu'à l'ongle lui-même, le flacon n'est pas le bon format. La version stylo s'applique deux à trois fois par jour sur le contour de l'ongle en plus de l'ongle, et contient du Bulbine frutescens pour apaiser cette peau.",
    ],
  },
};

/**
 * Section 5 — repairing the damage. Each item routes to a PDP with descriptive
 * anchor text. Handles verified against all-products.json.
 */
export const PLAN_REPAIR = {
  en: {
    heading: 'Repairing the damage while you go',
    intro:
      'A nail takes roughly six months to grow out from base to tip, so the nails you finish the plan with are largely the ones you started it with. Treating them during the 33 days rather than afterwards saves you that half-year of waiting.',
    items: [
      {
        handle: 'mavala-scientifique-k',
        anchor: 'a water-based nail hardener',
        text: 'Bitten nails are usually thin and soft rather than merely short. A penetrating keratin hardener addresses that directly. Apply to the free edge only, and note that this one is water-based and formaldehyde-free.',
      },
      {
        handle: 'nailactan-1',
        anchor: 'a nutritive nail cream',
        text: 'For the nail plate itself. Massaged in nightly, it conditions nails that have gone dry and brittle from years of biting and from the repeated remover use this plan involves.',
      },
      {
        handle: 'cuticle-cream',
        anchor: 'a cuticle cream',
        text: 'The cuticle takes as much damage as the nail in chronic biting, and torn cuticles invite more picking. Softening them removes one of the triggers.',
      },
      {
        handle: 'mavaderma',
        anchor: 'a nail growth stimulator oil',
        text: 'Massaged into the nail matrix at the base. Relevant here because the whole point of the plan is what grows in next.',
      },
    ],
  },
  fr: {
    heading: 'Réparer les dégâts en cours de route',
    intro:
      "Un ongle met environ six mois à repousser de la base au bout : les ongles avec lesquels vous terminez le plan sont donc en grande partie ceux avec lesquels vous l'avez commencé. Les soigner pendant les 33 jours plutôt qu'après vous épargne ce six mois d'attente.",
    items: [
      {
        handle: 'mavala-scientifique-k',
        anchor: 'un durcisseur d’ongles à base d’eau',
        text: "Les ongles rongés sont généralement minces et mous, pas seulement courts. Un durcisseur pénétrant à la kératine répond directement à ça. À appliquer sur le bord libre uniquement — celui-ci est à base d'eau et sans formaldéhyde.",
      },
      {
        handle: 'nailactan-1',
        anchor: 'une crème nutritive pour les ongles',
        text: "Pour l'ongle lui-même. Massée chaque soir, elle nourrit les ongles devenus secs et cassants après des années de rongement et après les passages répétés au dissolvant qu'implique ce plan.",
      },
      {
        handle: 'cuticle-cream',
        anchor: 'une crème pour cuticules',
        text: "Dans le rongement chronique, la cuticule souffre autant que l'ongle, et une cuticule déchirée donne envie d'y revenir. L'assouplir élimine un des déclencheurs.",
      },
      {
        handle: 'mavaderma',
        anchor: 'une huile stimulatrice de pousse',
        text: "À masser sur la matrice, à la base de l'ongle. Pertinente ici parce que tout l'objectif du plan, c'est ce qui va repousser.",
      },
    ],
  },
};

/** Section 6 — for parents. The age-3 caveat is stated plainly, as required. */
export const PLAN_PARENTS = {
  en: {
    heading: 'For parents: children and thumb sucking',
    paragraphs: [
      'The same approach is used with children, and the deterrent does not work differently by age — the bitter taste is the bitter taste. Two things do change.',
      'First, the age floor. Mavala Stop is suitable from age three. Below that, do not use it; speak to a pharmacist or your child’s doctor instead.',
      'Second, the framing. A child who understands the polish as a punishment will fight it, and nail biting in children is very often anxiety finding an outlet. It works far better presented as something that helps them with a habit they have said they want to stop, applied with them rather than to them. Letting a child do the application themselves is a small thing that changes the dynamic considerably.',
      'For thumb sucking, the protocol is the same — one coat every two days, removing the previous coat first — applied to the thumb that actually goes in the mouth. Expect the first two or three days to be the loudest; the taste is doing exactly what it is supposed to do, at the exact moment the habit is strongest, which is usually bedtime.',
      'Keep the bottle out of reach between applications, as you would any nail product.',
    ],
  },
  fr: {
    heading: 'Pour les parents : enfants et succion du pouce',
    paragraphs: [
      "La même méthode s'utilise chez les enfants, et le goût amer ne fonctionne pas différemment selon l'âge. Deux choses changent, par contre.",
      "D'abord, l'âge minimum. Mavala Stop convient à partir de trois ans. En dessous, ne l'utilisez pas : parlez-en plutôt à un pharmacien ou au médecin de votre enfant.",
      "Ensuite, la manière de le présenter. Un enfant qui perçoit le vernis comme une punition va résister — et chez l'enfant, se ronger les ongles est très souvent une anxiété qui cherche une sortie. Ça fonctionne beaucoup mieux présenté comme quelque chose qui l'aide avec une habitude qu'il a lui-même dit vouloir arrêter, appliqué avec lui plutôt que sur lui. Le laisser faire l'application lui-même est un petit geste qui change beaucoup la dynamique.",
      "Pour la succion du pouce, le protocole est identique — une couche tous les deux jours, en retirant d'abord la précédente — appliquée sur le pouce qui va réellement dans la bouche. Attendez-vous à ce que les deux ou trois premiers jours soient les plus bruyants : le goût fait exactement ce qu'il doit faire, au moment précis où l'habitude est la plus forte, c'est-à-dire au coucher.",
      "Gardez le flacon hors de portée entre les applications, comme tout produit pour les ongles.",
    ],
  },
};

/**
 * Section 7 — FAQ. Feeds both the visible accordion and FAQPage JSON-LD via
 * faqJsonLd() in app/lib/seo.js. Shape matches hero-product-faqs.js
 * (question / answer / question_fr / answer_fr) so the same helper works.
 *
 * These are deliberately protocol questions. Product questions belong on the
 * PDP; "what is onychophagia" belongs on /nail-concern/bitten-nail.
 */
export const PLAN_FAQS = [
  {
    question: 'How long does it take to stop biting your nails?',
    answer:
      'MAVALA describes the course as 33 days — roughly sixteen applications of Mavala Stop, one every two days. Many people notice a significant reduction in biting within the first week, but that is the reflex being interrupted rather than the habit being broken. The full 33 days is what gives an automatic habit time to lose its hold, and stopping early is the most common reason it returns.',
    question_fr: "Combien de temps faut-il pour arrêter de se ronger les ongles ?",
    answer_fr:
      "MAVALA décrit le traitement comme un cycle de 33 jours — environ seize applications de Mavala Stop, une tous les deux jours. Beaucoup de gens constatent une nette diminution dès la première semaine, mais c'est le réflexe qui est interrompu, pas encore l'habitude qui est brisée. Ce sont les 33 jours complets qui laissent à une habitude automatique le temps de perdre prise, et arrêter trop tôt est la première cause de rechute.",
  },
  {
    question: 'Why every two days instead of every day?',
    answer:
      'One coat stays bitter for about two days of normal wear, so daily reapplication adds layers without adding effect. It also makes the course harder to track. The instruction that matters more than the frequency is removing the previous coat with a nail polish remover before each new application — layers build up unevenly and the bitterness fades underneath them.',
    question_fr: "Pourquoi tous les deux jours plutôt que tous les jours ?",
    answer_fr:
      "Une couche reste amère environ deux jours à l'usage normal : réappliquer tous les jours ajoute donc des épaisseurs sans ajouter d'effet, et rend le suivi du traitement plus difficile. La consigne qui compte plus que la fréquence, c'est de retirer la couche précédente au dissolvant avant chaque nouvelle application — les couches s'accumulent de façon inégale et l'amertume s'estompe en dessous.",
  },
  {
    question: 'I bit my nails anyway. Do I start the 33 days over?',
    answer:
      'No. Remove what is left of the old coat, apply a fresh one that same day instead of waiting for the next scheduled application, and continue the two-day rhythm from there. The days already completed still count. Slips are expected, and they cluster in stressful weeks because nail biting is tied to stress — which is a reason to keep going rather than to stop.',
    question_fr: "Je me suis rongé les ongles quand même. Je recommence les 33 jours ?",
    answer_fr:
      "Non. Retirez ce qui reste de l'ancienne couche, appliquez-en une nouvelle le jour même au lieu d'attendre la prochaine application prévue, puis reprenez le rythme aux deux jours. Les journées déjà faites comptent toujours. Les rechutes sont normales et se concentrent dans les semaines stressantes, parce que se ronger les ongles est lié au stress — ce qui est une raison de continuer, pas d'arrêter.",
  },
  {
    question: 'Is it visible? Can I wear it to work?',
    answer:
      'It goes on clear and dries without a shine, so it does not read as nail polish. Adults can also apply it over coloured nail polish, which means it fits into a normal manicure rather than replacing one. It has no fumes.',
    question_fr: "Est-ce que ça se voit ? Puis-je le porter au travail ?",
    answer_fr:
      "Il est incolore et sèche sans brillance : il ne se lit pas comme un vernis. Les adultes peuvent aussi l'appliquer par-dessus un vernis coloré, ce qui lui permet de s'intégrer à une manucure normale plutôt que de la remplacer. Il est sans odeur.",
  },
  {
    question: 'Can children follow this plan?',
    answer:
      'Yes, from age three. Below that, do not use it — speak to a pharmacist or your child’s doctor. The protocol is identical for thumb sucking: one coat every two days on the thumb that goes in the mouth, removing the previous coat first. It works better presented as help with a habit the child has said they want to stop than as a punishment.',
    question_fr: "Les enfants peuvent-ils suivre ce plan ?",
    answer_fr:
      "Oui, à partir de trois ans. En dessous, ne l'utilisez pas — parlez-en à un pharmacien ou au médecin de votre enfant. Le protocole est identique pour la succion du pouce : une couche tous les deux jours sur le pouce qui va dans la bouche, en retirant d'abord la couche précédente. Ça fonctionne mieux présenté comme une aide pour une habitude que l'enfant a dit vouloir arrêter que comme une punition.",
  },
  {
    question: 'What if I bite the skin around my nails rather than the nail?',
    answer:
      'Then the bottle is the wrong format. The pen version is applied two to three times a day to the nail contour as well as the nail, and contains Bulbine frutescens to soothe that skin. The bottle is a nail-only product applied every two days, so it does not reach where the problem is.',
    question_fr: "Et si je m’attaque à la peau autour de l’ongle plutôt qu’à l’ongle ?",
    answer_fr:
      "Alors le flacon n'est pas le bon format. La version stylo s'applique deux à trois fois par jour sur le contour de l'ongle en plus de l'ongle, et contient du Bulbine frutescens pour apaiser cette peau. Le flacon est un produit pour l'ongle seulement, appliqué tous les deux jours : il n'atteint pas l'endroit où se situe le problème.",
  },
  {
    question: 'Will my nails look normal again after 33 days?',
    answer:
      'The habit and the damage are on different timelines. A nail takes roughly six months to grow out completely from base to tip, so 33 days of not biting will show as new growth at the base rather than as fully recovered nails. That is why the plan pairs the deterrent with a hardener and a nutritive cream from day one rather than afterwards.',
    question_fr: "Mes ongles auront-ils l’air normaux après 33 jours ?",
    answer_fr:
      "L'habitude et les dégâts ne suivent pas le même calendrier. Un ongle met environ six mois à repousser complètement de la base au bout : 33 jours sans se ronger les ongles se verront donc comme une repousse à la base, pas comme des ongles entièrement rétablis. C'est pour ça que le plan associe le vernis amer à un durcisseur et à une crème nutritive dès le premier jour plutôt qu'après.",
  },
];
