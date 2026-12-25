/**
 * Content for /blog/nail-biting-in-children and its French twin.
 *
 * WHY THIS PAGE EXISTS
 * --------------------
 * GSC, 3 months to 2026-09-02, filtered to /products/mavala-stop:
 *
 *   Kids / toddler / child / "N year old" queries
 *     67 queries · 353 impressions · 6 clicks · 1.70% CTR · avg position 4.2
 *   Thumb-sucking queries
 *     12 queries ·  64 impressions · 0 clicks · 0.00% CTR · avg position 12.8
 *
 * The kids cluster is the single largest audience segment on the product and
 * it already ranks at position 4.2 — the problem is not visibility, it is that
 * a parent asking "is this safe for a 2 year old" does not want a product page.
 * They want an answer, and they leave to find one somewhere that has it. The
 * thumb-sucking cluster is worse: it does not rank at all (12.8) because
 * nothing on the site is *about* thumb sucking; the PDP mentions it in a
 * clause.
 *
 * Google's AI Mode makes the same point from the other side. Fifty-odd
 * conversational fragments sit on the PDP at position 1–3 with zero clicks,
 * and the largest group of them is age: "for a 2 year old", "for 1 year old
 * baby", "for child", "child safe", "10 year old", "4 years", "when can i use
 * this", "es acto para niños", "para criança de 2 anos", "מתאים לילדים",
 * "من سن كام". AI Mode is answering the age question from our page. This page
 * is written to be the thing it answers *from*, and to be worth a click.
 *
 * KEYWORD ASSIGNMENT — the content plan's cannibalisation guardrail, extended
 *   PDP          /products/mavala-stop            commercial
 *                                                 ("bitter nail polish", "nail
 *                                                  biting deterrent for kids")
 *   Concern page /nail-concern/bitten-nail        diagnosis, definition
 *   33-day plan  /blog/stop-nail-biting-plan      the protocol, any age
 *   THIS PAGE    /blog/nail-biting-in-children    the parent's decision:
 *                                                 which age, thumb sucking,
 *                                                 what to do under 3, how to
 *                                                 introduce it
 *
 * If this page starts explaining the 33-day protocol step by step, it is
 * drifting into the plan page and should link there instead.
 *
 * FACTUAL CONSTRAINTS — from MAVALA's own copy in all_products_new.json.
 * Do not strengthen any of them.
 *   - Suitable from age 3. Not under 3, because taste buds are not fully
 *     developed and the child may get used to the bitter taste. That is a
 *     reason about efficacy, not a toxicity warning — do not report it as one.
 *   - Bitter taste is "unpleasant but harmless". Dermatologically tested.
 *   - Free from formaldehyde, phthalates, SLS, parabens, fragrance.
 *   - Reapply every two days, removing the previous coat first.
 *   - No efficacy guarantee anywhere. No developmental or psychological claim
 *     about children beyond what is plainly observable.
 *   - Nothing here is medical advice, and the page says so where it matters.
 */

export const CHILDREN_META = {
  slug: 'nail-biting-in-children',
  path: '/blog/nail-biting-in-children',
  frPath: '/fr-ca/blog/nail-biting-in-children',
  datePublished: '2026-09-04',
  dateModified: '2026-09-04',
  displayDate: 'SEPTEMBER 4, 2026',
  displayDateFr: '4 SEPTEMBRE 2026',
  author: 'MAVALA Canada',
  // Must live under /images/blog/<slug>/ — `getLocalImagePath()` in
  // lib/blog-types.js rebuilds card URLs as `/images/blog/${slug}/${filename}`
  // from the filename alone, so a cover borrowed from another post's folder
  // renders on the article page (which uses this full path) and 404s on the
  // blog index and related-post cards (which do not). Artwork is a copy of the
  // plan's cover for now; swap the file, keep the path.
  image: '/images/blog/nail-biting-in-children/nail-biting-in-children-by-age.jpg',
  tags: ['NAIL CARE', 'NAIL BITING', 'KIDS', 'GUIDE'],
  tagsFr: ['SOINS DES ONGLES', 'ONGLES RONGÉS', 'ENFANTS', 'GUIDE'],
  readingTime: 9,
};

export const CHILDREN_PRODUCT_HANDLES = ['mavala-stop', 'mavala-stop-pen'];

export const CHILDREN_SEO = {
  en: {
    // 62 chars. Leads on "children" and "thumb sucking" because those are the
    // two intents this page owns; "bitter nail polish" stays with the PDP.
    title: 'Nail Biting in Children: A Guide by Age | MAVALA',
    description:
      'Nail biting and thumb sucking in children: what is normal at each age, when a bitter nail polish is suitable (age 3+), what to do below that, and how to introduce it.',
    h1: 'Nail Biting and Thumb Sucking in Children: A Guide by Age',
    ogType: 'article',
  },
  fr: {
    title: 'Ongles rongés chez l’enfant : guide par âge | MAVALA',
    description:
      "Se ronger les ongles et sucer son pouce chez l'enfant : ce qui est normal à chaque âge, à partir de quand un vernis amer convient (3 ans), et quoi faire avant.",
    h1: 'Ongles rongés et succion du pouce chez l’enfant : guide par âge',
    ogType: 'article',
  },
};

/**
 * The direct answer. Written to survive being quoted with no surrounding
 * page — it names the age floor and the reason for it in two sentences,
 * because that is the exact question AI Mode is being asked.
 */
export const CHILDREN_ANSWER = {
  en: 'Nail biting and thumb sucking are common in children and most of it resolves on its own — the question worth asking is not how to stop it but whether it needs stopping yet. A bitter nail polish is suitable from age 3 and not below it, because under 3 a child’s taste buds are not fully developed and they can simply get used to the taste, which makes the deterrent stop working. Below is what is typical at each age, what to do instead before 3, and how to introduce a deterrent so it reads as help rather than punishment.',
  fr: "Se ronger les ongles et sucer son pouce sont des comportements courants chez l'enfant, et la plupart se règlent d'eux-mêmes — la vraie question n'est pas comment les arrêter, mais s'il faut déjà les arrêter. Un vernis amer convient à partir de 3 ans et pas avant : en dessous, les papilles gustatives ne sont pas complètement développées et l'enfant peut simplement s'habituer au goût, ce qui rend le produit inopérant. Voici ce qui est typique à chaque âge, quoi faire avant 3 ans, et comment présenter un vernis amer pour qu'il soit vécu comme une aide et non comme une punition.",
};

export const CHILDREN_CONTENT = {
  en: {
    kicker: 'For parents',
    coverAlt:
      'A child’s hands with short, bitten nails, alongside Mavala Stop bitter nail polish.',
    productIntro:
      'Two formats of the same bitter formula. The pen is the one parents tend to reach for, because it travels and there is no bottle to spill.',
    faqHeading: 'What parents ask most',
    sections: [
      {
        heading: 'What is normal, and when it is worth acting',
        paragraphs: [
          'Both habits are ordinary. Thumb sucking is close to universal in infancy and most children give it up somewhere between two and four without anyone intervening. Nail biting appears later, usually around school age, and it is common enough through childhood and adolescence that its presence on its own says very little.',
          'What changes the calculation is not the habit but its consequences. Sore or bleeding fingertips, skin torn at the nail fold, nails bitten short enough that the fingertip is tender, teasing at school, a child who has said they want to stop and cannot — those are reasons to help. A four-year-old who chews a thumbnail while watching television and is otherwise untroubled is not.',
          'This distinction matters more than it sounds, because the most common way these habits get worse is a parent responding to something that was going to resolve anyway. Attention is reinforcing. A habit that has become the subject of a daily negotiation is harder to drop than one nobody mentions.',
          'The other thing worth knowing early: both habits intensify under stress and at transitions — a new school, a new sibling, a move. A sudden increase is usually about what is happening around the child rather than about the habit itself, and it usually settles when the situation does.',
        ],
        note: 'This page is general information from a nail care company, not medical advice. Persistent skin damage, infection, or a habit that is distressing your child are reasons to speak to your paediatrician, dentist or pharmacist.',
      },
      {
        heading: 'Age by age',
        intro:
          'The age floor for a bitter polish is 3, and the reason is worth understanding rather than just obeying — it is about whether the product works, not about safety.',
        cards: [
          {
            label: 'Under 3',
            title: 'Do not use a bitter polish',
            text: 'At this age taste buds are not fully developed, and a toddler who meets the bitter taste often enough can simply get used to it. The deterrent stops deterring, and you have spent the one tool that would have worked later. Thumb sucking at this age is also still developmentally ordinary. Redirect rather than block: keep hands busy, offer something else to hold at the moments the thumb goes in — tired, bored, in the car — and leave it otherwise alone. If you are worried about the teeth, ask your dentist rather than a nail care brand.',
          },
          {
            label: 'Ages 3 to 5',
            title: 'Suitable, but only with the child on side',
            text: 'From 3, a bitter polish can be used. Whether it should be depends less on the age than on the child. If they have noticed the habit themselves, or minded a sore finger, it can work well as something you do together. If they have not, applying it without explanation usually produces a fight rather than a result. For thumb sucking, one coat on the thumb that actually goes in the mouth is enough — there is no benefit to doing all ten nails.',
          },
          {
            label: 'Ages 6 to 10',
            title: 'The age it usually works best',
            text: 'This is the range where a deterrent tends to do its job most cleanly. The child is old enough to understand what the polish is for and to have their own opinion about a habit they may already be self-conscious about at school. Let them apply it themselves if they want to; ownership does most of the work. Keep the two-day rhythm visible — a mark on a wall calendar — so it is a plan they are following rather than something being done to them.',
          },
          {
            label: 'Teenagers',
            title: 'Treat it as an adult would want to be treated',
            text: 'By adolescence nail biting is often years old and tied to stress and concentration rather than to boredom. The deterrent works the same way it does for adults, but the approach has to change: it is their decision, not yours, and a clear polish that nobody at school can see is a large part of why they will keep it on. Buy it, leave it, say nothing further.',
          },
        ],
      },
      {
        heading: 'Thumb sucking specifically',
        paragraphs: [
          'Thumb sucking and nail biting look like the same problem and are treated with the same product, but they are not the same habit. Sucking is self-soothing — it happens when a child is tired, anxious, or settling to sleep. Biting is closer to fidgeting, and it happens when a child is concentrating or bored. That difference should change what you do.',
          'Because sucking is soothing, taking it away without putting anything in its place tends to relocate the habit rather than end it. The bitter polish is the interruption; the part parents often skip is providing something else for the moment it used to fill. A comfort object at bedtime, a hand held in the car, a story instead of a wind-down alone.',
          'Practically, apply one coat to the thumb the child actually uses — most children have a strong preference — and reapply every two days, taking the old coat off with a nail polish remover first. If the child switches to the other thumb, do that one too rather than reading it as failure; switching is common and usually short-lived.',
          'Bedtime is the hardest moment and it is where most attempts come apart, because a child half-asleep is not making decisions. Expect that one, and judge progress by the daytime first.',
        ],
        note: 'If thumb sucking is still frequent once the adult front teeth are coming through, that is a conversation for a dentist. A deterrent addresses the habit; it does not address what prolonged sucking may already have done to the bite.',
      },
      {
        heading: 'How to introduce it without it becoming a punishment',
        steps: [
          {
            name: 'Ask first, and let them say no',
            text: 'The single largest predictor of whether this works is whether the child wants to stop. Ask them, plainly, whether the habit bothers them. If the answer is no, wait — a deterrent applied over an objection becomes a thing to defeat rather than a thing to use, and you will not get a second first attempt.',
          },
          {
            name: 'Explain what it does, honestly',
            text: 'Tell them it tastes bad, that this is the entire point, and that it will not hurt them. Children handle this better than adults expect when it is not presented as a secret. Letting them taste a spot on a fingertip before you start removes most of the drama.',
          },
          {
            name: 'Let them apply it',
            text: 'It goes on like a clear polish, so a six-year-old can manage it with supervision. A child who has painted it on themselves is markedly more likely to leave it on.',
          },
          {
            name: 'Keep to every two days, removing the old coat first',
            text: 'One coat stays bitter for about two days of normal wear. Reapplying more often does not help and makes the count harder to keep; adding a coat on top of an old one is actively worse, because the bitterness fades under the layers. Take the previous coat off with a nail polish remover each time.',
          },
          {
            name: 'Do not comment on slips',
            text: 'They will bite again. Reapply that day rather than waiting for the next scheduled application, and say nothing about it. The taste is the correction; adding a second one from you turns the whole thing into a conflict and gives the habit exactly the attention that sustains it.',
          },
        ],
      },
      {
        heading: 'What to use, and what else helps',
        intro:
          'For a child, the choice is mostly about format rather than formula — the two products below are the same bitter base.',
        items: [
          {
            anchor: 'bitter nail polish for nail biting',
            handle: 'mavala-stop',
            text: 'The 10ml bottle, applied like a clear top coat. Suitable from age 3, dermatologically tested, and free from formaldehyde, phthalates, SLS, parabens and fragrance. It dries clear and without a shine, which is why older children will keep it on at school. A 5ml bottle is also made.',
          },
          {
            anchor: 'bitter pen for thumb sucking and nail biting',
            handle: 'mavala-stop-pen',
            text: 'The same formula in a pen. Easier on a squirming three-year-old than a brush and bottle, and it goes in a bag without the risk of a spill — which matters if the habit is worst in the car or at daycare.',
          },
          {
            anchor: 'the 33-day plan',
            handle: 'plan',
            path: '/blog/stop-nail-biting-plan',
            text: 'The structured version of the protocol above — sixteen applications over 33 days, what each week tends to feel like, and what to do about a relapse. It is written for adults but the schedule is identical for a child.',
          },
          {
            anchor: 'bitten nails and onychophagia',
            handle: 'concern',
            path: '/nail-concern/bitten-nail',
            text: 'What repeated biting does to the nail and the skin around it, and what the nail needs while it grows back. A nail takes about six months to grow out completely, so repair runs long after the habit has stopped.',
          },
        ],
      },
    ],
  },

  fr: {
    kicker: 'Pour les parents',
    coverAlt:
      "Les mains d'un enfant aux ongles rongés, à côté du vernis amer MAVALA Stop.",
    productIntro:
      "Deux formats de la même formule amère. Les parents choisissent souvent le stylo : il se transporte et il n'y a pas de flacon à renverser.",
    faqHeading: 'Ce que les parents demandent le plus',
    sections: [
      {
        heading: "Ce qui est normal, et quand il vaut la peine d'agir",
        paragraphs: [
          "Les deux habitudes sont ordinaires. La succion du pouce est quasi universelle chez le nourrisson et la plupart des enfants l'abandonnent entre deux et quatre ans sans que personne intervienne. Le rongement d'ongles apparaît plus tard, souvent à l'âge scolaire, et il est assez répandu pendant l'enfance et l'adolescence pour que sa seule présence ne dise pas grand-chose.",
          "Ce qui change le calcul, ce n'est pas l'habitude mais ses conséquences. Des bouts de doigts douloureux ou qui saignent, la peau déchirée au pourtour de l'ongle, des ongles rongés au point que la pulpe est sensible, des moqueries à l'école, un enfant qui a dit vouloir arrêter et n'y arrive pas : voilà des raisons d'aider. Un enfant de quatre ans qui mordille un ongle devant la télévision et que ça ne dérange pas, non.",
          "Cette distinction compte plus qu'il n'y paraît, parce que la façon la plus courante d'aggraver ces habitudes, c'est de réagir à quelque chose qui allait se régler seul. L'attention renforce. Une habitude devenue le sujet d'une négociation quotidienne est plus difficile à abandonner qu'une habitude dont personne ne parle.",
          "Autre chose à savoir tôt : les deux habitudes s'intensifient sous le stress et lors des transitions — nouvelle école, nouveau bébé, déménagement. Une augmentation soudaine parle généralement de ce qui se passe autour de l'enfant plutôt que de l'habitude elle-même, et elle s'apaise quand la situation s'apaise.",
        ],
        note: "Cette page est une information générale publiée par une entreprise de soins des ongles, et non un avis médical. Une lésion cutanée persistante, une infection, ou une habitude qui fait souffrir votre enfant sont des raisons d'en parler à votre pédiatre, votre dentiste ou votre pharmacien.",
      },
      {
        heading: 'Âge par âge',
        intro:
          "L'âge plancher pour un vernis amer est 3 ans, et il vaut mieux comprendre pourquoi que simplement l'appliquer : c'est une question d'efficacité, pas de sécurité.",
        cards: [
          {
            label: 'Avant 3 ans',
            title: "N'utilisez pas de vernis amer",
            text: "À cet âge, les papilles gustatives ne sont pas complètement développées, et un tout-petit qui rencontre assez souvent le goût amer peut tout simplement s'y habituer. Le produit cesse alors de dissuader, et vous avez dépensé le seul outil qui aurait fonctionné plus tard. À cet âge, la succion du pouce reste par ailleurs développementalement normale. Redirigez plutôt que de bloquer : occupez les mains, proposez autre chose à tenir aux moments où le pouce monte — fatigue, ennui, voiture — et laissez faire le reste. Si les dents vous inquiètent, posez la question à votre dentiste plutôt qu'à une marque de soins des ongles.",
          },
          {
            label: '3 à 5 ans',
            title: "Possible, mais seulement avec l'accord de l'enfant",
            text: "À partir de 3 ans, un vernis amer peut être utilisé. Faut-il le faire ? Ça dépend moins de l'âge que de l'enfant. S'il a remarqué l'habitude lui-même, ou s'il a été gêné par un doigt douloureux, ça peut très bien fonctionner comme quelque chose qu'on fait ensemble. Sinon, l'appliquer sans explication produit généralement une dispute plutôt qu'un résultat. Pour la succion, une couche sur le pouce réellement utilisé suffit — inutile de faire les dix ongles.",
          },
          {
            label: '6 à 10 ans',
            title: "L'âge où ça marche le mieux",
            text: "C'est la tranche où un vernis amer fait son travail le plus proprement. L'enfant est assez grand pour comprendre à quoi sert le produit et pour avoir son propre avis sur une habitude dont il est peut-être déjà gêné à l'école. Laissez-le l'appliquer lui-même s'il le souhaite : l'appropriation fait l'essentiel du travail. Gardez le rythme de deux jours visible — une croix sur un calendrier mural — pour que ce soit un plan qu'il suit, et non quelque chose qu'on lui fait.",
          },
          {
            label: 'Adolescents',
            title: "Traitez-les comme un adulte voudrait l'être",
            text: "À l'adolescence, le rongement d'ongles a souvent plusieurs années et il est lié au stress et à la concentration plus qu'à l'ennui. Le vernis agit comme chez l'adulte, mais l'approche doit changer : c'est sa décision, pas la vôtre, et le fait qu'un vernis incolore soit invisible à l'école explique en grande partie pourquoi il le gardera. Achetez-le, laissez-le, n'ajoutez rien.",
          },
        ],
      },
      {
        heading: 'La succion du pouce en particulier',
        paragraphs: [
          "Succion du pouce et rongement d'ongles se ressemblent et se traitent avec le même produit, mais ce ne sont pas la même habitude. La succion apaise : elle survient quand l'enfant est fatigué, anxieux, ou s'installe pour dormir. Le rongement tient davantage du tripotage : il survient quand l'enfant se concentre ou s'ennuie. Cette différence devrait changer ce que vous faites.",
          "Parce que la succion apaise, la supprimer sans rien mettre à la place a tendance à déplacer l'habitude plutôt qu'à y mettre fin. Le vernis amer, c'est l'interruption ; ce que les parents oublient souvent, c'est de fournir autre chose pour le moment qu'elle occupait. Un doudou au coucher, une main tenue en voiture, une histoire plutôt qu'un endormissement solitaire.",
          "En pratique, appliquez une couche sur le pouce réellement utilisé — la plupart des enfants ont une préférence nette — et renouvelez tous les deux jours, en retirant d'abord l'ancienne couche au dissolvant. Si l'enfant passe à l'autre pouce, faites-le aussi plutôt que d'y voir un échec : le changement de côté est fréquent et généralement bref.",
          "Le coucher est le moment le plus difficile et c'est là que la plupart des tentatives échouent, parce qu'un enfant à moitié endormi ne décide rien. Attendez-vous-y, et jugez les progrès sur la journée d'abord.",
        ],
        note: "Si la succion est encore fréquente au moment où les incisives définitives sortent, c'est une conversation à avoir avec un dentiste. Un vernis amer s'adresse à l'habitude ; il ne s'adresse pas à ce qu'une succion prolongée a déjà pu faire à l'occlusion.",
      },
      {
        heading: "Comment l'introduire sans que ce soit une punition",
        steps: [
          {
            name: "Demandez d'abord, et acceptez un non",
            text: "Le meilleur prédicteur de réussite, c'est de savoir si l'enfant veut arrêter. Posez-lui la question franchement : est-ce que cette habitude le dérange ? Si la réponse est non, attendez. Un vernis appliqué contre son gré devient une chose à contourner plutôt qu'à utiliser, et vous n'aurez pas deux premières tentatives.",
          },
          {
            name: 'Expliquez honnêtement ce que ça fait',
            text: "Dites-lui que ça a mauvais goût, que c'est tout l'objectif, et que ça ne lui fera pas mal. Les enfants gèrent ça mieux que les adultes ne le croient, à condition que ce ne soit pas présenté comme un secret. Lui faire goûter une trace sur un bout de doigt avant de commencer enlève l'essentiel du drame.",
          },
          {
            name: "Laissez-le l'appliquer",
            text: "Ça s'applique comme un vernis incolore : un enfant de six ans y arrive avec une supervision. Un enfant qui l'a posé lui-même est nettement plus susceptible de le garder.",
          },
          {
            name: "Tous les deux jours, en retirant d'abord l'ancienne couche",
            text: "Une couche reste amère environ deux jours à l'usage normal. Réappliquer plus souvent n'aide pas et complique le suivi ; ajouter une couche par-dessus une ancienne est même contre-productif, parce que l'amertume s'estompe sous les épaisseurs. Retirez la couche précédente au dissolvant à chaque fois.",
          },
          {
            name: 'Ne commentez pas les rechutes',
            text: "Il se rongera encore les ongles. Réappliquez le jour même au lieu d'attendre l'application prévue, et ne dites rien. Le goût est la correction ; en ajouter une deuxième transforme l'affaire en conflit et donne à l'habitude exactement l'attention qui l'entretient.",
          },
        ],
      },
      {
        heading: "Quoi utiliser, et ce qui aide en plus",
        intro:
          "Pour un enfant, le choix porte surtout sur le format : les deux produits ci-dessous partagent la même base amère.",
        items: [
          {
            anchor: 'vernis amer contre le rongement des ongles',
            handle: 'mavala-stop',
            text: "Le flacon de 10 ml, appliqué comme une couche transparente. Convient dès 3 ans, testé dermatologiquement, sans formaldéhyde, phtalates, laureth sulfate de sodium, paraben ni parfum. Il sèche incolore et sans brillance, ce qui explique que les plus grands le gardent à l'école. Un flacon de 5 ml existe également.",
          },
          {
            anchor: 'stylo amer pour le pouce et les ongles rongés',
            handle: 'mavala-stop-pen',
            text: "La même formule en stylo. Plus simple qu'un pinceau et un flacon face à un enfant de trois ans qui gigote, et il se glisse dans un sac sans risque de renversement — utile si l'habitude est pire en voiture ou à la garderie.",
          },
          {
            anchor: 'le plan 33 jours',
            handle: 'plan',
            path: '/blog/stop-nail-biting-plan',
            text: "La version structurée du protocole ci-dessus : seize applications sur 33 jours, ce à quoi ressemble chaque semaine, et quoi faire en cas de rechute. Il est écrit pour les adultes, mais le calendrier est identique pour un enfant.",
          },
          {
            anchor: "les ongles rongés et l'onychophagie",
            handle: 'concern',
            path: '/nail-concern/bitten-nail',
            text: "Ce que le rongement répété fait à l'ongle et à la peau autour, et ce dont l'ongle a besoin pendant qu'il repousse. Un ongle met environ six mois à se renouveler entièrement : la réparation continue bien après l'arrêt de l'habitude.",
          },
        ],
      },
    ],
  },
};

/**
 * FAQPage payload. These are the questions actually being asked, taken from
 * the GSC query list rather than invented: "is this safe for kids", "nail
 * biting polish for 2 year old", "bitter nail polish for babies", "how long
 * does it last", "kids nail biting medicine", "anti nose picking nail polish",
 * "toddler biting nails", "why kids bite nails".
 */
export const CHILDREN_FAQS = [
  {
    question: 'Can I use a bitter nail polish on a 2 year old?',
    answer:
      'No. Mavala Stop is suitable from age 3, and the reason is that it stops working rather than that it becomes unsafe: under 3, taste buds are not fully developed and a toddler can get used to the bitter taste, after which the deterrent no longer deters. Thumb sucking at 2 is also still developmentally ordinary and usually resolves without intervention. If you are concerned before age 3, speak to your paediatrician, dentist or pharmacist.',
    question_fr: "Peut-on utiliser un vernis amer sur un enfant de 2 ans ?",
    answer_fr:
      "Non. MAVALA Stop convient à partir de 3 ans, et la raison est qu'il cesse de fonctionner, pas qu'il devienne dangereux : avant 3 ans, les papilles gustatives ne sont pas complètement développées et un tout-petit peut s'habituer au goût amer, après quoi le produit ne dissuade plus. À 2 ans, la succion du pouce reste par ailleurs développementalement normale et se règle généralement seule. Si vous êtes inquiet avant 3 ans, parlez-en à votre pédiatre, votre dentiste ou votre pharmacien.",
  },
  {
    question: 'Is bitter nail polish safe for children?',
    answer:
      'Mavala Stop is dermatologically tested and MAVALA describes its bitter taste as unpleasant but harmless. It is free from formaldehyde, phthalates, sodium laureth sulfate, parabens and fragrance, and it gives off no fumes. The bitterness itself is the safeguard — a child tastes it the moment a finger reaches the mouth, which is what makes swallowing any real quantity unlikely. It is used from age 3. If a child swallows more than a lick, or you see any reaction, contact your local poison control centre or your doctor, as with any cosmetic product.',
    question_fr: "Le vernis amer est-il sécuritaire pour les enfants ?",
    answer_fr:
      "MAVALA Stop est testé dermatologiquement et MAVALA décrit son goût amer comme désagréable mais inoffensif. Il est sans formaldéhyde, sans phtalates, sans laureth sulfate de sodium, sans paraben et sans parfum, et il ne dégage aucune vapeur. C'est l'amertume elle-même qui protège : l'enfant la perçoit dès que le doigt arrive à la bouche, ce qui rend improbable l'ingestion d'une quantité réelle. Il s'utilise à partir de 3 ans. Si un enfant en avale plus qu'un léchage, ou en cas de réaction, communiquez avec votre centre antipoison ou votre médecin, comme pour tout produit cosmétique.",
  },
  {
    question: 'Why do kids bite their nails?',
    answer:
      'Most often because it is automatic rather than chosen — it happens while a child is concentrating, bored, or watching something, and they are frequently unaware of it until someone points it out. It commonly increases under stress and around transitions such as a new school or a new sibling. Nail biting on its own is not a sign of anxiety, and treating it as one tends to make it more, not less, prominent. Sustained attention to the habit is itself reinforcing, which is why the quieter approaches usually work better.',
    question_fr: "Pourquoi les enfants se rongent-ils les ongles ?",
    answer_fr:
      "Le plus souvent parce que c'est automatique et non choisi : ça arrive pendant que l'enfant se concentre, s'ennuie ou regarde quelque chose, et il n'en a souvent pas conscience avant qu'on le lui signale. Ça augmente couramment sous le stress et lors des transitions, comme une nouvelle école ou l'arrivée d'un bébé. Se ronger les ongles n'est pas en soi un signe d'anxiété, et le traiter comme tel a tendance à rendre l'habitude plus visible, pas moins. L'attention soutenue portée à l'habitude la renforce, ce qui explique que les approches discrètes fonctionnent généralement mieux.",
  },
  {
    question: 'Does a bitter polish work for thumb sucking as well as nail biting?',
    answer:
      'Yes — it is the same product and the same rhythm: one coat on the thumb the child actually uses, reapplied every two days after removing the previous coat. What changes is the approach around it. Sucking is self-soothing, so removing it without offering something else for that moment tends to relocate the habit rather than end it. Bedtime is the hardest point and progress is easier to judge from the daytime first. If sucking is still frequent as the adult front teeth come through, that is a question for a dentist.',
    question_fr: "Un vernis amer fonctionne-t-il aussi pour la succion du pouce ?",
    answer_fr:
      "Oui — c'est le même produit et le même rythme : une couche sur le pouce réellement utilisé, renouvelée tous les deux jours après retrait de la couche précédente. Ce qui change, c'est l'approche autour. La succion apaise : la supprimer sans offrir autre chose pour ce moment-là déplace l'habitude plutôt que d'y mettre fin. Le coucher est le point le plus difficile, et les progrès se jugent d'abord sur la journée. Si la succion est encore fréquente quand les incisives définitives sortent, c'est une question pour un dentiste.",
  },
  {
    question: 'How long does one coat last on a child?',
    answer:
      'About two days of normal wear, the same as for an adult — hand-washing, school and play wear it down at roughly that rate. Reapply every second day, taking the old coat off with a nail polish remover first rather than layering a fresh coat on top, because the bitterness fades underneath built-up layers. Applying it daily does not speed anything up and makes the course harder to keep track of.',
    question_fr: "Combien de temps une couche tient-elle sur un enfant ?",
    answer_fr:
      "Environ deux jours à l'usage normal, comme chez l'adulte — les lavages de mains, l'école et le jeu l'usent à peu près à ce rythme. Renouvelez tous les deux jours en retirant d'abord l'ancienne couche au dissolvant, plutôt que d'en superposer une nouvelle : l'amertume s'estompe sous les épaisseurs accumulées. Appliquer tous les jours n'accélère rien et complique le suivi.",
  },
  {
    question: 'My child bites the skin around their nails, not the nail itself. Does this still help?',
    answer:
      'Partly. The polish sits on the nail, so it addresses the fingertip going to the mouth but not the skin at the side of the nail directly. In practice the taste still interrupts the reflex for many children, because the hand rarely reaches the mouth without a nail touching it. If the skin is broken, torn or sore, treat that first — repeated damage to the nail fold can become infected, and that is a matter for a pharmacist or doctor rather than a cosmetic product.',
    question_fr: "Mon enfant ronge la peau autour des ongles, pas l'ongle. Est-ce que ça aide quand même ?",
    answer_fr:
      "En partie. Le vernis est sur l'ongle : il s'adresse au doigt qui monte à la bouche, pas directement à la peau sur le côté de l'ongle. En pratique, le goût interrompt tout de même le réflexe chez beaucoup d'enfants, parce que la main atteint rarement la bouche sans qu'un ongle la touche. Si la peau est ouverte, déchirée ou douloureuse, traitez ça d'abord : une lésion répétée du pourtour de l'ongle peut s'infecter, et cela relève d'un pharmacien ou d'un médecin plutôt que d'un produit cosmétique.",
  },
  {
    question: 'How long will it take for my child to stop?',
    answer:
      'MAVALA describes the course as 33 days — roughly sixteen applications, one every two days. Many parents notice less biting within the first week, but that is the reflex being interrupted rather than the habit being broken, and stopping there is the most common reason it returns. Children vary widely and no outcome is guaranteed. Slips are expected and cluster around stressful weeks; reapply the same day and carry on rather than restarting the count.',
    question_fr: "Combien de temps faut-il pour que mon enfant arrête ?",
    answer_fr:
      "MAVALA décrit le traitement comme un cycle de 33 jours — environ seize applications, une tous les deux jours. Beaucoup de parents constatent une diminution dès la première semaine, mais c'est le réflexe qui est interrompu, pas encore l'habitude qui est brisée, et s'arrêter là est la première cause de rechute. Les enfants varient beaucoup et aucun résultat n'est garanti. Les rechutes sont attendues et se concentrent dans les semaines stressantes : réappliquez le jour même et continuez, sans recommencer le décompte.",
  },
  {
    question: 'Can I use it to stop nose picking or finger sucking?',
    answer:
      'The same principle applies to any habit that brings fingers to the mouth, and finger sucking is treated exactly like thumb sucking — one coat on the finger being used, every two days. Nose picking is different: the polish only works where taste is involved, so it does not reach that habit in the same way. Mavala Stop is a cosmetic nail product and is intended for use on nails.',
    question_fr: "Peut-on l'utiliser contre le grattage de nez ou la succion des doigts ?",
    answer_fr:
      "Le même principe vaut pour toute habitude qui porte les doigts à la bouche, et la succion des doigts se traite exactement comme celle du pouce : une couche sur le doigt utilisé, tous les deux jours. Le grattage de nez, c'est autre chose : le vernis n'agit que là où le goût intervient, il n'atteint donc pas cette habitude de la même façon. MAVALA Stop est un produit cosmétique pour les ongles et est destiné à un usage sur les ongles.",
  },
];
