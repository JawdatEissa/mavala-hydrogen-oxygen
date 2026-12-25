/**
 * Content for /blog/yellow-nails-after-polish and its French twin.
 *
 * WHY THIS PAGE EXISTS
 * --------------------
 * September pass, 2026-09-19. Two things point at this page.
 *
 * 1. SEASON. The stain shows up when the polish comes off. A summer of coral,
 *    red and dark shades ends in September, people go bare for a fortnight
 *    before the autumn manicure, and that fortnight is when they look down and
 *    search. The demand is real and it is annual.
 *
 * 2. PHASE 5 OF THE CONTENT PLAN HAS NO CONTENT AT ALL. `nail-white-crayon`
 *    carries 112 orders on a single PDP with nothing supporting it, and
 *    `mava-white` has no supporting page either. The plan's post 5.2 ("White
 *    Nail Pencil vs Nail Whitening Treatment") exists to separate two products
 *    that buyers confuse; this page does that job inside a larger question
 *    that far more people actually type.
 *
 * KEYWORD ASSIGNMENT — the guardrail, extended
 * Two concern pages already hold yellow-nail intent and this page must not
 * take it from them:
 *
 *   /nail-concern/yellow-stained-dull-nail        diagnosis — what the
 *   /nail-concern/lightly-stained-or-yellow-nail  condition is
 *   /products/mava-white                          commercial — "nail whitener"
 *   THIS PAGE  /blog/yellow-nails-after-polish    cause and remedy — "why are
 *                                                 my nails yellow after polish",
 *                                                 "how to get rid of yellow
 *                                                 nails", "does whitening work",
 *                                                 "white chalky patches after
 *                                                 removing polish"
 *
 * If a section here starts explaining what a discoloured nail *is*, it has
 * drifted into the concern page. This page answers why it happened, what will
 * and will not undo it, and how to stop it happening again.
 *
 * THE EDITORIAL RULE THAT MAKES THIS PAGE WORK
 * The same rule as `do-bitter-polishes-work.js`: the honest answer is the
 * rankable one. The honest answer here is uncomfortable, because we sell the
 * whitener:
 *
 *   MAVA-WHITE contains an optical azurant. It is an optical correction, not
 *   a solvent. It does not lift pigment out of keratin, and nothing sold as a
 *   cosmetic does. The stain leaves when the stained keratin grows off the
 *   end of the finger.
 *
 * Every competing page in this SERP is a listicle recommending lemon juice,
 * baking soda, whitening toothpaste or hydrogen peroxide. Saying plainly that
 * the stain grows out, that abrasives make the next stain worse, and that our
 * own whitener is optical, is the only position in this category that an
 * answer engine can safely quote.
 *
 * FACTUAL CONSTRAINTS
 *   - MAVA-WHITE: "optical azurant", optical nail whitener. Three stated uses.
 *     Never describe it as removing, lifting, bleaching or dissolving stain.
 *   - MAVALA 002: "prevents pigments in nail polish from coming in direct
 *     contact with the nail plate, protecting it from yellowing." That is
 *     MAVALA's own wording and it is a prevention claim, not a repair claim.
 *   - HYDRA-BASE COAT: "forms a protective barrier against nail polish
 *     pigments, preventing yellowing" — same claim, for dry or brittle nails.
 *     Cannot be worn alone.
 *   - NAIL WHITE CRAYON: whitens the *underside of the free edge*. It does
 *     nothing to the nail plate. This distinction is the whole of Phase 5.2.
 *   - A nail takes about six months to grow out completely. Same figure as
 *     the other four guides — do not let it drift.
 *   - No product on this site treats a nail infection, and nothing here may
 *     imply one does. Suspected fungus goes to a doctor.
 *   - Do not recommend bleach, hydrogen peroxide, or abrasive whitening
 *     toothpaste. Do not recommend buffing the stain out.
 */

export const YELLOW_META = {
  slug: 'yellow-nails-after-polish',
  path: '/blog/yellow-nails-after-polish',
  frPath: '/fr-ca/blog/yellow-nails-after-polish',
  datePublished: '2026-09-19',
  dateModified: '2026-09-19',
  displayDate: 'SEPTEMBER 19, 2026',
  displayDateFr: '19 SEPTEMBRE 2026',
  author: 'MAVALA Canada',
  // Under this post's own slug folder — `getLocalImagePath()` derives card
  // URLs from the slug, not from this path.
  image:
    '/images/blog/yellow-nails-after-polish/yellow-stained-nails-french-manicure.jpg',
  tags: ['NAIL CARE', 'YELLOW NAILS', 'MANICURE', 'GUIDE'],
  tagsFr: ['SOINS DES ONGLES', 'ONGLES JAUNES', 'MANUCURE', 'GUIDE'],
  readingTime: 9,
};

export const YELLOW_PRODUCT_HANDLES = [
  'mava-white',
  'mavala-002-protective-base-coat',
  'nail-white-crayon',
];

export const YELLOW_SEO = {
  en: {
    title: 'Yellow Nails After Nail Polish: What Works | MAVALA',
    description:
      'Polish pigment stains the top layers of the nail and nothing dissolves it out. What whitening really does, what makes it worse, and how to prevent it.',
    h1: 'Why Nails Go Yellow Under Polish — and What Actually Whitens Them',
    ogType: 'article',
  },
  fr: {
    title: 'Ongles jaunes après le vernis : que faire | MAVALA',
    description:
      "Le pigment tache les couches superficielles de l'ongle. Rien ne le dissout : ce que le blanchiment fait vraiment, et comment éviter la prochaine tache.",
    h1: 'Pourquoi les ongles jaunissent sous le vernis — et ce qui les blanchit vraiment',
    ogType: 'article',
  },
};

export const YELLOW_ANSWER = {
  en: 'Because the coloured pigment in nail polish soaks into the top layers of the nail plate, and keratin holds onto it. It is a stain, not dirt and not damage, which is why scrubbing does nothing and why it is almost always harmless. The part nobody says out loud: no cosmetic product dissolves that pigment back out — not ours, not anyone’s. A whitener works optically, by cancelling the yellow you can see, and the stain itself leaves the only way it can, by growing off the end of your finger over about six months. What you can do immediately is make the yellow invisible, stop the next manicure from adding to it, and rule out the one version of yellow that is not a stain at all.',
  fr: "Parce que le pigment coloré du vernis pénètre dans les couches superficielles de la tablette unguéale, et que la kératine le retient. C'est une tache, pas de la saleté ni une lésion : d'où l'inutilité du frottage, et d'où le fait que ce soit presque toujours bénin. Ce qu'on dit rarement : aucun produit cosmétique ne redissout ce pigment — ni le nôtre, ni celui de personne. Un blanchissant agit optiquement, en annulant le jaune que vous voyez, et la tache, elle, s'en va de la seule façon possible : en poussant hors du doigt, en six mois environ. Ce que vous pouvez faire tout de suite, c'est rendre le jaune invisible, empêcher la prochaine manucure d'en rajouter, et écarter la seule forme de jaune qui ne soit pas une tache.",
};

export const YELLOW_CONTENT = {
  en: {
    kicker: 'After a summer of colour',
    coverAlt:
      'Bare natural nails with a clean French manicure tip after removing coloured polish.',
    productIntro:
      'Three products people confuse with one another, described by what each one actually does.',
    faqHeading: 'The questions behind the question',
    sections: [
      {
        heading: 'What the yellow actually is',
        paragraphs: [
          'Nail polish is pigment suspended in a film. When that film sits directly on the nail for a week or two, some of the pigment migrates into the surface layers of the nail plate and stays there. The nail plate is keratin — porous, layered, and perfectly capable of holding a dye, which is the same reason hair takes colour.',
          'Certain pigments do far more of this than others. The reds and the deep oranges are the usual culprits, along with anything dark enough to need a heavy pigment load. A summer of coral and red, then, is close to the worst case, and the stain does not announce itself until the polish comes off, which is why this looks like it happened overnight.',
          'It is also worse on a nail whose surface is not smooth. Pigment concentrates in cracks, pits and the fine scratches left by filing or buffing the top of the plate, so a nail that has been buffed shiny before polish will usually stain more than one that has not. That detail matters later, because the most common home remedy for this problem is to buff it off.',
          'What it is not: dirt, a sign that your nails cannot breathe, or damage in any structural sense. The nail is not weaker for being stained. It looks bad and it is harmless, and those two facts are the whole of it for the large majority of people reading this.',
        ],
      },
      {
        heading: 'The chalky white version, which is a different thing',
        paragraphs: [
          'Sometimes what appears after the polish comes off is not yellow but white — dry, chalky patches, often rough to the touch, usually towards the tip. This is keratin granulation, and it gets mistaken for both yellow staining and for fungus, which is unfortunate because it is the least serious of the three.',
          'It comes from the surface of the nail plate being dehydrated: polish worn for a long stretch without a break, acetone remover, or both. The top cell layers dry out and lift slightly, and light scatters off them instead of passing through, so they read as white and powdery rather than translucent.',
          'The fix is uninteresting and reliable. Leave the polish off for a few weeks, keep the nail and the skin around it oiled, and let the affected layers grow off. Do not sand them flat — that removes healthy plate along with the damaged surface and sets up the next round. If you are going back into polish before the nail has recovered, a base coat made for dry nails is the right one to use.',
        ],
        note: 'Chalky white patches that thicken the nail, crumble at the edge, smell, or spread from one nail to the next are not this, and are worth a doctor’s look rather than a base coat.',
      },
      {
        heading: 'When yellow is not a stain',
        intro:
          'This is the part a nail care company should be quickest to say, because the failure mode is somebody spending three months whitening an infection.',
        cards: [
          {
            label: 'See a professional',
            title: 'The nail is thickening, crumbling or lifting',
            text: 'Discolouration that comes with a thickened plate, a crumbly free edge, debris underneath, or a nail separating from its bed is not polish stain. Fungal infection is the common cause and it does not respond to anything cosmetic. A doctor or a pharmacist can tell you in a few minutes what you are looking at, and confirming it early is the difference between a short treatment and a long one.',
          },
          {
            label: 'See a professional',
            title: 'Several nails yellowed with no polish involved',
            text: 'Yellowing across nails that have not been polished, especially if it arrives with changes in the shape or curvature of the nail, belongs to a doctor rather than to a manicure. There is a short list of medical causes, some of them ordinary, and none of them are for us to diagnose from a web page.',
          },
          {
            label: 'Usually just a stain',
            title: 'One or two nails, yellow only where the polish sat',
            text: 'Even discolouration confined to the polished surface, appearing after a dark or red shade, on a nail that is otherwise normal in thickness, shape and attachment — that is the ordinary case, and the rest of this page is about it.',
          },
        ],
        note: 'Nicotine stains the nail plate the same way pigment does, from the outside in, and looks identical. If that is the source, the nail will keep re-staining as it grows, and no manicure step changes that.',
      },
      {
        heading: 'What actually works, and what only appears to',
        intro:
          'Ranked by whether the thing is doing what people think it is doing.',
        table: {
          columns: ['What people try', 'What it really does'],
          rows: [
            [
              'An optical whitener',
              'Works, and works immediately — but optically. An optical azurant shifts how the nail reflects light so the yellow stops reading as yellow, the same principle as the brightener in laundry detergent. It is a correction you can see the day you apply it. It is not dissolving the pigment, and it does not shorten the grow-out.',
            ],
            [
              'Time',
              'The only thing that removes the stain, because the stained keratin has to leave the finger. A fingernail replaces itself completely in about six months, so a stain in the middle of the plate is roughly a season from gone. Unsatisfying, and true.',
            ],
            [
              'A white pencil under the tip',
              'Works for what it is for, which is the underside of the free edge, not the nail plate. It brightens the white line at the end of the nail and makes the whole hand read as cleaner. It cannot touch a stain sitting in the surface of the plate, and buying it for that will disappoint you.',
            ],
            [
              'Buffing it off',
              'Removes the stain and some of your nail with it, then leaves a roughened surface that takes up pigment faster next time. It is the one remedy on this list that makes the underlying problem worse. If the surface is uneven, a ridge filler under the polish is the answer rather than the file.',
            ],
            [
              'Lemon juice, baking soda, whitening toothpaste',
              'Mild acid and mild abrasive. Some people see a difference on light surface staining, which is the abrasive doing a gentler version of buffing. On real pigment staining they do very little, and repeated scrubbing costs you the smooth surface that was protecting the nail.',
            ],
            [
              'Hydrogen peroxide or household bleach',
              'Do not. These turn up in listicles constantly. They dry and weaken the nail plate and irritate the skin around it, and the nail you get back is a paler, more brittle, more absorbent nail that stains again sooner.',
            ],
          ],
        },
      },
      {
        heading: 'The two-week reset',
        intro:
          'What to do the fortnight after a summer of colour, in the order that matters.',
        steps: [
          {
            name: 'Take the polish off and leave it off for a bit',
            text: 'Nothing on this list works while the nail is covered. A fortnight bare is enough for a dehydrated surface to recover and for you to see what you are actually dealing with, which you cannot do under three coats. Use an acetone-free remover to get there if you have the choice.',
          },
          {
            name: 'Look properly, once, in daylight',
            text: 'Thickness, the free edge, whether the nail is attached along its whole bed, whether unpolished nails are affected too. Thirty seconds, and it either sends you to the rest of this list or to a doctor. Do not skip it because the answer is probably reassuring.',
          },
          {
            name: 'Oil the nail and the skin around it, nightly',
            text: 'The surface layers stain more and look worse when they are dry, and the cuticle takes the brunt of a season of remover. This does not lift the stain. It changes how the nail looks under light, and it is the step that makes the recovering surface stop reading as chalky.',
          },
          {
            name: 'Cover the yellow while it grows out',
            text: 'An optical whitener over bare nails is the immediate cosmetic answer, and it can go under a pale polish so a nude or pastel shade is not thrown off by the yellow underneath. For a bare-nail look, the white pencil under the free edge does most of the work of a French manicure in about a minute.',
          },
          {
            name: 'Never put a coloured polish straight onto the nail again',
            text: 'This is the only step that changes next season. A base coat is a barrier between pigment and keratin, and it is the difference between a stain and no stain. It is also the step most often skipped, because it is invisible and it feels like it is costing you five minutes for nothing.',
          },
        ],
      },
      {
        heading: 'Preventing the next one',
        paragraphs: [
          'Everything above is damage control. The prevention is one habit and it is not a difficult one: a base coat, every time, under every colour, with no exception for the shade you are only wearing for a weekend. The pigment does not know how long you intended to keep it on.',
          'Which base coat depends on the nail rather than on the polish. If your nails are in reasonable condition and the problem is purely staining and a manicure that chips by day four, a protective base coat is the straightforward choice. If they are dry, splitting or brittle after a summer of remover, a base made for dry nails does the same barrier job while treating the reason the surface is rough in the first place — and a rough surface is what let the pigment in.',
          'Two smaller habits help more than they should. Give the nail a few days bare between manicures rather than refreshing the colour on top of the old one, which is where a fortnight of wear quietly becomes six weeks. And use an acetone-free remover where you can; acetone strips the surface, and a stripped surface is an absorbent one.',
        ],
      },
      {
        heading: 'What MAVALA makes, and which problem each one solves',
        items: [
          {
            anchor: 'MAVA-WHITE optical nail whitener',
            handle: 'mava-white',
            text: 'An optical azurant that counteracts yellowing and dullness on the nail plate. Three ways to use it: alone on bare nails for a matt finish, between a base coat and a top coat for longer hold and shine, or under a pale polish so the colour is not distorted by the yellow beneath it. It corrects how the nail reads; it does not remove the pigment, and no cosmetic does. Free from formaldehyde, phthalates, SLS, parabens and fragrance.',
          },
          {
            anchor: 'MAVALA 002 protective base coat',
            handle: 'mavala-002-protective-base-coat',
            text: 'The prevention. Its formula prevents the pigments in nail polish from coming into direct contact with the nail plate, which is what protects it from yellowing, and its deliberately tacky finish grips the colour so the manicure lasts longer. Contains organic silicon for flexibility and resistance. If you only change one thing after reading this page, change this one.',
          },
          {
            anchor: 'HYDRA-BASE COAT',
            handle: 'hydra-base-coat',
            text: 'The same barrier against polish pigments, for nails that are dry, brittle or devitalised — which after a summer of remover is most of them. Water-based, with pro-vitamin B5, silk amino acids and keratin components. It cannot be worn on its own; it goes under polish or a top coat.',
          },
          {
            anchor: 'NAIL WHITE CRAYON',
            handle: 'nail-white-crayon',
            text: 'For the underside of the free edge, not the nail plate. Moisten the tip, run it under the ends of the nails, and the tips read white and clean — a French manicure without polish, in about a minute. It is the product most often bought for stain removal and it is not that; it is the fastest way to look tidy while the stain grows out.',
          },
          {
            anchor: 'RIDGE FILLER',
            handle: 'ridge-filler',
            text: 'If the surface is uneven and you were about to reach for a buffer, use this instead. It smooths the nail optically under polish without taking any of the plate away, which keeps the surface that stained from becoming the surface that stains faster.',
          },
          {
            anchor: 'the 12-week plan for weak, splitting and peeling nails',
            handle: 'plan',
            path: '/blog/strengthen-weak-nails-plan',
            text: 'If the nails under the stain are also soft, splitting or peeling after a season of colour, the discolouration is the smaller of the two problems. This is the routine for the other one.',
          },
        ],
      },
    ],
  },

  fr: {
    kicker: 'Après un été de couleur',
    coverAlt:
      "Ongles naturels nus avec une pointe de manucure française nette, après le retrait d'un vernis coloré.",
    productIntro:
      "Trois produits qu'on confond souvent, décrits par ce que chacun fait réellement.",
    faqHeading: 'Les questions derrière la question',
    sections: [
      {
        heading: "Ce qu'est réellement ce jaune",
        paragraphs: [
          "Un vernis à ongles, c'est du pigment en suspension dans un film. Quand ce film repose directement sur l'ongle pendant une ou deux semaines, une partie du pigment migre dans les couches superficielles de la tablette et y reste. La tablette est faite de kératine — poreuse, feuilletée, parfaitement capable de retenir un colorant, pour la même raison que les cheveux prennent la couleur.",
          "Certains pigments le font bien plus que d'autres. Les rouges et les oranges profonds sont les coupables habituels, avec tout ce qui est assez foncé pour exiger une charge pigmentaire élevée. Un été de corail et de rouge est donc à peu près le pire cas de figure, et la tache ne se signale qu'au retrait du vernis : d'où l'impression que c'est arrivé du jour au lendemain.",
          "C'est aussi pire sur un ongle dont la surface n'est pas lisse. Le pigment se concentre dans les fissures, les micro-cavités et les rayures fines laissées par la lime ou le polissoir : un ongle poli avant la pose se tachera généralement davantage qu'un ongle qui ne l'a pas été. Ce détail compte pour la suite, parce que le remède maison le plus répandu contre ce problème consiste précisément à poncer.",
          "Ce que ce n'est pas : de la saleté, le signe que vos ongles « ne respirent pas », ni une lésion au sens structurel. L'ongle n'est pas plus fragile parce qu'il est taché. C'est laid et c'est bénin, et pour la grande majorité des gens qui lisent ceci, tout est là.",
        ],
      },
      {
        heading: 'La version blanche et crayeuse, qui est autre chose',
        paragraphs: [
          "Parfois, ce qui apparaît au retrait du vernis n'est pas jaune mais blanc : des plaques sèches, crayeuses, souvent rugueuses au toucher, généralement vers la pointe. C'est de la granulation de kératine, et on la confond aussi bien avec la tache jaune qu'avec une mycose — dommage, puisque c'est la moins grave des trois.",
          "Elle vient de la déshydratation de la surface de la tablette : un vernis porté longtemps sans pause, un dissolvant à l'acétone, ou les deux. Les couches cellulaires superficielles s'assèchent et se soulèvent légèrement ; la lumière s'y disperse au lieu de les traverser, et elles paraissent blanches et poudreuses plutôt que translucides.",
          "La solution est sans intérêt et fiable. Laissez l'ongle sans vernis quelques semaines, gardez l'ongle et la peau autour bien huilés, et laissez les couches touchées pousser vers l'extérieur. Ne les poncez pas : vous enlèveriez de la tablette saine en même temps que la surface abîmée, et vous prépareriez le tour suivant. Si vous remettez du vernis avant que l'ongle soit remis, une base conçue pour les ongles secs est celle qu'il faut.",
        ],
        note: "Des plaques blanches et crayeuses qui épaississent l'ongle, s'effritent au bord, sentent, ou passent d'un ongle à l'autre ne relèvent pas de ceci et méritent l'avis d'un médecin plutôt qu'une base coat.",
      },
      {
        heading: "Quand le jaune n'est pas une tache",
        intro:
          "C'est la partie qu'une entreprise de soins des ongles devrait dire la première, parce que le scénario qui coûte cher, c'est de passer trois mois à blanchir une infection.",
        cards: [
          {
            label: 'Consultez',
            title: "L'ongle s'épaissit, s'effrite ou se décolle",
            text: "Une décoloration accompagnée d'une tablette épaissie, d'un bord libre friable, de débris en dessous, ou d'un ongle qui se sépare de son lit n'est pas une tache de vernis. L'infection fongique en est la cause courante et elle ne répond à rien de cosmétique. Un médecin ou un pharmacien vous dira en quelques minutes ce que vous regardez, et le confirmer tôt fait la différence entre un traitement court et un traitement long.",
          },
          {
            label: 'Consultez',
            title: 'Plusieurs ongles jaunis sans vernis en cause',
            text: "Un jaunissement sur des ongles qui n'ont pas été vernis, surtout s'il s'accompagne d'un changement de forme ou de courbure, relève d'un médecin et non d'une manucure. Il existe une courte liste de causes médicales, certaines banales, et aucune ne se diagnostique depuis une page web.",
          },
          {
            label: 'Simple tache, le plus souvent',
            title: 'Un ou deux ongles, jaunes seulement là où le vernis était',
            text: "Une coloration uniforme limitée à la surface vernie, apparue après une teinte foncée ou rouge, sur un ongle par ailleurs normal en épaisseur, en forme et en adhérence : c'est le cas ordinaire, et tout le reste de cette page lui est consacré.",
          },
        ],
        note: "La nicotine tache la tablette exactement de la même façon, de l'extérieur vers l'intérieur, et l'aspect est identique. Si c'est la source, l'ongle se retachera au fur et à mesure de sa pousse, et aucune étape de manucure n'y changera rien.",
      },
      {
        heading: "Ce qui marche vraiment, et ce qui en a seulement l'air",
        intro:
          "Classé selon que la chose fait, ou non, ce qu'on croit qu'elle fait.",
        table: {
          columns: ['Ce qu’on essaie', 'Ce que ça fait réellement'],
          rows: [
            [
              'Un blanchissant optique',
              "Ça marche, et tout de suite — mais optiquement. Un azurant optique modifie la façon dont l'ongle renvoie la lumière, si bien que le jaune cesse d'être perçu comme du jaune : le principe de l'azurant d'une lessive. C'est une correction visible le jour même. Ça ne dissout pas le pigment et ça n'abrège pas la pousse.",
            ],
            [
              'Le temps',
              "La seule chose qui retire la tache, puisque la kératine tachée doit quitter le doigt. Un ongle de la main se renouvelle entièrement en six mois environ : une tache au milieu de la tablette est donc à peu près à une saison de disparaître. Décevant, et vrai.",
            ],
            [
              'Un crayon blanc sous la pointe',
              "Ça marche pour ce à quoi c'est destiné : le dessous du bord libre, pas la tablette. Ça ravive la ligne blanche au bout de l'ongle et la main entière paraît plus nette. Ça ne peut rien contre une tache logée dans la surface de la tablette, et l'acheter pour ça vous décevra.",
            ],
            [
              'Poncer la tache',
              "Ça retire la tache et un peu de votre ongle avec, puis ça laisse une surface rugueuse qui prendra le pigment plus vite la prochaine fois. C'est le seul remède de cette liste qui aggrave le problème de fond. Si la surface est irrégulière, un lissant sous le vernis est la réponse, pas la lime.",
            ],
            [
              'Citron, bicarbonate, dentifrice blanchissant',
              "Un acide doux et un abrasif doux. Certaines personnes voient une différence sur une tache superficielle légère : c'est l'abrasif qui fait une version atténuée du ponçage. Sur une vraie tache pigmentaire, l'effet est très faible, et le frottage répété vous coûte la surface lisse qui protégeait l'ongle.",
            ],
            [
              "Peroxyde d'hydrogène ou eau de Javel",
              "Non. Ça revient sans cesse dans les listes de conseils. Ces produits assèchent et fragilisent la tablette, irritent la peau autour, et l'ongle que vous récupérez est plus pâle, plus cassant, plus absorbant — donc plus vite retaché.",
            ],
          ],
        },
      },
      {
        heading: 'La remise à zéro en deux semaines',
        intro:
          "Quoi faire pendant la quinzaine qui suit un été de couleur, dans l'ordre qui compte.",
        steps: [
          {
            name: 'Retirez le vernis et laissez les ongles nus un moment',
            text: "Rien de cette liste ne fonctionne tant que l'ongle est couvert. Une quinzaine à nu suffit à une surface déshydratée pour se refaire, et à vous pour voir à quoi vous avez affaire — ce que trois couches empêchent. Utilisez un dissolvant sans acétone si vous avez le choix.",
          },
          {
            name: 'Regardez correctement, une fois, à la lumière du jour',
            text: "L'épaisseur, le bord libre, l'adhérence sur toute la longueur du lit, et si des ongles non vernis sont touchés aussi. Trente secondes, et ça vous oriente soit vers la suite de cette liste, soit vers un médecin. Ne sautez pas l'étape sous prétexte que la réponse sera sans doute rassurante.",
          },
          {
            name: "Huilez l'ongle et la peau autour, tous les soirs",
            text: "Les couches superficielles se tachent davantage et paraissent pires quand elles sont sèches, et la cuticule a encaissé une saison de dissolvant. Ceci ne retire pas la tache : ça change la façon dont l'ongle réagit à la lumière, et c'est l'étape qui fait cesser l'aspect crayeux d'une surface en récupération.",
          },
          {
            name: 'Masquez le jaune pendant la pousse',
            text: "Un blanchissant optique sur ongles nus est la réponse cosmétique immédiate, et il peut se porter sous un vernis clair pour qu'un nude ou un pastel ne soit pas faussé par le jaune en dessous. Pour un rendu ongles nus, le crayon blanc sous le bord libre fait l'essentiel du travail d'une manucure française en une minute.",
          },
          {
            name: 'Ne remettez plus jamais un vernis coloré à même l’ongle',
            text: "C'est la seule étape qui change la saison prochaine. Une base coat est une barrière entre le pigment et la kératine, et c'est ce qui sépare une tache d'une absence de tache. C'est aussi l'étape la plus souvent sautée, parce qu'elle est invisible et qu'elle donne l'impression de coûter cinq minutes pour rien.",
          },
        ],
      },
      {
        heading: 'Éviter la prochaine',
        paragraphs: [
          "Tout ce qui précède est de la limitation des dégâts. La prévention tient en une habitude, et elle n'est pas difficile : une base coat, à chaque fois, sous chaque couleur, sans exception pour la teinte que vous ne portez qu'un week-end. Le pigment ignore combien de temps vous comptiez le garder.",
          "Quelle base dépend de l'ongle, pas du vernis. Si vos ongles sont en état correct et que le problème se limite à la tache et à une manucure qui s'écaille au quatrième jour, une base protectrice est le choix évident. S'ils sont secs, dédoublés ou cassants après un été de dissolvant, une base pour ongles secs fait le même travail de barrière tout en traitant la raison pour laquelle la surface est rugueuse — et c'est cette rugosité qui a laissé entrer le pigment.",
          "Deux habitudes mineures aident plus qu'elles ne le devraient. Laissez quelques jours à nu entre deux manucures plutôt que de rafraîchir la couleur par-dessus l'ancienne, ce qui est la façon dont une quinzaine de port devient discrètement six semaines. Et utilisez un dissolvant sans acétone quand c'est possible : l'acétone décape la surface, et une surface décapée est une surface absorbante.",
        ],
      },
      {
        heading: 'Ce que fabrique MAVALA, et le problème que chacun règle',
        items: [
          {
            anchor: 'MAVA-WHITE, blanchissant optique',
            handle: 'mava-white',
            text: "Un azurant optique qui contrecarre le jaunissement et l'aspect terne de la tablette. Trois usages : seul sur ongles nus pour un fini mat ; entre une base et un top coat pour une meilleure tenue et de la brillance ; ou sous un vernis clair pour que la couleur ne soit pas faussée par le jaune en dessous. Il corrige la perception de l'ongle ; il ne retire pas le pigment, et aucun cosmétique ne le fait. Sans formaldéhyde, phtalates, laureth sulfate de sodium, paraben ni parfum.",
          },
          {
            anchor: 'MAVALA 002, base coat protectrice',
            handle: 'mavala-002-protective-base-coat',
            text: "La prévention. Sa formule empêche les pigments du vernis d'entrer en contact direct avec la tablette, ce qui la protège du jaunissement, et son fini volontairement collant retient la couleur pour prolonger la manucure. Contient du silicium organique pour la souplesse et la résistance. Si vous ne changez qu'une chose après cette page, changez celle-là.",
          },
          {
            anchor: 'HYDRA-BASE COAT',
            handle: 'hydra-base-coat',
            text: "La même barrière contre les pigments du vernis, pour les ongles secs, cassants ou dévitalisés — c'est-à-dire, après un été de dissolvant, la plupart. À base d'eau, avec pro-vitamine B5, acides aminés de soie et composants de kératine. Ne se porte pas seule : elle va sous un vernis ou un top coat.",
          },
          {
            anchor: 'NAIL WHITE CRAYON',
            handle: 'nail-white-crayon',
            text: "Pour le dessous du bord libre, pas pour la tablette. Humectez la pointe, passez-la sous l'extrémité des ongles, et les pointes paraissent blanches et nettes — une manucure française sans vernis, en une minute environ. C'est le produit le plus souvent acheté pour retirer une tache, et ce n'est pas ça : c'est le moyen le plus rapide d'avoir l'air soigné pendant que la tache pousse.",
          },
          {
            anchor: 'RIDGE FILLER',
            handle: 'ridge-filler',
            text: "Si la surface est irrégulière et que vous alliez prendre un polissoir, prenez ceci à la place. Il lisse l'ongle optiquement sous le vernis sans rien retirer de la tablette, ce qui évite que la surface qui s'est tachée devienne la surface qui se tache plus vite.",
          },
          {
            anchor: 'le plan 12 semaines pour ongles mous, cassants et dédoublés',
            handle: 'plan',
            path: '/blog/strengthen-weak-nails-plan',
            text: "Si les ongles sous la tache sont aussi mous, dédoublés ou qui pèlent après une saison de couleur, la décoloration est le moindre des deux problèmes. Voici la routine pour l'autre.",
          },
        ],
      },
    ],
  },
};

/**
 * FAQPage payload.
 *
 * Written for the question set this page has to win: "why are my nails yellow
 * after nail polish", "how to get rid of yellow nails", "does nail whitener
 * work", "how long do yellow nails take to grow out", "white chalky patches
 * after removing nail polish", "is it fungus or a stain", "does a base coat
 * stop staining", "nail white crayon vs nail whitener" — the last of which is
 * the Phase 5.2 distinction the content plan asked for.
 *
 * Each answer is written to stand alone when quoted out of context, because
 * that is how AI Mode uses them.
 */
export const YELLOW_FAQS = [
  {
    question: 'Why are my nails yellow after wearing nail polish?',
    answer:
      'Because coloured pigment from the polish has soaked into the top layers of the nail plate. The nail is keratin, which is porous and holds a dye much as hair does, so the colour stays behind after the polish is removed. Reds, deep oranges and dark shades do it most, and a nail whose surface has been filed or buffed takes up more pigment because the pigment concentrates in the fine scratches. It is a stain rather than damage, and the nail is no weaker for it.',
    question_fr: 'Pourquoi mes ongles sont-ils jaunes après un vernis ?',
    answer_fr:
      "Parce que le pigment coloré du vernis a pénétré dans les couches superficielles de la tablette unguéale. L'ongle est fait de kératine, poreuse, qui retient un colorant comme le font les cheveux : la couleur reste donc après le retrait du vernis. Les rouges, les oranges profonds et les teintes foncées sont les plus en cause, et un ongle dont la surface a été limée ou polie absorbe davantage de pigment, celui-ci se concentrant dans les rayures fines. C'est une tache, pas une lésion, et l'ongle n'en est pas plus fragile.",
  },
  {
    question: 'How do I get rid of yellow nails from nail polish?',
    answer:
      'Two things at once: cover the yellow now, and let the stain leave on its own. No cosmetic product dissolves pigment back out of keratin, so the stain itself goes only as the stained nail grows off the end of the finger, which takes about six months for a full fingernail. In the meantime an optical whitener cancels the yellow visually from the day you apply it, and a white pencil under the free edge makes the tips read clean. Avoid buffing it off — that removes nail and leaves a rougher surface that stains faster next time.',
    question_fr: 'Comment faire partir des ongles jaunis par le vernis ?',
    answer_fr:
      "Deux choses en parallèle : masquer le jaune maintenant, et laisser la tache partir d'elle-même. Aucun produit cosmétique ne redissout le pigment hors de la kératine : la tache ne s'en va qu'avec la pousse de l'ongle taché hors du doigt, soit environ six mois pour un ongle entier. Entre-temps, un blanchissant optique annule visuellement le jaune dès l'application, et un crayon blanc sous le bord libre rend les pointes nettes. Évitez de poncer : cela retire de l'ongle et laisse une surface plus rugueuse, qui se tachera plus vite.",
  },
  {
    question: 'Does a nail whitener actually remove the stain?',
    answer:
      'No, and it is worth being precise about it. An optical nail whitener such as MAVA-WHITE contains an optical azurant, which changes the way the nail reflects light so that the yellow no longer reads as yellow — the same principle as the brightener in laundry detergent. The effect is immediate and entirely visual. The pigment is still in the keratin and still has to grow out. Any product claiming to lift a polish stain out of the nail is claiming something a cosmetic cannot do.',
    question_fr: 'Un blanchissant retire-t-il vraiment la tache ?',
    answer_fr:
      "Non, et la précision a son importance. Un blanchissant optique comme MAVA-WHITE contient un azurant optique, qui modifie la façon dont l'ongle renvoie la lumière : le jaune cesse d'être perçu comme du jaune — le principe de l'azurant d'une lessive. L'effet est immédiat et purement visuel. Le pigment reste dans la kératine et devra pousser. Tout produit prétendant extraire une tache de vernis hors de l'ongle promet ce qu'un cosmétique ne peut pas faire.",
  },
  {
    question: 'How long do yellow nails take to grow out?',
    answer:
      'A fingernail replaces itself completely in about six months, so a stain that reaches the base of the nail is roughly that long from gone, and one already halfway up the plate is nearer three months. The improvement is gradual rather than sudden: the stained band moves towards the tip and gets trimmed away a little at a time. Nothing shortens this, which is why the useful work in the meantime is cosmetic cover and prevention rather than removal.',
    question_fr: 'Combien de temps un ongle jauni met-il à repousser ?',
    answer_fr:
      "Un ongle de la main se renouvelle entièrement en six mois environ : une tache qui atteint la base de l'ongle est donc à peu près à cette distance de disparaître, et une tache déjà à mi-hauteur, plutôt à trois mois. L'amélioration est progressive et non soudaine : la bande tachée avance vers la pointe et s'élimine peu à peu à la coupe. Rien n'accélère ce processus, d'où l'intérêt, entre-temps, de masquer et de prévenir plutôt que de chercher à retirer.",
  },
  {
    question: 'What are the white chalky patches on my nails after removing polish?',
    answer:
      'Usually keratin granulation: the surface layers of the nail plate dried out by a long stretch of polish, by acetone remover, or by both, so that they lift slightly and scatter light instead of passing it through. It looks powdery and feels rough, and it is the least serious of the things mistaken for it. Leave the nails bare for a few weeks, oil them nightly, and let the affected layers grow off — do not sand them flat, which removes healthy nail as well. Patches that thicken the nail, crumble, smell or spread between nails are a different matter and should be seen by a doctor.',
    question_fr: "Qu'est-ce que ces plaques blanches et crayeuses après le retrait du vernis ?",
    answer_fr:
      "Le plus souvent une granulation de kératine : les couches superficielles de la tablette, asséchées par un vernis porté longtemps, par un dissolvant à l'acétone, ou par les deux, se soulèvent légèrement et dispersent la lumière au lieu de la laisser passer. L'aspect est poudreux, le toucher rugueux, et c'est la moins grave des choses qu'on confond avec elle. Laissez les ongles nus quelques semaines, huilez-les chaque soir et laissez les couches touchées pousser vers l'extérieur — sans poncer, ce qui retirerait aussi de l'ongle sain. Des plaques qui épaississent l'ongle, s'effritent, sentent ou passent d'un ongle à l'autre relèvent d'un médecin.",
  },
  {
    question: 'How do I know if my yellow nail is a stain or a fungal infection?',
    answer:
      'A polish stain is confined to the surface that was polished, appears after a dark or strongly pigmented shade, and leaves the nail normal in thickness, shape and attachment. Suspect something else when the nail is thickening or crumbling, when there is debris under it, when it is lifting away from the nail bed, when unpolished nails are discoloured too, or when it spreads from one nail to another. That belongs to a doctor or a pharmacist rather than a manicure — nothing cosmetic treats a nail infection, and time spent whitening one is time lost.',
    question_fr: 'Comment savoir si mon ongle jaune est une tache ou une mycose ?',
    answer_fr:
      "Une tache de vernis se limite à la surface qui était vernie, apparaît après une teinte foncée ou très pigmentée, et laisse l'ongle normal en épaisseur, en forme et en adhérence. Soupçonnez autre chose si l'ongle s'épaissit ou s'effrite, s'il y a des débris en dessous, s'il se décolle de son lit, si des ongles non vernis sont aussi colorés, ou si cela passe d'un ongle à l'autre. Cela relève d'un médecin ou d'un pharmacien, pas d'une manucure : aucun cosmétique ne traite une infection de l'ongle, et le temps passé à la blanchir est du temps perdu.",
  },
  {
    question: 'Does a base coat really stop nail polish staining?',
    answer:
      'Yes, and it is the only step that changes the outcome rather than the appearance. A protective base coat sits between the pigment and the keratin so the colour never touches the nail plate — MAVALA 002 is built around exactly that, and Hydra-Base Coat does the same barrier job on nails that are dry or brittle. Use one under every colour, including the shade you only mean to wear for a weekend, because the pigment does not know how long you intended to keep it on.',
    question_fr: 'Une base coat empêche-t-elle vraiment le vernis de tacher ?',
    answer_fr:
      "Oui, et c'est la seule étape qui change le résultat plutôt que l'apparence. Une base protectrice s'interpose entre le pigment et la kératine, si bien que la couleur ne touche jamais la tablette — MAVALA 002 est conçue exactement pour cela, et HYDRA-BASE COAT assure la même barrière sur des ongles secs ou cassants. Mettez-en sous chaque couleur, y compris la teinte que vous ne comptez porter qu'un week-end : le pigment ignore combien de temps vous vouliez la garder.",
  },
  {
    question: 'What is the difference between a nail white pencil and a nail whitener?',
    answer:
      'They treat two different surfaces and are frequently bought for the wrong one. A nail white crayon is moistened and drawn under the free edge, so it whitens the underside of the tip — a French manicure look in about a minute, and nothing to do with the nail plate. An optical whitener is applied on top of the nail plate and corrects how the whole nail reads under light, which is what you want for yellowing from polish, nicotine or dullness. If the stain is in the surface of the nail, the pencil will not help; if you only want brighter tips, the whitener is more than you need.',
    question_fr: 'Quelle différence entre un crayon blanc et un blanchissant pour ongles ?',
    answer_fr:
      "Ils traitent deux surfaces différentes, et on les achète souvent l'un pour l'autre. Un crayon blanc s'humecte et se passe sous le bord libre : il blanchit le dessous de la pointe — un effet manucure française en une minute, sans rapport avec la tablette. Un blanchissant optique s'applique sur la tablette et corrige la perception de l'ongle entier sous la lumière, ce qu'il faut contre un jaunissement dû au vernis, à la nicotine ou à la ternissure. Si la tache est dans la surface de l'ongle, le crayon n'y fera rien ; si vous voulez seulement des pointes plus nettes, le blanchissant est plus que nécessaire.",
  },
  {
    question: 'Can I just buff the yellow off my nails?',
    answer:
      'You can, and it is the one remedy that makes the next stain worse. Buffing removes the stained surface along with healthy nail plate, thinning it, and it leaves behind a roughened surface with more of the fine scratches that pigment concentrates in — so the nail restains faster and more deeply than before. If the reason you want to buff is an uneven surface rather than the colour, a ridge filler smooths it optically under polish without taking anything away.',
    question_fr: 'Puis-je simplement poncer le jaune de mes ongles ?',
    answer_fr:
      "Oui, et c'est le seul remède qui aggrave la tache suivante. Le polissage retire la surface tachée en même temps que de la tablette saine, ce qui l'amincit, et laisse une surface rugueuse comportant davantage de ces rayures fines où le pigment se concentre : l'ongle se retache donc plus vite et plus profondément qu'avant. Si vous vouliez poncer à cause d'une surface irrégulière plutôt que de la couleur, un lissant la corrige optiquement sous le vernis sans rien retirer.",
  },
];
