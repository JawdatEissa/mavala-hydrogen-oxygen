/**
 * Content for /blog/do-bitter-nail-polishes-work and its French twin.
 *
 * WHY THIS PAGE EXISTS
 * --------------------
 * This is Phase 2.2 of docs/CONTENT-PLAN-2026-H2.md ("Do Bitter Nail Polishes
 * Actually Work? An Honest Answer"), promoted because the GSC data for the
 * three months to 2026-09-02 made the case louder than the plan did:
 *
 *   most bitter nail polish            141 impressions · 0 clicks · pos 12.5
 *   best nail biting deterrent          15 impressions · 0 clicks · pos  7.4
 *   best nail biting deterrent for kids 14 impressions · 0 clicks · pos  4.7
 *   what is the most effective            1 impression  · 0 clicks · pos  1.0
 *   plus best-of / does-it-work variants: 24 queries, 104 impressions, 3 clicks
 *
 * "most bitter nail polish" is the largest single non-brand term on the
 * account that the site does not rank properly for, and the reason is
 * structural: it is a comparison query and a product page cannot answer a
 * comparison query. The pages that do rank are third-party listicles.
 *
 * Users also arrive on the PDP through competitor names — "stop and grow",
 * "stop n grow", "vitry anti bite", "modelones anti bite solution",
 * "brittlestop", "honest 10 nail biting", "bite it nail polish". Twelve such
 * queries, 31 impressions, all but one unclicked. Those people are comparing.
 *
 * THE EDITORIAL RULE THAT MAKES THIS PAGE WORK
 * The content plan's guardrail: "Keep it comparative and honest — including
 * where bitter polish *does not* work — or it becomes a duplicate PDP."
 * That is not softness, it is the whole strategy. A page that concludes "ours
 * is the most bitter" ranks nowhere and gets cited by nothing, because the
 * claim is unverifiable and reads as marketing. A page that says plainly that
 * no manufacturer publishes its denatonium concentration, that bitterness is
 * not the variable that decides outcomes, and that there is a group of people
 * this approach does not help, is the page an answer engine will quote.
 *
 * COMPETITOR RULE — carried over from the lash cluster in the content plan.
 * Discuss the ingredient class and the product category, never a named rival
 * brand's performance. No named comparison table, no "X contains less than we
 * do". Every claim about MAVALA Stop below is sourced from MAVALA's own copy.
 *
 * KEYWORD ASSIGNMENT
 *   PDP          /products/mavala-stop                  commercial
 *   33-day plan  /blog/stop-nail-biting-plan            the protocol
 *   Children     /blog/nail-biting-in-children          the parent's decision
 *   THIS PAGE    /blog/do-bitter-nail-polishes-work     evaluation and
 *                                                       comparison intent
 *                                                       ("does it work",
 *                                                        "most bitter",
 *                                                        "best deterrent")
 *
 * FACTUAL CONSTRAINTS
 *   - No efficacy guarantee, anywhere, in any form.
 *   - Denatonium benzoate (Bitrex) is the active. Do not state a concentration
 *     for it — MAVALA does not publish one and neither does anyone else.
 *   - Age 3+. Dermatologically tested. Free from formaldehyde, phthalates,
 *     SLS, parabens, fragrance. 33-day course, ~16 applications.
 *   - A nail takes about six months to grow out completely.
 *   - Do not present the "who it does not work for" section as clinical
 *     guidance. It is observation, and it points to a professional.
 */

export const BITTER_META = {
  slug: 'do-bitter-nail-polishes-work',
  path: '/blog/do-bitter-nail-polishes-work',
  frPath: '/fr-ca/blog/do-bitter-nail-polishes-work',
  datePublished: '2026-09-04',
  dateModified: '2026-09-04',
  displayDate: 'SEPTEMBER 4, 2026',
  displayDateFr: '4 SEPTEMBRE 2026',
  author: 'MAVALA Canada',
  // Under this post's own slug folder — see the note in nail-biting-children.js:
  // `getLocalImagePath()` derives card URLs from the slug, not from this path.
  image: '/images/blog/do-bitter-nail-polishes-work/do-bitter-nail-polishes-work.jpg',
  tags: ['NAIL CARE', 'NAIL BITING', 'GUIDE'],
  tagsFr: ['SOINS DES ONGLES', 'ONGLES RONGÉS', 'GUIDE'],
  readingTime: 8,
};

export const BITTER_PRODUCT_HANDLES = ['mavala-stop', 'mavala-stop-pen'];

export const BITTER_SEO = {
  en: {
    title: 'Do Bitter Nail Polishes Actually Work? | MAVALA',
    description:
      'An honest look at bitter nail polish: what makes one work, why "most bitter" is the wrong question, who it does not work for, and how to judge one before you buy.',
    h1: 'Do Bitter Nail Polishes Actually Work? An Honest Answer',
    ogType: 'article',
  },
  fr: {
    title: 'Les vernis amers fonctionnent-ils vraiment ? | MAVALA',
    description:
      "Un regard honnête sur le vernis amer : ce qui le rend efficace, pourquoi « le plus amer » est la mauvaise question, et pour qui ça ne fonctionne pas.",
    h1: 'Les vernis amers fonctionnent-ils vraiment ? Une réponse honnête',
    ogType: 'article',
  },
};

export const BITTER_ANSWER = {
  en: 'Mostly, yes — but not for the reason people assume, and not for everyone. A bitter polish works by making an automatic habit noticeable: the taste arrives the instant a nail reaches the mouth, which is the one thing willpower cannot do, because you cannot decide to stop something you have not yet noticed. What it does not do is treat the reason the habit exists. That is why it works well for ordinary absent-minded biting and works poorly when the biting is compulsive or is the visible end of something else — and why the most-asked question, which polish is the most bitter, turns out not to be the one that decides the outcome.',
  fr: "Globalement oui — mais pas pour la raison qu'on croit, et pas pour tout le monde. Un vernis amer agit en rendant perceptible une habitude automatique : le goût arrive à l'instant où l'ongle atteint la bouche, ce que la volonté ne peut pas faire, puisqu'on ne peut pas décider d'arrêter quelque chose qu'on n'a pas encore remarqué. Ce qu'il ne fait pas, c'est traiter la raison d'être de l'habitude. D'où son efficacité contre le rongement distrait ordinaire, et sa faiblesse quand le rongement est compulsif ou n'est que la partie visible d'autre chose — et d'où le fait que la question la plus posée, quel vernis est le plus amer, ne soit pas celle qui décide du résultat.",
};

export const BITTER_CONTENT = {
  en: {
    kicker: 'An honest answer',
    coverAlt:
      'Applying Mavala Stop bitter nail polish, a clear coat brushed over the whole nail.',
    productIntro:
      'What MAVALA makes, described against the criteria above rather than against anyone else’s product.',
    faqHeading: 'The questions behind the question',
    sections: [
      {
        heading: 'What a bitter polish is actually doing',
        paragraphs: [
          'Nail biting is not usually a decision. The hand goes to the mouth during a meeting, a film, a difficult email, and the biting has started before anything conscious has happened. People who bite their nails almost always already know they do it and already want to stop — which is why "just stop" is such useless advice, and why so many attempts fail without teaching anyone anything.',
          'A bitter polish does one narrow, specific thing: it converts an invisible habit into a noticeable event. Denatonium benzoate — sold as Bitrex, and the same bittering agent used to make household products unpalatable — is detectable at extraordinarily low concentrations, so the taste registers the moment the nail touches the tongue. You do not have to catch yourself in advance. You get caught.',
          'That is the mechanism, and it is worth being precise about it, because it explains both the successes and the failures. Repeated interruption weakens an automatic behaviour over time; this is unremarkable and well established. But interruption only reaches behaviour that is automatic. When biting is serving a purpose — discharging anxiety, managing a compulsion — the interruption is an obstacle, not a cure, and people work around obstacles.',
          'It also explains why the single most common reason a course fails has nothing to do with the product: people stop after a week. A week is enough to interrupt the reflex, which feels like success. It is not long enough to dismantle the habit, and the habit is still there when the taste goes away.',
        ],
      },
      {
        heading: 'Why "which is the most bitter" is the wrong question',
        paragraphs: [
          'It is the most-searched question in this category and it has no honest answer. No manufacturer of bitter nail polish publishes the concentration of denatonium benzoate in its formula — not MAVALA, not anyone. Any ranking of these products by bitterness is therefore constructed from impressions, not measurements, and the ones you find online are usually built from a handful of reviews.',
          'The deeper problem is that bitterness has a ceiling and every serious product is already at it. Denatonium benzoate is detectable at parts per million; it is routinely described as the most bitter compound known. Past the threshold where a substance is unbearable to taste, more bitterness does not produce more deterrence — it produces the same recoil. The variable stopped mattering long before the products differed.',
          'What actually differs between products is duller and more consequential: how long the bitterness survives real hands. A coat is washed, typed on, put in and out of pockets, run under a tap a dozen times a day. A formula that is ferocious on day one and neutral by day two is worse than a milder one that holds for two days, because the habit does not take days off.',
          'And the second real difference is whether you will keep wearing it, which is not a chemistry question at all.',
        ],
        note: 'This page will not tell you that Mavala Stop is the most bitter polish available. We do not publish our concentration either, and we are not going to make a claim we cannot show you.',
      },
      {
        heading: 'What to judge one on instead',
        intro:
          'Four criteria, in the order they tend to decide whether a course gets finished.',
        table: {
          columns: ['Criterion', 'Why it decides the outcome'],
          rows: [
            [
              'How long a coat holds',
              'The deterrent only works while it is bitter. A formula that fades in a day means either constant reapplication or long unprotected stretches, and both cause people to abandon the course. Two days per coat is the practical benchmark, and it is why Mavala Stop is applied every second day rather than daily.',
            ],
            [
              'Whether it is visible',
              'The most underrated criterion, and the one that decides adult and teenage outcomes. A glossy or tinted coat announces itself at work and at school, so it comes off before a meeting, or before a class, and the course quietly ends. Clear and non-glossy is not a cosmetic nicety — it is what makes 33 days of continuous wear realistic.',
            ],
            [
              'Whether it can be worn with polish',
              'If a deterrent has to replace a manicure, it competes with something people want, and it loses. Worn over coloured polish, it competes with nothing. This is a large part of why adults complete courses.',
            ],
            [
              'What is in it, given where it goes',
              'This is a product designed to end up in a mouth, on children from age 3. Formaldehyde, phthalates, SLS, parabens and fragrance are all reasonable things to want absent. Look for dermatological testing, and for an age floor stated plainly — a brand that will not name a minimum age has told you something.',
            ],
          ],
        },
      },
      {
        heading: 'Who it does not work for',
        paragraphs: [
          'Saying this costs us sales and it is still the right thing to put on the page, because the people it describes will otherwise spend money on the wrong thing and conclude that nothing helps.',
          'A bitter polish is poorly matched to compulsive biting — biting that is difficult to stop even once noticed, that continues past pain, or that is accompanied by a build-up of tension beforehand and relief afterwards. That pattern belongs to a family of body-focused repetitive behaviours, and the treatments with evidence behind them are behavioural, most commonly habit reversal training. A deterrent may still be a useful part of that, but it is not the treatment, and using it as one usually means a year of frustration.',
          'It also does not address skin picking around the nail, which frequently travels with nail biting. The polish is on the nail; the skin at the side of it is not covered. Some people find the taste interrupts the whole hand-to-mouth movement anyway. Many do not.',
          'And it does nothing for the damage already done. Nails bitten for years are short, ridged and often sore, and the surrounding skin may be torn. A nail takes about six months to grow out completely, so the repair runs long after the habit has stopped — which is worth knowing in advance, because people who expected the nails to look normal in a fortnight tend to give up in the third week.',
        ],
        note: 'If biting is compulsive, painful, or causing repeated infection, a doctor or a therapist trained in habit reversal is the right place to start. This is a nail care company and that is outside what a cosmetic product can do.',
      },
      {
        heading: 'How to give one a fair trial',
        steps: [
          {
            name: 'Commit to the full course before you start',
            text: 'Thirty-three days, roughly sixteen applications. Judge it at the end, not in week one when the novelty of the taste is doing the work, and not in week two when that has worn off and the habit reasserts itself. Almost everyone who says it did not work stopped in week two.',
          },
          {
            name: 'Remove the old coat before each new one',
            text: 'This is the step people skip and it is the one that quietly ruins the trial. Layers build up unevenly and the bitterness fades underneath them, so a nail that looks well covered can be doing nothing. Take the previous coat off with a nail polish remover, then apply a fresh one.',
          },
          {
            name: 'Reapply the same day you slip, then carry on',
            text: 'Biting again is expected, and it clusters in stressful weeks, because that is when the habit is most useful to the person doing it. Reapply that day rather than waiting for the scheduled application, and do not restart the count — the days already done still count.',
          },
          {
            name: 'Treat the nails underneath at the same time',
            text: 'Bitten nails are damaged nails, and watching them improve is most of what sustains people through a course. Running a hardener or a nourishing cream alongside the deterrent gives you something to see well before the habit is gone.',
          },
        ],
      },
      {
        heading: 'What MAVALA makes, measured against those criteria',
        items: [
          {
            anchor: 'Mavala Stop bitter nail polish',
            handle: 'mavala-stop',
            text: 'Denatonium benzoate in a clear film-forming base. One coat holds about two days, which is why the instruction is every second day rather than daily. It dries clear and without a shine, can be worn over coloured polish, and gives off no fumes. Dermatologically tested, suitable from age 3, and free from formaldehyde, phthalates, SLS, parabens and fragrance. Made in Switzerland by MAVALA since 1959.',
          },
          {
            anchor: 'Mavala Stop Pen',
            handle: 'mavala-stop-pen',
            text: 'The same formula in a pen, for precision and for travelling without a bottle. Useful on a small child, and on the cuticle area rather than the nail plate.',
          },
          {
            anchor: 'the 33-day plan',
            handle: 'plan',
            path: '/blog/stop-nail-biting-plan',
            text: 'The full protocol, week by week, including what to do about a relapse. If you are going to test whether this works, test it properly.',
          },
          {
            anchor: 'why you bite your nails',
            handle: 'cause',
            path: '/blog/why-do-i-bite-my-nails',
            text: 'The behaviour rather than the product: why an automatic movement cannot be caught by deciding to stop, whether it really means anxiety, and what the research says actually works.',
          },
          {
            anchor: 'nail biting in children, by age',
            handle: 'children',
            path: '/blog/nail-biting-in-children',
            text: 'What is normal at each age, why the floor is 3, what to do below it, and how to introduce a deterrent to a child without it becoming a fight.',
          },
        ],
      },
    ],
  },

  fr: {
    kicker: 'Une réponse honnête',
    coverAlt:
      "Application de MAVALA Stop, un vernis amer incolore posé sur tout l'ongle.",
    productIntro:
      "Ce que fabrique MAVALA, décrit à l'aune des critères ci-dessus plutôt que du produit de quelqu'un d'autre.",
    faqHeading: 'Les questions derrière la question',
    sections: [
      {
        heading: "Ce qu'un vernis amer fait réellement",
        paragraphs: [
          "Se ronger les ongles n'est généralement pas une décision. La main monte à la bouche pendant une réunion, un film, un courriel difficile, et le geste a commencé avant que quoi que ce soit de conscient ne survienne. Les gens qui se rongent les ongles savent presque toujours qu'ils le font et veulent déjà arrêter — d'où l'inutilité du conseil « arrête », et d'où tant de tentatives qui échouent sans rien apprendre à personne.",
          "Un vernis amer fait une chose, étroite et précise : il transforme une habitude invisible en événement perceptible. Le dénatonium benzoate — commercialisé sous le nom de Bitrex, et le même agent amérisant utilisé pour rendre des produits ménagers imbuvables — est détectable à des concentrations extraordinairement faibles : le goût se manifeste dès que l'ongle touche la langue. Vous n'avez pas à vous surprendre à l'avance. C'est lui qui vous surprend.",
          "C'est le mécanisme, et il vaut la peine d'être précis, parce qu'il explique aussi bien les réussites que les échecs. L'interruption répétée affaiblit un comportement automatique avec le temps ; rien de surprenant là-dedans. Mais l'interruption n'atteint que ce qui est automatique. Quand le rongement sert à quelque chose — évacuer une anxiété, gérer une compulsion —, l'interruption est un obstacle, pas un remède, et un obstacle, on le contourne.",
          "Ça explique aussi pourquoi la première cause d'échec n'a rien à voir avec le produit : les gens arrêtent au bout d'une semaine. Une semaine suffit à interrompre le réflexe, ce qui ressemble à une réussite. Ça ne suffit pas à démonter l'habitude, et l'habitude est toujours là quand le goût s'en va.",
        ],
      },
      {
        heading: "Pourquoi « lequel est le plus amer » est la mauvaise question",
        paragraphs: [
          "C'est la question la plus recherchée de la catégorie et elle n'a pas de réponse honnête. Aucun fabricant de vernis amer ne publie la concentration en dénatonium benzoate de sa formule — ni MAVALA, ni personne. Tout classement de ces produits par amertume est donc construit sur des impressions et non sur des mesures, et ceux qu'on trouve en ligne reposent le plus souvent sur une poignée d'avis.",
          "Le problème de fond, c'est que l'amertume a un plafond et que tous les produits sérieux y sont déjà. Le dénatonium benzoate est détectable à quelques parties par million ; on le décrit couramment comme le composé le plus amer connu. Au-delà du seuil où une substance est insupportable au goût, plus d'amertume ne produit pas plus de dissuasion : elle produit le même mouvement de recul. La variable a cessé de compter bien avant que les produits ne diffèrent.",
          "Ce qui diffère réellement entre les produits est plus terne et plus lourd de conséquences : la durée de vie de l'amertume sur de vraies mains. Une couche est lavée, tapée sur un clavier, sortie et rentrée de poches, passée sous le robinet dix fois par jour. Une formule féroce le premier jour et neutre le deuxième est pire qu'une formule plus douce qui tient deux jours, parce que l'habitude, elle, ne prend pas de congé.",
          "Et la deuxième vraie différence, c'est de savoir si vous continuerez à le porter — ce qui n'est pas du tout une question de chimie.",
        ],
        note: "Cette page ne vous dira pas que MAVALA Stop est le vernis le plus amer du marché. Nous ne publions pas non plus notre concentration, et nous n'allons pas avancer une affirmation que nous ne pouvons pas vous montrer.",
      },
      {
        heading: 'Sur quoi le juger à la place',
        intro:
          "Quatre critères, dans l'ordre où ils décident généralement qu'un traitement soit mené à terme ou non.",
        table: {
          columns: ['Critère', 'Pourquoi il décide du résultat'],
          rows: [
            [
              "La tenue d'une couche",
              "Le produit ne dissuade que tant qu'il est amer. Une formule qui s'efface en un jour impose soit une réapplication constante, soit de longues périodes sans protection — et les deux font abandonner. Deux jours par couche est le repère pratique, et c'est pourquoi MAVALA Stop s'applique tous les deux jours et non tous les jours.",
            ],
            [
              'Sa visibilité',
              "Le critère le plus sous-estimé, et celui qui décide du résultat chez les adultes et les adolescents. Une couche brillante ou teintée se remarque au bureau comme à l'école : on la retire avant une réunion ou avant un cours, et le traitement s'arrête sans bruit. Incolore et sans brillance n'est pas une coquetterie — c'est ce qui rend 33 jours de port continu réalistes.",
            ],
            [
              "La compatibilité avec un vernis coloré",
              "Si un produit dissuasif doit remplacer une manucure, il entre en concurrence avec quelque chose qu'on aime, et il perd. Porté par-dessus un vernis coloré, il ne concurrence rien. C'est une grande partie de la raison pour laquelle les adultes vont au bout.",
            ],
            [
              "Sa composition, vu sa destination",
              "C'est un produit conçu pour finir dans une bouche, sur des enfants dès 3 ans. Formaldéhyde, phtalates, laureth sulfate de sodium, parabens et parfum sont tous des ingrédients qu'il est raisonnable de vouloir absents. Cherchez un test dermatologique, et un âge minimum énoncé clairement — une marque qui refuse de nommer un âge plancher vous a dit quelque chose.",
            ],
          ],
        },
      },
      {
        heading: 'Pour qui ça ne fonctionne pas',
        paragraphs: [
          "Le dire nous coûte des ventes et reste la bonne chose à écrire, parce que les personnes concernées dépenseront sinon leur argent dans le mauvais produit et en concluront que rien n'aide.",
          "Un vernis amer est mal adapté au rongement compulsif — celui qu'on n'arrive pas à arrêter même une fois remarqué, qui continue malgré la douleur, ou qui s'accompagne d'une tension qui monte avant et d'un soulagement après. Ce profil appartient à la famille des comportements répétitifs centrés sur le corps, et les traitements qui ont des preuves derrière eux sont comportementaux, le plus souvent l'entraînement à l'inversion d'habitude. Un produit dissuasif peut y avoir sa place, mais il n'est pas le traitement, et l'utiliser comme tel signifie généralement une année de frustration.",
          "Il ne s'adresse pas non plus au grattage de la peau autour de l'ongle, qui accompagne fréquemment le rongement. Le vernis est sur l'ongle ; la peau sur le côté ne l'est pas. Certaines personnes trouvent que le goût interrompt tout de même le mouvement main-bouche. Beaucoup, non.",
          "Et il ne fait rien pour les dégâts déjà là. Des ongles rongés pendant des années sont courts, striés, souvent douloureux, et la peau autour peut être déchirée. Un ongle met environ six mois à se renouveler entièrement : la réparation continue bien après l'arrêt de l'habitude — ce qu'il vaut mieux savoir d'avance, parce que ceux qui attendaient des ongles normaux en quinze jours abandonnent en troisième semaine.",
        ],
        note: "Si le rongement est compulsif, douloureux ou provoque des infections à répétition, un médecin ou un thérapeute formé à l'inversion d'habitude est le bon point de départ. Nous sommes une entreprise de soins des ongles, et cela dépasse ce qu'un produit cosmétique peut faire.",
      },
      {
        heading: "Comment lui donner une chance équitable",
        steps: [
          {
            name: "Engagez-vous sur le traitement complet avant de commencer",
            text: "Trente-trois jours, environ seize applications. Jugez à la fin, pas la première semaine où la nouveauté du goût fait le travail, ni la deuxième où cette nouveauté s'est émoussée et où l'habitude se réaffirme. Presque tous ceux qui disent que ça n'a pas marché se sont arrêtés en semaine deux.",
          },
          {
            name: "Retirez l'ancienne couche avant chaque nouvelle",
            text: "C'est l'étape qu'on saute, et c'est elle qui ruine discrètement l'essai. Les couches s'accumulent de façon inégale et l'amertume s'estompe en dessous : un ongle qui paraît bien couvert peut ne rien faire du tout. Retirez la couche précédente au dissolvant, puis appliquez-en une neuve.",
          },
          {
            name: "Réappliquez le jour de la rechute, puis continuez",
            text: "Se ronger à nouveau les ongles est attendu, et ça se concentre dans les semaines stressantes, parce que c'est là que l'habitude est la plus utile à celui qui l'a. Réappliquez le jour même plutôt que d'attendre l'application prévue, et ne recommencez pas le décompte : les jours déjà faits comptent.",
          },
          {
            name: "Soignez les ongles en dessous en même temps",
            text: "Des ongles rongés sont des ongles abîmés, et les voir s'améliorer, c'est l'essentiel de ce qui fait tenir les gens. Mener un durcisseur ou une crème nourrissante en parallèle du vernis amer vous donne quelque chose à constater bien avant que l'habitude ait disparu.",
          },
        ],
      },
      {
        heading: "Ce que fabrique MAVALA, au regard de ces critères",
        items: [
          {
            anchor: 'MAVALA Stop, vernis amer',
            handle: 'mavala-stop',
            text: "Du dénatonium benzoate dans une base filmogène transparente. Une couche tient environ deux jours, d'où la consigne d'appliquer tous les deux jours et non tous les jours. Il sèche incolore et sans brillance, se porte par-dessus un vernis coloré et ne dégage aucune vapeur. Testé dermatologiquement, convient dès 3 ans, sans formaldéhyde, phtalates, laureth sulfate de sodium, paraben ni parfum. Fabriqué en Suisse par MAVALA depuis 1959.",
          },
          {
            anchor: 'MAVALA Stop Stylo',
            handle: 'mavala-stop-pen',
            text: "La même formule en stylo, pour la précision et pour voyager sans flacon. Pratique sur un jeune enfant, et sur le pourtour de l'ongle plutôt que sur la tablette.",
          },
          {
            anchor: 'le plan 33 jours',
            handle: 'plan',
            path: '/blog/stop-nail-biting-plan',
            text: "Le protocole complet, semaine par semaine, y compris quoi faire en cas de rechute. Si vous voulez vérifier si ça fonctionne, vérifiez-le correctement.",
          },
          {
            anchor: 'pourquoi vous vous rongez les ongles',
            handle: 'cause',
            path: '/blog/why-do-i-bite-my-nails',
            text: "Le comportement plutôt que le produit : pourquoi un mouvement automatique ne s'attrape pas en décidant d'arrêter, si c'est vraiment un signe d'anxiété, et ce que la recherche dit qui fonctionne.",
          },
          {
            anchor: "les ongles rongés chez l'enfant, âge par âge",
            handle: 'children',
            path: '/blog/nail-biting-in-children',
            text: "Ce qui est normal à chaque âge, pourquoi le plancher est 3 ans, quoi faire avant, et comment présenter un vernis amer à un enfant sans que ça tourne au conflit.",
          },
        ],
      },
    ],
  },
};

/**
 * FAQPage payload — drawn from the comparison and evaluation queries in GSC:
 * "does mavala stop work", "what is the most effective", "best nail biting
 * deterrent", "most bitter nail polish", "mavala stop reviews", "is nail
 * biting a sign of ocd", "anxiety biting nails", "nail biting medicine".
 */
export const BITTER_FAQS = [
  {
    question: 'Do bitter nail polishes actually work?',
    answer:
      'For ordinary, absent-minded nail biting, generally yes — they interrupt the habit at the point where you would otherwise not have noticed it, and repeated interruption weakens an automatic behaviour over time. They work poorly when biting is compulsive or is serving to discharge anxiety, because in that case the taste is an obstacle rather than a solution. No outcome is guaranteed, and the most common reason a course fails is that it is abandoned in the second week, before the habit has had time to weaken.',
    question_fr: 'Les vernis amers fonctionnent-ils vraiment ?',
    answer_fr:
      "Pour un rongement d'ongles distrait et ordinaire, généralement oui : ils interrompent l'habitude au moment où, sans eux, on ne l'aurait pas remarquée, et l'interruption répétée affaiblit un comportement automatique avec le temps. Ils fonctionnent mal quand le rongement est compulsif ou sert à évacuer une anxiété, parce que le goût devient alors un obstacle plutôt qu'une solution. Aucun résultat n'est garanti, et la première cause d'échec est l'abandon en deuxième semaine, avant que l'habitude ait eu le temps de faiblir.",
  },
  {
    question: 'Which bitter nail polish is the most bitter?',
    answer:
      'Nobody can tell you honestly, because no manufacturer publishes the concentration of denatonium benzoate in its formula. Any ranking by bitterness you find is built on impressions rather than measurements. It also matters less than it seems: denatonium benzoate is detectable at parts per million and is routinely described as the most bitter compound known, so every serious product is already past the point where more bitterness changes behaviour. How long a coat stays bitter on washed, working hands is the difference that actually shows up in outcomes.',
    question_fr: 'Quel vernis amer est le plus amer ?',
    answer_fr:
      "Personne ne peut vous le dire honnêtement, parce qu'aucun fabricant ne publie la concentration en dénatonium benzoate de sa formule. Tout classement par amertume que vous trouverez repose sur des impressions et non sur des mesures. Et ça compte moins qu'il n'y paraît : le dénatonium benzoate est détectable à quelques parties par million et on le décrit couramment comme le composé le plus amer connu — tous les produits sérieux ont donc déjà dépassé le point où plus d'amertume change le comportement. La vraie différence, celle qui se voit dans les résultats, c'est la durée pendant laquelle une couche reste amère sur des mains lavées et actives.",
  },
  {
    question: 'How do I choose a nail biting deterrent?',
    answer:
      'Judge it on four things rather than on bitterness. How long one coat holds — two days is the practical benchmark. Whether it is visible, because a glossy or tinted coat gets removed before work or school and the course ends there. Whether it can be worn over coloured polish, since a deterrent that replaces a manicure is competing with something you want. And what is in it, given that it is designed to end up in a mouth: look for dermatological testing, a plainly stated minimum age, and the absence of formaldehyde, phthalates, SLS, parabens and fragrance.',
    question_fr: 'Comment choisir un vernis anti-rongement ?',
    answer_fr:
      "Jugez-le sur quatre choses plutôt que sur l'amertume. La tenue d'une couche — deux jours est le repère pratique. Sa visibilité, parce qu'une couche brillante ou teintée est retirée avant le bureau ou l'école, et le traitement s'arrête là. Sa compatibilité avec un vernis coloré, puisqu'un produit qui remplace une manucure entre en concurrence avec quelque chose qu'on aime. Et sa composition, vu qu'il est conçu pour finir dans une bouche : cherchez un test dermatologique, un âge minimum clairement énoncé, et l'absence de formaldéhyde, phtalates, laureth sulfate de sodium, parabens et parfum.",
  },
  {
    question: 'Will a bitter polish work if my nail biting is compulsive or anxiety-driven?',
    answer:
      'Probably not on its own. If biting is hard to stop even after you notice it, continues past pain, or follows a build-up of tension that the biting relieves, that pattern belongs to a family of body-focused repetitive behaviours, and the approaches with evidence behind them are behavioural — most commonly habit reversal training. A deterrent can still be useful alongside that, because it supplies the noticing, but it is not a treatment for the reason the habit exists. A doctor or a therapist trained in habit reversal is the right place to start.',
    question_fr: "Un vernis amer marchera-t-il si mon rongement est compulsif ou lié à l'anxiété ?",
    answer_fr:
      "Probablement pas seul. Si le rongement est difficile à arrêter même une fois remarqué, s'il continue malgré la douleur, ou s'il suit une montée de tension qu'il soulage, ce profil appartient à la famille des comportements répétitifs centrés sur le corps, et les approches qui ont des preuves derrière elles sont comportementales — le plus souvent l'entraînement à l'inversion d'habitude. Un produit dissuasif peut rester utile en parallèle, parce qu'il fournit la prise de conscience, mais il ne traite pas la raison d'être de l'habitude. Un médecin ou un thérapeute formé à l'inversion d'habitude est le bon point de départ.",
  },
  {
    question: 'How long before a bitter polish works?',
    answer:
      'Most people notice less biting within the first week, but that is the taste interrupting the reflex rather than the habit weakening — and it is the point at which most people stop, which is why most people find it comes back. MAVALA describes the course as 33 days, roughly sixteen applications, one every two days. Judge it at the end of that, not in week one. Separately, the nails themselves take longer than the habit: a nail takes about six months to grow out completely.',
    question_fr: "Au bout de combien de temps un vernis amer agit-il ?",
    answer_fr:
      "La plupart des gens constatent une diminution dès la première semaine, mais c'est le goût qui interrompt le réflexe, pas l'habitude qui faiblit — et c'est le moment où la plupart s'arrêtent, d'où le fait que ça revienne. MAVALA décrit le traitement comme un cycle de 33 jours, soit environ seize applications, une tous les deux jours. Jugez à la fin de ce cycle, pas en semaine un. Par ailleurs, les ongles mettent plus de temps que l'habitude : un ongle met environ six mois à se renouveler entièrement.",
  },
  {
    question: 'Is a bitter nail polish a medicine?',
    answer:
      'No. Mavala Stop is a cosmetic nail lacquer containing a bittering agent, denatonium benzoate. It is not a medication, it makes no medical claim, and it does not treat a condition — it makes an automatic habit noticeable. That distinction is worth keeping clear, because searches for "nail biting medicine" and "nail biting treatment" often come from people looking for something a cosmetic product cannot provide.',
    question_fr: "Un vernis amer est-il un médicament ?",
    answer_fr:
      "Non. MAVALA Stop est un vernis cosmétique contenant un agent amérisant, le dénatonium benzoate. Ce n'est pas un médicament, il ne formule aucune allégation médicale et il ne traite pas une pathologie : il rend perceptible une habitude automatique. La distinction mérite d'être maintenue, parce que les recherches du type « médicament contre le rongement d'ongles » viennent souvent de gens qui cherchent quelque chose qu'un produit cosmétique ne peut pas offrir.",
  },
  {
    question: 'Can adults use it, or is it only for children?',
    answer:
      'It is used by adults at least as much as by children, and the adult case is arguably stronger — an adult has usually been biting for years, has already tried deciding to stop, and knows exactly why they want it to end. The things that make it practical for an adult are that it dries clear and without a shine, can be worn over coloured polish, and gives off no fumes, so it survives an office and a normal manicure rather than announcing itself.',
    question_fr: "Les adultes peuvent-ils l'utiliser, ou est-ce réservé aux enfants ?",
    answer_fr:
      "Il est utilisé au moins autant par les adultes que par les enfants, et l'argument est sans doute plus fort chez l'adulte : il se ronge les ongles depuis des années, a déjà essayé de décider d'arrêter, et sait exactement pourquoi il veut que ça cesse. Ce qui le rend praticable pour un adulte, c'est qu'il sèche incolore et sans brillance, se porte par-dessus un vernis coloré et ne dégage aucune vapeur : il survit à un bureau et à une manucure normale au lieu de se signaler.",
  },
];
