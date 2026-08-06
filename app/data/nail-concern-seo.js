/**
 * Per-concern SEO overrides for /nail-concern/$slug.
 *
 * These 19 pages are the natural landing pages for research-intent queries —
 * someone searching "nail hardener" or "nail repair for damaged nails" is
 * diagnosing a problem, not picking a SKU. Sending that traffic to a PDP
 * converts badly; sending it to a concern page that explains the problem and
 * then recommends the product converts better and is far more likely to be
 * cited by an answer engine.
 *
 * Before this file existed the route emitted only:
 *   <title>SOFT NAIL? | Mavala Switzerland</title>
 *   <meta description="{raw concern paragraph, untruncated}">
 * — no canonical, no Open Graph, no hreflang, no structured data.
 *
 * Keyword data: Amazon CA search term report, 1 Jun – 21 Jul 2026 (Priority 2
 * "Nail care - generic" ad group). ACOS figures are Amazon's; these terms run
 * above the 26.5% account benchmark there, which is exactly why they belong on
 * an informational page rather than on a product page.
 *
 * Any slug not listed here falls back to the generic pattern, so this file can
 * be filled in incrementally.
 */

export const NAIL_CONCERN_SEO = {
  // P2: "nail hardener" (196 clicks / 14 orders / 57.4% ACOS) and
  // "nail hardener extra strong and growth" (51 clicks / 6 orders / 22.3%).
  'soft-nail': {
    titleTag: 'Nail Hardener for Soft, Bending Nails | Mavala Canada',
    metaDescription:
      'Soft, bending nails that tear instead of snapping usually need hardening at the free edge, not another coat of polish. How a formaldehyde-free nail hardener works, and which MAVALA treatment suits soft nails.',
    h1: 'Soft nails',
    primaryTerms: [
      'nail hardener',
      'nail hardener extra strong and growth',
      // Research-doc terms (2026-07-26). Informational variants of the same
      // intent; the Scientifique K+ PDP owns the commercial phrasing.
      'formaldehyde free nail hardener',
      'fix soft bending nails',
      'penetrating nail hardener',
      'water based nail strengthener',
    ],
  },

  // P2: "nail strengthener" (132 clicks / 9 orders / 31.3% ACOS).
  'splitting-breaking-nail': {
    titleTag: 'Nail Strengthener for Splitting, Breaking Nails | Mavala Canada',
    metaDescription:
      'Nails that split and break before reaching any length need reinforcement at the free edge where breakage starts. What a keratin nail strengthener does, how it differs from a hardener, and the treatment for splitting peeling nails.',
    h1: 'Splitting and breaking nails',
    primaryTerms: [
      'nail strengthener',
      'keratin nail strengthener',
      'treatment for splitting peeling nails',
      'natural nail strengthener',
      'micro flaking nail treatment',
    ],
  },

  // P2: "nail repair for damaged nails" (194 clicks / 16 orders / 33.6% ACOS)
  // and "nail repair" (74 clicks / 6 orders / 26.8%).
  'damaged-brittle-nail': {
    titleTag: 'Nail Repair for Damaged, Brittle Nails | Mavala Canada',
    metaDescription:
      'Brittle nails have lost sheen, elasticity and resistance. Nail repair for damaged nails works at the nail root, where new nail forms — not on the surface. How to fix damaged nails after acrylics or gels, explained.',
    h1: 'Damaged and brittle nails',
    primaryTerms: [
      'nail repair for damaged nails',
      'nail repair',
      // Research-doc terms (2026-07-26). "how to fix damaged nails after
      // acrylics" is the strongest informational term in the repair cluster
      // and has no other home on the site.
      'how to fix damaged nails after acrylics',
      'post acrylic nail repair',
      'damaged nail rehabilitation',
      'nail plate repair treatment',
    ],
  },

  // Supporting page for the repair cluster.
  'dry-nail': {
    titleTag: 'Dry Nails That Peel and Flake — What Helps | Mavala Canada',
    metaDescription:
      'Dry nails break, peel and flake rather than bending. Usually a nutrition problem at the nail matrix, made worse by detergents. How to restore nail flexibility and nourish dry nails.',
    h1: 'Dry nails',
    primaryTerms: [
      'nail repair',
      'how to restore nail flexibility',
      'urea nail treatment',
    ],
  },

  // Supporting page for the strengthener cluster.
  'thin-nail': {
    titleTag: 'Thin, Fragile Nails — How to Strengthen Them | Mavala Canada',
    metaDescription:
      'Thin nails break, split and peel during ordinary everyday activity. Strengthening them takes protection above the nail plate and nourishment below it. What actually works.',
    h1: 'Thin nails',
    primaryTerms: ['nail strengthener'],
  },

  // P2: "cuticle remover" (155 clicks / 12 orders / 24.4% ACOS). The PDP is the
  // primary landing page for the term; this page captures the research variant.
  'overgrown-cuticles': {
    titleTag: 'Overgrown Cuticles — How to Remove Them Safely | Mavala Canada',
    metaDescription:
      'Overgrown cuticles blur the nail outline and split into hangnails. How to push back cuticles safely with a cuticle remover instead of cutting them — and why metal tools risk injuring the nail matrix.',
    h1: 'Overgrown cuticles',
    primaryTerms: [
      'cuticle remover',
      'how to push back cuticles safely',
      'how to heal torn cuticles',
      'soften hard cuticles',
    ],
  },

  // P1 support. The Mavala Stop PDP owns the commercial terms; this page
  // carries the research intent behind them.
  'bitten-nail': {
    titleTag: 'How to Stop Nail Biting (Onychophagia) — What Works | Mavala Canada',
    metaDescription:
      'Onychophagia — chronic nail biting — is a reflex habit, not a choice, which is why willpower alone rarely ends it. How a bitter nail biting deterrent breaks the loop for kids and adults, and how long it takes.',
    h1: 'Bitten nails',
    primaryTerms: [
      'nail biting deterrent',
      'stop nail biting',
      // Research-doc terms (2026-07-26). This page is the informational half
      // of the Stop cluster; the PDP keeps the commercial terms.
      'how to stop nail biting',
      'onychophagia treatment options',
      'adult nail biting solutions',
      'does nail biting deterrent work',
      'treatment for nail biting damage',
    ],
  },

  // Not a keyword target. Listed to keep the yellowed-nail intent away from
  // the Nail White Crayon, which only covers discolouration cosmetically.
  'yellow-stained-dull-nail': {
    titleTag: 'Yellow, Stained or Dull Nails — What Causes It | Mavala Canada',
    metaDescription:
      'Nails yellow from pigment staining, smoking or repeated dark polish without a base coat. The difference between covering discoloured nails and treating them, and why a non-yellowing base coat prevents it.',
    h1: 'Yellow, stained and dull nails',
    primaryTerms: ['discolored nail treatment', 'non yellowing base coat'],
  },

  // ───────────────────────────────────────────────────────────────────────
  // Remaining concerns (added 2026-07-24). Not direct keyword targets — the
  // paid data has nothing on them — but they are indexable pages that were
  // shipping with shouting, question-marked titles and untruncated
  // descriptions. Completing the set means all 19 pages carry proper meta,
  // breadcrumbs and FAQPage schema.
  //
  // "slow-growing-nail" is the one exception: it carries the growth half of
  // "nail hardener extra strong and growth" (P2, 6 orders / 22.3% ACOS).
  // ───────────────────────────────────────────────────────────────────────

  'slow-growing-nail': {
    titleTag: 'Slow Growing Nails — How to Support Nail Growth | Mavala Canada',
    metaDescription:
      'When nails grow slowly, every chip and ridge takes months to grow out. How to make nails grow faster is mostly a circulation and nourishment question — what you can influence, and what actually supports it.',
    h1: 'Slow growing nails',
    primaryTerms: [
      'nail hardener extra strong and growth',
      'how to make nails grow faster',
      'fix slow growing nails',
      'nail growth stimulator oil',
      'promote healthy nail growth',
    ],
  },

  'healthy-nail': {
    titleTag: 'What a Healthy Nail Looks Like — and How to Keep It | Mavala Canada',
    metaDescription:
      'A healthy nail is firm yet flexible, smooth, with a clean free edge and no peeling. What that baseline looks like, and the simple routine that protects it.',
    h1: 'Healthy nails',
    primaryTerms: [],
  },

  'lightly-ridged-nail': {
    titleTag: 'Ridged Nails — What Causes Surface Grooves | Mavala Canada',
    metaDescription:
      'Fine lengthwise grooves running from the nail matrix to the tip are usually cosmetic rather than medical. What causes ridged nails, and the remedies for ridged nails that actually smooth their appearance.',
    h1: 'Lightly ridged nails',
    primaryTerms: ['remedies for ridged nails'],
  },

  'lightly-stained-or-yellow-nail': {
    titleTag: 'Lightly Stained or Yellowing Nails — Prevention | Mavala Canada',
    metaDescription:
      'Light yellowing is almost always preventable. It comes from tobacco and from applying pigmented polish straight onto the bare nail. Why a base coat is the fix.',
    h1: 'Lightly stained or yellow nails',
    primaryTerms: [],
  },

  'thick-inflexible-nail': {
    titleTag: 'Thick, Rigid Nails — Restoring Flexibility | Mavala Canada',
    metaDescription:
      'Thick, inflexible nails snap instead of bending because the keratin has hardened. Why a nail hardener is the wrong answer here, and how a urea nail treatment restores nail flexibility instead.',
    h1: 'Thick, inflexible nails',
    primaryTerms: [
      'urea nail treatment',
      'how to restore nail flexibility',
      'hydrating nail serum for hard nails',
    ],
  },

  'nail-with-longitudinal-grooves': {
    titleTag: 'Longitudinal Nail Grooves — Causes and Care | Mavala Canada',
    metaDescription:
      'Lengthwise furrows running matrix to free edge can crack and leave a ragged tip. Where they originate, and how nourishing the nail root supports smoother growth.',
    h1: 'Nails with longitudinal grooves',
    primaryTerms: [],
  },

  'nail-with-transversal-grooves': {
    titleTag: 'Transversal Nail Grooves (Beau’s Lines) — Causes | Mavala Canada',
    metaDescription:
      'Horizontal ridges across the nail record a past disruption at the matrix — illness, trauma or infection. They grow out. How to support the nail while they do.',
    h1: 'Nails with transversal grooves',
    primaryTerms: [],
  },

  'nail-with-spotted-erosion': {
    titleTag: 'Pitted Nails and Spotted Erosion — What It Means | Mavala Canada',
    metaDescription:
      'Small scattered depressions across the nail surface are often linked to skin conditions such as psoriasis. When to see a dermatologist, and how to support the nail meanwhile.',
    h1: 'Nails with spotted erosion',
    primaryTerms: [],
  },

  'white-or-white-spotted-nail': {
    titleTag: 'White Spots on Nails (Leuconychia) — Causes | Mavala Canada',
    metaDescription:
      'White spots on nails are usually leuconychia — minor trauma to the nail plate from a knock or a heavy-handed manicure. Not a calcium deficiency. What actually helps.',
    h1: 'White and white-spotted nails',
    primaryTerms: [],
  },

  'black-or-brown-nail': {
    titleTag: 'Black or Brown Nail Discolouration — Causes | Mavala Canada',
    metaDescription:
      'Dark nail discolouration can follow contact with dyes, chemicals or heavily pigmented polish worn without a base coat. When it warrants medical attention.',
    h1: 'Black or brown nails',
    primaryTerms: [],
  },

  // Brand sign-off received 2026-07-26 — this page is no longer held back.
  //
  // It is still NOT a paid target: "nail fungus" and "fungus" remain negative
  // keywords (they cost $27.15 on Amazon for zero orders). Earning these
  // clicks organically is the whole point.
  //
  // Division of labour with the Mava-Med PDP: that page owns the commercial
  // terms ("nail fungus treatment", "over the counter nail fungus treatment").
  // This page owns the research intent — what it is, how it spreads, how to
  // catch it early — which is the larger and less contested half of the
  // cluster. Keeping the split clean is what stops the two cannibalising.
  'nail-fungus': {
    titleTag: 'How to Treat Toenail Fungus Early — Nail Fungus | Mavala Canada',
    metaDescription:
      'Nail fungus discolours and thickens the nail plate, and it spreads between nails. How to treat toenail fungus early, why waiting makes it far harder to clear, how to prevent fungal nail infections, and when to see a professional.',
    h1: 'Nail fungus',
    primaryTerms: [
      'how to treat toenail fungus early',
      'prevent fungal nail infections',
      'stop fungal nail spreading',
      'effective onychomycosis treatment',
      'discolored nail treatment',
      'fungal nail infection',
    ],
  },
};
