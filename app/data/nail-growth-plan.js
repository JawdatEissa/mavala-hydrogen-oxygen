/**
 * Content for /blog/nail-growth-plan and its French twin.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * Third guide in the series, after the 33-day nail-biting plan and the 12-week
 * weak-nail plan. Nailactan is the third of the three Nail Repair heroes and
 * the only one with no supporting content — and it sits on the largest
 * informational query in the whole category: some version of "why aren't my
 * nails growing".
 *
 * THE ANGLE — and why it does not collide with the 12-week guide
 * The weak-nail guide owns STRENGTH: the free edge, hardening, Scientifique K+.
 * This one owns GROWTH: the matrix under the cuticle, nutrition, the nightly
 * cure, Nailactan. The reframe the page is built on is that almost nobody's
 * nails have stopped growing — they are losing length at the tip faster than
 * they gain it at the root — which is honest, is what dermatologists actually
 * say, and is the only framing under which a nutritive cream makes sense.
 *
 * KEYWORD ASSIGNMENT — do not let these drift
 *   PDP           /products/nailactan-1            commercial
 *                                                  ("nail repair for damaged
 *                                                   nails", "nutritive nail cream")
 *                 /products/mavaderma              "how do I make my nails grow
 *                                                   faster" lives on this PDP as
 *                                                   a product answer — see below
 *   Concern pages /nail-concern/slow-growing-nail  diagnosis
 *                 /nail-concern/dry-nail           ("what is a slow growing nail")
 *                 /nail-concern/lightly-ridged-nail
 *   THIS PAGE     /blog/nail-growth-plan           protocol and process
 *                                                  ("why aren't my nails growing",
 *                                                   "how fast do nails grow",
 *                                                   "vertical ridges on nails")
 *
 * ⚠️ The Mavaderma PDP already carries the FAQ "How do I make my nails grow
 * faster?" — a product answer. The FAQs here are deliberately phrased as
 * routine and timeline questions so no question string is duplicated. The
 * verifier asserts this against the nailactan-1, mavaderma and cuticle-cream
 * FAQ blocks.
 *
 * FACTUAL CONSTRAINTS — every product claim is quoted from MAVALA's own copy in
 * all_products_new.json. Do not strengthen them.
 *   - Nailactan is a NUTRITIVE CREAM for brittle and damaged nails. Directions:
 *     "Use as a 4 to 6 weeks cure. Every night, massage nail and nail root with
 *     NAILACTAN. Allow to act overnight." 15 ml.
 *   - Actives per MAVALA: essential amino acids (glycine, tyrosine, cysteine,
 *     proline) with an anti-dryness effect that reinforce nail elasticity;
 *     rich in lipids; kerato-balancing vitamins A, B5, B6, C, E, F and H; and
 *     mineral salts. Free from formaldehyde, phthalates, SLS and paraben.
 *   - Nailactan is NOT fragrance-free — the INCI carries parfum and the usual
 *     declared allergens. Do not add a fragrance-free claim, and do not copy
 *     the "free from" list from any other MAVALA product.
 *   - Do NOT claim keratin as an ingredient. It is not in the INCI list. The
 *     proteins present are soy protein and soluble collagen; the amino acids
 *     are what MAVALA's own copy names. See docs/NAIL-GROWTH-PLAN.md.
 *   - Do NOT claim Nailactan is vegan. Confirmed vegan for Scientifique K+
 *     only; nothing on file for this SKU, and the INCI carries soluble collagen.
 *   - Cuticle work: MAVALA's own instruction is to roll the softened cuticle
 *     back with a cotton-wrapped manicure stick rather than cut it, because
 *     metal instruments can injure the nail matrix.
 *
 * EXTERNAL FACTS — cited, not invented.
 *   - Fingernails grow at a mean of 3.47 mm/month and toenails at 1.62
 *     mm/month (Yaemsiri S, Hou N, Slining MM, He K. JEADV 2010;24(4):420-3,
 *     n=22). Same source as the 12-week guide; keep the two consistent.
 *   - "Once nails come out from under the cuticle, they're dead tissue, so
 *     there's no way to repair it" — Bruce Robinson, MD, dermatologist,
 *     quoted by WebMD. Paraphrased, not quoted, in the copy.
 *   - Vertical ridges are common with age and are not dangerous; the standard
 *     advice is daily moisturising rather than filing them away, and new
 *     ridges or nail changes should be mentioned to a provider (Cleveland
 *     Clinic). Horizontal ridges (Beau's lines) mark an interruption in
 *     growth.
 *   - No supplement or topical is claimed to increase the growth RATE. Oral
 *     biotin has some evidence for brittle nails specifically; it is presented
 *     as a pharmacist conversation, not a MAVALA product claim.
 */

/**
 * Publication metadata. Single source of truth for the routes, the BlogPosting
 * schema, the `blogs.json` listing entry and the sitemap, so the page cannot
 * claim one date in its schema and another on the index.
 */
export const NAIL_GROWTH_META = {
  slug: 'nail-growth-plan',
  path: '/blog/nail-growth-plan',
  frPath: '/fr-ca/blog/nail-growth-plan',
  datePublished: '2026-08-26',
  dateModified: '2026-08-26',
  displayDate: 'AUGUST 26, 2026',
  displayDateFr: '26 AOÛT 2026',
  author: 'MAVALA Canada',
  readingTimeMinutes: 11,
  // Cover — /blog index card, OG/Twitter card and BlogPosting.image all read
  // this one constant. Change it here and it changes everywhere.
  image: '/images/blog/nail-growth-plan/nailactan-nail-cream-evening-routine.jpg',
  tags: ['NAIL CARE', 'NAIL REPAIR', 'GUIDE', 'TIPS'],
  tagsFr: ['SOINS DES ONGLES', 'RÉPARATION DES ONGLES', 'GUIDE', 'CONSEILS'],
};

/**
 * In-article images.
 *
 * Each sits against the section it illustrates. `alt` describes what is in the
 * photograph — it is not a keyword slot, and alt text describing something the
 * image does not show is worse than none.
 *
 * ⚠️ `recovery` is a marketing graphic with copy baked into the pixels, which
 * means part of this page's claim surface lives outside this file and outside
 * the verifier's reach. Its caption therefore restates the honest version in
 * real text. See docs/NAIL-GROWTH-PLAN.md before adding another.
 */
export const NAIL_GROWTH_IMAGES = {
  /** Sits with the routine — it is the application, at the nail root. */
  routine: {
    src: '/images/blog/nail-growth-plan/nailactan-nutritive-nail-cream-in-hand.jpg',
    width: 1200,
    height: 1200,
    alt: {
      en: 'A 15 ml tube of MAVALA Nailactan nutritive nail cream being squeezed onto the base of a fingernail, with a MAVALA towel and a round mirror behind.',
      fr: "Un tube de 15 ml de crème nutritive MAVALA Nailactan pressé sur la base d'un ongle, avec une serviette MAVALA et un miroir rond en arrière-plan.",
    },
    caption: {
      en: 'The target is the base of the nail, not the tip. Everything ahead of the cuticle is finished material.',
      fr: "La cible, c'est la base de l'ongle, pas le bout. Tout ce qui dépasse de la cuticule est de la matière terminée.",
    },
  },
  /**
   * Sits after the week-by-week blocks. Marketing graphic: a before/after
   * labelled "Post Acrylic or Gel Damage" → "AFTER 2 WEEKS* / Visible Nail
   * Renewal", footnoted "*Individual results may vary."
   *
   * The caption deliberately draws the line the graphic does not: two weeks is
   * the surface responding, not the damaged nail being replaced. That is both
   * the honest reading and the argument this whole page is built on, so the
   * figure has to be framed rather than left to speak for itself.
   */
  recovery: {
    src: '/images/blog/nail-growth-plan/nailactan-post-gel-nail-recovery.jpg',
    width: 995,
    height: 985,
    alt: {
      en: 'Before and after photographs of the same hand after gel or acrylic removal: dry, dull, uneven nails, then smoother nails with a natural shine, beside a tube of MAVALA Nailactan.',
      fr: "Photos avant et après de la même main après le retrait d'un gel ou de faux ongles : des ongles secs, ternes et irréguliers, puis des ongles plus lisses au brillant naturel, à côté d'un tube de MAVALA Nailactan.",
    },
    caption: {
      en: 'What changes first is condition, not length — surface smoothness, flexibility and shine, which are hydration returning to the plate. The damaged section still has to grow off the end, and no cream shortens that.',
      fr: "Ce qui change en premier, c'est l'état, pas la longueur : le lissé de surface, la souplesse et le brillant, c'est-à-dire l'hydratation qui revient dans la tablette. La partie abîmée, elle, doit toujours pousser jusqu'au bout, et aucune crème n'écourte ça.",
    },
  },
};

/**
 * The cover is deliberately NOT listed above. It is `NAIL_GROWTH_META.image`,
 * rendered once in the hero — repeating it as an in-article figure would show
 * the same photograph twice on one page.
 */

/** Product handles referenced. All verified against all-products.json. */
export const NAIL_GROWTH_PRODUCT_HANDLES = [
  'nailactan-1',
  'mavaderma',
  'cuticle-cream',
  'mavala-scientifique-k',
  'mava-strong',
  'ridge-filler',
];

export const NAIL_GROWTH_SEO = {
  en: {
    title: "Why Your Nails Aren't Growing — The 6-Week Routine | MAVALA",
    description:
      "Why your nails aren't growing: they probably are. The 6-week night routine for the nail root, and the five things quietly costing you length.",
    h1: "Why Your Nails Aren't Growing: The 6-Week Night Routine",
    ogType: 'article',
  },
  // FR title and description are kept under the SERP truncation window
  // (~70 chars / ~155 chars). French runs 15-20% longer than English for the
  // same meaning — the 33-day plan's French fields both overflowed on the
  // first pass, which is why this is checked rather than assumed.
  fr: {
    title: 'Ongles qui ne poussent pas : la cure de 6 semaines | MAVALA',
    description:
      "Vos ongles ne poussent pas ? Ils poussent sûrement. La cure du soir de 6 semaines pour la racine, et ce qui vous coûte de la longueur sans bruit.",
    h1: 'Pourquoi vos ongles ne poussent pas : la cure de 6 semaines',
    ogType: 'article',
  },
};

/**
 * The direct answer. AEO rule from the content plan: every page opens with a
 * 2-4 sentence answer to its own title question, before any preamble. This is
 * the block most likely to be quoted by AI Overviews and assistants.
 */
export const NAIL_GROWTH_ANSWER = {
  en: 'Your nails are almost certainly growing. Fingernails grow at an average of about 3.5 mm a month whatever you put on them, and nothing sold in a shop changes that rate — so when nails "stop growing", what is really happening is that they are being lost at the tip faster than they are being gained at the root. That splits the problem in two, and only one half is fixable by a product: you cannot speed the root up, but you can change the quality of what it produces, and you can stop the losses at the other end. Below is the six-week night routine, what each fortnight should look like, and the five things quietly costing you length.',
  fr: "Vos ongles poussent, presque à coup sûr. Un ongle de main pousse en moyenne d'environ 3,5 mm par mois quoi qu'on lui applique, et rien de ce qui se vend en magasin ne change ce rythme — alors quand des ongles « ne poussent plus », c'est en réalité qu'ils se perdent au bout plus vite qu'ils ne se gagnent à la racine. Ça coupe le problème en deux, et une seule moitié se règle avec un produit : on n'accélère pas la racine, mais on peut changer la qualité de ce qu'elle fabrique, et on peut arrêter les pertes à l'autre extrémité. Voici la cure du soir de six semaines, à quoi ressemble chaque quinzaine, et les cinq choses qui vous coûtent de la longueur sans que vous les voyiez.",
};

/**
 * Section 1 — the reframe. Two ideas: the nail is dead by the time you see it,
 * and the only living part is under the cuticle. Everything else follows.
 */
export const NAIL_GROWTH_WHY = {
  en: {
    heading: 'Where a nail is actually made — and where you lose it',
    paragraphs: [
      'A fingernail is built in the matrix, a small pocket of living tissue tucked under the skin at the base of the nail. Cells are made there, flatten, harden into keratin and are pushed forward. By the time any part of the nail is visible past the cuticle it is finished material — dead tissue, as dermatologists put it, with nothing in it to heal. That single fact decides what is possible: nothing applied to the visible nail repairs it, because there is nothing living there to repair.',
      'It also explains why length feels so stubborn. The rate is fixed and it is slow — a measured average of 3.47 mm a month for fingernails, and 1.62 mm for toenails. Over six weeks that is roughly five millimetres of new fingernail, and every break, split or peel takes back more than a week of it in one go. Two people with identical growth rates end up with visibly different nails purely on how much they lose.',
      'So there are two levers, and it is worth being clear about which is which. The first is the quality of what the matrix produces — how well hydrated, how flexible, how evenly formed the new nail is. That is influenced by what reaches the matrix, which is why a nutritive cream is massaged into the nail root rather than painted on the plate. The second is how much of that new nail survives to the fingertip, which is mechanical: water, solvents, filing, knocks.',
      'Almost every disappointing nail routine is one lever pulled and the other ignored. Feeding the root while washing up bare-handed twice a day gets you better nail that breaks anyway. Hardening the tip while the matrix is producing dry, brittle plate gets you a stiffer version of the same problem. The routine below does both, in the order that fits into an actual evening.',
    ],
  },
  fr: {
    heading: "Où l'ongle se fabrique — et où il se perd",
    paragraphs: [
      "Un ongle se fabrique dans la matrice, une petite poche de tissu vivant logée sous la peau à la base de l'ongle. Les cellules y sont produites, s'aplatissent, durcissent en kératine et sont poussées vers l'avant. Dès qu'une partie de l'ongle dépasse la cuticule, c'est de la matière terminée — du tissu mort, comme le disent les dermatologues, sans rien à l'intérieur qui puisse cicatriser. Ce seul fait fixe ce qui est possible : rien de ce qu'on applique sur l'ongle visible ne le répare, parce qu'il n'y a rien de vivant à réparer.",
      "Ça explique aussi pourquoi la longueur est si difficile à gagner. Le rythme est fixe et il est lent : une moyenne mesurée de 3,47 mm par mois pour les ongles des mains, et de 1,62 mm pour ceux des pieds. Sur six semaines, ça fait environ cinq millimètres d'ongle neuf — et la moindre cassure, le moindre dédoublement en reprend plus d'une semaine d'un coup. Deux personnes dont les ongles poussent exactement à la même vitesse finissent avec des ongles très différents, uniquement selon ce qu'elles perdent.",
      "Il y a donc deux leviers, et il vaut la peine de savoir lequel est lequel. Le premier, c'est la qualité de ce que produit la matrice : à quel point l'ongle neuf est hydraté, souple, régulièrement formé. Ça dépend de ce qui atteint la matrice — d'où une crème nutritive qu'on masse sur la racine de l'ongle plutôt qu'on étale sur la tablette. Le second, c'est la part de cet ongle neuf qui survit jusqu'au bout du doigt, et là c'est mécanique : l'eau, les solvants, la lime, les chocs.",
      "Presque toutes les routines décevantes tirent sur un levier en ignorant l'autre. Nourrir la racine tout en faisant la vaisselle à mains nues deux fois par jour donne un meilleur ongle qui casse quand même. Durcir le bout pendant que la matrice fabrique une tablette sèche et cassante donne une version plus rigide du même problème. La routine ci-dessous fait les deux, dans l'ordre qui tient dans une vraie soirée.",
    ],
  },
};

/**
 * Section 2 — the routine. This array is the HowTo JSON-LD payload as well as
 * the visible list, so the schema cannot drift from the page.
 */
export const NAIL_GROWTH_STEPS = {
  en: [
    {
      name: 'Do it at night — and it does not matter whether you are wearing polish',
      text: 'This is the step that makes the routine survivable. A nutritive nail cream is not working on the surface of the plate the way a hardener or a base coat does; it is working on the skin at the base of the nail and on what sits underneath it. So it goes on over a manicure just as happily as over bare nails, and there is no removal, no drying time and no reason to skip it because you are wearing colour.',
    },
    {
      name: 'Use a small amount and massage it in — the massage is part of the dose',
      text: 'Something around a pea for both hands. Work it into the base of each nail and the skin immediately around it for a few seconds per finger. The rubbing is not just spreading: the matrix is fed by blood supply, and a minute of massage across ten fingers is the cheapest thing in this entire routine.',
    },
    {
      name: 'Cover the nail root, not just the nail',
      text: "MAVALA's instruction for Nailactan is to massage nail and nail root, in that order, and the second half is the one people skip. The root is the part that is alive and the only part any of this can reach. If you find yourself concentrating on the free edge, you are treating the part of the nail that is already finished.",
    },
    {
      name: 'Leave it on overnight',
      text: 'Do not rinse it off, and do not put it on twenty minutes before washing your face. Eight hours of contact is the entire reason this is an evening step rather than a morning one — it is the same logic as a hand cream and cotton gloves, at a much smaller scale.',
    },
    {
      name: 'Run it as a four-to-six week cure, then reassess',
      text: "This is MAVALA's own framing and it is a sensible one. Six weeks buys you roughly five millimetres of new nail — enough that the band coming out of the cuticle can be compared against the plate ahead of it. Deciding at week two whether a nutritive cream is working is deciding before there is anything to look at.",
    },
    {
      name: 'Protect the free edge while the cure runs',
      text: 'The cream does nothing for the tip, and the tip is where you lose the length the root is making. Keep the nails short for the six weeks, file in one direction rather than sawing back and forth, and if they are splitting or peeling at the edge, harden the free edge separately — that is a different product doing a different job.',
    },
    {
      name: 'Cut the losses at the same time',
      text: 'Gloves for washing up and for anything with a cleaning product in it. A base coat under colour, so removal happens less often. And leave the cuticles alone beyond softening and gently rolling them back — the cuticle is the seal over the matrix, and MAVALA is specific that a cotton-wrapped manicure stick is the tool, not metal, because metal instruments can injure the matrix underneath.',
    },
    {
      name: 'Measure at the base, never at the tip',
      text: 'On day one, look at where the new growth line sits and remember it. Six weeks later, compare the new band against the older plate in front of it: is it smoother, less dry, less inclined to split? That is the only honest measure of whether the cure did anything. Tip length tells you about your washing-up gloves, not about your matrix.',
    },
  ],
  fr: [
    {
      name: 'Le faire le soir — et peu importe que vous portiez du vernis',
      text: "C'est l'étape qui rend la routine tenable. Une crème nutritive ne travaille pas sur la surface de la tablette comme le ferait un durcisseur ou une base : elle travaille sur la peau à la base de l'ongle et sur ce qui se trouve dessous. Elle s'applique donc aussi bien par-dessus une manucure que sur des ongles nus — pas de retrait, pas de temps de séchage, et aucune raison de sauter l'étape parce qu'on porte de la couleur.",
    },
    {
      name: 'Peu de produit, et bien masser — le massage fait partie de la dose',
      text: "L'équivalent d'un petit pois pour les deux mains. Faites pénétrer à la base de chaque ongle et sur la peau juste autour, quelques secondes par doigt. Le frottement ne sert pas qu'à étaler : la matrice est nourrie par la circulation sanguine, et une minute de massage sur dix doigts est ce que cette routine contient de moins cher.",
    },
    {
      name: "Couvrir la racine de l'ongle, pas seulement l'ongle",
      text: "La consigne de MAVALA pour le Nailactan est de masser l'ongle et sa racine, dans cet ordre — et c'est la seconde moitié qu'on saute. La racine est la partie vivante, et la seule que tout ceci puisse atteindre. Si vous vous concentrez sur le bord libre, vous soignez la partie de l'ongle qui est déjà terminée.",
    },
    {
      name: 'Laisser agir toute la nuit',
      text: "Ne rincez pas, et ne l'appliquez pas vingt minutes avant de vous laver le visage. Huit heures de contact, c'est toute la raison pour laquelle c'est une étape du soir et non du matin — la même logique qu'une crème pour les mains sous des gants de coton, à beaucoup plus petite échelle.",
    },
    {
      name: 'En faire une cure de quatre à six semaines, puis faire le point',
      text: "C'est la formulation de MAVALA elle-même, et elle est juste. Six semaines vous donnent environ cinq millimètres d'ongle neuf — assez pour comparer la bande qui sort de la cuticule à la tablette qui la précède. Décider à la deuxième semaine si une crème nutritive fonctionne, c'est décider avant qu'il y ait quoi que ce soit à regarder.",
    },
    {
      name: 'Protéger le bord libre pendant la cure',
      text: "La crème ne fait rien pour le bout, et c'est au bout que se perd la longueur que la racine fabrique. Gardez les ongles courts pendant les six semaines, limez dans un seul sens plutôt qu'en va-et-vient, et s'ils se dédoublent ou pèlent sur le bord, durcissez le bord libre séparément : c'est un autre produit pour un autre travail.",
    },
    {
      name: 'Réduire les pertes en même temps',
      text: "Des gants pour la vaisselle et pour tout ce qui contient un produit d'entretien. Une base sous la couleur, pour espacer les retraits au dissolvant. Et laissez les cuticules tranquilles au-delà d'un assouplissement et d'un repoussage doux : la cuticule est le joint qui protège la matrice, et MAVALA est explicite — l'outil, c'est un bâtonnet enveloppé de coton, pas du métal, parce que les instruments métalliques peuvent blesser la matrice en dessous.",
    },
    {
      name: 'Mesurer à la base, jamais au bout',
      text: "Le premier jour, repérez où se situe la ligne de repousse. Six semaines plus tard, comparez la bande neuve à la tablette plus ancienne devant elle : est-elle plus lisse, moins sèche, moins encline à se dédoubler ? C'est la seule mesure honnête de ce que la cure a donné. La longueur du bout vous renseigne sur vos gants de vaisselle, pas sur votre matrice.",
    },
  ],
};

/**
 * Section 3 — fortnight by fortnight. Set against the measured growth rate so
 * nobody quits at week two, which is before there is anything to judge.
 */
export const NAIL_GROWTH_BLOCKS = {
  en: [
    {
      label: 'Weeks 1–2',
      title: 'The skin changes before the nail does',
      text: 'At about 3.5 mm a month, a fortnight is roughly a millimetre and a half of new nail — a sliver you would need to look for. What does change in this window is everything around it: cuticles stop tearing, hangnails become rarer, and the plate itself often looks smoother and less dull, which is hydration returning to the surface rather than new growth. Take the improvement, but do not read it as the nail being rebuilt.',
    },
    {
      label: 'Weeks 3–4',
      title: 'The first band worth judging',
      text: 'Around three and a half millimetres in, there is finally something to compare. Look at where the new growth meets the older plate — often a subtle change in thickness, or in how the light sits across it. This is also where the mechanical half of the routine starts showing up in the count: if you are still breaking a nail a week, the losses are the problem, not the matrix.',
    },
    {
      label: 'Weeks 5–6',
      title: 'The end of the cure, and the decision',
      text: 'Five millimetres of new nail is, for most people, around a third of the visible plate. That is enough to answer the question honestly: is the new growth better than what came before it? If yes, drop to a maintenance rhythm rather than stopping dead. If the new band looks exactly like the old one, the cause is probably not something a cream reaches — the last section of this guide is about that case.',
    },
    {
      label: 'After six weeks',
      title: 'Maintenance, and the six-month horizon',
      text: 'A fingernail takes roughly six months to be replaced from base to tip, so a six-week cure improves the newest third and leaves the rest to grow out on its own schedule. What changes is the effort: the cream on the nights you remember rather than every night, gloves as a permanent habit, and a base coat under colour. Toenails run on a different clock entirely — at 1.62 mm a month, a big toenail can take a year.',
    },
  ],
  fr: [
    {
      label: 'Semaines 1 et 2',
      title: "La peau change avant l'ongle",
      text: "À environ 3,5 mm par mois, quinze jours donnent à peu près un millimètre et demi d'ongle neuf : un liseré qu'il faut chercher. Ce qui change dans cette fenêtre, c'est tout ce qu'il y a autour — les cuticules cessent de se déchirer, les envies se font rares, et la tablette elle-même paraît souvent plus lisse et moins terne, ce qui est l'hydratation qui revient en surface et non de la repousse. Prenez l'amélioration, mais ne la lisez pas comme un ongle reconstruit.",
    },
    {
      label: 'Semaines 3 et 4',
      title: 'La première bande qui vaut la peine d’être jugée',
      text: "Vers trois millimètres et demi, il y a enfin quelque chose à comparer. Regardez où la repousse rejoint la tablette plus ancienne — souvent un léger changement d'épaisseur, ou dans la façon dont la lumière s'y pose. C'est aussi ici que la moitié mécanique de la routine se voit dans le décompte : si vous cassez encore un ongle par semaine, le problème est du côté des pertes, pas de la matrice.",
    },
    {
      label: 'Semaines 5 et 6',
      title: 'La fin de la cure, et la décision',
      text: "Cinq millimètres d'ongle neuf, c'est pour la plupart des gens environ un tiers de la tablette visible. Assez pour répondre honnêtement à la question : la repousse est-elle meilleure que ce qui la précède ? Si oui, passez à un rythme d'entretien plutôt que d'arrêter net. Si la bande neuve ressemble exactement à l'ancienne, la cause n'est probablement pas de celles qu'une crème atteint — la dernière section de ce guide traite de ce cas.",
    },
    {
      label: 'Après six semaines',
      title: "Entretien, et l'horizon des six mois",
      text: "Un ongle de main met environ six mois à se renouveler de la base au bout : une cure de six semaines améliore donc le tiers le plus récent et laisse le reste pousser à son rythme. Ce qui change, c'est l'effort — la crème les soirs où vous y pensez plutôt que tous les soirs, les gants comme habitude permanente, et une base sous la couleur. Les ongles des pieds suivent une tout autre horloge : à 1,62 mm par mois, un gros orteil peut demander un an.",
    },
  ],
};

/**
 * Section 4 — the losses. This is the differentiated half of the page: every
 * item is a mechanical cause of lost length rather than a product problem, and
 * three of the five are things the category never mentions because there is
 * nothing to sell against them.
 */
export const NAIL_GROWTH_LOSSES = {
  en: {
    heading: 'Five things quietly costing you length',
    intro:
      'None of these will show up as an event. They show up as nails that never seem to get anywhere, which is exactly why they are worth listing.',
    items: [
      {
        title: 'Washing up and cleaning without gloves',
        text: 'The biggest one, and the least glamorous. A nail plate absorbs water, swells, and shrinks again as it dries; repeat that several times a day and the layers at the free edge work apart. Detergents strip the lipids that slow the process down. Gloves for the sink and for anything with a cleaning product in it will do more for your length over six weeks than any bottle in this article.',
      },
      {
        title: 'Treating nail polish remover as free',
        text: 'Every removal takes something off the plate, and the shorter a manicure lasts the more often you do it. This is the argument for a base coat that most people hear as an upsell: a manicure that holds for a week instead of three days is two fewer solvent exposures a fortnight. Same product, entirely different reason for using it.',
      },
      {
        title: 'Working the cuticles too hard',
        text: 'The cuticle is a seal, not a cosmetic flaw. It sits directly over the matrix, and everything the matrix makes has to pass under it. Cutting cuticles, or pushing them back with a metal tool, risks injuring the tissue that produces the nail — which is why MAVALA specifies softening them first and rolling them back with a cotton-wrapped manicure stick. Damage there shows up weeks later as a ridge or a dent, by which time nobody connects the two.',
      },
      {
        title: 'Buffing ridges flat',
        text: 'Vertical ridges are extremely common and mostly a normal feature of getting older. The instinct is to buff them smooth, and buffing removes layers from a plate that is often already thin. The standard advice is the opposite — moisturise daily and leave the surface alone. If you want them gone visually, a ridge-filling base coat does it cosmetically without taking anything off.',
      },
      {
        title: 'Chasing it with supplements while the mechanical causes carry on',
        text: 'Oral biotin has some evidence behind it for brittle nails specifically, and that is a reasonable conversation to have with a pharmacist. What no supplement does is change the growth rate — that is fixed — and none of them stops a nail catching on a dishwasher rack. If you are going to try one, run it alongside the gloves and the base coat rather than instead of them, and give it the same six weeks before you judge it.',
      },
    ],
  },
  fr: {
    heading: 'Cinq choses qui vous coûtent de la longueur sans bruit',
    intro:
      "Aucune ne se manifeste comme un événement. Elles se manifestent par des ongles qui n'avancent jamais — ce qui est précisément pourquoi elles méritent d'être nommées.",
    items: [
      {
        title: 'Faire la vaisselle et le ménage sans gants',
        text: "La plus importante, et la moins glamour. La tablette unguéale absorbe l'eau, gonfle, puis rétrécit en séchant ; répétez plusieurs fois par jour et les couches du bord libre finissent par se séparer. Les détergents retirent les lipides qui freinent le phénomène. Des gants pour l'évier et pour tout ce qui contient un produit d'entretien feront plus pour votre longueur en six semaines que n'importe quel flacon de cet article.",
      },
      {
        title: 'Considérer le dissolvant comme gratuit',
        text: "Chaque retrait prélève quelque chose sur la tablette, et moins une manucure tient, plus souvent vous recommencez. C'est l'argument en faveur d'une base que la plupart des gens entendent comme un argument de vente : une manucure qui tient une semaine au lieu de trois jours, ce sont deux passages au solvant de moins par quinzaine. Même produit, tout autre raison de l'utiliser.",
      },
      {
        title: 'Trop travailler les cuticules',
        text: "La cuticule est un joint, pas un défaut esthétique. Elle se trouve juste au-dessus de la matrice, et tout ce que la matrice fabrique doit passer dessous. Couper les cuticules, ou les repousser avec un outil métallique, risque de blesser le tissu qui produit l'ongle — d'où la consigne de MAVALA : les assouplir d'abord, puis les rouler avec un bâtonnet enveloppé de coton. Les dégâts se voient des semaines plus tard sous forme d'une strie ou d'un creux, et plus personne ne fait le lien.",
      },
      {
        title: 'Polir les stries pour les aplanir',
        text: "Les stries verticales sont très fréquentes et relèvent surtout du vieillissement normal. Le réflexe est de les polir, et le polissage retire des couches à une tablette souvent déjà mince. Le conseil courant est l'inverse : hydrater chaque jour et laisser la surface tranquille. Si vous voulez les faire disparaître visuellement, une base lissante le fait de façon cosmétique, sans rien enlever.",
      },
      {
        title: 'Miser sur les compléments pendant que les causes mécaniques continuent',
        text: "La biotine par voie orale a une certaine littérature derrière elle pour les ongles cassants en particulier, et c'est une discussion raisonnable à avoir avec un pharmacien. Ce qu'aucun complément ne fait, c'est modifier la vitesse de pousse — elle est fixe — et aucun n'empêche un ongle d'accrocher le panier du lave-vaisselle. Si vous en essayez un, menez-le en parallèle des gants et de la base plutôt qu'à leur place, et accordez-lui les mêmes six semaines avant de juger.",
      },
    ],
  },
};

/**
 * Section 5 — routing. Split root / tip / losses rather than by symptom, which
 * is what makes it a different section from the 12-week guide's version rather
 * than the same list twice. Descriptive anchors only, never "shop now".
 * Handles verified against all-products.json.
 */
export const NAIL_GROWTH_CHOOSE = {
  en: {
    heading: 'Root, tip, or losses — which one is your problem',
    intro:
      'Three jobs, and most people are only doing one of them. Work out which half of the problem you actually have before adding anything.',
    items: [
      {
        handle: 'nailactan-1',
        symptom: 'THE ROOT · New growth comes in dry, dull or brittle',
        anchor: 'a nutritive nail cream',
        text: 'The centre of this routine, and the only item here aimed at the matrix rather than the plate. Essential amino acids — glycine, tyrosine, cysteine and proline — with an anti-dryness effect that reinforces the nail’s elasticity, plus lipids, mineral salts and kerato-balancing vitamins A, B5, B6, C, E, F and H. Massaged into the nail and nail root every night as a four-to-six week cure. 15 ml, which is a great deal more than it looks when a pea does both hands.',
      },
      {
        handle: 'mavaderma',
        symptom: 'THE ROOT · Nails that grow noticeably slowly',
        anchor: 'a nourishing massage oil for the nail root',
        text: 'Nail roots are fed by blood supply, which is the reasoning behind massaging an oil into the skin below the half-moon rather than onto the nail. Wheat germ oil rich in vitamin E, olive oil and sweet almond oil. It pairs with a nutritive cream rather than replacing it — the oil is the massage step, the cream is the overnight one.',
      },
      {
        handle: 'cuticle-cream',
        symptom: 'THE ROOT · Cuticles that tear, split or lift',
        anchor: 'a cuticle cream',
        text: 'The most under-rated product in a growth routine, because the cuticle is the seal directly over the matrix. A dry cuticle splits, a split cuticle gets picked at, and picking at it is happening a millimetre above the tissue that makes your nail. Softening it daily removes the whole chain.',
      },
      {
        handle: 'mavala-scientifique-k',
        symptom: 'THE TIP · Nails split or peel before they gain any length',
        anchor: 'a penetrating nail hardener',
        text: 'Feeding the root is wasted if the result snaps off at the fingertip. This hardens the free edge — the oldest, most exposed part of the plate — and is applied from the centre of the nail to the tip only, two to three times a week. Different product, different end of the nail, different job. There is a full 12-week routine for this half of the problem.',
      },
      {
        handle: 'mava-strong',
        symptom: 'THE LOSSES · Surface flaking, and polish that never lasts',
        anchor: 'a fortifying base coat',
        text: 'Covers the whole plate rather than the tip, reducing micro-flaking and dehydration at the surface and giving colour something to hold. The growth argument for it is indirect and it is the strongest one: a manicure that lasts is a manicure you strip off less often.',
      },
      {
        handle: 'ridge-filler',
        symptom: 'THE LOSSES · Ridges you are tempted to buff away',
        anchor: 'a ridge-filling base coat',
        text: 'Worth being clear that this is cosmetic and not a treatment: it fills and smooths the surface under polish, it does not change what the matrix is producing. That is exactly why it belongs here — it is the alternative to buffing ridges flat, which thins the plate for a result that lasts until the next manicure anyway.',
      },
    ],
  },
  fr: {
    heading: 'Racine, bout ou pertes — lequel est votre problème',
    intro:
      "Trois métiers, et la plupart des gens n'en font qu'un. Déterminez quelle moitié du problème vous avez réellement avant d'ajouter quoi que ce soit.",
    items: [
      {
        handle: 'nailactan-1',
        symptom: 'LA RACINE · Une repousse sèche, terne ou cassante',
        anchor: 'une crème nutritive pour les ongles',
        text: "Le cœur de cette routine, et le seul soin ici qui vise la matrice plutôt que la tablette. Des acides aminés essentiels — glycine, tyrosine, cystéine et proline — à l'effet anti-dessèchement qui renforce l'élasticité de l'ongle, plus des lipides, des sels minéraux et les vitamines kérato-équilibrantes A, B5, B6, C, E, F et H. À masser sur l'ongle et sa racine chaque soir, en cure de quatre à six semaines. 15 ml, ce qui est bien plus qu'il n'y paraît quand un petit pois suffit pour les deux mains.",
      },
      {
        handle: 'mavaderma',
        symptom: 'LA RACINE · Des ongles qui poussent visiblement lentement',
        anchor: 'une huile de massage nourrissante pour la racine',
        text: "La racine de l'ongle est nourrie par la circulation sanguine : d'où l'idée de masser une huile sur la peau sous la lunule plutôt que sur l'ongle. Huile de germe de blé riche en vitamine E, huile d'olive et huile d'amande douce. Elle s'associe à une crème nutritive au lieu de la remplacer : l'huile, c'est l'étape massage ; la crème, c'est l'étape de la nuit.",
      },
      {
        handle: 'cuticle-cream',
        symptom: 'LA RACINE · Des cuticules qui se déchirent ou se fendent',
        anchor: 'une crème pour cuticules',
        text: "Le produit le plus sous-estimé d'une routine de pousse, parce que la cuticule est le joint situé juste au-dessus de la matrice. Une cuticule sèche se fend, une cuticule fendue se triture, et on la triture à un millimètre du tissu qui fabrique l'ongle. L'assouplir chaque jour supprime toute la chaîne.",
      },
      {
        handle: 'mavala-scientifique-k',
        symptom: 'LE BOUT · Des ongles qui se dédoublent avant de gagner en longueur',
        anchor: "un durcisseur d'ongles pénétrant",
        text: "Nourrir la racine ne sert à rien si le résultat casse au bout du doigt. Celui-ci durcit le bord libre — la partie la plus ancienne et la plus exposée de la tablette — et s'applique du centre de l'ongle vers le bout seulement, deux à trois fois par semaine. Autre produit, autre extrémité de l'ongle, autre travail. Il existe une routine complète de 12 semaines pour cette moitié du problème.",
      },
      {
        handle: 'mava-strong',
        symptom: 'LES PERTES · Un écaillage de surface, un vernis qui ne tient jamais',
        anchor: 'une base fortifiante',
        text: "Elle recouvre toute la tablette plutôt que le bout, réduit le micro-écaillage et la déshydratation en surface et donne prise à la couleur. Son argument « pousse » est indirect, et c'est le plus solide : une manucure qui tient est une manucure qu'on retire moins souvent.",
      },
      {
        handle: 'ridge-filler',
        symptom: 'LES PERTES · Des stries que vous seriez tenté de poncer',
        anchor: 'une base lissante',
        text: "Autant être clair : c'est cosmétique, ce n'est pas un traitement. Elle comble et lisse la surface sous le vernis, elle ne change pas ce que produit la matrice. C'est justement pour ça qu'elle a sa place ici — elle est l'alternative au polissage des stries, qui amincit la tablette pour un résultat qui ne tient de toute façon que jusqu'à la prochaine manucure.",
      },
    ],
  },
};

/**
 * Section 6 — the honest limit of the routine. Deliberately NOT a post-acrylic
 * section: the 12-week weak-nail guide already owns that case, and two "after
 * acrylics" sections on one site is the drift the content plan warns about.
 * This one covers ridges, growth interruptions, toenails, and when to stop
 * treating it as a care problem — which nothing else on the site covers.
 */
export const NAIL_GROWTH_LIMITS = {
  en: {
    heading: 'When slow growth is not about your routine',
    paragraphs: [
      'Six weeks of this and no change in the new growth is useful information rather than a failure. It means the limit is somewhere a cream does not reach, and it is worth knowing what the usual candidates are.',
      'Ridges running lengthways, from the cuticle to the tip, are the most common thing people mistake for damage. They are extremely common, they become more pronounced with age, and they are not dangerous. Dry skin can make them more obvious, which is why the standard advice is to moisturise daily rather than to file them away — filing a ridged surface flat costs you thickness you would rather keep.',
      'Ridges running across the nail are a different matter. A single horizontal groove marks a point where the matrix paused — a high fever, a serious illness, chemotherapy, or a knock to the base of the nail. They grow out with everything else, and because growth is slow you can usually work backwards to roughly when it happened. If one appears on several nails at once, that is worth mentioning to a doctor rather than treating.',
      'Toenails are simply on a different clock. At 1.62 mm a month against 3.47 for fingernails, a big toenail can take the better part of a year to replace, and judging a six-week cure on your feet will tell you almost nothing.',
      'And the general rule, stated plainly because a nail care routine is not a diagnosis: new ridges or lines, a change in colour, a change in the shape of the nail, separation from the nail bed, or redness and swelling around it are all things to mention to a doctor or pharmacist rather than to manage with a cream. Nails are one of the places where systemic things show up, and that is a good reason to look at them regularly rather than a reason to worry about them.',
    ],
  },
  fr: {
    heading: "Quand la pousse lente n'est pas une question de routine",
    paragraphs: [
      "Six semaines de tout ceci sans aucun changement dans la repousse, c'est une information utile plutôt qu'un échec. Ça veut dire que la limite se situe là où une crème n'accède pas, et il vaut la peine de savoir quels sont les suspects habituels.",
      "Les stries dans le sens de la longueur, de la cuticule vers le bout, sont ce qu'on prend le plus souvent pour des dégâts. Elles sont très fréquentes, s'accentuent avec l'âge, et ne sont pas dangereuses. Une peau sèche les rend plus visibles, d'où le conseil courant d'hydrater chaque jour plutôt que de les limer — aplanir une surface striée vous coûte une épaisseur que vous préféreriez garder.",
      "Les stries en travers de l'ongle, c'est autre chose. Un sillon horizontal marque un moment où la matrice s'est interrompue : une forte fièvre, une maladie sérieuse, une chimiothérapie, ou un choc à la base de l'ongle. Il pousse vers l'extérieur comme le reste et, la pousse étant lente, on peut généralement remonter à peu près à la date. S'il apparaît sur plusieurs ongles à la fois, mieux vaut en parler à un médecin que de le traiter.",
      "Les ongles des pieds suivent tout simplement une autre horloge. À 1,62 mm par mois contre 3,47 pour les mains, un ongle de gros orteil peut demander près d'un an à se renouveler, et juger une cure de six semaines sur ses pieds ne vous apprendra à peu près rien.",
      "Et la règle générale, dite clairement parce qu'une routine de soin n'est pas un diagnostic : de nouvelles stries ou lignes, un changement de couleur, un changement de forme de l'ongle, un décollement du lit, ou une rougeur et un gonflement autour sont des choses à signaler à un médecin ou à un pharmacien plutôt qu'à gérer avec une crème. L'ongle est un des endroits où le général se manifeste — une bonne raison de le regarder régulièrement, pas une raison de s'en inquiéter.",
    ],
  },
};

/**
 * Section 7 — FAQ. Feeds both the visible accordion and FAQPage JSON-LD via
 * faqJsonLd(). Shape matches hero-product-faqs.js so the same helper works.
 *
 * Deliberately routine and timeline questions. The Mavaderma PDP already owns
 * "How do I make my nails grow faster?" and the Nailactan PDP owns "How do I
 * apply Nailactan?" — the verifier asserts no question string here duplicates
 * one from the nailactan-1, mavaderma or cuticle-cream blocks.
 */
export const NAIL_GROWTH_FAQS = [
  {
    question: "Why aren't my nails growing?",
    answer:
      'In almost every case they are — fingernails grow at a measured average of about 3.5 mm a month regardless of what is applied to them. What feels like nails that have stopped growing is nails being lost at the tip as fast as they are gained at the root: splits, peels and breaks each take back more than a week of growth in one go. The useful question is therefore not how to grow them faster but how much you are losing, and the usual culprits are water, cleaning products, frequent polish removal and filing back and forth.',
    question_fr: 'Pourquoi mes ongles ne poussent-ils pas ?',
    answer_fr:
      "Dans presque tous les cas, ils poussent : un ongle de main pousse en moyenne d'environ 3,5 mm par mois, quoi qu'on lui applique. Ce qu'on ressent comme des ongles qui ont cessé de pousser, ce sont des ongles perdus au bout aussi vite qu'ils sont gagnés à la racine — un dédoublement, une pelure ou une cassure reprennent chacun plus d'une semaine de pousse d'un coup. La bonne question n'est donc pas comment les faire pousser plus vite, mais combien vous en perdez : l'eau, les produits d'entretien, les retraits fréquents de vernis et le limage en va-et-vient sont les suspects habituels.",
  },
  {
    question: 'How fast do nails actually grow?',
    answer:
      'Fingernails average 3.47 mm a month and toenails 1.62 mm, measured in healthy young adults. That works out to roughly 3.5 mm over four weeks and 5 mm over six — and around six months for a fingernail to be fully replaced from base to tip, closer to a year for a big toenail. Those numbers are worth knowing because they set the honest timeline for any nail treatment: anything promising a transformation in a fortnight is describing surface condition, not new nail.',
    question_fr: 'À quelle vitesse les ongles poussent-ils vraiment ?',
    answer_fr:
      "Les ongles des mains poussent en moyenne de 3,47 mm par mois et ceux des pieds de 1,62 mm, mesurés chez de jeunes adultes en bonne santé. Ça donne environ 3,5 mm en quatre semaines et 5 mm en six — et à peu près six mois pour qu'un ongle de main se renouvelle entièrement de la base au bout, près d'un an pour un gros orteil. Ces chiffres valent la peine d'être connus parce qu'ils fixent le calendrier honnête de tout soin des ongles : ce qui promet une transformation en quinze jours parle de l'état de surface, pas d'ongle neuf.",
  },
  {
    question: 'Can you actually speed nail growth up?',
    answer:
      'Not the rate itself — that is set by the matrix and no cream, oil or supplement has been shown to move it meaningfully. What can be changed is the quality of the nail the matrix produces, which is what a nutritive cream massaged into the nail root over a four-to-six week cure is for, and how much of that nail survives to the fingertip, which is mechanical. In practice people who "grow their nails" have almost always stopped losing them rather than started growing them faster.',
    question_fr: 'Peut-on réellement accélérer la pousse des ongles ?',
    answer_fr:
      "Pas le rythme lui-même : il est fixé par la matrice, et aucune crème, huile ou complément n'a démontré le modifier de façon significative. Ce qui peut changer, c'est la qualité de l'ongle que produit la matrice — l'objet même d'une crème nutritive massée sur la racine en cure de quatre à six semaines — et la part de cet ongle qui survit jusqu'au bout du doigt, ce qui est mécanique. Dans les faits, les gens qui « font pousser leurs ongles » ont presque toujours arrêté de les perdre plutôt que commencé à les faire pousser plus vite.",
  },
  {
    question: 'Where exactly does a nutritive nail cream go?',
    answer:
      'On the nail and, more importantly, on the nail root — the skin at the base of the nail, over the matrix. That is where the only living part of the nail sits and the only part any topical can influence. Massage it in for a few seconds per finger rather than simply spreading it, since the matrix is fed by blood supply, and leave it on overnight. Concentrating on the free edge is treating the part of the nail that is already finished.',
    question_fr: 'Où appliquer exactement une crème nutritive pour les ongles ?',
    answer_fr:
      "Sur l'ongle et, surtout, sur sa racine — la peau à la base de l'ongle, au-dessus de la matrice. C'est là que se trouve la seule partie vivante de l'ongle, et la seule qu'un soin appliqué en surface puisse influencer. Massez quelques secondes par doigt plutôt que d'étaler simplement, la matrice étant nourrie par la circulation sanguine, et laissez agir toute la nuit. Se concentrer sur le bord libre, c'est soigner la partie de l'ongle qui est déjà terminée.",
  },
  {
    question: 'Do I need to take my nail polish off first?',
    answer:
      'No. This is one of the few nail treatments that does not need a bare nail, because it is working on the skin at the base of the nail and the matrix beneath it rather than on the surface of the plate. That matters more than it sounds: a step that survives a manicure is a step you will actually do for six weeks. A hardener is the opposite — it has to reach the nail plate itself, so it goes on bare nails only.',
    question_fr: 'Faut-il retirer son vernis avant ?',
    answer_fr:
      "Non. C'est l'un des rares soins des ongles qui n'exige pas un ongle nu, parce qu'il travaille sur la peau à la base de l'ongle et sur la matrice en dessous, pas sur la surface de la tablette. Ça compte plus qu'il n'y paraît : une étape qui survit à une manucure est une étape que vous tiendrez vraiment six semaines. Un durcisseur, c'est l'inverse — il doit atteindre la tablette elle-même, donc sur ongles nus uniquement.",
  },
  {
    question: 'How long should the cure last, and can I just keep going?',
    answer:
      'MAVALA describes it as a four-to-six week cure, applied every night. Six weeks is the sensible point to judge it, because that is roughly five millimetres of new nail — enough to compare the band at the base against the older plate ahead of it. After that there is no reason to stop dead; drop to a maintenance rhythm on the nights you remember. Unlike a hardener, there is no over-treating to worry about here: a nutritive cream cannot make a nail too hard.',
    question_fr: 'Combien de temps doit durer la cure, et peut-on continuer ?',
    answer_fr:
      "MAVALA la décrit comme une cure de quatre à six semaines, chaque soir. Six semaines est le bon moment pour juger, parce que ça représente environ cinq millimètres d'ongle neuf — assez pour comparer la bande à la base avec la tablette plus ancienne devant elle. Ensuite, aucune raison d'arrêter net : passez à un rythme d'entretien, les soirs où vous y pensez. Contrairement à un durcisseur, il n'y a pas de surdosage à craindre ici — une crème nutritive ne peut pas rendre un ongle trop dur.",
  },
  {
    question: 'What causes vertical ridges, and can I get rid of them?',
    answer:
      'Ridges running from the cuticle to the tip are very common and become more pronounced with age; they are not dangerous and are not a sign that something is wrong. Dry skin makes them more obvious, which is why daily moisturising is the usual advice and buffing them flat is not — buffing removes layers from a plate that may already be thin. If you want them gone visually rather than physically, a ridge-filling base coat smooths the surface under polish. Ridges running across the nail are a different thing entirely and are worth mentioning to a doctor.',
    question_fr: 'D’où viennent les stries verticales, et peut-on les faire disparaître ?',
    answer_fr:
      "Les stries qui vont de la cuticule vers le bout sont très fréquentes et s'accentuent avec l'âge ; elles ne sont pas dangereuses et ne signalent pas un problème. Une peau sèche les rend plus visibles, d'où le conseil habituel d'hydrater chaque jour — et de ne pas les poncer, le polissage retirant des couches à une tablette parfois déjà mince. Si vous voulez les faire disparaître visuellement plutôt que physiquement, une base lissante égalise la surface sous le vernis. Les stries en travers de l'ongle sont tout autre chose et méritent d'être signalées à un médecin.",
  },
  {
    question: 'Does biotin help nails grow?',
    answer:
      'Not the growth rate. There is some published evidence that oral biotin helps brittle nails specifically — nails that split and break — and less breakage does mean more length kept, which is why people experience it as growth. It is a supplement question rather than a nail care one, so a pharmacist is the right person to ask, particularly since high-dose biotin can interfere with some blood tests. Either way it belongs alongside the mechanical basics rather than instead of them.',
    question_fr: 'La biotine aide-t-elle les ongles à pousser ?',
    answer_fr:
      "Pas la vitesse de pousse. Il existe une certaine littérature sur la biotine par voie orale pour les ongles cassants en particulier — ceux qui se dédoublent et se cassent — et moins de casse signifie effectivement plus de longueur conservée, ce que l'on ressent comme de la pousse. C'est une question de complément alimentaire plus que de soin des ongles : le pharmacien est la bonne personne à consulter, d'autant que la biotine à forte dose peut fausser certaines analyses sanguines. Dans tous les cas, elle vient en complément des bases mécaniques, pas à leur place.",
  },
];
