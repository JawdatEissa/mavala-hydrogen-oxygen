import {data} from 'react-router';

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context}) {
  const url = new URL(request.url);
  const handle = String(url.searchParams.get('handle') || '').trim();

  if (!handle) {
    return data({ok: false, error: 'Missing handle'}, {status: 400});
  }

  const {storefront} = context;
  const {product} = await storefront.query(SHADE_VARIANT_BY_HANDLE_QUERY, {
    variables: {handle},
  });

  const variant = product?.selectedOrFirstAvailableVariant;
  if (!product?.handle || !variant?.id) {
    return data({ok: false, handle, error: 'Shade product not found'}, {status: 404});
  }

  return data({
    ok: true,
    handle: product.handle,
    shade: {
      id: variant.id,
      title: variant.title,
      availableForSale: variant.availableForSale,
      quantityAvailable: variant.quantityAvailable ?? null,
      price: variant.price,
      product: {title: product.title, handle: product.handle},
    },
  });
}

const SHADE_VARIANT_BY_HANDLE_QUERY = `#graphql
  query ShadeVariantByHandle(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      handle
      title
      selectedOrFirstAvailableVariant(ignoreUnknownOptions: true) {
        id
        title
        availableForSale
        quantityAvailable
        price {
          amount
          currencyCode
        }
      }
    }
  }
`;

/** @typedef {import('./+types/api.shade-variant').Route} Route */
