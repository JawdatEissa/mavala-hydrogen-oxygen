import {PROD_ORIGIN, originFor} from '~/lib/seo';

/**
 * Serve /llms.txt — a markdown index of the most useful, citable pages
 * for LLMs to ingest in a single fetch.
 *
 * URLs are derived from the actual route tree and Storefront handles.
 * Hero product handles are verified against the Storefront API at request
 * time; any that can't be resolved are dropped rather than shipped broken.
 *
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context}) {
  const origin = originFor(request);
  const {storefront} = context;

  const heroHandles = [
    {handle: 'mavala-scientifique', label: 'Mavala Scientifique Nail Hardener', tagline: 'the original 1959 hardener.'},
    {handle: 'mavala-scientifique-k', label: 'Mavala Scientifique K+ Keratin Hardener', tagline: 'for soft, splitting nails.'},
    {handle: 'mava-strong', label: 'Mava-Strong Fortifying Base Coat', tagline: 'strengthens and protects.'},
    {handle: 'nailactan-cream', label: 'Nailactan Nutritive Nail Cream', tagline: 'for damaged, dry, brittle nails.'},
    {handle: 'mavaderma', label: 'Mavaderma Nail Growth Oil', tagline: 'supports nail growth.'},
    {handle: 'mavala-stop', label: 'Mavala Stop', tagline: 'bitter-taste polish to help stop nail biting.'},
    {handle: 'double-lash', label: 'Double-Lash', tagline: 'night treatment for lashes and brows.'},
    {handle: 'mava-flex-serum', label: 'Mava-Flex Serum', tagline: 'flexible nail care serum.'},
  ];

  const verifiedHeroes = [];
  try {
    const results = await Promise.allSettled(
      heroHandles.map((h) =>
        storefront.query(PRODUCT_HANDLE_CHECK, {variables: {handle: h.handle}}),
      ),
    );
    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      if (r.status === 'fulfilled' && r.value?.product?.handle) {
        verifiedHeroes.push(heroHandles[i]);
      }
    }
  } catch {
    // If the batch fails, include all heroes with best-effort handles
    verifiedHeroes.push(...heroHandles);
  }

  const heroLines = verifiedHeroes.map(
    (h) => `- [${h.label}](${origin}/products/${h.handle}): ${h.tagline}`,
  );

  const body = `# MAVALA Switzerland (Canada Storefront)

> Independent Swiss laboratory of nail, hand, and eye care, founded in 1959 in Geneva by Madeleine Van Landeghem. This is the official Canadian storefront operated by Vanir Merchants Incorporated. Products are developed and manufactured in Switzerland; the brand is cruelty-free and sold in approximately 100 countries.

## Brand
- [About MAVALA](${origin}/about): brand story, Swiss heritage, company values.
- [The Brand](${origin}/the-brand): MAVALA heritage, 1959 founding, Swiss laboratory.

## Hero Products
${heroLines.join('\n')}

## Categories
- [Nail Care](${origin}/nail-care): treatments for damaged, soft, splitting nails.
- [Nail Color (Mini Polishes)](${origin}/color): over 300 shades in iconic 5ml format.
- [Hand Care](${origin}/hand-care): Swiss hand creams and treatments.
- [Eye & Lash Care](${origin}/eye-beauty): ophthalmologically tested eye care and lash treatments.
- [Foot Care](${origin}/foot-care): Swiss foot care for smooth, soft feet.
- [Face & Lips](${origin}/face-lips): skincare, lip balms, and beauty products.

## Help
- [Shipping & Returns](${origin}/shipping-info): delivery information and return policy.
- [Privacy Policy](${origin}/privacy-policy): data handling and privacy.
- [Terms & Conditions](${origin}/terms-and-conditions): terms of service.
- [Where to Buy](${origin}/where-to-buy): find MAVALA products in Canada.

## Blog
- [Beauty & Wellness Blog](${origin}/blog): expert tips, tutorials, and nail care advice.
`.trim();

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}

const PRODUCT_HANDLE_CHECK = `#graphql
  query LlmsProductCheck($handle: String!) {
    product(handle: $handle) {
      handle
    }
  }
`;

/** @typedef {import('./+types/[llms.txt]').Route} Route */
