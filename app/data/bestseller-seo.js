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
  'mavala-stop': {
    titleTag:
      'Bitter Nail Polish to Stop Nail Biting: Mavala Stop | Mavala Canada',
    metaDescription:
      'Mavala Stop is a bitter, clear, dermatologically tested nail polish that helps break nail-biting and thumb-sucking habits. Safe for adults and children 3+. Swiss-made since 1959. Free shipping over $75.',
    h1Override: 'Mavala Stop: Bitter Nail Polish to End Nail Biting',
    category: 'Health & Beauty > Personal Care > Nail Care > Nail Polish',
  },

  'mavala-scientifique-k': {
    titleTag:
      'Nail Hardener for Weak, Peeling Nails: Scientifique K+ | Mavala Canada',
    metaDescription:
      'Scientifique K+ is the original Swiss nail hardener for weak, brittle, soft, splitting and peeling nails. Invisible water-based formula. Made in Switzerland since 1959. Free shipping over $75.',
    h1Override:
      'Scientifique K+ Nail Hardener for Peeling and Brittle Nails',
    category:
      'Health & Beauty > Personal Care > Nail Care > Nail Treatments',
  },

  'nailactan-1': {
    titleTag:
      'Cuticle & Nail Cream for Damaged Nails: Nailactan | Mavala Canada',
    metaDescription:
      'Nailactan is a rich nutritive cream that conditions cuticles and repairs dry, brittle, damaged nails. Swiss-formulated, dermatologically tested. 15 ml. Free shipping over $75 at Mavala Canada.',
    h1Override:
      'Nailactan: Nutritive Cream for Damaged Nails and Dry Cuticles',
    category:
      'Health & Beauty > Personal Care > Nail Care > Cuticle Cream & Oil',
  },

  'double-lash': {
    titleTag:
      'Prostaglandin-Free Eyelash Serum: Double Lash | Mavala Canada',
    metaDescription:
      'Mavala Double Lash is a nutritive eyelash serum with no prostaglandin analogues, no risk of iris discolouration or eyelid darkening. Swiss-made. Free shipping over $75.',
    h1Override:
      'Double Lash: Prostaglandin-Free Eyelash Growth Serum',
    category:
      'Health & Beauty > Personal Care > Cosmetics > Eye Makeup > Mascara & Lash Care',
  },

  'nail-white-crayon': {
    titleTag:
      'White Nail Pencil for a No-Polish French Manicure | Mavala Canada',
    metaDescription:
      'Mavala Nail White Crayon gives you a natural French manicure under your nail tips, with no polish and no drying time. Wax-based, 1.6 g. Swiss-made. Free shipping over $75.',
    h1Override:
      'Nail White Crayon: A Natural French Manicure Without Polish',
    category: 'Health & Beauty > Personal Care > Nail Care > Manicure Tools',
  },

  'double-brow': {
    titleTag:
      'Prostaglandin-Free Eyebrow Serum for Fuller Brows: Double-Brow | Mavala Canada',
    metaDescription:
      'Double-Brow is a peptide-based eyebrow serum that revives thin, over-plucked or sparse brows, formulated without prostaglandin analogues. 4.5 ml. Swiss-made. Free shipping over $75.',
    h1Override:
      'Double-Brow: Prostaglandin-Free Eyebrow Growth Serum',
    category:
      'Health & Beauty > Personal Care > Cosmetics > Eye Makeup > Eyebrow Enhancers',
  },
};
