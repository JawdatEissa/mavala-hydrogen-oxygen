/**
 * Content for /blog/strengthen-weak-nails-plan and its French twin.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * Phase 6 of docs/CONTENT-PLAN-2026-H2.md — the nail repair cluster. It merges
 * the plan's posts 6.1 ("How to Save Thin, Peeling Nails After Acrylics"),
 * 6.2 ("Why Formaldehyde-Free Matters in a Nail Hardener") and 6.3 ("Hard Nails
 * Are Not Strong Nails") into one protocol page rather than three thin posts,
 * for the same reason Phase 1 was one page: the three overlap heavily and would
 * have cannibalised each other, and the demand behind all three is one question
 * — "my nails are weak, what do I actually do about it?"
 *
 * It is the Scientifique K+ counterpart to the 33-day plan. Scientifique K+ is
 * the highest-click branded term in the account (`mavala nail hardener`, 433
 * clicks / 66 orders) and had no supporting content of any kind.
 *
 * KEYWORD ASSIGNMENT — do not let these drift
 *   PDP           /products/mavala-scientifique-k    commercial and branded
 *                                                    ("mavala nail hardener",
 *                                                     "formaldehyde free nail hardener")
 *   Concern pages /nail-concern/soft-nail            diagnosis and definition
 *                 /nail-concern/thin-nail            ("what is a soft nail",
 *                 /nail-concern/splitting-breaking-nail  "onychoschizia")
 *                 /nail-concern/damaged-brittle-nail
 *   THIS PAGE     /blog/strengthen-weak-nails-plan   protocol and process
 *                                                    ("how to strengthen weak
 *                                                     nails", "how to use a nail
 *                                                     hardener", "how often to
 *                                                     use nail hardener")
 *
 * The FAQs here are deliberately *routine* questions. Product-selection
 * questions belong on the PDP — where "nail hardener vs strengthener" and "is
 * it formaldehyde-free" already live in hero-product-faqs.js — and "what is a
 * soft nail" belongs on the concern page. Two identical FAQPage entities on one
 * site help neither page.
 *
 * URL note: the slug carries no number. The plan is presented as twelve weeks,
 * but a number in the URL is a promise you cannot revise without a redirect.
 *
 * FACTUAL CONSTRAINTS — every product claim below is sourced from MAVALA's own
 * copy in all_products_new.json. Do not strengthen them.
 *   - Scientifique K+ is water-based, formaldehyde-free, and contains
 *     Dimethylurea (a hardener of the nail keratin) plus crystal resin tears
 *     from the pistachio mastic tree of Chios. 90% natural origin ingredients.
 *   - Application: centre of the nail to the tip ONLY, avoiding cuticles and the
 *     surrounding skin, "to avoid them getting too hard". One minute to
 *     penetrate, hands held downwards. Two to three times a week until the
 *     nails reach the desired hardness, then space applications out.
 *   - The ORIGINAL Scientifique contains formaldehyde at 2.2%. That is stated
 *     in MAVALA's own key-ingredients copy. It is presented here as a choice
 *     between two formulas, never as a warning about our own product.
 *   - Scientifique K+ IS vegan. SEO-RESEARCH-PASS-2.md had dropped
 *     `vegan nail hardener` for want of confirmation; MAVALA Canada confirmed
 *     it on 2026-08-26 and the live PDP states "Vegan formula". Note this does
 *     NOT generalise across the catalogue — Double-Lash contains snail
 *     secretion filtrate and is cruelty-free but not vegan.
 *   - The one efficacy figure on this page — 77% of panellists seeing stronger
 *     nails in two to three weeks — is an in-use test result confirmed on file
 *     by MAVALA Canada (2026-08-26). It is stated WITH its qualifier every
 *     time: "in an in-use test", never as a bare "results in 2-3 weeks", and
 *     never as a claim that the damaged nail itself recovers in that window.
 *     Do not add a second, unsourced figure alongside it.
 *   - Nail growth rate is cited, not invented: mean 3.47 mm/month for
 *     fingernails (Yaemsiri et al., JEADV 2010;24(4):420-3, n=22), which is why
 *     a full grow-out is quoted at roughly six months.
 */

/**
 * Publication metadata. Single source of truth for the routes, the BlogPosting
 * schema, the `blogs.json` listing entry and the sitemap, so the page cannot
 * claim one date in its schema and another on the index.
 */
export const WEAK_NAILS_META = {
  slug: 'strengthen-weak-nails-plan',
  path: '/blog/strengthen-weak-nails-plan',
  frPath: '/fr-ca/blog/strengthen-weak-nails-plan',
  datePublished: '2026-08-26',
  dateModified: '2026-08-26',
  displayDate: 'AUGUST 26, 2026',
  displayDateFr: '26 AOÛT 2026',
  author: 'MAVALA Canada',
  readingTimeMinutes: 11,
  // Cover image — /blog index card, OG/Twitter card and BlogPosting.image all
  // read this one constant. Change it here and it changes everywhere.
  image:
    '/images/blog/strengthen-weak-nails-plan/scientifique-k-nail-hardener-in-hand.jpg',
  tags: ['NAIL CARE', 'NAIL REPAIR', 'GUIDE', 'TIPS'],
  tagsFr: ['SOINS DES ONGLES', 'RÉPARATION DES ONGLES', 'GUIDE', 'CONSEILS'],
};

/**
 * In-article images.
 *
 * Each sits against the section it actually illustrates rather than as
 * decoration. `alt` describes what is in the graphic — it is not a keyword
 * slot; alt text describing something the image does not show is worse than
 * none, for screen readers and for image search alike.
 *
 * ⚠️ CLAIMS NOTE — read before adding a fourth.
 * These are marketing graphics with copy baked into the pixels, which means the
 * page's claim surface is no longer only the text in this file. A performance
 * claim inside an image is still a performance claim, and under the Competition
 * Act it needs adequate and proper testing made *before* the claim is used.
 * So: no percentages, no "results in N weeks", and no before/after unless
 * Marketing holds the study. `recovery` below is intentionally allowed to be
 * null — see docs/STRENGTHEN-WEAK-NAILS-PLAN.md.
 */
export const WEAK_NAILS_IMAGES = {
  /**
   * Sits with the protocol. Both formats are in frame — the 5 ml bottle and
   * the MAVALA SCIENTIFIQUE K+ APPLICATOR pen — which is exactly what the
   * routine section needs, because the pen is the same formula in a format
   * that suits applying to the free edge without a brush.
   */
  protocol: {
    src: '/images/blog/strengthen-weak-nails-plan/scientifique-k-nail-hardener-bottle-and-pen.jpg',
    width: 1200,
    height: 1200,
    alt: {
      en: 'The 5 ml MAVALA Scientifique K+ nail hardener bottle on a marble block beside the MAVALA Scientifique K+ applicator pen, with cut-glass crystals on a pale blue background.',
      fr: "Le flacon de 5 ml du durcisseur MAVALA Scientifique K+ posé sur un bloc de marbre, à côté du stylo applicateur MAVALA Scientifique K+, avec des cristaux taillés sur fond bleu pâle.",
    },
    caption: {
      en: 'The same formula comes in a bottle and in an applicator pen. Either way it goes on the free edge only — the brush and the pen tip are just two ways of reaching it.',
      fr: "La même formule existe en flacon et en stylo applicateur. Dans les deux cas, elle va sur le bord libre uniquement — le pinceau et la pointe ne sont que deux façons d'y arriver.",
    },
  },
  /**
   * Sits with the post-acrylic section. OPTIONAL — set this to null and the
   * section renders without a figure; the component checks before rendering.
   *
   * ⚠️ This figure carries a performance claim in its pixels: "Visible Results
   * in 2-3 Weeks" with the footnote "Based on in-use test - 77% panelists saw
   * stronger nails in 2-3 weeks". Enabled 2026-08-26 on confirmation from
   * MAVALA Canada that the in-use test is on file. Keep the test report
   * retrievable: under the Competition Act a performance claim must rest on
   * adequate and proper testing made *before* the claim is used, and the party
   * making the claim is the one who has to produce it.
   *
   * The caption repeats the qualifier in text on purpose, so the claim is
   * qualified in the crawlable HTML and not only inside a JPEG.
   */
  recovery: {
    src: '/images/blog/strengthen-weak-nails-plan/weak-brittle-nails-before-after.jpg',
    width: 1254,
    height: 1231,
    alt: {
      en: 'Before and after photographs of the same hand: nails splitting and flaking at the free edge, then longer and smoother nails, shown beside MAVALA Scientifique K+ and its carton.',
      fr: "Photos avant et après de la même main : des ongles qui se dédoublent et s'effritent au bord libre, puis des ongles plus longs et plus lisses, présentés à côté du MAVALA Scientifique K+ et de son étui.",
    },
    caption: {
      en: 'In an in-use test, 77% of panellists saw stronger nails in two to three weeks. That is the free edge hardening — the damaged nail itself still has to grow off the end.',
      fr: "Lors d'un test d'usage, 77 % des panélistes ont constaté des ongles plus forts en deux à trois semaines. C'est le bord libre qui durcit — l'ongle abîmé, lui, doit encore pousser jusqu'au bout.",
    },
  },
};

/**
 * The cover is deliberately NOT listed above. It is `WEAK_NAILS_META.image`,
 * rendered once in the hero — repeating it as an in-article figure would show
 * the same graphic twice on one page.
 */

/**
 * Product handles referenced. All verified against all-products.json.
 * Order is the order of the "What to use" grid.
 */
export const WEAK_NAILS_PRODUCT_HANDLES = [
  'mavala-scientifique-k',
  'mava-strong',
  'nailactan-1',
  'mava-flex-1',
  'mavaderma',
  'mavala-002-protective-base-coat',
];

export const WEAK_NAILS_SEO = {
  en: {
    title: 'How to Strengthen Weak Nails — The 12-Week Plan | Mavala Canada',
    description:
      'How to strengthen weak nails in 12 weeks: how to use a nail hardener properly, what to pair it with, and the four mistakes that stop it working.',
    h1: 'How to Strengthen Weak Nails: The 12-Week Plan',
    ogType: 'article',
  },
  // FR title and description are kept under the SERP truncation window
  // (~70 chars / ~155 chars). French runs 15-20% longer than English for the
  // same meaning, so the EN copy cannot simply be translated across — both of
  // the plan page's French fields overflowed on their first pass.
  fr: {
    title: 'Ongles mous et cassants : le plan 12 semaines | MAVALA',
    description:
      "Ongles mous, cassants ou dédoublés : le plan 12 semaines. Comment utiliser un durcisseur correctement et les erreurs qui l'empêchent d'agir.",
    h1: 'Ongles mous et cassants : le plan 12 semaines',
    ogType: 'article',
  },
};

/**
 * The direct answer. AEO rule from the content plan: every page opens with a
 * 2-3 sentence answer to its own title question, before any preamble. This is
 * the block most likely to be quoted by AI Overviews and assistants.
 */
export const WEAK_NAILS_ANSWER = {
  en: 'You cannot repair a weak nail — the part you can see is already made, and it will stay weak until it has grown off the end of your finger. What a treatment plan does is harden the free edge so the nail survives long enough to grow, and improve the quality of the new nail forming underneath. Fingernails grow at roughly 3.5 mm a month, so twelve weeks is about how long it takes for half the visible nail to be new — though in an in-use test, 77% of panellists saw stronger nails within two to three weeks, which is the free edge responding long before the nail is replaced. Below is the routine, what each block of four weeks should look like, and the four mistakes that stop a nail hardener working.',
  fr: "On ne répare pas un ongle abîmé : la partie visible est déjà formée et restera fragile jusqu'à ce qu'elle ait poussé jusqu'au bout du doigt. Ce qu'un plan de soin fait, c'est durcir le bord libre pour que l'ongle tienne le temps de pousser, et améliorer la qualité de l'ongle neuf qui se forme en dessous. Un ongle de main pousse d'environ 3,5 mm par mois : douze semaines, c'est donc à peu près le temps qu'il faut pour que la moitié de l'ongle visible soit du neuf. Cela dit, lors d'un test d'usage, 77 % des panélistes ont constaté des ongles plus forts en deux à trois semaines — c'est le bord libre qui réagit, bien avant que l'ongle soit renouvelé. Voici la routine, à quoi ressemble chaque bloc de quatre semaines, et les quatre erreurs qui empêchent un durcisseur d'agir.",
};

/**
 * Section 1 — the honest framing. Two ideas: the nail is dead keratin, and
 * "harder" is not a synonym for "stronger". The second one is the whole reason
 * the routine below is not simply "use more hardener".
 */
export const WEAK_NAILS_WHY = {
  en: {
    heading: 'Why nails break at the tip — and why harder is not stronger',
    paragraphs: [
      'A nail plate is made of three layers of compacted keratin, produced at the matrix under the base of the nail and then pushed forward. By the time you can see it, it is finished material — there are no cells in it to heal. That single fact governs everything below: nothing applied to a nail repairs it, because there is nothing living there to repair.',
      'It also explains where nails fail. The free edge, the part past the fingertip, is the oldest and most exposed part of the plate and the only part with nothing underneath it. Water and solvents work their way between the layers there, the layers separate, and the nail flakes, peels or splits. MAVALA’s own product description makes the same point in one line: the tip of the nail is the most fragile, most unprotected part of the nail, and it is therefore the part that needs to be strengthened.',
      'Which brings up the thing almost nobody selling nail treatments will tell you: hard and strong are not the same property. A strong nail bends slightly and returns. A nail that has been hardened past that point does not bend at all, so instead of flexing when it catches on something it snaps clean off. Anyone who has over-treated their nails knows the feeling — nails that look glassy and behave like dry pasta.',
      'This is not a hypothetical risk. MAVALA’s own instructions for Scientifique K+ tell you to keep it off the cuticles and the skin around the nail specifically so those do not get too hard, and to space applications out once the nails reach the hardness you want. A hardener is a course of treatment with a finishing point, not a product you use forever at full frequency.',
    ],
  },
  fr: {
    heading: 'Pourquoi les ongles cassent au bout — et pourquoi plus dur ne veut pas dire plus solide',
    paragraphs: [
      "La tablette unguéale est faite de trois couches de kératine compactée, produites par la matrice sous la base de l'ongle puis poussées vers l'avant. Quand vous la voyez, c'est de la matière terminée : il n'y a plus de cellules vivantes pour cicatriser. Ce seul fait commande tout le reste : rien de ce qu'on applique sur un ongle ne le répare, parce qu'il n'y a rien de vivant à réparer.",
      "Ça explique aussi où l'ongle lâche. Le bord libre, la partie qui dépasse du doigt, est la plus ancienne, la plus exposée, et la seule qui n'ait rien en dessous. L'eau et les solvants s'infiltrent entre les couches à cet endroit, les couches se séparent, et l'ongle s'effrite, pèle ou se dédouble. La fiche produit de MAVALA le dit en une phrase : le bout de l'ongle est la partie la plus fragile et la moins protégée, c'est donc celle qu'il faut renforcer.",
      "Ce qui amène la chose que presque personne dans le rayon soin des ongles ne vous dira : dur et solide ne sont pas la même propriété. Un ongle solide plie un peu et revient. Un ongle durci au-delà de ce point ne plie plus du tout : au lieu de fléchir quand il accroche quelque chose, il casse net. Quiconque a trop traité ses ongles connaît la sensation — des ongles qui ont l'air vitrifiés et qui se comportent comme des pâtes sèches.",
      "Ce risque n'a rien de théorique. Le mode d'emploi de MAVALA pour le Scientifique K+ demande justement d'éviter les cuticules et la peau autour de l'ongle pour qu'elles ne durcissent pas trop, et d'espacer les applications dès que les ongles ont atteint la dureté voulue. Un durcisseur, c'est une cure avec une fin, pas un produit qu'on utilise indéfiniment à pleine fréquence.",
    ],
  },
};

/**
 * Section 2 — the protocol. This array is the HowTo JSON-LD payload as well as
 * the visible list, so the schema cannot drift from the page.
 */
export const WEAK_NAILS_STEPS = {
  en: [
    {
      name: 'Start from a bare, clean, oil-free nail',
      text: 'Take off all polish with a nail polish remover and wash and dry your hands. A penetrating hardener has to reach the nail plate, and anything sitting on top of it — old polish, a ridge of base coat, the hand cream you put on ten minutes ago — stops it. This is the most common reason a bottle appears not to work. Do the hand cream afterwards.',
    },
    {
      name: 'File them short before you start, in one direction',
      text: 'Length is leverage. A weak nail that is long will snap before it has a chance to strengthen, and every break costs you weeks of visible progress. Take them down to just past the fingertip and file in one direction rather than sawing back and forth, which works the layers apart at exactly the edge you are trying to hold together. You will grow them out later; the first block is about keeping what you have.',
    },
    {
      name: 'Apply from the centre of the nail to the tip only — then hold your hands down for a minute',
      text: 'Brush it from the middle of the nail outwards to the tip. Do not take it onto the cuticle or the skin around the nail: MAVALA’s instruction is to avoid them so they do not get too hard, and a hard cuticle splits rather than seals. Then turn your hands so the fingers point down and leave it for a minute. That minute is not drying time — the formula is water-based and works inside the plate rather than setting as a film on top of it, so it is absorption time, and gravity is doing half the work.',
    },
    {
      name: 'Two to three times a week — not every day',
      text: 'MAVALA’s directions are two to three applications a week until the nails reach the hardness you want. Daily use does not get you there faster; it gets you past the point you were aiming for. A hardener is a treatment with a course, not a base coat you reapply with every manicure.',
    },
    {
      name: 'Feed the nail overnight on the days in between',
      text: 'Hardening treats the tip. It does nothing for the plate behind it or for the matrix that is making the new nail, and those are what determine the quality of everything that grows in over the next three months. On the nights you are not hardening, massage a nutritive nail cream into the nail and the nail root and leave it to work overnight. MAVALA describes that as a four-to-six-week cure, which fits neatly inside the first block of this plan.',
    },
    {
      name: 'If you wear colour, the hardener goes on first — and a base coat over it',
      text: 'Hardener on bare nails, its minute to penetrate, then base coat, then polish. The hardener is not a base coat and does not replace one: a fortifying base coat covers the whole plate to reinforce it and hold the colour, which is a different job from hardening the free edge. If your nails yellow under dark shades, the layer you want between the pigment and the nail is a protective base coat, not more hardener.',
    },
    {
      name: 'Reassess at week four, and again at week eight',
      text: 'Look at the base of the nail, not the tip. The band of new growth coming out of the cuticle is the only honest measure of progress — the part that was damaged when you started is still damaged and will be until it has grown off the end. Two things to check: are you breaking less often, and does the nail still bend a little before it resists? If it has stopped bending entirely, you have gone past strong into rigid.',
    },
    {
      name: 'When they reach the hardness you want, space the applications out',
      text: 'This is MAVALA’s own instruction and it is the step people skip in the other direction — not stopping too early, but never stopping at all. Once the nails are where you want them, drop to a maintenance rhythm rather than continuing at full frequency. If they have gone hard but brittle and are snapping rather than bending, stop hardening altogether for a few weeks and work on flexibility instead; a nail that is too hard is exactly as fragile as one that is too soft, for the opposite reason.',
    },
  ],
  fr: [
    {
      name: 'Partir d’un ongle nu, propre et sans corps gras',
      text: "Retirez tout le vernis au dissolvant, puis lavez et séchez vos mains. Un durcisseur pénétrant doit atteindre la tablette unguéale, et tout ce qui se trouve dessus l'en empêche : un reste de vernis, une épaisseur de base, la crème pour les mains appliquée dix minutes plus tôt. C'est la première raison pour laquelle un flacon semble ne rien faire. La crème pour les mains, c'est après.",
    },
    {
      name: 'Les limer courts avant de commencer, dans un seul sens',
      text: "La longueur, c'est du bras de levier. Un ongle fragile et long cassera avant d'avoir eu le temps de se renforcer, et chaque cassure vous coûte des semaines de progrès visible. Ramenez-les juste au-delà du bout du doigt et limez dans un seul sens plutôt qu'en va-et-vient, qui écarte les couches précisément là où vous essayez de les tenir ensemble. Vous les laisserez repousser plus tard ; le premier bloc sert à garder ce que vous avez.",
    },
    {
      name: 'Appliquer du centre de l’ongle vers le bout seulement — puis garder les mains vers le bas une minute',
      text: "Appliquez du milieu de l'ongle vers le bout. N'allez pas sur la cuticule ni sur la peau autour : la consigne de MAVALA est de les éviter pour qu'elles ne durcissent pas trop, et une cuticule dure se fend au lieu de protéger. Tournez ensuite les mains, doigts vers le bas, et laissez agir une minute. Cette minute n'est pas un temps de séchage : la formule est aqueuse et agit à l'intérieur de la tablette au lieu de former un film en surface. C'est un temps de pénétration, et la gravité fait la moitié du travail.",
    },
    {
      name: 'Deux à trois fois par semaine — pas tous les jours',
      text: "Le mode d'emploi de MAVALA indique deux à trois applications par semaine jusqu'à ce que les ongles aient la dureté voulue. Une application quotidienne ne vous y amène pas plus vite : elle vous fait dépasser la cible. Un durcisseur est une cure, pas une base qu'on remet à chaque manucure.",
    },
    {
      name: 'Nourrir l’ongle la nuit, les jours sans application',
      text: "Le durcisseur agit sur le bout. Il ne fait rien pour la tablette derrière ni pour la matrice qui fabrique l'ongle neuf — et ce sont elles qui déterminent la qualité de tout ce qui poussera dans les trois prochains mois. Les soirs sans durcisseur, massez une crème nutritive sur l'ongle et sur sa racine et laissez agir toute la nuit. MAVALA en parle comme d'une cure de quatre à six semaines, ce qui tombe exactement dans le premier bloc de ce plan.",
    },
    {
      name: 'Avec du vernis, le durcisseur passe en premier — la base par-dessus',
      text: "Durcisseur sur ongles nus, sa minute de pénétration, puis la base, puis le vernis. Le durcisseur n'est pas une base et ne la remplace pas : une base fortifiante recouvre toute la tablette pour la renforcer et tenir la couleur, ce qui est un autre travail que durcir le bord libre. Si vos ongles jaunissent sous les teintes foncées, ce qu'il faut entre le pigment et l'ongle, c'est une base protectrice, pas plus de durcisseur.",
    },
    {
      name: 'Faire le point à la quatrième semaine, puis à la huitième',
      text: "Regardez la base de l'ongle, pas le bout. La bande de repousse qui sort de la cuticule est la seule mesure honnête du progrès : la partie abîmée au départ l'est toujours et le restera jusqu'à ce qu'elle ait poussé jusqu'au bout. Deux vérifications : cassez-vous moins souvent, et l'ongle plie-t-il encore un peu avant de résister ? S'il ne plie plus du tout, vous êtes passé de solide à rigide.",
    },
    {
      name: 'Une fois la dureté voulue atteinte, espacer les applications',
      text: "C'est la consigne de MAVALA elle-même, et c'est l'étape qu'on saute dans l'autre sens : non pas arrêter trop tôt, mais ne jamais arrêter. Quand les ongles sont là où vous les vouliez, passez à un rythme d'entretien plutôt que de continuer à pleine fréquence. S'ils sont devenus durs mais cassants et qu'ils claquent au lieu de plier, arrêtez complètement le durcissement quelques semaines et travaillez plutôt la souplesse : un ongle trop dur est exactement aussi fragile qu'un ongle trop mou, pour la raison inverse.",
    },
  ],
};

/**
 * Section 3 — the four blocks. Sets expectations against the growth rate so
 * people do not quit at week five, which is where the nails start to look
 * better and the damaged section is still sitting at the end of the finger.
 */
export const WEAK_NAILS_BLOCKS = {
  en: [
    {
      label: 'Weeks 1–4',
      title: 'Nothing much to see, and that is correct',
      text: 'At an average of about 3.5 mm a month, four weeks buys you roughly three and a half millimetres of new nail — a band at the base you have to look for. The tips may already feel firmer, and you may be catching and tearing less, but the nail you are looking at is still almost entirely the nail you started with. This is the block people abandon because nothing is happening. Something is happening; it is just happening under the cuticle — and at the tips, where an in-use test found 77% of panellists reporting stronger nails within two to three weeks.',
    },
    {
      label: 'Weeks 5–8',
      title: 'The line becomes visible',
      text: 'Around seven millimetres in, most people can see where the old nail ends and the new one begins — often as a change in thickness or in how the light sits on it. Breaks should be noticeably less frequent by now. This is the other place people stop, for the opposite reason: the nails look better. They look better because the new growth is better. The part that was making them break is still at the end of your finger.',
    },
    {
      label: 'Weeks 9–12',
      title: 'More than half the nail is new',
      text: 'Ten to eleven millimetres of new growth is, for most people, more than half the visible nail. The damaged section has moved far enough forward that you can start filing it off rather than waiting for it, which is the first point in the plan where you get to remove the problem instead of outgrowing it. If the nails have reached the hardness you wanted, this is where you space the hardener out.',
    },
    {
      label: 'After twelve weeks',
      title: 'Maintenance, not intensive care',
      text: 'A fingernail takes roughly six months to be replaced from base to tip, so twelve weeks is halfway rather than finished. What changes is the effort: a hardener once a week or less, a nutritive cream when the nails look dry rather than nightly, and a base coat under colour as a permanent habit. If you are still breaking after three months of this, the cause is more likely to be something you are doing daily — water, solvents, gel removal — than the treatment.',
    },
  ],
  fr: [
    {
      label: 'Semaines 1 à 4',
      title: 'Pas grand-chose à voir, et c’est normal',
      text: "À raison d'environ 3,5 mm par mois, quatre semaines vous donnent à peu près trois millimètres et demi d'ongle neuf : une bande à la base qu'il faut chercher. Les bouts sont peut-être déjà plus fermes, et vous accrochez sans doute moins, mais l'ongle que vous regardez est encore presque entièrement celui du départ. C'est le bloc qu'on abandonne parce qu'il ne se passe rien. Il se passe quelque chose : sous la cuticule, et au bout des ongles — lors d'un test d'usage, 77 % des panélistes ont rapporté des ongles plus forts en deux à trois semaines.",
    },
    {
      label: 'Semaines 5 à 8',
      title: 'La ligne devient visible',
      text: "Vers sept millimètres, la plupart des gens voient où finit l'ancien ongle et où commence le neuf — souvent à un changement d'épaisseur ou à la façon dont la lumière s'y pose. Les cassures devraient être nettement moins fréquentes. C'est l'autre moment où l'on arrête, pour la raison inverse : les ongles ont meilleure allure. Ils ont meilleure allure parce que la repousse est meilleure. Ce qui les faisait casser est toujours au bout du doigt.",
    },
    {
      label: 'Semaines 9 à 12',
      title: 'Plus de la moitié de l’ongle est neuve',
      text: "Dix à onze millimètres de repousse, c'est pour la plupart des gens plus de la moitié de l'ongle visible. La partie abîmée a assez avancé pour que vous puissiez commencer à la limer au lieu de l'attendre — le premier moment du plan où l'on retire le problème plutôt que de le laisser pousser. Si les ongles ont atteint la dureté voulue, c'est ici qu'on espace le durcisseur.",
    },
    {
      label: 'Après douze semaines',
      title: 'Entretien, plus soins intensifs',
      text: "Un ongle de main met environ six mois à se renouveler de la base au bout : douze semaines, c'est la moitié du chemin, pas la fin. Ce qui change, c'est l'effort : un durcisseur une fois par semaine ou moins, une crème nutritive quand les ongles ont l'air secs plutôt que tous les soirs, et une base sous la couleur comme habitude permanente. Si vous cassez encore après trois mois, la cause est plus probablement quelque chose que vous faites tous les jours — l'eau, les solvants, le retrait du gel — que le soin lui-même.",
    },
  ],
};

/**
 * Section 4 — the four mistakes. This is the differentiated part of the page:
 * every one of them is sourced from MAVALA's own directions, and three of the
 * four are things the category as a whole gets wrong.
 */
export const WEAK_NAILS_MISTAKES = {
  en: {
    heading: 'The four mistakes that stop a nail hardener working',
    intro:
      'None of these is exotic. Between them they account for most of the reviews that say a hardener did nothing.',
    items: [
      {
        title: 'Painting the whole nail, cuticles included',
        text: 'The instinct is to treat a weak nail everywhere. MAVALA’s directions say the opposite: from the centre of the nail to the tip only, avoiding the cuticles and the skin around the nail, so that those do not get too hard. The free edge is where the plate delaminates and breaks, so it is where the treatment belongs. A hardened cuticle is not a protected cuticle — it is one that splits and hangs.',
      },
      {
        title: 'Using it daily, like a base coat',
        text: 'Two to three times a week is the instruction, and it exists because the effect accumulates in the nail rather than sitting on it. Applying it every day does not shorten the twelve weeks — the timeline is set by how fast the nail grows, which nothing you paint on changes. What daily use does change is where you end up on the hard-to-flexible scale, and it is not the end you want.',
      },
      {
        title: 'Applying it over polish, or over hand cream',
        text: 'A penetrating hardener has one requirement: contact with the nail plate. Any film in the way — polish, a base coat, a ridge filler, an oil, the hand cream from earlier — and it works on that instead. This is why the first step of the routine is to clean the nail thoroughly rather than simply take the colour off, and why the hand cream comes afterwards.',
      },
      {
        title: 'Stopping at week five — or never stopping at all',
        text: 'Both failure modes are common and they look like opposites. Stopping when the nails start to look better means quitting with two-thirds of the damaged nail still attached to your finger. Continuing at full frequency forever means passing the point where the nail bends, at which point it stops flexing and starts snapping. MAVALA’s instruction covers this: continue until the nails have the hardness you want, then space applications out.',
      },
    ],
  },
  fr: {
    heading: 'Les quatre erreurs qui empêchent un durcisseur d’agir',
    intro:
      "Rien d'exotique là-dedans. À elles quatre, elles expliquent la plupart des avis qui disent qu'un durcisseur n'a rien fait.",
    items: [
      {
        title: 'Peindre tout l’ongle, cuticules comprises',
        text: "Le réflexe est de traiter un ongle fragile partout. Le mode d'emploi de MAVALA dit l'inverse : du centre de l'ongle vers le bout seulement, en évitant les cuticules et la peau autour, pour qu'elles ne durcissent pas trop. C'est au bord libre que les couches se séparent et que l'ongle casse : c'est donc là que le soin a sa place. Une cuticule durcie n'est pas une cuticule protégée — c'est une cuticule qui se fend et qui pend.",
      },
      {
        title: 'L’utiliser tous les jours, comme une base',
        text: "Deux à trois fois par semaine, c'est la consigne, et elle existe parce que l'effet s'accumule dans l'ongle au lieu de rester dessus. En appliquer tous les jours ne raccourcit pas les douze semaines : le calendrier est fixé par la vitesse de pousse de l'ongle, que rien d'appliqué en surface ne modifie. Ce que l'usage quotidien change, c'est l'endroit où vous finissez sur l'échelle dur-souple, et ce n'est pas le bon bout.",
      },
      {
        title: 'L’appliquer par-dessus un vernis ou une crème pour les mains',
        text: "Un durcisseur pénétrant a une seule exigence : le contact avec la tablette unguéale. Le moindre film entre les deux — vernis, base, lisseur de stries, huile, la crème pour les mains de tout à l'heure — et il travaille sur ce film. C'est pour ça que la première étape de la routine est de nettoyer l'ongle à fond et pas seulement d'enlever la couleur, et pour ça que la crème pour les mains vient après.",
      },
      {
        title: 'Arrêter à la cinquième semaine — ou ne jamais arrêter',
        text: "Les deux échecs sont courants et ont l'air opposés. Arrêter quand les ongles commencent à avoir meilleure allure, c'est abandonner avec les deux tiers de l'ongle abîmé encore accrochés au doigt. Continuer indéfiniment à pleine fréquence, c'est dépasser le point où l'ongle plie : il cesse alors de fléchir et se met à casser net. La consigne de MAVALA couvre les deux : continuez jusqu'à la dureté voulue, puis espacez les applications.",
      },
    ],
  },
};

/**
 * Section 5 — routing. Each item is a descriptive anchor to a PDP, never
 * "shop now". Handles verified against all-products.json.
 *
 * `symptom` is deliberately written as the thing a reader would say about their
 * own nails, because that is what they typed into the search box.
 */
export const WEAK_NAILS_CHOOSE = {
  en: {
    heading: 'Which treatment you actually need',
    intro:
      'Hardener, base coat, serum and cream are four different jobs, and the shelf does not make that obvious. Match the product to what the nail is doing rather than to how bad it looks.',
    items: [
      {
        handle: 'mavala-scientifique-k',
        symptom: 'Soft, bending nails that will not grow past the fingertip',
        anchor: 'a penetrating nail hardener',
        text: 'The core of this plan. Water-based rather than a lacquer, so it works inside the nail plate instead of laying a film on top: Dimethylurea hardens the nail’s own keratin, and crystal resin tears from the pistachio mastic tree of Chios support the keratinisation of the new nail as it forms. Formaldehyde-free, vegan, 90% of ingredients of natural origin. Free edge only, two to three times a week.',
      },
      {
        handle: 'mava-strong',
        symptom: 'Nails that split or peel into layers, especially under polish',
        anchor: 'a fortifying base coat',
        text: 'A different job from hardening: this covers the whole plate rather than the tip, reducing micro-flaking and dehydration at the surface and giving colour something to hold onto. Tea tree oil, vitamin E, hydrolysed soy and wheat proteins and arginine, with the same mastic resin. Use it under polish; use the hardener under it.',
      },
      {
        handle: 'nailactan-1',
        symptom: 'Dry, dull, brittle nails after weather, water or detergents',
        anchor: 'a nutritive nail cream',
        text: 'The overnight half of the routine, and the only item here that treats the matrix rather than the plate. Amino acids, lipids and vitamins A, B5, B6, C, E, F and H, massaged into the nail and the nail root nightly as a four-to-six-week cure. This is what improves the quality of what grows in, which is the whole point of a twelve-week plan.',
      },
      {
        handle: 'mava-flex-1',
        symptom: 'Nails that are hard but snap instead of bending',
        anchor: 'a moisturising nail serum with urea',
        text: 'The one people do not know exists, and the answer when hardening has gone too far or when nails are dry and rigid to begin with. Urea and saccharides to restore the moisture balance, calcium, lemon essential oil and vitamin B5. Twice a week on bare nails, ideally at bedtime. If your nails are already too hard, this is the opposite of what you have been reaching for, and it is the right one.',
      },
      {
        handle: 'mavaderma',
        symptom: 'Nails that grow very slowly',
        anchor: 'a nourishing massage oil for the nail root',
        text: 'Nail roots are fed by blood supply, which is why slow growth is often circulation rather than a fixed limit. Wheat germ, olive and sweet almond oils, massaged into the skin below the half-moon. Relevant on a twelve-week plan for the obvious reason: everything here is measured in millimetres of new nail.',
      },
      {
        handle: 'mavala-002-protective-base-coat',
        symptom: 'Nails that yellow or stain under dark colours',
        anchor: 'a non-yellowing protective base coat',
        text: 'Keeps pigment from reaching the nail plate, and the tacky formula holds the manicure longer so you strip it off less often — which matters more than it sounds, because remover is one of the things drying out the free edge in the first place.',
      },
    ],
  },
  fr: {
    heading: 'Le soin dont vous avez réellement besoin',
    intro:
      "Durcisseur, base, sérum et crème sont quatre métiers différents, et le rayon ne le dit pas. Choisissez selon ce que fait l'ongle, pas selon son allure.",
    items: [
      {
        handle: 'mavala-scientifique-k',
        symptom: 'Ongles mous qui plient et ne dépassent jamais le bout du doigt',
        anchor: "un durcisseur d'ongles pénétrant",
        text: "Le cœur de ce plan. Formule aqueuse plutôt que vernissante : il agit à l'intérieur de la tablette au lieu d'y déposer un film. La diméthylurée durcit la kératine de l'ongle, et les larmes de résine du lentisque pistachier de Chios soutiennent la kératinisation de l'ongle neuf à mesure qu'il se forme. Sans formaldéhyde, végane, 90 % d'ingrédients d'origine naturelle. Bord libre uniquement, deux à trois fois par semaine.",
      },
      {
        handle: 'mava-strong',
        symptom: 'Ongles qui se dédoublent ou pèlent en couches, surtout sous le vernis',
        anchor: 'une base fortifiante',
        text: "Un autre travail que durcir : elle recouvre toute la tablette plutôt que le bout, réduit le micro-écaillage et la déshydratation en surface et donne prise à la couleur. Huile essentielle de tea tree, vitamine E, protéines hydrolysées de soja et de blé et arginine, avec la même résine de lentisque. À utiliser sous le vernis ; le durcisseur, lui, passe en dessous.",
      },
      {
        handle: 'nailactan-1',
        symptom: 'Ongles secs, ternes et cassants après le froid, l’eau ou les détergents',
        anchor: 'une crème nutritive pour les ongles',
        text: "La moitié nocturne de la routine, et le seul soin ici qui s'adresse à la matrice plutôt qu'à la tablette. Acides aminés, lipides et vitamines A, B5, B6, C, E, F et H, à masser chaque soir sur l'ongle et sa racine en cure de quatre à six semaines. C'est ce qui améliore la qualité de ce qui pousse — soit tout l'objet d'un plan de douze semaines.",
      },
      {
        handle: 'mava-flex-1',
        symptom: 'Ongles durs qui claquent au lieu de plier',
        anchor: 'un sérum hydratant à l’urée',
        text: "Celui dont on ignore l'existence, et la réponse quand le durcissement est allé trop loin ou quand les ongles sont secs et rigides au départ. Urée et saccharides pour rétablir l'équilibre hydrique, calcium, huile essentielle de citron et vitamine B5. Deux fois par semaine sur ongles nus, idéalement au coucher. Si vos ongles sont déjà trop durs, c'est le contraire de ce que vous cherchiez — et c'est le bon.",
      },
      {
        handle: 'mavaderma',
        symptom: 'Ongles qui poussent très lentement',
        anchor: 'une huile de massage nourrissante pour la racine',
        text: "La racine de l'ongle est nourrie par la circulation sanguine : une pousse lente est souvent une question de circulation plutôt qu'une limite fixe. Huiles de germe de blé, d'olive et d'amande douce, à masser sur la peau sous la lunule. Pertinente dans un plan de douze semaines pour la raison évidente : tout se mesure ici en millimètres de repousse.",
      },
      {
        handle: 'mavala-002-protective-base-coat',
        symptom: 'Ongles qui jaunissent ou se tachent sous les teintes foncées',
        anchor: 'une base protectrice non jaunissante',
        text: "Elle empêche les pigments d'atteindre la tablette, et sa formule légèrement collante fait tenir la manucure plus longtemps — donc vous la retirez moins souvent, ce qui compte plus qu'il n'y paraît, le dissolvant étant l'une des choses qui assèchent le bord libre au départ.",
      },
    ],
  },
};

/**
 * Section 6 — the post-acrylic case, which is the highest-intent version of
 * this problem and has its own search demand ("how to fix damaged nails after
 * acrylics", 16 orders / 33.6% ACOS on the Amazon data).
 *
 * Kept as prescription, not diagnosis: /nail-concern/damaged-brittle-nail owns
 * what the condition is. If this section starts explaining what a damaged nail
 * is, it has drifted into the concern page's territory.
 */
export const WEAK_NAILS_AFTER = {
  en: {
    heading: 'The specific case: after acrylics, gels or dip powder',
    paragraphs: [
      'Enhancement damage is not a different condition, but it arrives all at once rather than gradually, and it comes with a particular temptation: to fix the appearance immediately. Almost everything that does that makes the recovery longer.',
      'Do not buff them smooth. The ridged, uneven surface left behind is thin plate, and buffing it flat removes more of the layers you have left. Do not file the white patches off, and do not pick at any product still adhering — take it off with a proper remover or have it removed professionally. And keep them short, for the whole first block: a thin nail at length is a nail waiting for a doorframe.',
      'Beyond that the routine is the one above, unchanged. Hardener on the free edge two to three times a week; a nutritive cream nightly for the first four to six weeks; a fortifying base coat under any colour rather than bare polish on a compromised plate.',
      'The realistic timeline is the one the growth rate gives you, not the one the internet gives you. Nothing repairs the part of the nail that was damaged — it grows out, at roughly 3.5 mm a month, which is why a full fingernail is usually quoted at around six months. What twelve weeks buys you is a nail that is more than half new, and the point at which you can file the rest off. If you are going back into a set, waiting until the natural nail has fully grown back is the difference between recovering once and recovering repeatedly.',
    ],
  },
  fr: {
    heading: 'Le cas particulier : après des faux ongles, du gel ou de la poudre',
    paragraphs: [
      "Les dégâts d'une pose ne sont pas une autre affection, mais ils arrivent d'un coup plutôt que progressivement, et ils s'accompagnent d'une tentation précise : réparer l'apparence tout de suite. Presque tout ce qui fait ça rallonge la récupération.",
      "Ne les polissez pas pour les lisser. La surface striée et inégale qui reste, c'est de la tablette amincie, et l'aplanir enlève encore des couches de ce qui vous reste. Ne limez pas les zones blanches et ne grattez pas un produit encore accroché : retirez-le avec un vrai dissolvant ou faites-le retirer en institut. Et gardez-les courts pendant tout le premier bloc : un ongle fin et long est un ongle qui attend un cadre de porte.",
      "Pour le reste, la routine est celle ci-dessus, telle quelle. Durcisseur sur le bord libre deux à trois fois par semaine ; crème nutritive chaque soir les quatre à six premières semaines ; base fortifiante sous toute couleur plutôt qu'un vernis posé à même une tablette fragilisée.",
      "Le calendrier réaliste est celui que donne la vitesse de pousse, pas celui que donne Internet. Rien ne répare la partie abîmée : elle pousse vers l'extérieur, à environ 3,5 mm par mois, d'où les six mois généralement cités pour un ongle de main complet. Ce que douze semaines vous donnent, c'est un ongle neuf à plus de la moitié, et le moment où vous pouvez limer le reste. Si vous comptez refaire une pose, attendre que l'ongle naturel ait entièrement repoussé, c'est la différence entre récupérer une fois et récupérer sans arrêt.",
    ],
  },
};

/**
 * Section 7 — FAQ. Feeds both the visible accordion and FAQPage JSON-LD via
 * faqJsonLd(). Shape matches hero-product-faqs.js so the same helper works.
 *
 * These are deliberately *routine* questions, phrased so they do not duplicate
 * the eight Scientifique K+ FAQs already on the PDP. Where a subject overlaps
 * (hardener vs base coat, post-acrylic repair) the question here asks about the
 * routine or the timeline and the PDP asks about the product.
 */
export const WEAK_NAILS_FAQS = [
  {
    question: 'How long does it take to strengthen weak nails?',
    answer:
      'Longer than the packaging on anything implies, because the limit is how fast a nail grows rather than how good the treatment is. Fingernails grow at an average of about 3.5 mm a month, so twelve weeks is roughly when half the visible nail is new growth, and a full grow-out from base to tip is usually quoted at around six months. You will often feel a difference at the tips much sooner: in an in-use test, 77% of panellists saw stronger nails within two to three weeks. That is the free edge being hardened, not the nail being replaced — the two are on different timelines and it is worth keeping them apart.',
    question_fr: 'Combien de temps faut-il pour renforcer des ongles fragiles ?',
    answer_fr:
      "Plus longtemps que ne le laisse croire n'importe quel emballage, parce que la limite est la vitesse de pousse de l'ongle et non la qualité du soin. Un ongle de main pousse en moyenne d'environ 3,5 mm par mois : douze semaines, c'est à peu près le moment où la moitié de l'ongle visible est du neuf, et un renouvellement complet de la base au bout est généralement estimé à six mois. On sent souvent une différence bien plus tôt : lors d'un test d'usage, 77 % des panélistes ont constaté des ongles plus forts en deux à trois semaines. C'est le bord libre qui durcit, pas l'ongle qui se renouvelle — ce sont deux calendriers différents et il vaut la peine de ne pas les confondre.",
  },
  {
    question: 'How often should I use a nail hardener?',
    answer:
      'MAVALA’s directions for Scientifique K+ are two to three times a week until the nails reach the hardness you want, then space the applications out. Daily use does not speed anything up — the timeline is set by growth — and it is the usual route to nails that are hard, rigid and snapping. If your nails have stopped bending at all before they resist, you have gone too far and should pause the hardener rather than continue.',
    question_fr: 'À quelle fréquence utiliser un durcisseur d’ongles ?',
    answer_fr:
      "Le mode d'emploi de MAVALA pour le Scientifique K+ indique deux à trois fois par semaine jusqu'à la dureté voulue, puis d'espacer les applications. Une application quotidienne n'accélère rien — le calendrier dépend de la pousse — et c'est la route habituelle vers des ongles durs, rigides et cassants. Si vos ongles ne plient plus du tout avant de résister, vous êtes allé trop loin : mettez le durcisseur en pause plutôt que de continuer.",
  },
  {
    question: 'Where exactly on the nail do I apply a nail hardener?',
    answer:
      'From the centre of the nail outwards to the tip, and nowhere else. MAVALA’s instruction is to avoid the cuticles and the skin around the nail specifically so they do not get too hard — a hardened cuticle splits and hangs rather than protecting anything. The free edge is where a nail plate delaminates and breaks, so that is where the treatment belongs. After applying, hold your hands with the fingers pointing down for a minute so the formula penetrates rather than sitting on the surface.',
    question_fr: 'Où appliquer exactement un durcisseur sur l’ongle ?',
    answer_fr:
      "Du centre de l'ongle vers le bout, et nulle part ailleurs. La consigne de MAVALA est d'éviter les cuticules et la peau autour précisément pour qu'elles ne durcissent pas trop : une cuticule durcie se fend et pend au lieu de protéger quoi que ce soit. C'est au bord libre que la tablette se dédouble et casse : c'est donc là que le soin a sa place. Après application, gardez les mains doigts vers le bas pendant une minute pour que la formule pénètre au lieu de rester en surface.",
  },
  {
    question: 'Do I need a hardener, a base coat, or both?',
    answer:
      'Both, doing different jobs. A hardener such as Scientifique K+ treats the free edge and is used on bare nails two to three times a week; it is a course of treatment, not part of a manicure. A fortifying base coat such as Mava-Strong covers the whole nail plate to reinforce it and hold colour, and goes on every time you wear polish. The order is hardener first on the bare nail, its minute to penetrate, then base coat, then polish. Neither replaces the other.',
    question_fr: 'Faut-il un durcisseur, une base, ou les deux ?',
    answer_fr:
      "Les deux, pour deux travaux différents. Un durcisseur comme le Scientifique K+ traite le bord libre et s'utilise sur ongles nus deux à trois fois par semaine : c'est une cure, pas une étape de manucure. Une base fortifiante comme le Mava-Strong recouvre toute la tablette pour la renforcer et faire tenir la couleur, et s'applique chaque fois que vous portez du vernis. L'ordre : durcisseur d'abord sur l'ongle nu, sa minute de pénétration, puis la base, puis le vernis. Aucun ne remplace l'autre.",
  },
  {
    question: 'Can a nail hardener make nails worse?',
    answer:
      'It can, in one specific way: by working too well for too long. Hard and strong are different properties — a strong nail flexes slightly and returns, while an over-hardened one does not flex at all and snaps instead. That is why MAVALA’s own instruction is to stop at the hardness you want rather than to keep going, and why the treatment is kept off the cuticles. If your nails are already hard, dry and brittle rather than soft, a hardener is the wrong product entirely; a moisturising nail serum with urea restores flexibility instead.',
    question_fr: 'Un durcisseur peut-il aggraver l’état des ongles ?',
    answer_fr:
      "Oui, d'une seule façon : en agissant trop bien trop longtemps. Dur et solide ne sont pas la même propriété — un ongle solide fléchit un peu et revient, un ongle trop durci ne fléchit plus du tout et casse net. C'est pour ça que la consigne de MAVALA est de s'arrêter à la dureté voulue plutôt que de continuer, et qu'on tient le produit à distance des cuticules. Si vos ongles sont déjà durs, secs et cassants plutôt que mous, un durcisseur est tout simplement le mauvais produit : c'est un sérum hydratant à l'urée qui leur rendra de la souplesse.",
  },
  {
    question: 'Why are my nails peeling in layers?',
    answer:
      'Because a nail plate is three layers of keratin and the free edge is where they come apart. Repeated wetting and drying, solvents, acetone, harsh cleaning products and filing back and forth all separate the layers at the tip, and once the edge is open it keeps flaking. The practical response is to remove the leverage — keep the nails short while they recover — file in one direction only, harden the free edge two to three times a week, and put a fortifying base coat between polish and nail so the plate is not being stripped every few days.',
    question_fr: 'Pourquoi mes ongles se dédoublent-ils en couches ?',
    answer_fr:
      "Parce que la tablette est faite de trois couches de kératine et que le bord libre est l'endroit où elles se séparent. Les cycles répétés d'humidité et de séchage, les solvants, l'acétone, les produits ménagers agressifs et le limage en va-et-vient écartent tous les couches au bout de l'ongle — et une fois le bord ouvert, l'effritement continue. La réponse pratique : supprimer le bras de levier en gardant les ongles courts le temps de la récupération, limer dans un seul sens, durcir le bord libre deux à trois fois par semaine, et placer une base fortifiante entre le vernis et l'ongle pour ne pas décaper la tablette tous les trois jours.",
  },
  {
    question: 'Is a formaldehyde-free nail hardener as effective?',
    answer:
      'It works differently rather than less. Formaldehyde-based hardeners cross-link keratin at the surface, which stiffens a nail quickly but is also the mechanism behind the brittleness and irritation some people get with prolonged use. MAVALA sells both approaches and is open about which is which: the original Scientifique, unchanged since 1959, lists formaldehyde at 2.2% in its ingredients, while Scientifique K+ is formaldehyde-free and water-based, using Dimethylurea to harden the nail’s own keratin and mastic resin to support the keratinisation of new growth. K+ is the one most people start with today; the original is still made for people who prefer it.',
    question_fr: 'Un durcisseur sans formaldéhyde est-il aussi efficace ?',
    answer_fr:
      "Il agit différemment, pas moins. Les durcisseurs au formaldéhyde réticulent la kératine en surface, ce qui raidit l'ongle vite, mais c'est aussi le mécanisme derrière la fragilité et les irritations que certains constatent à l'usage prolongé. MAVALA vend les deux approches et dit clairement laquelle est laquelle : le Scientifique original, inchangé depuis 1959, mentionne le formaldéhyde à 2,2 % dans sa composition, tandis que le Scientifique K+ est sans formaldéhyde et à base d'eau, avec de la diméthylurée pour durcir la kératine de l'ongle et de la résine de lentisque pour soutenir la kératinisation de la repousse. Le K+ est celui par lequel on commence aujourd'hui ; l'original reste fabriqué pour ceux qui le préfèrent.",
  },
  {
    question: 'How long do nails take to recover after acrylics or gel?',
    answer:
      'The damaged part never recovers — it grows out and is replaced. At roughly 3.5 mm a month that is about six months for a full fingernail, and around twelve weeks before more than half the visible nail is new and the rest can be filed off. What you can change in the meantime is the quality of what grows in and whether the thin nail you have left survives the wait: keep them short, do not buff the ridges smooth, harden the free edge two to three times a week, feed the nail root overnight, and use a base coat under any colour. Going back into a set before the natural nail has fully grown back restarts the clock.',
    question_fr: 'Combien de temps les ongles mettent-ils à récupérer après du gel ou des faux ongles ?',
    answer_fr:
      "La partie abîmée ne récupère jamais : elle pousse vers l'extérieur et se remplace. À environ 3,5 mm par mois, cela fait à peu près six mois pour un ongle de main complet, et une douzaine de semaines avant que plus de la moitié de l'ongle visible soit du neuf et que le reste puisse être limé. Ce que vous pouvez changer entre-temps, c'est la qualité de ce qui repousse et la survie de l'ongle mince qu'il vous reste : gardez-les courts, ne polissez pas les stries, durcissez le bord libre deux à trois fois par semaine, nourrissez la racine la nuit et mettez une base sous toute couleur. Refaire une pose avant que l'ongle naturel ait entièrement repoussé remet le compteur à zéro.",
  },
];
