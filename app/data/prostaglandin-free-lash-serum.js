/**
 * Content for /blog/prostaglandin-free-lash-serum and its French twin.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * Phase 3 of docs/CONTENT-PLAN-2026-H2.md — the prostaglandin-free lash
 * cluster, described there as "the most defensible content position we have".
 * It merges the plan's posts 3.1 ("What Prostaglandins Are, and Why Lash Serums
 * Contain Them") and 3.2 ("Can a Lash Serum Change Your Eye Colour?") into one
 * page, for the same reason Phase 6 was merged: written separately they answer
 * the same question for the same reader and would cannibalise each other.
 * Post 3.3 is Double-Brow and stays a separate job.
 *
 * THE MEASURED GAP THIS PAGE EXISTS TO CLOSE
 * Search Console, /products/double-lash, 3 months to 2026-08-26:
 *   20 clicks · 1,462 impressions · 1.37% CTR · avg position 7.22
 *   106 non-branded queries · **0 clicks** · 148 impressions
 * And every one of those non-branded queries is a variant of the product's own
 * name — "double lash", "eyelash double", "double cils", "double lashed". The
 * page ranks for what it is called and for nothing else. Not one impression for
 * `lash serum`, `eyelash growth serum`, `prostaglandin free lash serum` or
 * `lash serum that doesn't change eye color`. There is no page on the site that
 * could rank for those, which is what this one is for.
 *
 * The other half of that export is why the FAQ block here is long: 81 of the
 * 106 non-branded queries are conversational — "is this brand good", "i have
 * sensitive eyes", "which is best", "why is there 2", "ingredient", "prices" —
 * sitting at positions 1 to 8. Those are assistant-style questions, and they
 * are already reaching this product. Answering them in crawlable text is the
 * cheapest win available.
 *
 * KEYWORD ASSIGNMENT — do not let these drift
 *   PDP    /products/double-lash    commercial and branded — `mavala lash serum`,
 *                                   `mavala eyelash serum`, buying
 *   PDP    /products/double-brow    the brow equivalent
 *   THIS   /blog/prostaglandin-free-lash-serum
 *                                   the ingredient question and the routine —
 *                                   `prostaglandin free lash serum`,
 *                                   `lash serum that doesn't change eye color`,
 *                                   `lash serum side effects`,
 *                                   `how to read a lash serum label`
 *
 * ⚠️ PHASE 3 NON-NEGOTIABLES — from the content plan, quoted, because this is
 * the cluster most likely to create legal exposure and the interesting content
 * is about other people's ingredients.
 *
 *   1. DESCRIBE THE INGREDIENT CLASS, NEVER A NAMED BRAND. "Prostaglandin
 *      analogues such as bimatoprost" — never "<brand> causes...". Chemistry,
 *      not companies. There is not one competitor brand name in this file and
 *      there must never be one.
 *   2. CITE THE LITERATURE, DO NOT PARAPHRASE IT INTO A STRONGER CLAIM. The
 *      published associations are with *some* users and *some* serums. Every
 *      effect below is attributed to the source that reports it.
 *   3. DO NOT CLAIM DOUBLE-LASH IS VEGAN. It contains snail secretion filtrate,
 *      and the current pack describes a nutritive extract rich in proteins,
 *      hyaluronic acid and collagen. Cruelty-free is true and sayable; vegan is
 *      not. (Scientifique K+ is vegan — that confirmation does NOT generalise.)
 *   4. EXTENSIONS. The question is answered as of the July pass and the answer
 *      is on the PDP: the formula is water-based and oil-free, and oil is what
 *      degrades cyanoacrylate adhesive. Stated at that level and no further —
 *      no claim about how long a set lasts.
 *   5. "PROSTAGLANDIN-FREE" IS A FACTUAL STATEMENT ABOUT OUR FORMULA.
 *      Everything else in this file is context. Keep that line clear.
 *
 * FACTUAL CONSTRAINTS — MAVALA facts are quoted from all_products_new.json and
 * from the current carton. Do not strengthen them.
 *   - Double-Lash: 10 ml, nightly on make-up-free lashes, first results from
 *     30 days of daily use. Ophthalmologically tested. 96% natural origin
 *     ingredients. Free from mineral oil, phthalates, SLS, paraben, fragrance.
 *   - Current carton adds: a vitamin tripeptide with panthenol, and a nutritive
 *     extract rich in proteins, hyaluronic acid and collagen, "to strengthen
 *     lashes and help slow their loss"; and **"Efficacité cliniquement prouvée
 *     dès 7 semaines"** — clinically proven efficacy from 7 weeks. That is an
 *     on-pack claim and is the ONLY efficacy timeline this page may state.
 *   - Do NOT state "results in 8 weeks" as a MAVALA claim in the copy. The
 *     supplied before/after graphic says 8 weeks in its pixels; the pack says
 *     from 7. The text uses the pack figure. See docs/DOUBLE-LASH-GUIDE.md.
 *
 * EXTERNAL FACTS — cited, never strengthened.
 *   - Health Canada's Cosmetic Ingredient Hotlist lists "Prostaglandins, their
 *     salts, derivatives and analogs" as PROHIBITED in cosmetics, added in the
 *     April 2014 update, "due to their presence on the Prescription Drug List
 *     and their sole therapeutic functions."
 *   - American Academy of Ophthalmology: bimatoprost 0.03% is the only
 *     FDA-approved lash growth product; eye redness and dark eyelid skin
 *     "disappear after discontinuing the drug"; "Darkening of the iris ... this
 *     side effect cannot be reversed"; over-the-counter serums often contain
 *     isopropyl cloprostenate, which is not FDA approved, and "because these
 *     over-the-counter serums have not been FDA tested, their safety and
 *     effects are not known."
 *   - Lash growth cycle: anagen (growing) phase roughly 4-10 weeks; a whole
 *     lash lives anywhere from about 4 to 11 months; a pulled-out lash takes
 *     around 6 weeks to return.
 */

/**
 * Publication metadata. Single source of truth for the routes, the BlogPosting
 * schema, the `blogs.json` listing entry and the sitemap.
 */
export const LASH_META = {
  slug: 'prostaglandin-free-lash-serum',
  path: '/blog/prostaglandin-free-lash-serum',
  frPath: '/fr-ca/blog/prostaglandin-free-lash-serum',
  datePublished: '2026-08-29',
  dateModified: '2026-08-29',
  displayDate: 'AUGUST 29, 2026',
  displayDateFr: '29 AOÛT 2026',
  author: 'MAVALA Canada',
  readingTimeMinutes: 12,
  image:
    '/images/blog/prostaglandin-free-lash-serum/double-lash-serum-ophthalmologically-tested.jpg',
  tags: ['EYE CARE', 'LASH SERUM', 'GUIDE', 'TIPS'],
  tagsFr: ['SOIN DES YEUX', 'SÉRUM À CILS', 'GUIDE', 'CONSEILS'],
};

/**
 * In-article images.
 *
 * ⚠️ A fourth graphic was supplied and is deliberately NOT here — a week 1 to
 * week 4 "results timeline" promising visible density growth at week 3. The
 * carton says efficacy is clinically proven *from 7 weeks*, and the lash growth
 * cycle makes a week-3 density claim implausible on its face. It contradicts
 * both the pack and this article. See docs/DOUBLE-LASH-GUIDE.md.
 */
export const LASH_IMAGES = {
  /** Sits with the label section — the carton copy is the evidence. */
  pack: {
    src: '/images/blog/prostaglandin-free-lash-serum/double-lash-serum-bottle-and-carton.jpg',
    width: 1200,
    height: 1167,
    alt: {
      en: 'The 10 ml MAVALA Double-Lash serum bottle with its mascara-style brush beside the carton, which lists a vitamin tripeptide with panthenol and 96% natural origin ingredients.',
      fr: "Le flacon de 10 ml du sérum MAVALA Double-Lash et sa brosse type mascara à côté de l'étui, qui mentionne un tripeptide vitaminé associé au panthénol et 96 % d'ingrédients d'origine naturelle.",
    },
    caption: {
      en: 'A label worth reading is one that names what is in it. The actives here are a vitamin tripeptide with panthenol and a nutritive extract — no prostaglandin analogue, because in Canada a cosmetic may not contain one.',
      fr: "Une étiquette qui vaut la peine d'être lue est une étiquette qui nomme ce qu'elle contient. Ici, les actifs sont un tripeptide vitaminé associé au panthénol et un extrait nutritif — aucun analogue de prostaglandine, puisqu'au Canada un cosmétique n'a pas le droit d'en contenir.",
    },
  },
  /**
   * Sits with the week blocks. Its "8 WEEKS" headline is one week later than
   * the carton's "clinically proven from 7 weeks", so it is the conservative
   * end of a claim the brand substantiates — but the copy states the pack
   * figure, not this one, and the caption says which is which.
   */
  results: {
    src: '/images/blog/prostaglandin-free-lash-serum/double-lash-before-after-8-weeks.jpg',
    width: 1200,
    height: 997,
    alt: {
      en: 'Two before-and-after pairs of the same eyes, open and closed, photographed at the start and after eight weeks of nightly MAVALA Double-Lash, shown beside the serum bottle.',
      fr: "Deux paires de photos avant-après des mêmes yeux, ouverts et fermés, prises au départ puis après huit semaines d'application quotidienne du MAVALA Double-Lash, à côté du flacon de sérum.",
    },
    caption: {
      en: 'MAVALA states efficacy as clinically proven from seven weeks of daily use; the graphic photographs eight. Either way the number is set by the lash cycle rather than by the formula — see below.',
      fr: "MAVALA annonce une efficacité cliniquement prouvée dès sept semaines d'utilisation quotidienne ; l'infographie en photographie huit. Dans les deux cas, le chiffre est fixé par le cycle du cil, pas par la formule — voir plus bas.",
    },
  },
};

/**
 * The cover is NOT listed above. It is `LASH_META.image`, rendered once in the
 * hero — repeating it in-article would show the same photograph twice.
 */

/** Product handles referenced. All verified against all-products.json. */
export const LASH_PRODUCT_HANDLES = [
  'double-lash',
  'double-brow',
  'eye-make-up-remover-lotion',
  'remover-gel',
  'creamy-mascara',
];

export const LASH_SEO = {
  en: {
    title: 'Can a Lash Serum Change Your Eye Colour? | MAVALA Canada',
    description:
      'Some can — the ones containing prostaglandin analogues. What that ingredient class does, how to read a lash serum label, and the 8-week routine without it.',
    h1: 'Can a Lash Serum Change Your Eye Colour? The Ingredient to Check',
    ogType: 'article',
  },
  // FR title and description kept inside the SERP truncation window
  // (~70 / ~155 chars). French runs 15-20% longer for the same meaning and has
  // overflowed on the first pass of all three previous guides.
  fr: {
    title: 'Un sérum à cils peut-il changer la couleur des yeux ? | MAVALA',
    description:
      "Certains oui : ceux qui contiennent des analogues de prostaglandines. Ce que fait cette classe d'ingrédients, et comment lire une étiquette.",
    h1: 'Un sérum à cils peut-il changer la couleur des yeux ?',
    ogType: 'article',
  },
};

/**
 * The direct answer. AEO rule: a 2-4 sentence answer to the title question
 * before any preamble. This is the block AI Overviews and assistants quote, and
 * on this page it is also the block that has to be scrupulously accurate.
 */
export const LASH_ANSWER = {
  en: 'Some lash serums can. The ones that do contain prostaglandin analogues — an ingredient class borrowed from glaucoma medicine, where the lash growth was originally a side effect. The American Academy of Ophthalmology is direct about the trade-off: eye redness and darkened eyelid skin go away when you stop, but darkening of the iris "cannot be reversed". A serum without that ingredient class has no mechanism to change eye colour at all, and in Canada it should not have one anyway: Health Canada lists prostaglandins and their analogues as prohibited in cosmetics. Below is how to read a label, what to expect, and the eight-week routine.',
  fr: "Certains, oui. Ceux qui contiennent des analogues de prostaglandines — une classe d'ingrédients empruntée aux traitements du glaucome, où la pousse des cils était au départ un effet secondaire. L'American Academy of Ophthalmology est claire sur le compromis : la rougeur oculaire et l'assombrissement de la paupière disparaissent à l'arrêt, mais le brunissement de l'iris, lui, « ne peut pas être inversé ». Un sérum sans cette classe d'ingrédients n'a tout simplement aucun mécanisme pour changer la couleur des yeux — et au Canada il ne devrait pas en avoir : Santé Canada inscrit les prostaglandines et leurs analogues parmi les ingrédients interdits dans les cosmétiques. Voici comment lire une étiquette, à quoi s'attendre, et la routine de huit semaines.",
};

/** Section 1 — what the ingredient class is and how it ended up in cosmetics. */
export const LASH_WHY = {
  en: {
    heading: 'What is actually in most lash serums',
    paragraphs: [
      'The modern lash serum exists because of an accident. Prostaglandin analogues were developed to lower pressure inside the eye in glaucoma, and patients using the drops kept reporting the same unexpected thing: their eyelashes were getting longer, thicker and darker. One of those molecules, bimatoprost, was subsequently studied and approved for lashes on its own account, and it remains — according to the American Academy of Ophthalmology — the only eyelash growth product with FDA approval.',
      'What happened next is the part worth understanding. The effect was real, the molecule was known, and a cosmetic version was an obvious commercial opportunity. So closely related analogues began appearing in serums sold on beauty shelves rather than by prescription. The AAO names isopropyl cloprostenate as the one most often found in over-the-counter products, and is blunt about what that means: it is not FDA approved, and "because these over-the-counter serums have not been FDA tested, their safety and effects are not known."',
      'This is why label-reading matters more here than in almost any other beauty category. Two serums on the same shelf, at similar prices, in similar packaging, can work by completely different mechanisms — one by conditioning the lash you have, the other by pharmacologically extending the growth phase of the follicle. Nothing on the front of the bottle reliably tells you which.',
      'Canada draws the line in a specific place, and it is worth knowing where. Health Canada’s Cosmetic Ingredient Hotlist lists "prostaglandins, their salts, derivatives and analogs" as prohibited in cosmetics — added in April 2014, on the stated grounds that they appear on the Prescription Drug List and have solely therapeutic functions. A lash serum legally sold as a cosmetic in Canada should therefore not contain one at all. The catch is that plenty of people buy serums from cross-border marketplaces, where that line does not apply, which is exactly the situation in which reading the ingredient list is not optional.',
    ],
  },
  fr: {
    heading: 'Ce que contiennent réellement la plupart des sérums à cils',
    paragraphs: [
      "Le sérum à cils moderne existe à cause d'un accident. Les analogues de prostaglandines ont été mis au point pour abaisser la pression intraoculaire dans le glaucome, et les patients qui utilisaient les gouttes rapportaient tous la même chose, inattendue : leurs cils devenaient plus longs, plus fournis et plus foncés. L'une de ces molécules, le bimatoprost, a ensuite été étudiée et approuvée pour les cils à part entière, et elle reste — selon l'American Academy of Ophthalmology — le seul produit de pousse des cils approuvé par la FDA.",
      "C'est la suite qui mérite d'être comprise. L'effet était réel, la molécule connue, et une version cosmétique s'imposait commercialement. Des analogues très proches ont donc commencé à apparaître dans des sérums vendus en rayon beauté plutôt que sur ordonnance. L'AAO nomme l'isopropyl cloprostenate comme celui qu'on trouve le plus souvent dans les produits en vente libre, et dit sans détour ce que cela implique : il n'est pas approuvé par la FDA, et « comme ces sérums en vente libre n'ont pas été testés par la FDA, leur innocuité et leurs effets ne sont pas connus ».",
      "C'est pour ça que lire une étiquette compte ici plus que dans presque toute autre catégorie beauté. Deux sérums posés sur la même étagère, à des prix voisins, dans des flacons semblables, peuvent fonctionner par des mécanismes totalement différents : l'un en soignant le cil que vous avez, l'autre en prolongeant pharmacologiquement la phase de croissance du follicule. Rien sur le devant du flacon ne vous dit lequel de façon fiable.",
      "Le Canada trace la ligne à un endroit précis, et il vaut la peine de savoir où. La Liste critique des ingrédients cosmétiques de Santé Canada inscrit « les prostaglandines, leurs sels, dérivés et analogues » parmi les ingrédients interdits dans les cosmétiques — ajoutés en avril 2014, au motif qu'ils figurent sur la Liste des drogues sur ordonnance et n'ont que des fonctions thérapeutiques. Un sérum à cils vendu légalement comme cosmétique au Canada ne devrait donc pas en contenir du tout. Le hic, c'est que beaucoup de gens achètent leur sérum sur des places de marché étrangères, où cette règle ne s'applique pas — et c'est précisément là que lire la liste d'ingrédients n'est plus facultatif.",
    ],
  },
};

/**
 * Section 2 — what is actually reported, separated into reversible and not.
 * Attributed, never rounded up. The permanence of iris change is the single
 * most-searched fact in this category and it is quoted, not paraphrased.
 */
export const LASH_EVIDENCE = {
  en: {
    heading: 'What is reported — and what does not go away',
    intro:
      'These effects are associated with the prostaglandin-analogue class, not with every serum and not with every user. The distinction that matters to anyone deciding is not how common they are, but which ones reverse when you stop.',
    reversibleHeading: 'Reverses when you stop',
    reversible: [
      'Redness and irritation of the eye. The AAO describes eye redness and irritation as effects that "disappear after discontinuing the drug".',
      'Darkening of the eyelid skin. Also listed as resolving after stopping — the pigment change is in the skin of the lid rather than in the eye itself.',
    ],
    permanentHeading: 'Does not reverse',
    permanent: [
      'Darkening of the iris. This is the one that makes the category worth thinking about at all. In the AAO’s words: "Darkening of the iris (the colored portion of the eye) has also been reported, and this side effect cannot be reversed." It is more often described in lighter and mixed-colour irises, and it is a change to the eye, not to make-up.',
    ],
    afterParagraphs: [
      'There is a second, less-discussed effect that has been reported with prolonged use of this class around the eye: a loss of fat volume in the tissue surrounding the eye, which can leave the upper lid looking hollowed or the eye more deep-set. It is the subject of ophthalmology literature rather than of marketing copy, and it is one of the reasons the class is treated as a medicine rather than a cosmetic.',
      'None of this makes prostaglandin analogues indefensible. Bimatoprost is an approved drug, it works, and for someone who wants that result and understands the trade-off it is a legitimate choice made with a prescriber. The problem the AAO points at is narrower and sharper: the same class turning up in untested cosmetic products, where nobody has quantified the dose, the exposure or the risk, and where the buyer is not told they are making that trade at all.',
      'The practical conclusion is unglamorous. If a serum contains no prostaglandin analogue, there is no mechanism by which it could change your iris — not a smaller risk, no mechanism. That is a claim about chemistry rather than about a brand, and it is checkable on any label in about thirty seconds.',
    ],
  },
  fr: {
    heading: "Ce qui est rapporté — et ce qui ne s'en va pas",
    intro:
      "Ces effets sont associés à la classe des analogues de prostaglandines, pas à tous les sérums ni à tous les utilisateurs. Pour qui doit choisir, la distinction utile n'est pas leur fréquence, mais lesquels s'inversent à l'arrêt.",
    reversibleHeading: "S'inverse à l'arrêt",
    reversible: [
      "La rougeur et l'irritation de l'œil. L'AAO décrit la rougeur et l'irritation comme des effets qui « disparaissent à l'arrêt du médicament ».",
      "L'assombrissement de la peau de la paupière. Également décrit comme régressant après l'arrêt — le changement de pigment touche la peau de la paupière, pas l'œil lui-même.",
    ],
    permanentHeading: "Ne s'inverse pas",
    permanent: [
      "Le brunissement de l'iris. C'est ce qui rend la question digne d'être posée. Dans les mots de l'AAO : « Un brunissement de l'iris (la partie colorée de l'œil) a également été rapporté, et cet effet secondaire ne peut pas être inversé. » Il est plus souvent décrit sur les iris clairs ou mixtes, et il s'agit d'un changement de l'œil, pas du maquillage.",
    ],
    afterParagraphs: [
      "Un second effet, moins discuté, a été rapporté avec un usage prolongé de cette classe autour de l'œil : une perte de volume graisseux dans les tissus périoculaires, qui peut creuser la paupière supérieure ou enfoncer le regard. Il relève de la littérature ophtalmologique plus que des argumentaires marketing, et c'est une des raisons pour lesquelles cette classe est traitée comme un médicament et non comme un cosmétique.",
      "Rien de tout cela ne rend les analogues de prostaglandines indéfendables. Le bimatoprost est un médicament approuvé, il fonctionne, et pour qui veut ce résultat et comprend le compromis, c'est un choix légitime fait avec un prescripteur. Le problème que pointe l'AAO est plus étroit et plus net : cette même classe qui réapparaît dans des produits cosmétiques non testés, où personne n'a quantifié la dose, l'exposition ni le risque, et où l'acheteur n'est même pas informé qu'il fait ce compromis.",
      "La conclusion pratique n'a rien de spectaculaire. Si un sérum ne contient aucun analogue de prostaglandine, il n'existe aucun mécanisme par lequel il pourrait modifier votre iris — pas un risque plus faible : aucun mécanisme. C'est une affirmation de chimie et non de marque, et elle se vérifie sur n'importe quelle étiquette en une trentaine de secondes.",
    ],
  },
};

/**
 * Section 3 — the practical one, and the most linkable thing on the page.
 * INCI names only. No brands.
 */
export const LASH_LABEL = {
  en: {
    heading: 'How to read a lash serum label in thirty seconds',
    intro:
      'Ingredient lists are legally required and are usually on the carton rather than the bottle. You are looking for one family of names, and they are not disguised — they are simply long enough that most people skip them.',
    items: [
      {
        title: 'Look for anything ending in -prost',
        text: 'Bimatoprost, latanoprost, travoprost, tafluprost. These are the prostaglandin analogues used in ophthalmology. Their presence in something sold as a cosmetic is the thing to notice, because in Canada that class is prohibited in cosmetics outright.',
      },
      {
        title: 'And anything containing "cloprosten"',
        text: 'Isopropyl cloprostenate is the one the American Academy of Ophthalmology names as the analogue most often found in over-the-counter serums. You may also see cloprostenol isopropyl ester, or the long-form dechlorodihydroxydifluoro ethylcloprostenolamide, which is the same family written at maximum length.',
      },
      {
        title: 'Do not rely on the front of the pack',
        text: '"Hormone-free", "clean", "natural" and "clinically tested" are not regulated in a way that answers this question, and a serum can be all four and still contain an analogue. The INCI list is the only place the answer is guaranteed to be. If a product does not publish one, that is itself an answer.',
      },
      {
        title: 'What a conditioning serum looks like instead',
        text: 'Peptides, panthenol, hyaluronic acid, proteins, biotin, plant extracts. These work on the lash and the surrounding skin rather than on the follicle’s growth phase, which is why they are slower and why they are sold as cosmetics. MAVALA Double-Lash sits here: a vitamin tripeptide with panthenol, plus a nutritive extract rich in proteins, hyaluronic acid and collagen, at 96% ingredients of natural origin.',
      },
      {
        title: 'Check where you are buying, not just what',
        text: 'Health Canada’s prohibition applies to cosmetics sold in Canada. A serum ordered from an overseas marketplace has not necessarily been assessed against that list, and imported listings frequently carry ingredient information that does not match the product in the box. Buying from a Canadian retailer is not a guarantee of anything by itself, but it does mean somebody is accountable for the label.',
      },
    ],
  },
  fr: {
    heading: 'Lire une étiquette de sérum à cils en trente secondes',
    intro:
      "La liste d'ingrédients est obligatoire et se trouve généralement sur l'étui plutôt que sur le flacon. Vous cherchez une seule famille de noms, et ils ne sont pas déguisés — ils sont simplement assez longs pour qu'on les saute.",
    items: [
      {
        title: 'Cherchez tout ce qui se termine par -prost',
        text: "Bimatoprost, latanoprost, travoprost, tafluprost. Ce sont les analogues de prostaglandines utilisés en ophtalmologie. Leur présence dans un produit vendu comme cosmétique est ce qu'il faut remarquer, car au Canada cette classe est purement et simplement interdite dans les cosmétiques.",
      },
      {
        title: 'Et tout ce qui contient « cloprosten »',
        text: "L'isopropyl cloprostenate est celui que l'American Academy of Ophthalmology désigne comme l'analogue le plus souvent présent dans les sérums en vente libre. Vous pourrez aussi croiser le cloprostenol isopropyl ester, ou la forme longue dechlorodihydroxydifluoro ethylcloprostenolamide — la même famille, écrite au maximum.",
      },
      {
        title: 'Ne vous fiez pas au devant du paquet',
        text: "« Sans hormones », « clean », « naturel » et « cliniquement testé » ne sont pas encadrés d'une façon qui réponde à cette question : un sérum peut être les quatre et contenir quand même un analogue. La liste INCI est le seul endroit où la réponse est garantie. Si un produit n'en publie aucune, c'est déjà une réponse.",
      },
      {
        title: "À quoi ressemble un sérum de soin, à l'inverse",
        text: "Peptides, panthénol, acide hyaluronique, protéines, biotine, extraits végétaux. Ils agissent sur le cil et la peau autour plutôt que sur la phase de croissance du follicule — d'où leur lenteur, et d'où leur statut de cosmétique. Le MAVALA Double-Lash se situe ici : un tripeptide vitaminé associé au panthénol, plus un extrait nutritif riche en protéines, acide hyaluronique et collagène, avec 96 % d'ingrédients d'origine naturelle.",
      },
      {
        title: "Vérifiez où vous achetez, pas seulement quoi",
        text: "L'interdiction de Santé Canada vise les cosmétiques vendus au Canada. Un sérum commandé sur une place de marché étrangère n'a pas nécessairement été évalué au regard de cette liste, et les fiches importées affichent souvent des informations d'ingrédients qui ne correspondent pas au produit dans la boîte. Acheter chez un détaillant canadien ne garantit rien en soi, mais ça veut dire que quelqu'un répond de l'étiquette.",
      },
    ],
  },
};

/**
 * Section 4 — the routine. This array is the HowTo JSON-LD payload as well as
 * the visible list, so the schema cannot drift from the page.
 */
export const LASH_STEPS = {
  en: [
    {
      name: 'Take every trace of make-up off first',
      text: 'A conditioning serum has to reach the lash and the lash line, and mascara is specifically engineered to stay put. Use a dedicated eye make-up remover rather than a face cleanser, and a bi-phase or gel remover if you wear waterproof — the alternative is rubbing, and rubbing pulls lashes out faster than any serum replaces them.',
    },
    {
      name: 'Wait until the lid is properly dry',
      text: 'Applying onto skin that is still damp with remover dilutes the serum and spreads it where it is not wanted. Thirty seconds is usually enough. If you use an eye cream, put the serum on first and the cream afterwards.',
    },
    {
      name: 'Apply once a day, in the evening',
      text: 'MAVALA’s instruction for Double-Lash is once daily, preferably at night, on clean make-up-free lashes. Evening is not superstition: the lashes are bare for eight hours, nothing is being applied over the top, and you are not rubbing your eyes.',
    },
    {
      name: 'Brush it through as you would a clear mascara',
      text: 'Double-Lash uses a mascara-style brush, so the motion is familiar: from the base of the lashes outwards, upper lid only, both eyes. The base matters more than the tips — that is where the lash meets the skin and where a conditioning formula has something to work on. It can be brushed through the brows too.',
    },
    {
      name: 'Use a sensible amount, not a generous one',
      text: 'One pass per eye. More product does not accelerate anything, and excess migrating into the eye is the most common cause of the irritation people then blame on the formula. If any gets in, rinse with water rather than pressing at it.',
    },
    {
      name: 'Keep wearing make-up if you want to — over the top, not under',
      text: 'The serum goes on bare lashes at night; mascara goes on in the morning. There is no need to give up eye make-up for two months, which matters, because the routines people abandon are the ones that ask them to look worse in the meantime. A lash-care mascara with silk proteins is a reasonable thing to be wearing during a treatment period.',
    },
    {
      name: 'Give it seven to eight weeks before you judge it',
      text: 'MAVALA states first results from 30 days of daily use and clinically proven efficacy from seven weeks. That is not a hedge — it is the lash growth cycle, explained in the next section. Judging at three weeks is judging before the lashes that were treated from day one have finished growing.',
    },
    {
      name: 'Then keep going, or stop and watch',
      text: 'A conditioning serum does not permanently change the follicle, so lashes gradually return to their own baseline once you stop. That is the honest counterpart to it having no drug-like mechanism. Most people either continue at a reduced frequency or run it as a course a couple of times a year, typically after a period of extensions or heavy waterproof mascara.',
    },
  ],
  fr: [
    {
      name: 'Retirer toute trace de maquillage',
      text: "Un sérum de soin doit atteindre le cil et la ligne des cils, et le mascara est précisément conçu pour tenir. Utilisez un démaquillant pour les yeux plutôt qu'un nettoyant visage, et un biphasé ou un gel si vous portez du waterproof — sinon on frotte, et frotter arrache les cils plus vite qu'un sérum ne les remplace.",
    },
    {
      name: 'Attendre que la paupière soit bien sèche',
      text: "Appliquer sur une peau encore humide de démaquillant dilue le sérum et l'étale là où on ne le veut pas. Trente secondes suffisent en général. Si vous utilisez une crème contour des yeux, mettez le sérum d'abord et la crème ensuite.",
    },
    {
      name: 'Appliquer une fois par jour, le soir',
      text: "La consigne de MAVALA pour le Double-Lash est d'une application par jour, de préférence le soir, sur des cils démaquillés. Le soir n'a rien d'une superstition : les cils restent nus huit heures, rien n'est appliqué par-dessus, et vous ne vous frottez pas les yeux.",
    },
    {
      name: 'Peigner comme un mascara incolore',
      text: "Le Double-Lash a une brosse de type mascara : le geste est donc familier — de la base des cils vers l'extérieur, paupière supérieure uniquement, les deux yeux. La base compte plus que les pointes : c'est là que le cil rencontre la peau, et là qu'une formule de soin a quelque chose à faire. On peut aussi le passer sur les sourcils.",
    },
    {
      name: 'Une quantité raisonnable, pas généreuse',
      text: "Un passage par œil. Plus de produit n'accélère rien, et l'excédent qui migre dans l'œil est la première cause de l'irritation qu'on reproche ensuite à la formule. S'il en entre, rincez à l'eau plutôt que d'appuyer dessus.",
    },
    {
      name: 'Continuer à se maquiller si on veut — par-dessus, pas en dessous',
      text: "Le sérum va sur des cils nus le soir ; le mascara se met le matin. Inutile de renoncer au maquillage des yeux pendant deux mois — ça compte, parce que les routines qu'on abandonne sont celles qui exigent d'avoir l'air moins bien entre-temps. Un mascara-soin aux protéines de soie est un choix raisonnable pendant une cure.",
    },
    {
      name: 'Attendre sept à huit semaines avant de juger',
      text: "MAVALA annonce des premiers résultats après 30 jours d'utilisation quotidienne et une efficacité cliniquement prouvée dès sept semaines. Ce n'est pas une précaution de langage : c'est le cycle de pousse du cil, expliqué à la section suivante. Juger à trois semaines, c'est juger avant que les cils traités dès le premier jour aient fini de pousser.",
    },
    {
      name: 'Puis continuer, ou arrêter et observer',
      text: "Un sérum de soin ne modifie pas durablement le follicule : les cils reviennent donc progressivement à leur base une fois qu'on arrête. C'est la contrepartie honnête de l'absence de mécanisme médicamenteux. La plupart des gens continuent à fréquence réduite ou font une cure une ou deux fois par an, en général après une période d'extensions ou de mascara waterproof.",
    },
  ],
};

/**
 * Section 5 — why the timeline is what it is. The growth-cycle explanation is
 * the differentiated part: it turns "be patient" into a mechanism, and it is
 * what makes the seven-week figure credible rather than a marketing hedge.
 */
export const LASH_BLOCKS = {
  en: [
    {
      label: 'Weeks 1–2',
      title: 'Conditioning, not growth',
      text: 'What changes early is the lash you already have: better hydrated, a little more flexible, less inclined to snap when you curl or remove mascara. That is worth having — a lash you do not break is a lash you keep — but it is not new growth, and reading it as new growth is how people end up disappointed later when the effect appears to stall.',
    },
    {
      label: 'Weeks 3–4',
      title: 'The part where nothing seems to happen',
      text: 'Here is the mechanism nobody explains. An eyelash spends only about four to ten weeks in its active growing phase, and at any given moment your lash line is a mix — some growing, some resting, some about to fall. A serum can only influence a lash that is currently growing, so in the first month it is working on a minority of your lashes. MAVALA states first results from 30 days, and this is why that is the earliest honest number rather than a conservative one.',
    },
    {
      label: 'Weeks 5–7',
      title: 'Enough of the lash line has turned over to see it',
      text: 'By now the lashes that entered their growth phase around the time you started have finished growing, and enough of them have done so at once to read as a difference rather than as imagination. MAVALA gives this as the point of clinically proven efficacy: from seven weeks of daily use. If you are going to form a view, form it here.',
    },
    {
      label: 'Week 8 and beyond',
      title: 'The full cycle, and what maintenance looks like',
      text: 'A whole eyelash lives somewhere between about four and eleven months from appearing to falling out, so even at eight weeks you have not yet seen a complete turnover of the lash line — the effect continues to accumulate for a good while after the point at which you first notice it. Beyond that it is maintenance: the same application at a reduced frequency, or a repeated course, since a conditioning serum works for as long as you use it and not afterwards.',
    },
  ],
  fr: [
    {
      label: 'Semaines 1 et 2',
      title: 'Du soin, pas de la pousse',
      text: "Ce qui change tôt, c'est le cil que vous avez déjà : mieux hydraté, un peu plus souple, moins enclin à casser au recourbe-cils ou au démaquillage. C'est bon à prendre — un cil qu'on ne casse pas est un cil qu'on garde — mais ce n'est pas de la repousse, et le lire comme tel, c'est se préparer une déception quand l'effet semblera plafonner.",
    },
    {
      label: 'Semaines 3 et 4',
      title: 'Le moment où rien ne semble se passer',
      text: "Voici le mécanisme que personne n'explique. Un cil ne passe qu'environ quatre à dix semaines dans sa phase de croissance active, et à tout instant votre ligne de cils est un mélange : certains poussent, d'autres se reposent, d'autres vont tomber. Un sérum ne peut agir que sur un cil en train de pousser : le premier mois, il travaille donc sur une minorité de vos cils. MAVALA annonce des premiers résultats à 30 jours — voilà pourquoi c'est le chiffre honnête le plus précoce, et non une prudence excessive.",
    },
    {
      label: 'Semaines 5 à 7',
      title: 'Assez de la ligne de cils a tourné pour que ça se voie',
      text: "À ce stade, les cils entrés en phase de croissance au moment où vous avez commencé ont fini de pousser — et ils sont assez nombreux à l'avoir fait en même temps pour que ça se lise comme une différence et non comme une impression. C'est le point que MAVALA donne comme celui de l'efficacité cliniquement prouvée : dès sept semaines d'utilisation quotidienne. Si vous devez vous faire un avis, faites-le ici.",
    },
    {
      label: 'Semaine 8 et après',
      title: 'Le cycle complet, et à quoi ressemble l’entretien',
      text: "Un cil entier vit entre environ quatre et onze mois, de son apparition à sa chute : même à huit semaines, vous n'avez donc pas encore vu un renouvellement complet de la ligne de cils — l'effet continue de s'accumuler un bon moment après le point où vous le remarquez. Ensuite, c'est de l'entretien : la même application à fréquence réduite, ou une cure répétée, puisqu'un sérum de soin agit tant qu'on l'utilise et pas au-delà.",
    },
  ],
};

/**
 * Section 6 — routing. Descriptive anchors only, never "shop now".
 * Handles verified against all-products.json.
 */
export const LASH_CHOOSE = {
  en: {
    heading: 'What to use',
    intro:
      'A lash routine is four things, and only one of them is the serum. Two of the others are about not losing the lashes you already have, which is the half most people skip.',
    items: [
      {
        handle: 'double-lash',
        symptom: 'THE SERUM · Lashes that are short, sparse or brittle',
        anchor: 'a prostaglandin-free lash serum',
        text: 'Brushed onto make-up-free lashes once a day, preferably at night. The actives are a vitamin tripeptide with panthenol and a nutritive extract rich in proteins, hyaluronic acid and collagen, at 96% ingredients of natural origin; free from mineral oil, phthalates, SLS, parabens and fragrance, and ophthalmologically tested. First results from 30 days, clinically proven efficacy from seven weeks. It contains no prostaglandin analogue, which is the whole point of everything above.',
      },
      {
        handle: 'double-brow',
        symptom: 'THE SERUM · Brows thinned by years of plucking or waxing',
        anchor: 'a brow serum without hormones',
        text: 'The same logic applied to eyebrows, which have their own growth cycle and their own reason for thinning. 93% ingredients of natural origin, with turmeric-derived plant exosomes, resurrection plant extract and mastic tree resin; ophthalmologically and dermatologically tested. Morning and evening on clean brows. Also prostaglandin-free, for the same reason.',
      },
      {
        handle: 'eye-make-up-remover-lotion',
        symptom: 'THE LOSSES · Rubbing mascara off at the end of the day',
        anchor: 'a gentle eye make-up remover',
        text: 'The least interesting product here and quite possibly the one that changes the most. Mascara that will not come off gets rubbed off, and mechanical pulling removes lashes faster than any serum grows them. It also matters for the routine itself: a serum cannot reach a lash still coated in yesterday’s mascara.',
      },
      {
        handle: 'remover-gel',
        symptom: 'THE LOSSES · Waterproof mascara, specifically',
        anchor: 'a remover made for waterproof',
        text: 'Waterproof formulas are designed to resist water, so removing them with a water-based lotion means friction, and friction is the problem. A dedicated waterproof remover is the difference between dissolving the mascara and dragging at the lash. If you wear waterproof daily, this is not an accessory.',
      },
      {
        handle: 'creamy-mascara',
        symptom: 'MEANWHILE · What to wear during the eight weeks',
        anchor: 'a mascara enriched with silk proteins',
        text: 'You do not have to stop wearing eye make-up while you treat your lashes, and being told to is one of the reasons people abandon a routine in week two. The serum goes on bare lashes at night; mascara goes on over the top in the morning. Choosing one formulated as lash care rather than purely as colour is the small optimisation available here.',
      },
    ],
  },
  fr: {
    heading: 'Quoi utiliser',
    intro:
      "Une routine cils, c'est quatre choses, et une seule est le sérum. Deux des autres consistent à ne pas perdre les cils qu'on a déjà — la moitié que presque tout le monde saute.",
    items: [
      {
        handle: 'double-lash',
        symptom: 'LE SÉRUM · Des cils courts, clairsemés ou cassants',
        anchor: 'un sérum à cils sans prostaglandine',
        text: "À appliquer à la brosse sur des cils démaquillés une fois par jour, de préférence le soir. Les actifs sont un tripeptide vitaminé associé au panthénol et un extrait nutritif riche en protéines, acide hyaluronique et collagène, avec 96 % d'ingrédients d'origine naturelle ; sans huile minérale, phtalates, SLS, paraben ni parfum, et testé sous contrôle ophtalmologique. Premiers résultats à 30 jours, efficacité cliniquement prouvée dès sept semaines. Il ne contient aucun analogue de prostaglandine — tout l'objet de ce qui précède.",
      },
      {
        handle: 'double-brow',
        symptom: "LE SÉRUM · Des sourcils clairsemés par l'épilation répétée",
        anchor: 'un sérum sourcils sans hormones',
        text: "La même logique appliquée aux sourcils, qui ont leur propre cycle de pousse et leurs propres causes d'affinement. 93 % d'ingrédients d'origine naturelle, avec des exosomes végétaux issus de cellules souches de curcuma, un extrait de plante de résurrection et de la résine de lentisque ; testé sous contrôle ophtalmologique et dermatologique. Matin et soir sur des sourcils propres. Sans prostaglandine également, pour la même raison.",
      },
      {
        handle: 'eye-make-up-remover-lotion',
        symptom: 'LES PERTES · Frotter pour enlever le mascara le soir',
        anchor: 'un démaquillant doux pour les yeux',
        text: "Le produit le moins intéressant de cette liste, et probablement celui qui change le plus. Un mascara qui ne part pas, on le frotte — et l'arrachage mécanique retire des cils plus vite qu'un sérum n'en fait pousser. Ça compte aussi pour la routine elle-même : un sérum n'atteint pas un cil encore enrobé du mascara de la veille.",
      },
      {
        handle: 'remover-gel',
        symptom: 'LES PERTES · Le mascara waterproof, précisément',
        anchor: 'un démaquillant conçu pour le waterproof',
        text: "Une formule waterproof est faite pour résister à l'eau : la retirer avec une lotion aqueuse, c'est frotter — et c'est le frottement le problème. Un démaquillant waterproof dédié fait la différence entre dissoudre le mascara et tirer sur le cil. Si vous portez du waterproof tous les jours, ce n'est pas un accessoire.",
      },
      {
        handle: 'creamy-mascara',
        symptom: 'ENTRE-TEMPS · Ce qu’on porte pendant les huit semaines',
        anchor: 'un mascara enrichi en protéines de soie',
        text: "Rien ne vous oblige à renoncer au maquillage des yeux pendant la cure, et se l'entendre dire est une des raisons pour lesquelles on abandonne dès la deuxième semaine. Le sérum va sur des cils nus le soir ; le mascara par-dessus le matin. En choisir un formulé comme un soin des cils plutôt que comme une simple couleur est la petite optimisation disponible ici.",
      },
    ],
  },
};

/**
 * Section 7 — extensions. Held to exactly what the July pass established and no
 * further: oil-free formula, oil is what degrades cyanoacrylate. No claim about
 * how long a set lasts, and no claim MAVALA has not made.
 */
export const LASH_EXTENSIONS = {
  en: {
    heading: 'If you wear, or have worn, lash extensions',
    paragraphs: [
      'Two different questions get asked here and they have different answers, so it is worth separating them.',
      'The first is whether a serum will loosen a set you are currently wearing. What degrades cyanoacrylate — the adhesive used for extensions — is oil, which is why lash technicians tell clients to avoid oil-based cleansers and oily eye creams. MAVALA Double-Lash is water-based and contains no mineral or plant oils, so it does not present that particular problem. Beyond that, how long any set lasts depends on the adhesive, the technician and your own lash cycle far more than on what you brush through in the evening.',
      'The second question is the one worth more. Extension wear is hard on natural lashes, partly from the weight and partly from the removal, and people frequently arrive at a lash serum precisely because a set has just come off and what is underneath is thinner than they remembered. That is a good moment for a conditioning serum and a bad moment for another set — the natural lash needs a full cycle to come back, and a cycle is months, not weeks.',
      'If you are between sets, the useful move is to treat the gap as the treatment window rather than as a wait: nightly serum, gentle removal, and no curling of lashes that are already fragile. If you are going straight back into extensions, at least go back into them on lashes that have been conditioned rather than on the ones that were just stripped.',
    ],
  },
  fr: {
    heading: 'Si vous portez, ou avez porté, des extensions de cils',
    paragraphs: [
      "Deux questions différentes se posent ici, avec des réponses différentes — autant les séparer.",
      "La première : un sérum va-t-il décoller une pose que vous portez actuellement ? Ce qui dégrade le cyanoacrylate — la colle utilisée pour les extensions — c'est l'huile, d'où la consigne des techniciennes d'éviter les démaquillants et les crèmes contour riches en corps gras. Le MAVALA Double-Lash est à base d'eau et ne contient ni huile minérale ni huile végétale : il ne pose donc pas ce problème précis. Au-delà, la tenue d'une pose dépend bien plus de la colle, de la technicienne et de votre propre cycle de cils que de ce que vous passez à la brosse le soir.",
      "La seconde question est la plus utile. Les extensions sont éprouvantes pour les cils naturels, à cause du poids et du retrait, et beaucoup de gens arrivent à un sérum justement parce qu'une pose vient d'être retirée et que ce qu'il y a en dessous est plus clairsemé que dans leur souvenir. C'est un bon moment pour un sérum de soin et un mauvais moment pour une nouvelle pose : le cil naturel a besoin d'un cycle complet pour revenir, et un cycle se compte en mois, pas en semaines.",
      "Entre deux poses, le bon réflexe est de traiter l'intervalle comme une fenêtre de soin plutôt que comme une attente : sérum chaque soir, démaquillage doux, et pas de recourbe-cils sur des cils déjà fragiles. Et si vous repartez directement sur des extensions, faites-le au moins sur des cils qui ont été soignés plutôt que sur ceux qu'on vient de dégarnir.",
    ],
  },
};

/**
 * Section 8 — FAQ. Feeds the visible accordion and FAQPage JSON-LD.
 *
 * Nine of these are written directly against real Search Console queries on
 * /products/double-lash — "i have sensitive eyes", "is this original?", "why is
 * there 2", "which is best", "ingredient", "is this brand good". Those arrived
 * as conversational queries at positions 1-8, which means an assistant asked
 * them of this page. They are answered here rather than on the PDP because they
 * are category questions; the PDP owns the product-specific ones.
 */
export const LASH_FAQS = [
  {
    question: 'Can a lash serum really change your eye colour?',
    answer:
      'A serum containing prostaglandin analogues can. That ingredient class comes from glaucoma medicine, and the American Academy of Ophthalmology states that darkening of the iris has been reported and "this side effect cannot be reversed" — unlike eye redness and darkened eyelid skin, which resolve after stopping. A serum with no prostaglandin analogue in it has no mechanism to do this at all. In Canada the question is partly settled by regulation: Health Canada lists prostaglandins and their analogues as prohibited in cosmetics, so a lash serum legally sold here as a cosmetic should not contain one.',
    question_fr: 'Un sérum à cils peut-il vraiment changer la couleur des yeux ?',
    answer_fr:
      "Un sérum contenant des analogues de prostaglandines, oui. Cette classe d'ingrédients vient des traitements du glaucome, et l'American Academy of Ophthalmology indique qu'un brunissement de l'iris a été rapporté et que « cet effet secondaire ne peut pas être inversé » — contrairement à la rougeur oculaire et à l'assombrissement de la paupière, qui régressent à l'arrêt. Un sérum sans analogue de prostaglandine n'a aucun mécanisme pour produire cet effet. Au Canada, la question est en partie réglée par la réglementation : Santé Canada inscrit les prostaglandines et leurs analogues parmi les ingrédients interdits dans les cosmétiques, de sorte qu'un sérum vendu ici comme cosmétique ne devrait pas en contenir.",
  },
  {
    question: 'How do I tell whether my lash serum contains prostaglandins?',
    answer:
      'Read the ingredient list, which is usually printed on the carton rather than the bottle, and look for two patterns. Anything ending in -prost — bimatoprost, latanoprost, travoprost, tafluprost — and anything containing "cloprosten", most commonly isopropyl cloprostenate, which the AAO names as the analogue most often found in over-the-counter serums. Front-of-pack wording will not answer this: a serum can say hormone-free, clean and clinically tested and still contain an analogue. If a product publishes no ingredient list at all, treat that as the answer.',
    question_fr: 'Comment savoir si mon sérum à cils contient des prostaglandines ?',
    answer_fr:
      "Lisez la liste d'ingrédients — généralement imprimée sur l'étui plutôt que sur le flacon — et cherchez deux formes. Tout ce qui se termine par -prost : bimatoprost, latanoprost, travoprost, tafluprost. Et tout ce qui contient « cloprosten », le plus souvent l'isopropyl cloprostenate, que l'AAO désigne comme l'analogue le plus courant dans les sérums en vente libre. Les mentions du devant du paquet ne répondront pas : un sérum peut afficher « sans hormones », « clean » et « cliniquement testé » et contenir quand même un analogue. Si un produit ne publie aucune liste d'ingrédients, considérez que c'est la réponse.",
  },
  {
    question: 'Are prostaglandin-free lash serums actually effective?',
    answer:
      'They work differently and more slowly, and it is worth being straight about the trade-off. A prostaglandin analogue acts pharmacologically on the follicle to extend the lash’s growing phase; a conditioning serum works on the lash and the surrounding skin with peptides, panthenol, proteins and hyaluronic acid. The second is a cosmetic effect and it takes a cycle to show — MAVALA gives first results from 30 days of daily use and clinically proven efficacy from seven weeks. It also stops when you stop, because nothing has been permanently altered. What you get in exchange is no mechanism for iris change and no prescription-strength molecule near your eye.',
    question_fr: 'Les sérums sans prostaglandine sont-ils vraiment efficaces ?',
    answer_fr:
      "Ils agissent différemment et plus lentement — autant être clair sur le compromis. Un analogue de prostaglandine agit pharmacologiquement sur le follicule pour allonger la phase de croissance du cil ; un sérum de soin agit sur le cil et la peau autour, avec des peptides, du panthénol, des protéines et de l'acide hyaluronique. Le second produit un effet cosmétique et demande un cycle pour se voir : MAVALA annonce des premiers résultats à 30 jours d'utilisation quotidienne et une efficacité cliniquement prouvée dès sept semaines. Il cesse aussi quand on arrête, puisque rien n'a été modifié durablement. En échange, aucun mécanisme de changement de l'iris et aucune molécule de niveau médicamenteux près de l'œil.",
  },
  {
    question: 'How long does a lash serum take to work, and why so long?',
    answer:
      'Because of the lash growth cycle rather than the formula. An eyelash spends only about four to ten weeks in its active growing phase, and your lash line is always a mix of lashes growing, resting and about to fall — so in the first month a serum is only influencing the minority currently growing. Enough of the line has turned over by around weeks five to seven for the difference to read as real, which is why MAVALA states clinically proven efficacy from seven weeks. A whole lash lives roughly four to eleven months, so the effect keeps accumulating well past the point you first notice it.',
    question_fr: 'Combien de temps un sérum à cils met-il à agir, et pourquoi si longtemps ?',
    answer_fr:
      "À cause du cycle de pousse du cil, pas de la formule. Un cil ne passe qu'environ quatre à dix semaines en phase de croissance active, et votre ligne de cils est toujours un mélange : certains poussent, d'autres se reposent, d'autres vont tomber. Le premier mois, un sérum n'agit donc que sur la minorité en croissance. Vers les semaines cinq à sept, une part suffisante de la ligne s'est renouvelée pour que la différence se lise, d'où l'efficacité cliniquement prouvée dès sept semaines annoncée par MAVALA. Un cil entier vit environ quatre à onze mois : l'effet continue donc de s'accumuler bien après le moment où on le remarque.",
  },
  {
    question: 'I have sensitive eyes — is a lash serum a bad idea?',
    answer:
      'It depends entirely on which kind. The effects most often reported with prostaglandin analogues include redness and irritation of the eye, which is exactly the wrong starting point for someone already prone to it. A conditioning serum has a different risk profile, and the things to check are whether it is ophthalmologically tested, whether it is fragrance-free, and what else has been left out — MAVALA Double-Lash is ophthalmologically tested and free from mineral oil, phthalates, SLS, parabens and fragrance. Two practical points regardless of product: apply one pass per eye rather than a generous amount, since most irritation comes from excess migrating into the eye, and if you wear contact lenses or have an existing eye condition, ask your optometrist or ophthalmologist first.',
    question_fr: "J’ai les yeux sensibles — un sérum à cils est-il une mauvaise idée ?",
    answer_fr:
      "Tout dépend duquel. Les effets les plus souvent rapportés avec les analogues de prostaglandines incluent la rougeur et l'irritation oculaires — exactement le mauvais point de départ pour quelqu'un qui y est déjà sujet. Un sérum de soin a un autre profil, et ce qu'il faut vérifier, c'est s'il est testé sous contrôle ophtalmologique, s'il est sans parfum, et ce qui en a été retiré : le MAVALA Double-Lash est testé sous contrôle ophtalmologique et sans huile minérale, phtalates, SLS, paraben ni parfum. Deux points pratiques quel que soit le produit : un seul passage par œil plutôt qu'une quantité généreuse, la plupart des irritations venant de l'excédent qui migre dans l'œil ; et si vous portez des lentilles ou avez une affection oculaire, demandez d'abord à votre optométriste ou à votre ophtalmologiste.",
  },
  {
    question: 'Can I use a lash serum with lash extensions?',
    answer:
      'What breaks down cyanoacrylate extension adhesive is oil, which is why technicians warn against oil-based cleansers and rich eye creams. MAVALA Double-Lash is water-based and contains no mineral or plant oils, so it does not present that problem. How long a set actually lasts depends far more on the adhesive, the technician and your own lash cycle. The stronger reason to own a serum, though, is for afterwards: extension wear leaves natural lashes thinner, and the gap between sets is the useful treatment window rather than a wait.',
    question_fr: 'Peut-on utiliser un sérum à cils avec des extensions ?',
    answer_fr:
      "Ce qui dégrade la colle cyanoacrylate des extensions, c'est l'huile — d'où la mise en garde des techniciennes contre les démaquillants huileux et les crèmes contour riches. Le MAVALA Double-Lash est à base d'eau et ne contient ni huile minérale ni huile végétale : il ne pose donc pas ce problème. La tenue réelle d'une pose dépend bien davantage de la colle, de la technicienne et de votre cycle de cils. La meilleure raison d'avoir un sérum reste toutefois l'après : les extensions laissent les cils naturels plus clairsemés, et l'intervalle entre deux poses est la bonne fenêtre de soin plutôt qu'une attente.",
  },
  {
    question: 'What is the difference between a lash serum and a brow serum?',
    answer:
      'The growth cycle and the reason for the thinning, mostly. Brow hairs run on a different and generally longer cycle than lashes, and the commonest cause of sparse brows is repeated plucking and waxing damaging the follicle over years rather than anything happening now. MAVALA makes both — Double-Lash for lashes, applied once a day at night, and Double-Brow for brows, applied morning and evening with a different formula built around plant exosomes, resurrection plant extract and mastic tree resin. Both are prostaglandin-free. Double-Lash can be brushed through the brows as well, but the brow serum is the one designed for them.',
    question_fr: 'Quelle est la différence entre un sérum à cils et un sérum à sourcils ?',
    answer_fr:
      "Le cycle de pousse et la cause de l'affinement, surtout. Le poil du sourcil suit un cycle différent et généralement plus long que celui du cil, et la première cause de sourcils clairsemés reste l'épilation répétée qui abîme le follicule au fil des années, plutôt que quelque chose qui se passe maintenant. MAVALA propose les deux : le Double-Lash pour les cils, une fois par jour le soir, et le Double-Brow pour les sourcils, matin et soir, avec une autre formule bâtie autour d'exosomes végétaux, d'extrait de plante de résurrection et de résine de lentisque. Les deux sont sans prostaglandine. Le Double-Lash peut aussi se passer sur les sourcils, mais le sérum sourcils est celui qui est conçu pour eux.",
  },
  {
    question: 'Do lashes go back to normal if I stop using a serum?',
    answer:
      'With a conditioning serum, yes — gradually, over a cycle or two, as treated lashes are replaced by untreated ones. That is the honest counterpart to it working cosmetically rather than pharmacologically: nothing about the follicle has been permanently changed, so nothing permanently remains. It is not a reason to avoid one, but it is a reason to think of it as a routine rather than a course of treatment with an end date. Most people either continue at a lower frequency or repeat it as a course after periods that are hard on lashes — extensions, daily waterproof mascara, a stressful stretch.',
    question_fr: 'Les cils redeviennent-ils comme avant si j’arrête le sérum ?',
    answer_fr:
      "Avec un sérum de soin, oui — progressivement, sur un cycle ou deux, à mesure que les cils traités sont remplacés par des cils non traités. C'est la contrepartie honnête d'un effet cosmétique et non pharmacologique : rien n'a été modifié durablement dans le follicule, donc rien ne subsiste durablement. Ce n'est pas une raison de s'en passer, mais c'en est une de le concevoir comme une routine plutôt que comme un traitement avec une date de fin. La plupart des gens continuent à fréquence réduite, ou refont une cure après les périodes difficiles pour les cils : extensions, mascara waterproof quotidien, passage stressant.",
  },
];
