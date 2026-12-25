/**
 * Per-bestseller SEO overrides.
 *
 * When a product handle matches a key here, the PDP meta function uses
 * these values instead of the generic "{Product Name} | MAVALA Switzerland"
 * pattern. titleTag targets the primary keyword cluster for each product;
 * metaDescription is benefit-led and under 160 chars; h1Override replaces
 * the default Shopify product title on the page.
 *
 * Category paths follow Google's product taxonomy for Product schema.
 */

export const BESTSELLER_SEO = {
  // ─────────────────────────────────────────────────────────────────────────
  // Nail Repair — hero SKUs
  // ─────────────────────────────────────────────────────────────────────────

  // P1 keyword cluster (Amazon CA, Jun 1 – Jul 21 2026): this single SKU
  // carries the highest order volume in the account. Exact terms targeted:
  // "nail biting deterrent for kids" (114 orders), "thumb sucking prevention
  // kids" (104), "nail biting deterrent adult" (33), "bitter nail polish for
  // nail biting" (34), "thumb sucking nail polish" (20), "nail biting polish"
  // (19), "anti bite nail polish" (15), "no bite nail polish" (14),
  // "vernis anti ronge ongle" (16, FR).
  'mavala-stop': {
    // Rewritten 2026-09-04 from GSC (3 mo to 2026-09-02). The old title led on
    // "deterrent" (~64 impressions across all its variants) while the queries that
    // actually carry this page use "polish" and "bitter": nail biting polish 221,
    // most bitter nail polish 141, bitter nail polish 111, anti nail biting polish
    // 77, bitter nail polish kids 73 — over 1,000 impressions on words the title
    // did not contain. "Canada" is dropped: 3,228 of 3,404 impressions are already
    // Canadian and the ccTLD carries that signal without spending 9 characters.
    titleTag:
      'Bitter Nail Polish to Stop Nail Biting — Kids & Adults | MAVALA',
    // products.$handle.jsx truncates descriptions at 155 chars. The previous copy
    // ran 249, so everything after "Safe from…" was never rendered, and CA$24.49
    // — stale, the live price is CA$25.99 — burned 10 of those 155 characters on a
    // number Google already shows from the Offer in the Product schema.
    // This one fits under the cut, so it renders whole.
    metaDescription:
      'Bitter clear nail polish that stops nail biting and thumb sucking. No fumes, invisible in wear, safe from age 3. Swiss original — with the 33-day plan.',
    h1Override: 'MAVALA Stop',
    // "vernis amer" is the term Quebec actually types (content plan, Phase 4a);
    // it was absent from the title while being the primary FR head term.
    frTitle: 'Vernis amer anti ronge-ongles, enfants & adultes — MAVALA',
    frH1: 'MAVALA Stop',
    frDescription:
      'Vernis anti ronge ongle MAVALA Stop pour enfants et adultes : arrêtez de vous ronger les ongles et la succion du pouce grâce au goût amer. Dès 3 ans, testé dermatologiquement. Suisse depuis 1959. Livraison gratuite dès 74,99 $.',
    category: 'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    mpn: '903012',
    gtin: '7618900903012',
    size: '10ml',
    countryOfOrigin: 'CH',
    material: 'Denatonium Benzoate nail lacquer',
    schemaDescription:
      'MAVALA Stop is a bitter-tasting clear nail polish used as a nail biting deterrent for kids and adults, and for thumb sucking prevention in kids. The active ingredient is Denatonium Benzoate (Bitrex), an intensely bitter but harmless compound that makes biting nails or sucking a thumb unpleasant. Applied like a clear top coat and reapplied every two days, it is suitable from age 3, dermatologically tested, vegan, and free from formaldehyde, phthalates, parabens, SLS and fragrance. Onychophagia is the clinical term for chronic nail biting, and MAVALA Stop is used as an onychophagia treatment by adults as well as children — the clear, non-glossy finish makes it an invisible nail biting polish that is discreet in everyday wear, and it gives off no fumes. Made in Switzerland by MAVALA since 1959 and sold in over 100 countries.',
    // These are category labels buyers use in place of the brand name, not
    // raw search strings. Ungrammatical Amazon variants ("nail bitter polish
    // nail biting kids") are deliberately left out — forcing them into copy
    // reads as keyword stuffing to both Google and answer engines, and the
    // semantic coverage above already earns those queries.
    alternateNames: [
      'Nail biting deterrent for kids',
      'Nail biting deterrent for adults',
      'Anti nail biting for adults',
      'Thumb sucking prevention for kids',
      'Anti thumb sucking for kids',
      'Finger sucking prevention — kids',
      'Bitter nail polish for nail biting',
      'Anti nail biting polish',
      'No bite nail polish',
      'Invisible nail biting polish',
      'Bitter tasting polish for nails',
      'Adult nail biting solution',
      'Onychophagia treatment',
      'Vernis amer',
      'Vernis anti ronge ongle',
    ],
    additionalProperties: [
      {name: 'Age suitability', value: 'Adults, teenagers and children 3+'},
      {name: 'Finish', value: 'Clear / invisible'},
      {name: 'Dermatologically tested', value: 'Yes'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Phthalate-free', value: 'Yes'},
      {name: 'Paraben-free', value: 'Yes'},
      {name: 'SLS-free', value: 'Yes'},
      {name: 'Fragrance-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
      {name: 'Vegan', value: 'Yes'},
      {name: 'Active ingredient', value: 'Denatonium Benzoate (Bitrex)'},
      {
        name: 'Primary use case',
        value:
          'Nail biting deterrent for kids and adults — a bitter nail polish for nail biting',
      },
      {
        name: 'Secondary use case',
        value:
          'Thumb sucking prevention kids — nail polish to stop thumb sucking and finger sucking in children',
      },
      {
        name: 'Also known as',
        value:
          'Anti bite nail polish, no bite nail polish, nail biting polish, thumb sucking nail polish, nail biter stopper for kids',
      },
      {
        name: 'Suitable for adults',
        value:
          'Yes — works as a nail biting deterrent adult users rely on, not only a childrens product',
      },
      {
        name: 'Suitable for children',
        value:
          'Yes, from age 3 — anti nail biting for kids and anti thumb sucking for kids alike',
      },
      {
        name: 'Nom français',
        value: 'Vernis anti ronge ongle — pour arrêter de se ronger les ongles',
      },
      {
        name: 'Clinical term',
        value:
          'Onychophagia — the clinical name for chronic nail biting. Used as an onychophagia treatment for adults and for children aged 3 and over',
      },
      {
        name: 'Discretion',
        value:
          'Invisible nail biting polish — clear and non-glossy, so it is not obvious in everyday wear',
      },
      {name: 'Fumes', value: 'None — no fumes and no strong odour on application'},
      {name: 'Reapplication', value: 'Every two days'},
      {name: 'Trusted since', value: '1959'},
      {name: 'Countries sold', value: 'Over 100 countries worldwide'},
    ],
  },

  // P1: "mavala nail hardener" is the single highest-click branded term on
  // Amazon (433 clicks / 66 orders / 22.9% ACOS). K+ is the canonical landing
  // page for it; the original Scientifique below deliberately does NOT target
  // the same phrase, to avoid the two pages cannibalising each other.
  'mavala-scientifique-k': {
    titleTag:
      'MAVALA Nail Hardener — Scientifique K+ for Weak Nails | Canada',
    metaDescription:
      'MAVALA nail hardener — Scientifique K+ is an invisible water-based nail hardener that penetrates and strengthens weak, brittle, soft, splitting and peeling nails. Nail repair for damaged nails. Swiss-made since 1959. Free shipping over $74.99.',
    h1Override: 'MAVALA Scientifique K+',
    schemaDescription:
      'MAVALA Scientifique K+ is a Swiss nail hardener for weak, soft, brittle, splitting and peeling nails. The invisible water-based formula penetrates the nail plate rather than coating it, hardening and strengthening nails as they grow. Applied with a precision pen applicator to the free edge of the nail. Formaldehyde-free, vegan and cruelty-free, made in Switzerland by MAVALA.',
    alternateNames: [
      'MAVALA nail hardener',
      'Nail hardener extra strong and growth',
      'Nail strengthener for weak nails',
      'Nail repair for damaged nails',
      'Formaldehyde-free nail hardener',
      'Water-based nail strengthener',
      'Penetrating nail hardener',
      'Keratin nail strengthener',
      'Nail plate repair treatment',
      'Vegan nail hardener',
      'Vegan nail strengthener',
      "Durcisseur d'ongles",
    ],
    frTitle: 'MAVALA Scientifique K+ — Durcisseur d\'ongles',
    frH1: 'MAVALA Scientifique K+',
    frDescription:
      'Durcisseur d\'ongles Scientifique K+ à la kératine : renforce les ongles cassants et dédoublés. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    mpn: '933012',
    gtin: '7618900933019',
    size: '5ml',
    countryOfOrigin: 'CH',
    material: 'Water-based nail hardening formula',
    additionalProperties: [
      {name: 'Application', value: 'Applicator pen'},
      {name: 'Finish', value: 'Invisible'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Base', value: 'Water-based — a water based nail strengthener, not a lacquer'},
      {name: 'Key ingredient', value: 'Keratin — a keratin nail strengthener'},
      {name: 'Action', value: 'Penetrating nail hardener — works inside the nail plate rather than coating it'},
      {
        name: 'Primary use case',
        value:
          'Treatment for splitting, peeling nails and soft bending nails; nail plate repair',
      },
      {
        name: 'Secondary use case',
        value:
          'Rebuilding thin, damaged nails after acrylics, gels or repeated polish removal',
      },
      {name: 'Cruelty-free', value: 'Yes'},
      // Confirmed by MAVALA Canada 2026-08-26; the live PDP states "Vegan
      // formula". SEO-RESEARCH-PASS-2.md had dropped `vegan nail hardener` for
      // want of confirmation — this reinstates it. Does NOT generalise across
      // the catalogue: Double-Lash is cruelty-free but not vegan.
      {name: 'Vegan', value: 'Yes — vegan formula'},
    ],
  },

  // P1: targets "mavala scientifique" (25 clicks / 5 orders / 14.7% ACOS).
  // Intentionally does not lead with "MAVALA nail hardener" — that phrase is
  // owned by the K+ page above.
  'mavala-scientifique-1': {
    titleTag:
      'MAVALA Scientifique — The Original Nail Hardener Since 1959 | Canada',
    metaDescription:
      'MAVALA Scientifique — the original Swiss nail hardener, unchanged since 1959. Hardens soft, peeling and splitting nails at the free edge. Official Canadian store. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA Scientifique',
    schemaDescription:
      'MAVALA Scientifique is the original MAVALA nail hardening treatment, first formulated in 1959. It is applied to the free edge of soft, peeling or splitting nails, where it penetrates and hardens the nail plate. The companion formula, Scientifique K+, is the keratin-based version for the same concern. Made in Switzerland, cruelty-free.',
    alternateNames: ['MAVALA Scientifique original', 'Original nail hardener'],
    frTitle: 'MAVALA Scientifique — Durcisseur d\'ongles original',
    frH1: 'MAVALA Scientifique',
    frDescription:
      'Le durcisseur d\'ongles MAVALA original, formule iconique depuis 1959 pour des ongles plus résistants. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    additionalProperties: [
      {name: 'Finish', value: 'Invisible'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // Nailactan owns "nail repair for damaged nails" (P2, 194 clicks / 16
  // orders / 33.6% ACOS) and "nail repair" (P2, 6 orders / 26.8%).
  //
  // It deliberately does NOT target "mavala cuticle cream" — there is a
  // separate SKU literally named Cuticle Cream, and that page owns the phrase.
  // Nailactan treats the nail plate and matrix; Cuticle Cream treats the skin
  // around the nail. Keeping them apart stops the two pages competing.
  'nailactan-1': {
    titleTag:
      'Nail Repair for Damaged Nails — MAVALA Nailactan 15ml | Canada',
    metaDescription:
      'Nail repair for damaged nails — MAVALA Nailactan is a nutritive nail cream for brittle, dry and split nails. Amino acids, lipids and vitamins feed the nail root overnight to restore strength, elasticity and shine. Swiss-made. Free shipping over $74.99.',
    brandName: 'Mavala',
    h1Override: 'MAVALA Nailactan',
    schemaDescription:
      'MAVALA Nailactan is a nutritive nail cream used for nail repair on damaged, dry and brittle nails. Massaged into the nail root each evening, it delivers essential amino acids (glycine, tyrosine, cysteine, proline), lipids, and vitamins A, B5, B6, C, E, F and H to the nail matrix where new nail is formed, restoring strength, elasticity and shine. It also conditions the surrounding cuticle, though MAVALA Cuticle Cream is the dedicated product for cuticle skin. Dermatologically tested, paraben-free, suitable from age 3. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Nail repair for damaged nails',
      'Nutritive nail cream',
      'Nail cream for brittle nails',
    ],
    frTitle: 'MAVALA Nailactan — Crème nutritive pour ongles',
    frH1: 'MAVALA Nailactan',
    frDescription:
      'Crème nutritive Nailactan pour ongles secs et cassants : nourrit l\'ongle et la cuticule. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Cuticle Cream & Oil',
    mpn: '920012',
    gtin: '7618900920019',
    size: '15ml',
    countryOfOrigin: 'CH',
    material: 'Nutritive cream',
    additionalProperties: [
      {name: 'Dermatologically tested', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'mava-strong': {
    titleTag:
      'MAVALA Mava-Strong — Strengthening Base Coat for Weak Nails | Canada',
    metaDescription:
      'Treatment for splitting, peeling nails — MAVALA Mava-Strong is a fortifying base coat that reduces micro-flaking and strengthens soft, breaking nails from the first application. Crystal resin and tea tree oil, formaldehyde-free. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Mava-Strong',
    frTitle: 'MAVALA Mava-Strong — Base fortifiante pour ongles',
    frH1: 'MAVALA Mava-Strong',
    frDescription:
      'Base fortifiante Mava-Strong pour ongles mous qui peinent à pousser. Renforce dès l\'application. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Mava-Strong is a fortifying and protective base coat for splitting, breaking nails. It is the treatment for splitting peeling nails that works above the nail plate: a complex of micro-encapsulated actives — tea tree essential oil, vitamin E, hydrolysed soy and wheat proteins and arginine — improves the surface of the nail and reduces micro-flaking and dehydration, while crystal resin from the pistachio mastic tree adds a protective film. Applied to the clean nail before polish. Formaldehyde-free, phthalate-free, paraben-free and SLS-free. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Nail strengthener for splitting nails',
      'Fortifying nail polish base',
      'Treatment for splitting peeling nails',
      'Micro flaking nail treatment',
      'Crystal resin nail strengthener',
      'Base fortifiante ongle',
    ],
    additionalProperties: [
      {name: 'Finish', value: 'Clear'},
      {name: 'Product type', value: 'Fortifying base coat — a fortifying nail polish base worn under colour'},
      {
        name: 'Primary use case',
        value:
          'Treatment for splitting peeling nails and micro flaking nail treatment',
      },
      {name: 'Key ingredient', value: 'Crystal resin from the pistachio mastic tree, plus tea tree essential oil and vitamin E'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'mava-flex-1': {
    titleTag:
      'MAVALA Mava-Flex — Nail Flexibility Serum for Brittle Nails | Canada',
    metaDescription:
      'Hydrating nail serum for dry, hard, brittle nails — MAVALA Mava-Flex is a urea nail treatment that restores flexibility so nails bend instead of snapping. With calcium and vitamin B5, used twice weekly. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Mava-Flex',
    frTitle: 'MAVALA Mava-Flex — Soin assouplissant ongles',
    frH1: 'MAVALA Mava-Flex',
    frDescription:
      'Soin Mava-Flex qui assouplit les ongles cassants et secs pour éviter qu\'ils ne se brisent. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Mava-Flex is a moisturising nail serum for nails that are very dry, too hard and brittle. It is a urea nail treatment: urea and saccharides restore the optimum moisture balance so the nail regains flexibility instead of snapping, calcium fortifies, and lemon essential oil with vitamin B5 reinforce the nail structure. Used twice a week on bare nails, ideally overnight. Formaldehyde-free, phthalate-free, paraben-free and SLS-free. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Urea nail treatment',
      'Hydrating nail serum for hard nails',
      'Moisturising nail serum',
      'Nail flexibility treatment',
      'Soin hydratant pour ongles secs',
    ],
    additionalProperties: [
      {name: 'Key ingredient', value: 'Urea and saccharides — a urea nail treatment'},
      {
        name: 'Primary use case',
        value:
          'Hydrating nail serum for hard nails — restores nail flexibility to dry, too-hard, brittle nails that break rather than bend',
      },
      {name: 'Use', value: 'Twice a week on bare nails, ideally overnight'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'mava-white': {
    titleTag:
      'MAVALA Mava-White — Nail Whitening Treatment | Canada',
    metaDescription:
      'Mava-White by MAVALA — brightening nail treatment that restores whiteness to yellowed, dull nails. Swiss-made. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA Mava-White',
    frTitle: 'MAVALA Mava-White — Soin blancheur des ongles',
    frH1: 'MAVALA Mava-White',
    frDescription:
      'Soin Mava-White qui ravive la blancheur des ongles jaunis et ternes. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    additionalProperties: [
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'mavaderma': {
    titleTag:
      'MAVALA Mavaderma — Nail Growth Stimulating Treatment | Canada',
    metaDescription:
      'Nail growth stimulator oil for slow growing nails — MAVALA Mavaderma is massaged into the nail root to support the circulation that feeds it. Wheat germ, olive and sweet almond oils. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Mavaderma',
    frTitle: 'MAVALA Mavaderma — Soin stimulant pour ongles',
    frH1: 'MAVALA Mavaderma',
    frDescription:
      'Soin Mavaderma qui stimule la pousse et la vitalité des ongles. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Mavaderma is a nourishing massage oil for nails, used as a nail growth stimulator oil. Nail roots are fed by blood supply, so poor circulation is a common reason nails grow slowly; Mavaderma is massaged into the skin below the half-moon of the nail to support that supply. It combines vitamin E-rich wheat germ oil, which nourishes and strengthens, olive oil, which improves nail structure, and sweet almond oil, which is emollient, regenerating and remineralising. Formaldehyde-free, phthalate-free, paraben-free and SLS-free. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Nail growth stimulator oil',
      'Massage oil for nail roots',
      'Wheat germ oil nail treatment',
      'Treatment for slow growing nails',
      'Huile stimulante pousse des ongles',
    ],
    additionalProperties: [
      {name: 'Product type', value: 'Nail growth stimulator oil — a massage oil for nail roots'},
      {
        name: 'Primary use case',
        value:
          'Fix slow growing nails and promote healthy nail growth by supporting circulation at the nail root',
      },
      {name: 'Key ingredients', value: 'Wheat germ oil (vitamin E), olive oil, sweet almond oil'},
      {name: 'Application', value: 'Massage into the skin below the half-moon of the nail until absorbed'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'hydra-base-coat': {
    titleTag:
      'MAVALA Hydra-Base — Hydrating Base Coat for Dry Nails | Canada',
    metaDescription:
      'Hydra-Base by MAVALA — hydrating base coat that preps dry, dehydrated nails and prolongs polish wear. Swiss-made. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA Hydra-Base',
    frTitle: 'MAVALA Hydra-Base — Base hydratante pour ongles',
    frH1: 'MAVALA Hydra-Base',
    frDescription:
      'Base hydratante Hydra-Base pour ongles secs et déshydratés : prépare l\'ongle et protège le vernis. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    alternateNames: [
      'Moisturizing base coat',
      'Hydrating base coat',
      'Best base coat for dry brittle nails',
      'Base hydratante ongles',
    ],
    additionalProperties: [
      {name: 'Product type', value: 'Moisturizing base coat — a hydrating base coat for dry, dehydrated nails'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'nail-shield': {
    titleTag:
      'MAVALA Nail Shield — Repairs & Protects Fragile Nails | Canada',
    metaDescription:
      'Nail Shield by MAVALA — dual-action treatment that repairs and protects fragile, damaged nails. Swiss-made. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA Nail Shield',
    frTitle: 'MAVALA Nail Shield — Soin protecteur des ongles',
    frH1: 'MAVALA Nail Shield',
    frDescription:
      'Soin Nail Shield double action qui répare et protège les ongles fragilisés. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    additionalProperties: [
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // Brand sign-off received 2026-07-26: full fungal keyword targeting approved.
  // MAVALA's own corporate copy uses "fungal nail infections", "fungi", "mycosis"
  // and the "Instant Killer" complex that "stops fungi from spreading", so this
  // page now targets those terms directly rather than talking around them.
  //
  // Two things that are still true and should NOT be undone:
  //
  //  1. "nail fungus" and "fungus" remain NEGATIVE keywords on the paid side —
  //     they cost $27.15 for zero orders. That is not a contradiction: the
  //     correct position is to earn these clicks organically rather than buy
  //     them. Do not re-enable them in paid on the strength of this change.
  //
  //  2. The "when to see a professional" property and the closing line of
  //     schemaDescription stay. They cost no keywords, they are what a
  //     responsible health-adjacent page looks like to Google's quality
  //     raters, and answer engines quote them approvingly.
  //
  // Division of labour with /nail-concern/nail-fungus is unchanged: this page
  // owns the commercial and transactional terms, the concern page owns the
  // "what is it / how does it spread / how do I catch it early" research
  // intent. Keeping them apart prevents cannibalisation.
  'mava-med': {
    titleTag: 'Nail Fungus Treatment — MAVALA Mava-Med | Buy in Canada',
    metaDescription:
      'Nail fungus treatment — MAVALA Mava-Med CA$44.99, an over the counter fungal nail solution for discoloured, thickened, mycosis-affected nails. Its Instant Killer complex stops fungi spreading and aids nail healing, with lavender and eucalyptus essential oils, lactic acid and urea. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Mava-Med',
    frTitle: 'Traitement mycose des ongles — MAVALA Mava-Med | Canada',
    frH1: 'MAVALA Mava-Med',
    frDescription:
      'Traitement anti-mycose des ongles — MAVALA Mava-Med pour ongles mycosés, épaissis et décolorés. Son complexe « Instant Killer » stoppe la propagation des champignons; huiles essentielles de lavande et d\'eucalyptus, acide lactique et urée. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Mava-Med is an over the counter nail fungus treatment — a fungal nail solution for nails discoloured, thickened or damaged by mycosis, on fingers or toes. Its Instant Killer complex tackles fungal nail infections by stopping fungi from spreading and aiding nail healing, while lavender and eucalyptus essential oils, lactic acid and urea create an environment that deters fungal growth and nourishes the nail plate. Applied to affected nails twice daily and left to dry fully before socks or shoes, treatment continues until healthy nail has grown out completely — which takes about six months for a fingernail and up to twelve for a toenail, because the infected nail cannot be repaired, only replaced by new growth. Treating early matters: fungal nail infections spread between nails and are far harder to clear once the whole nail plate is involved. Made in Switzerland by MAVALA. A painful, spreading or diabetic-associated nail infection should be assessed by a doctor or pharmacist.',
    alternateNames: [
      'Nail fungus treatment',
      'Fungal nail solution',
      'Anti fungal nail treatment',
      'Anti fungal nail drops',
      'Over the counter nail fungus treatment',
      'Toenail fungus treatment',
      'Onychomycosis treatment',
      'Discoloured nail treatment',
      'Traitement mycose des ongles',
      'Solution ongles mycosés',
    ],
    additionalProperties: [
      {name: 'Product type', value: 'Over the counter nail fungus treatment — a fungal nail solution'},
      {name: 'Active complex', value: 'Instant Killer complex — stops fungi from spreading and aids nail healing'},
      {name: 'Key ingredients', value: 'Lavender essential oil, eucalyptus essential oil, lactic acid, urea'},
      {
        name: 'Primary use case',
        value:
          'Nail fungus treatment for nails discoloured, thickened or damaged by mycosis — stops fungal nail spreading and nourishes the nail plate',
      },
      {name: 'Suitable for', value: 'Fingernails and toenails — including toenail fungus'},
      {name: 'Application', value: 'Twice daily to affected nails; dry fully before socks or shoes'},
      {
        name: 'Duration',
        value:
          'Continue until healthy nail has grown out completely — roughly six months for a fingernail, up to twelve for a toenail',
      },
      {
        name: 'Why treating early matters',
        value:
          'Fungal nail infections spread between nails and are harder to clear once the full nail plate is involved',
      },
      {
        name: 'When to see a professional',
        value:
          'A painful, spreading or diabetic-associated nail infection should be assessed by a doctor or pharmacist',
      },
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // P1 support SKU for the Stop cluster. Targets the travel / on-the-go and
  // "stop thumb sucking for toddler" long tail without competing head-on with
  // the bottle for "nail biting deterrent for kids".
  'mavala-stop-pen': {
    titleTag:
      'MAVALA Stop Pen — Anti Nail Biting Pen for Kids & Adults | Canada',
    metaDescription:
      'MAVALA Stop Pen — a precise, travel-ready bitter pen for anti nail biting and to stop thumb sucking in toddlers and kids. Same Bitrex formula as MAVALA Stop, in a pen. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Stop Pen',
    frTitle: 'MAVALA Stop Pen — Stylo anti ronge ongle',
    frH1: 'MAVALA Stop Pen',
    frDescription:
      'Le stylo MAVALA Stop au goût amer : format nomade et précis pour cesser de se ronger les ongles et arrêter la succion du pouce. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'The MAVALA Stop Pen delivers the same bitter Denatonium Benzoate (Bitrex) formula as MAVALA Stop in a precision pen format. It is used for anti nail biting in kids and adults and to stop thumb sucking in toddlers and children aged 3 and over. The solid pen format travels easily and applies without a brush. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Anti nail biting pen',
      'Nail biting deterrent pen',
      'Thumb sucking prevention pen',
      'Invisible bitter nail pen',
      'Onychophagia pen for adults',
    ],
    additionalProperties: [
      {name: 'Active ingredient', value: 'Denatonium Benzoate (Bitrex)'},
      {name: 'Age suitability', value: 'Adults and children 3+'},
      {
        name: 'Primary use case',
        value:
          'Anti nail biting for kids and adults; stop thumb sucking for toddler and child',
      },
      {name: 'Format', value: 'Pen — travel-friendly, no brush required'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'mavala-scientifique-k-pen': {
    titleTag:
      'MAVALA Scientifique K+ Pen — Nail Hardener Pen | Buy in Canada',
    metaDescription:
      'Scientifique K+ in pen format by MAVALA — portable nail hardener for on-the-go application. Swiss-made. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA Scientifique K+ Pen',
    frTitle: 'MAVALA Scientifique K+ Pen — Durcisseur stylo',
    frH1: 'MAVALA Scientifique K+ Pen',
    frDescription:
      'Le durcisseur Scientifique K+ en format stylo, à appliquer partout, partout. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    additionalProperties: [
      {name: 'Cruelty-free', value: 'Yes'},
      // Same formula as the bottle — see the note on mavala-scientifique-k.
      {name: 'Vegan', value: 'Yes — vegan formula'},
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Manicure care — Priority 2 additions (2026-07-24)
  //
  // These four SKUs previously had no entry at all, so they fell back to the
  // generic "{Title} | MAVALA" pattern with raw Shopify copy as the meta
  // description, no FAQ accordion and no enriched Product schema.
  // ─────────────────────────────────────────────────────────────────────────

  // P1 "mavala cuticle cream" (32 clicks / 9 orders / 1.8% ACOS) belongs here,
  // on the SKU actually named Cuticle Cream — not on Nailactan, which treats
  // the nail plate rather than the skin around it.
  'cuticle-cream': {
    titleTag:
      'MAVALA Cuticle Cream — Softens Dry, Split Cuticles | Canada',
    metaDescription:
      'MAVALA cuticle cream softens and conditions cuticles that have hardened, dried or split. Daily care that keeps the nail contour neat and hands looking cared for. Swiss-made since 1959. Free shipping over $74.99.',
    h1Override: 'MAVALA Cuticle Cream',
    frTitle: 'MAVALA Crème Cuticules — Assouplit les cuticules',
    frH1: 'MAVALA Crème Cuticules',
    frDescription:
      'La crème cuticules MAVALA assouplit et nourrit les cuticules durcies, sèches ou fendillées, pour un contour d\'ongle net. Suisse depuis 1959. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Cuticle Cream & Oil',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Cuticle Cream is a conditioning cream for the skin around the nail. Cuticles harden and split when they receive no daily care, which makes otherwise healthy nails look neglected. Massaged in daily, the cream softens and moisturises the cuticle so it stays supple and the nail contour stays neat. It treats the skin around the nail; MAVALA Nailactan is the companion product that treats the nail plate itself. Made in Switzerland by MAVALA.',
    alternateNames: [
      'MAVALA cuticle cream',
      'Cuticle conditioning cream',
      'Cuticle cream for very dry skin',
      'Overnight cuticle treatment',
      'Lanolin cuticle cream',
      'Emollient nail cream',
      'Soin cuticules',
      'Crème cuticules',
    ],
    additionalProperties: [
      {name: 'Treats', value: 'The skin around the nail (cuticle)'},
      {name: 'Use', value: 'Daily — apply at bedtime as an overnight cuticle treatment'},
      {name: 'Key ingredients', value: 'Lanolin and vaseline — a lanolin cuticle cream, oily and moisturising'},
      {
        name: 'Primary use case',
        value:
          'Cuticle cream for very dry skin around the nail — softens cuticles that have hardened, dried or split',
      },
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Companion product', value: 'Nailactan, for the nail plate itself'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // P2: "cuticle remover" — 155 clicks / 12 orders / 24.4% ACOS.
  'cuticle-remover': {
    titleTag:
      'MAVALA Cuticle Remover — Softens Overgrown Cuticles | Canada',
    metaDescription:
      'MAVALA cuticle remover softens overgrown cuticles in one application, so they lift away with a manicure stick — no metal tools, no cutting. 93% natural origin ingredients, vegan. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Cuticle Remover',
    frTitle: 'MAVALA Émollient Cuticules — Cuticules envahissantes',
    frH1: 'MAVALA Émollient Cuticules',
    frDescription:
      'L\'émollient cuticules MAVALA assouplit les cuticules envahissantes en une application : elles s\'effacent au bâtonnet, sans instrument métallique. 93 % d\'ingrédients d\'origine naturelle. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Cuticle Cream & Oil',
    countryOfOrigin: 'CH',
    size: '10ml',
    schemaDescription:
      'MAVALA Cuticle Remover is a thixotropic liquid that softens overgrown cuticles in a single application. It is brushed around the clean nail contour, left for one minute, and the softened cuticle is then rolled back with a cotton-wrapped manicure stick rather than cut. This avoids metal instruments, which can injure the nail matrix. Formulated with 93% natural origin ingredients and 1.65% potassium hydroxide as the alkali agent; vegan and free from formaldehyde, phthalates, SLS, parabens and fragrance. Not for use on inflamed or broken skin. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Cuticle remover',
      'Cuticle remover liquid',
      'Cuticle softener',
      'Fast acting cuticle remover',
      'Treatment for overgrown cuticles',
      'Soin cuticules',
      'Émollient cuticules',
    ],
    additionalProperties: [
      {name: 'Action time', value: 'One minute'},
      {name: 'Natural origin ingredients', value: '93%'},
      {name: 'Active', value: 'Potassium hydroxide 1.65%'},
      {name: 'Vegan', value: 'Yes'},
      {name: 'Method', value: 'Roll back with a manicure stick — no cutting, no metal tools'},
      {name: 'Caution', value: 'Not for use on inflamed or injured skin'},
    ],
  },

  // P2: "nail polish thinner" — 101 clicks / 15 orders / 5.2% ACOS. One of the
  // most efficient non-branded terms in the whole account, on a page that had
  // no SEO configuration at all.
  'thinner-for-nail-polish': {
    titleTag:
      'MAVALA Nail Polish Thinner — Revives Thick Polish | Canada',
    metaDescription:
      'MAVALA nail polish thinner restores thickened, gloopy nail polish to its original consistency in a few drops. Not a remover and not acetone — it rescues bottles you would otherwise throw out. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Thinner for Nail Polish',
    frTitle: 'MAVALA Diluant pour vernis à ongles',
    frH1: 'MAVALA Diluant pour vernis',
    frDescription:
      'Le diluant MAVALA redonne à un vernis épaissi sa consistance d\'origine en quelques gouttes. Ni dissolvant, ni acétone. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Polish Removers',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Thinner for Nail Polish is a nail polish thinner: a few drops added to a bottle of thickened, stringy polish restore it to its original fluid consistency so it can be applied in thin, even coats again. It is not a nail polish remover and contains no acetone — a remover dissolves polish, a thinner re-fluidifies it. Two or three fine coats last longer than one thick coat, which tends to flake or peel within days. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Nail polish thinner',
      'Nail varnish thinner',
      'Diluant pour vernis à ongles',
    ],
    additionalProperties: [
      {name: 'Purpose', value: 'Restores thickened nail polish to its original consistency'},
      {name: 'Contains acetone', value: 'No'},
      {name: 'Is a nail polish remover', value: 'No — a thinner re-fluidifies polish rather than dissolving it'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // P2: "french manicure kit" (7 orders / 41% ACOS) and "french manicure nail
  // polish kit" (6 orders / 36.5%). Both run well above the 26.5% Amazon
  // benchmark, so this page is treated as a research-intent landing page —
  // the copy answers the comparison question rather than pushing the sale.
  'french-manicure-kit': {
    titleTag:
      'MAVALA French Manicure Kit — Nail Polish Kit & Guides | Canada',
    metaDescription:
      'The MAVALA french manicure kit pairs a white tip shade with a nude overcoat, plus the guides and tools that make the line clean. A complete french manicure nail polish kit. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA French Manicure Kit',
    frTitle: 'MAVALA Coffret Manucure Française',
    frH1: 'MAVALA Coffret Manucure Française',
    frDescription:
      'Le coffret manucure française MAVALA réunit une teinte blanche pour le bord libre, un nude pour l\'ongle, et les guides qui rendent la ligne nette. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Polish',
    countryOfOrigin: 'CH',
    schemaDescription:
      'The MAVALA French Manicure Kit is a complete french manicure nail polish kit. It contains a white shade for the free edge of the nail and a nude shade for the nail surface, together with the guide stickers and tools that make the white line even — which is the part most people struggle with. For a french manicure without any polish or drying time, the MAVALA Nail White Crayon is the alternative: a white nail pencil applied under the nail tips. Made in Switzerland by MAVALA.',
    alternateNames: [
      'French manicure kit',
      'French manicure nail polish kit',
      'Coffret manucure française',
    ],
    additionalProperties: [
      {name: 'Includes', value: 'White tip shade, nude overcoat shade, guides and tools'},
      {name: 'Alternative without polish', value: 'MAVALA Nail White Crayon — a white nail pencil, no drying time'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Eyebrows & Lashes
  // ─────────────────────────────────────────────────────────────────────────

  // P1: "mavala lash serum" (3.1% ACOS) and "mavala eyelash serum" (8.0%) are
  // the two most efficient branded terms outside the Stop cluster. Both exact
  // phrases now appear in the title/description.
  'double-lash': {
    titleTag:
      'MAVALA Eyelash Serum — Double-Lash Lash Serum | Buy in Canada',
    metaDescription:
      'MAVALA eyelash serum — Double-Lash is a prostaglandin-free lash serum that conditions lashes overnight, so it cannot change eye colour. Clinically proven efficacy from 7 weeks. Ophthalmologically tested, Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Double-Lash',
    schemaDescription:
      'MAVALA Double-Lash is a nourishing eyelash serum applied to the lashes at night. Unlike many lash growth serums it is a lash serum without prostaglandin — it contains no prostaglandin analogues such as bimatoprost, isopropyl cloprostenate or latanoprost, which are the ingredient class associated with iris darkening, eyelid discolouration and periorbital fat loss. It is therefore a lash serum that does not change eye colour. Formulated with 96% ingredients of natural origin, its actives are a vitamin tripeptide combined with panthenol and a nutritive extract rich in proteins, hyaluronic acid and collagen, which strengthen the lashes and help slow their loss so they appear longer and fuller. Free from mineral oil, phthalates, SLS, parabens and fragrance. Ophthalmologically tested, cruelty-free, made in Switzerland by MAVALA. Applied once a day, preferably in the evening, on make-up-free lashes: first results from 30 days of daily use, with efficacy clinically proven from 7 weeks. The formula is water-based and contains no mineral or plant oils, which matters for anyone who wears lash extensions: oil is what breaks down cyanoacrylate extension adhesive, so an oil-free serum will not loosen the bond. Its strongest use, though, is afterwards — as a recovery treatment for natural lashes left thin, sparse or brittle once extensions have been removed. Note for accuracy: Double-Lash is cruelty-free but is not vegan, because the nutritive extract is snail secretion filtrate.',
    alternateNames: [
      'MAVALA lash serum',
      'MAVALA eyelash serum',
      'Prostaglandin-free lash serum',
      'Lash serum without prostaglandin',
      'Eyelash serum without bimatoprost',
      'Natural eyelash conditioner',
      'Hormone-free eyelash serum',
      'Ophthalmologist tested lash serum',
      'Oil-free lash serum',
      'Lash serum safe for extensions',
      'Lash recovery treatment after extensions',
      'Sérum pousse cils',
      'Sérum cils sans prostaglandine',
      'Lash serum that does not change eye color',
      'Lash serum without isopropyl cloprostenate',
      'Eyelash conditioner for sensitive eyes',
      'Lash serum for lash extensions aftercare',
      'Swiss lash serum',
      'Overnight lash serum',
    ],
    frTitle: 'MAVALA Double-Lash — Sérum croissance des cils',
    frH1: 'MAVALA Double-Lash',
    frDescription:
      "Sérum à cils sans prostaglandine : il ne peut pas modifier la couleur des yeux. Efficacité cliniquement prouvée dès 7 semaines. Testé sous contrôle ophtalmologique. MAVALA Suisse.",
    category:
      'Health & Beauty > Personal Care > Cosmetics > Eye Makeup > Mascara & Lash Care',
    mpn: '936312',
    gtin: '7618900936319',
    size: '10ml',
    countryOfOrigin: 'CH',
    material: 'Nutritive lash serum',
    additionalProperties: [
      {name: 'Prostaglandin-free', value: 'Yes — a lash serum without prostaglandin analogues'},
      {
        name: 'Excluded ingredient class',
        value:
          'No bimatoprost, isopropyl cloprostenate or latanoprost — the prostaglandin analogues linked to iris darkening and periorbital fat loss',
      },
      {
        name: 'Changes eye colour',
        value:
          'No — because it is prostaglandin-free there is no mechanism for iris discolouration. A lash serum that does not change eye color or darken the eyelid',
      },
      {name: 'Hormone-free', value: 'Yes'},
      {name: 'Natural origin ingredients', value: '96%'},
      {name: 'Ophthalmologically tested', value: 'Yes'},
      {
        name: 'Suitable for sensitive eyes',
        value:
          'Ophthalmologically tested and fragrance-free; free from mineral oil, phthalates, SLS and parabens',
      },
      {
        name: 'Oil-free',
        value:
          'Yes — water-based, with no mineral or plant oils. Oil is what degrades cyanoacrylate lash extension adhesive, so the formula will not loosen extension bonds',
      },
      {
        name: 'Use with lash extensions',
        value:
          'Compatible — the oil-free formula is adhesive-safe. Its strongest use is as a recovery treatment for natural lashes after extensions are removed',
      },
      {
        name: 'Recovery use case',
        value:
          'Rehabilitating natural lashes left thin, sparse or brittle by extension wear',
      },
      {
        name: 'Use',
        value:
          'Once a day, preferably in the evening, on clean make-up-free lashes; first results from 30 days',
      },
      {
        name: 'Clinically proven',
        value:
          'Efficacy clinically proven from 7 weeks of daily use (stated on pack)',
      },
      {
        name: 'Key actives',
        value:
          'A vitamin tripeptide combined with panthenol, plus a nutritive extract rich in proteins, hyaluronic acid and collagen',
      },
      {
        name: 'Regulatory note',
        value:
          'Health Canada lists prostaglandins, their salts, derivatives and analogs as prohibited in cosmetics. Double-Lash contains none',
      },
      {name: 'Cruelty-free', value: 'Yes'},
      {
        name: 'Vegan',
        value:
          'No — cruelty-free but not vegan; the nutritive extract is snail secretion filtrate',
      },
      {name: 'Format', value: '10 ml bottle with a mascara-style brush'},
    ],
  },

  'double-brow': {
    titleTag:
      'MAVALA Double-Brow | Eyebrow Growth Serum | Buy in Canada',
    metaDescription:
      'Eyebrow growth serum without hormones — MAVALA Double-Brow is a peptide-based, prostaglandin-free brow serum that revives thin, sparse or over-plucked brows. Ophthalmologically tested, 4.5ml. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Double-Brow',
    frTitle: 'MAVALA Double-Brow — Sérum croissance sourcils',
    frH1: 'MAVALA Double-Brow',
    frDescription:
      'Sérum nutritif Double-Brow pour des sourcils plus denses et structurés. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Cosmetics > Eye Makeup > Eyebrow Enhancers',
    mpn: '936412',
    gtin: '7618900936418',
    size: '4.5ml',
    countryOfOrigin: 'CH',
    material: 'Peptide-based brow serum',
    schemaDescription:
      'MAVALA Double-Brow is a peptide-based eyebrow growth serum for thin, sparse or over-plucked brows. It is an eyebrow growth serum without hormones and without prostaglandin analogues, so it carries none of the iris-darkening or eyelid-discolouration risk associated with prescription-style lash and brow serums. Formulated with 93% natural origin ingredients: plant-based exosomes from turmeric stem cells, rich in peptides, to support growth and density; resurrection plant extract (Myrothamnus flabellifolia) for strength and stability; and mastic tree resin to support keratin synthesis. Applied morning and evening to clean brows. Free from mineral oil, phthalates, SLS, parabens and fragrance. Ophthalmologically and dermatologically tested. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Eyebrow growth serum without hormones',
      'Natural brow thickening serum',
      'Prostaglandin-free brow serum',
      'Peptide brow serum',
      'Brow enhancer for over-plucked eyebrows',
      'Sérum pousse sourcils',
    ],
    additionalProperties: [
      {name: 'Prostaglandin-free', value: 'Yes'},
      {name: 'Hormone-free', value: 'Yes — an eyebrow growth serum without hormones'},
      {name: 'Key ingredient', value: 'Peptide-rich plant exosomes from turmeric stem cells'},
      {name: 'Natural origin ingredients', value: '93%'},
      {name: 'Ophthalmologically tested', value: 'Yes'},
      {name: 'Dermatologically tested', value: 'Yes'},
      {
        name: 'Primary use case',
        value:
          'Natural brow thickening serum for thin, sparse or over-plucked eyebrows',
      },
      {name: 'Use', value: 'Morning and evening on clean brows'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'waterproof-mascara': {
    titleTag:
      'MAVALA Mascara Waterproof — Long-Lasting | Buy in Canada',
    metaDescription:
      'MAVALA Waterproof Mascara — water-resistant formula for intense, all-day eye impact. Swiss-made. Official Canadian store. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA Mascara Waterproof',
    frTitle: 'MAVALA Mascara Waterproof — Tenue longue durée',
    frH1: 'MAVALA Mascara Waterproof',
    frDescription:
      'Mascara waterproof MAVALA résistant à l\'eau et aux larmes, pour un regard intense toute la journée. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Cosmetics > Eye Makeup > Mascara & Lash Care',
    countryOfOrigin: 'CH',
    additionalProperties: [
      {name: 'Water resistant', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'vl-mascara-waterproof': {
    titleTag:
      'MAVALA VL Mascara Waterproof — Volume & Length | Buy in Canada',
    metaDescription:
      'MAVALA VL Waterproof Mascara — volume and length in a water-resistant formula for spectacular lashes. Swiss-made. Free shipping on orders $74.99 and above.',
    h1Override: 'MAVALA VL Mascara Waterproof',
    frTitle: 'MAVALA VL Mascara Waterproof — Volume & longueur',
    frH1: 'MAVALA VL Mascara Waterproof',
    frDescription:
      'Mascara VL waterproof : volume et longueur résistants à l\'eau pour des cils spectaculaires. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Cosmetics > Eye Makeup > Mascara & Lash Care',
    countryOfOrigin: 'CH',
    additionalProperties: [
      {name: 'Water resistant', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Manicure Essentials
  // ─────────────────────────────────────────────────────────────────────────

  // P1 "mavala white crayon pencil" (11 orders / 1.4% ACOS) plus the P2
  // pencil cluster, which is the second-largest order cluster in the account:
  // "white nail pencil" (42), "white nail pencil under your nail tips" (23),
  // "nail whitening pencil under nails" (23), "white pencil for nails" (11),
  // "nail pencil" (13). All at single-digit ACOS.
  'nail-white-crayon': {
    titleTag:
      'MAVALA White Crayon Pencil — White Nail Pencil | Buy in Canada',
    metaDescription:
      'MAVALA white crayon pencil CA$13.99 — a white nail pencil you apply under your nail tips for an instant French manicure. Nail whitening pencil under nails, no polish and no drying time. Vegan wax formula. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Nail White Crayon',
    schemaDescription:
      'The MAVALA Nail White Crayon is a white nail pencil applied under the free edge of the nail — under your nail tips — to brighten them instantly and create a natural French manicure without nail polish. As a nail whitening pencil it needs no drying time, is solid rather than liquid so it travels without restrictions, and uses a vegan wax formula. Made in Switzerland by MAVALA. Known in French as the crayon blanc pour ongles.',
    alternateNames: [
      'MAVALA white crayon pencil',
      'White nail pencil',
      'White nail pencil under your nail tips',
      'Nail whitening pencil under nails',
      'White pencil for nails',
      'Nail pencil',
      'French manicure pencil',
      'Crayon blanc pour ongles',
    ],
    frTitle: 'MAVALA Crayon Blanc pour ongles | Manucure',
    frH1: 'MAVALA Crayon Blanc',
    frDescription:
      'Crayon blanc MAVALA pour aviver le bout des ongles et obtenir un effet manucure française instantané. Suisse. Livraison gratuite dès 74,99 $.',
    category: 'Health & Beauty > Personal Care > Nail Care > Manicure Tools',
    mpn: '906012',
    gtin: '7618900906013',
    size: '1.6g',
    countryOfOrigin: 'CH',
    material: 'Wax-based nail pencil',
    additionalProperties: [
      {name: 'Application', value: 'Under your nail tips — the free edge, not the nail surface'},
      {name: 'Finish', value: 'Natural white tip'},
      {name: 'Drying time', value: 'None'},
      {name: 'Removal', value: 'Washes off with soap and water'},
      {name: 'Vegan', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
      {name: 'Travel-friendly', value: 'Solid — no liquid restrictions'},
      {
        name: 'Primary use case',
        value:
          'White nail pencil for an instant French manicure without nail polish',
      },
      {
        name: 'Also known as',
        value:
          'Nail whitening pencil under nails, white pencil for nails, nail pencil, French manicure pencil',
      },
      {
        name: 'Not a treatment',
        value:
          'Cosmetic brightening only — for yellowed nails, Mava-White is the treatment product',
      },
      {name: 'Nom français', value: 'Crayon blanc pour ongles'},
    ],
  },

  'mavala-002-protective-base-coat': {
    titleTag:
      'MAVALA 002 Protective Base Coat | Manicure Base | Buy in Canada',
    metaDescription:
      'Non-yellowing base coat — MAVALA 002 keeps nail polish pigment off the nail plate so dark shades cannot stain it, and grips the polish so your manicure lasts longer. Formaldehyde-free. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA 002',
    frTitle: 'MAVALA 002 Base Protectrice de manucure',
    frH1: 'MAVALA 002',
    frDescription:
      'Base protectrice MAVALA 002 qui prépare l\'ongle et prolonge la tenue du vernis. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA 002 Protective Base Coat is a non-yellowing base coat. Its formula prevents nail polish pigments from touching the nail plate directly, which is what stains and yellows nails under dark shades, and its slightly tacky finish grips the polish so the manicure lasts longer. Contains organic silicon, which the nail can assimilate to improve flexibility and resistance, and nitrocellulose, a porous natural wood resin that lets moisture escape. Free from formaldehyde, phthalates, SLS, parabens and fragrance. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Non-yellowing base coat',
      'Protective base coat',
      'Manicure base coat',
      'Base protectrice',
    ],
    additionalProperties: [
      {name: 'Prevents yellowing', value: 'Yes — a non-yellowing base coat that blocks pigment contact with the nail plate'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'gel-finish-top-coat': {
    titleTag:
      'MAVALA Gel Finish — Gel-Effect Top Coat | Buy in Canada',
    metaDescription:
      'Gel effect top coat with no UV lamp — MAVALA Gel Finish seals colour with an ultra-glossy, volumising gel shine and air-dries, so there is no lamp curing and no soak-off removal. TPO- and formaldehyde-free. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Gel Finish',
    frTitle: 'MAVALA Gel Finish — Top coat effet gel',
    frH1: 'MAVALA Gel Finish',
    frDescription:
      'Top coat Gel Finish : brillance et tenue effet gel, sans lampe UV. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Polish',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Gel Finish Top Coat is a gel effect top coat that needs no UV lamp. Its transparent gel texture creates a volumising, magnifying effect with an ultra-glossy shine, sealing nail polish colour so the manicure stays smooth and domed. Because it air-dries, it gives a gel-like shine at home without the lamp curing or soak-off removal that damages the nail. Formulated with nitrocellulose resin, which lets nails breathe, and a high content of ultra-safe plasticiser optimised for resistance to yellowing. Free from TPO, formaldehyde, phthalates, SLS, parabens and fragrance. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Gel effect top coat no UV lamp',
      'Gel finish top coat',
      'Long lasting nail polish top coat',
      'Top coat effet gel sans lampe',
    ],
    additionalProperties: [
      {name: 'UV lamp required', value: 'No — a gel effect top coat with no UV lamp and no soak-off removal'},
      {name: 'Finish', value: 'Ultra-glossy gel effect, volumising and smoothing'},
      {name: 'TPO-free', value: 'Yes'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'colorfix': {
    titleTag:
      'MAVALA Colorfix — Long-Wear Top Coat Sealer | Buy in Canada',
    metaDescription:
      'Long lasting nail polish top coat — MAVALA Colorfix seals colour and extends the wear of your manicure. Swiss-made. Official Canadian store. Free shipping over $74.99.',
    h1Override: 'MAVALA Colorfix',
    frTitle: 'MAVALA Colorfix — Top coat fixateur longue tenue',
    frH1: 'MAVALA Colorfix',
    frDescription:
      'Top coat Colorfix qui scelle la couleur et prolonge la tenue du vernis. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Polish',
    countryOfOrigin: 'CH',
    alternateNames: [
      'Long lasting nail polish top coat',
      'Nail polish sealer',
      'Top coat fixateur',
    ],
    additionalProperties: [
      {name: 'Product type', value: 'Long lasting nail polish top coat that seals colour'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  'mavadry': {
    titleTag:
      'MAVALA Mavadry — Quick Dry Top Coat for Nail Polish | Canada',
    metaDescription:
      'Quick dry top coat — MAVALA Mavadry is brushed over the final coat of polish and dries it in a few seconds, preventing flaking and adding a brilliant sheen. Swiss-made. Free shipping over $74.99.',
    h1Override: 'MAVALA Mavadry',
    frTitle: 'MAVALA Mavadry — Séchant express pour vernis',
    frH1: 'MAVALA Mavadry',
    frDescription:
      'Top coat séchage express Mavadry : s\'applique au pinceau sur la dernière couche et sèche le vernis en quelques secondes, sans marques. Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    schemaDescription:
      'MAVALA Mavadry is a quick dry top coat that dries nail polish in a few seconds and prevents flaking. Brushed over the nail one minute after the final colour coat, it enhances the shade and leaves a brilliant sheen; it can also be reapplied days later to brighten a manicure. Free from formaldehyde, phthalates, SLS, parabens and fragrance. Made in Switzerland by MAVALA.',
    alternateNames: [
      'Quick dry top coat',
      'Fast drying nail polish top coat',
      'Express nail polish dryer',
      'Séchant express vernis',
    ],
    additionalProperties: [
      {name: 'Product type', value: 'Quick dry top coat — a fast drying nail polish finish'},
      {name: 'Drying time', value: 'A few seconds'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
    ],
  },

  // Added 2026-09-04, when MAVADRY SPRAY and RIDGE FILLER were returning to
  // stock. The spray had NO entry at all, so its title rendered through the
  // generic template as "Mavadry Spray | MAVALA" — findable only by people who
  // already knew the product name. The category terms it should own are
  // "quick dry nail polish spray", "nail polish drying spray", "fast dry
  // spray" and "spray and walk away", none of which appeared anywhere on the
  // page.
  //
  // It is also the only aerosol in the range, which is the whole reason it
  // exists next to the brush-on Mavadry: you do not touch the nails at all.
  // That distinction is what the copy below leads on, and it is what an answer
  // engine needs in order to recommend one over the other.
  //
  // FACTUAL CONSTRAINTS from all_products_new.json — do not strengthen:
  //   - 150ml aerosol. Sprayed from about 30 cm, a few seconds to set.
  //   - Free from CFC, formaldehyde, phthalates, SLS and paraben.
  //     NOT stated fragrance-free — do not add it.
  //   - Same purpose as Mavadry, different applicator.
  'mavadry-spray': {
    titleTag:
      'Quick Dry Nail Polish Spray — MAVALA Mavadry Spray | Canada',
    metaDescription:
      'Nail polish drying spray — mist it on from 30 cm and polish sets in seconds, with nothing touching the nail. MAVALA Switzerland, 150ml aerosol.',
    h1Override: 'MAVALA Mavadry Spray',
    frTitle: 'Spray séchage express pour vernis — MAVALA Mavadry',
    frH1: 'MAVALA Mavadry Spray',
    frDescription:
      "Spray séchant pour vernis à ongles : vaporisez à 30 cm et le vernis prend en quelques secondes, sans rien toucher l'ongle. MAVALA Suisse, aérosol 150 ml.",
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Polish Removers',
    countryOfOrigin: 'CH',
    size: '150ml',
    schemaDescription:
      'MAVALA Mavadry Spray is a quick dry nail polish spray that sets a fresh manicure in seconds. It is the aerosol version of MAVALA Mavadry: after the final colour coat, wait about a minute, then spray lightly over the whole nail surface from roughly 30 cm and wait a few seconds. Because it is applied as a mist, nothing makes contact with the wet polish, so there is no brush drag and no risk of dragging a still-soft coat — the reason people choose a drying spray over a quick dry top coat. It also enhances the shade and adds shine, and helps prevent smudging and flaking. 150ml aerosol, free from CFC, formaldehyde, phthalates, sodium laureth sulfate and paraben. Made in Switzerland by MAVALA, an independent Geneva laboratory founded in 1959.',
    alternateNames: [
      'Quick dry nail polish spray',
      'Nail polish drying spray',
      'Nail drying spray',
      'Fast dry spray for nails',
      'Spray nail polish dryer',
      'Manicure setting spray',
      'Spray séchage express vernis',
      'Séchant vernis en aérosol',
    ],
    additionalProperties: [
      {
        name: 'Product type',
        value:
          'Quick dry nail polish spray — an aerosol nail polish drying spray, not a brush-on top coat',
      },
      {name: 'Format', value: 'Aerosol spray, 150ml'},
      {
        name: 'How it differs from Mavadry',
        value:
          'Same purpose, different applicator. Mavadry is brushed on; Mavadry Spray is misted from about 30 cm so nothing touches the wet polish. Choose the spray to avoid brush contact, the brush-on for precision and for travel.',
      },
      {name: 'Application distance', value: 'Approximately 30 cm from the nails'},
      {name: 'Drying time', value: 'A few seconds after spraying'},
      {name: 'When to use', value: 'About one minute after the final coat of nail polish'},
      {name: 'CFC-free', value: 'Yes'},
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'Phthalate-free', value: 'Yes'},
      {name: 'SLS-free', value: 'Yes'},
      {name: 'Paraben-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
      {name: 'Also known as', value: 'Nail drying spray, fast dry spray, spray-on nail polish dryer'},
      {name: 'Trusted since', value: '1959'},
    ],
  },

  'ridge-filler': {
    // Title and description rewritten 2026-09-04. The old title ran 67 chars
    // and led on the brand; the description ran 165, which products.$handle.jsx
    // truncates at 155 — so it rendered as "...Swiss-made. Free shipping over…"
    // with the shipping line cut mid-sentence. Same bug class as the Mavala
    // Stop description fixed in the same pass; see SEO-GEO-PASS-2026-09-04.md.
    // Both now lead on the category term rather than the brand name, because
    // nobody searches "Ridge Filler" without already owning one.
    titleTag:
      'Nail Ridge Filler — Base Coat for Ridged Nails | MAVALA',
    metaDescription:
      'Base coat for ridged nails: fills the vertical grooves that make polish look streaky, so colour goes on flat. Swiss-made by MAVALA since 1959.',
    h1Override: 'MAVALA Ridge Filler',
    frTitle: 'MAVALA Ridge Filler — Base lissante pour ongles',
    frH1: 'MAVALA Ridge Filler',
    frDescription:
      'Base lissante Ridge Filler qui comble les stries et unifie la surface de l\'ongle. MAVALA Suisse. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
    countryOfOrigin: 'CH',
    size: '10ml',
    // Added 2026-09-04 with the return to stock. This entry previously had no
    // schemaDescription, so productJsonLd() fell back to stripHtml() of the
    // Shopify description — which meant the field answer engines quote was
    // merchandising copy rather than a self-contained factual paragraph.
    // Written to explain the *problem* first, because "ridge filler" is a term
    // people only know once they already own one; the searches that lead here
    // are about the symptom — vertical lines, uneven nails, polish looking
    // streaky over ridges.
    //
    // FACTUAL CONSTRAINTS from all_products_new.json — do not strengthen:
    //   - Matifying pigments plus a filling agent. Cosmetic smoothing only.
    //   - Free from formaldehyde, SLS, paraben and fragrance.
    //     Phthalates are NOT listed for this SKU — do not add that claim.
    //   - Deep ridges may need a second coat. 10ml and 5ml bottles.
    //   - It does not treat or remove ridges. Say so plainly; the honest
    //     version is also the one an answer engine can safely quote.
    schemaDescription:
      'MAVALA Ridge Filler is a smoothing base coat for ridged, uneven nails. Longitudinal ridges — the fine vertical lines that run from cuticle to tip — are common and become more pronounced with age, and they are what makes nail polish look streaky or bumpy however carefully it is applied. Ridge Filler is brushed over the whole nail and left to dry before the rest of the manicure; matifying pigments and a filling agent sit in the grooves so the surface reads as flat and colour goes on evenly. Deep ridges may need a second coat. It smooths the nail cosmetically rather than treating the ridges themselves, and it is a safer approach than buffing them flat, which thins the nail plate. Free from formaldehyde, sodium laureth sulfate, parabens and fragrance. Available in 10ml and 5ml, made in Switzerland by MAVALA since 1959.',
    alternateNames: [
      'Base coat for ridged nails',
      'Nail ridge filler',
      'Ridge filling base coat',
      'Smoothing base coat',
      'Smoothing base coat for uneven nails',
      'Remedy for ridged nails',
      'Base lissante ongles striés',
      'Comble-stries pour ongles',
    ],
    additionalProperties: [
      {name: 'Primary use case', value: 'Ridged nails — fills longitudinal ridges and evens the nail surface before polish'},
      {
        name: 'Problem it solves',
        value:
          'Vertical ridges and uneven nail surface that make polish look streaky, bumpy or badly applied',
      },
      {name: 'Product type', value: 'Smoothing base coat — a nail ridge filler, used before colour'},
      {name: 'How to use', value: 'One coat over the whole nail, dried before colour. A second coat for deep ridges'},
      {
        name: 'Alternative to buffing',
        value:
          'Fills ridges cosmetically instead of buffing them flat, which removes nail plate and thins the nail',
      },
      {
        name: 'What it does not do',
        value:
          'It smooths the surface cosmetically and does not treat or remove ridges. Ridges that appear suddenly, or run across the nail rather than lengthways, are worth showing to a doctor or pharmacist',
      },
      {name: 'Formaldehyde-free', value: 'Yes'},
      {name: 'SLS-free', value: 'Yes'},
      {name: 'Paraben-free', value: 'Yes'},
      {name: 'Fragrance-free', value: 'Yes'},
      {name: 'Cruelty-free', value: 'Yes'},
      {name: 'Nom français', value: 'Comble-stries — base lissante pour ongles striés'},
      {name: 'Trusted since', value: '1959'},
    ],
  },

  'tinted-lip-balm': {
    titleTag:
      'MAVALA Tinted Lip Balm — Nourishing SPF 15 | Buy in Canada',
    metaDescription:
      'MAVALA Tinted Lip Balm — ultra-nourishing tinted lip care with SPF 15. Six shades: Vanilla, Peach, Candy, Berry, Cherry, Chocolate. Swiss-made. From $19.99 CAD.',
    h1Override: 'Tinted Lip Balm',
    frTitle: 'MAVALA Baume à lèvres teinté — Soin nourrissant FPS 15',
    frH1: 'Baume à lèvres teinté',
    frDescription:
      'Baume à lèvres teinté MAVALA : soin ultra-nourrissant avec FPS 15. Six teintes disponibles. Fabriqué en Suisse. À partir de 19,99 $. Livraison gratuite dès 74,99 $.',
    category:
      'Health & Beauty > Personal Care > Cosmetics > Lip Makeup > Lip Balms',
    countryOfOrigin: 'CH',
    size: '4.5g',
    additionalProperties: [
      {name: 'SPF', value: '15'},
      {name: 'Gluten-free', value: 'Yes'},
    ],
  },
};
