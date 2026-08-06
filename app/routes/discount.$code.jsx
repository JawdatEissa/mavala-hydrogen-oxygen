import {redirect} from 'react-router';

const DISCOUNT_CODE_INVALID_WARNINGS = new Set([
  'DISCOUNT_NOT_FOUND',
  'DISCOUNT_CURRENTLY_INACTIVE',
]);

/**
 * Applies a discount code from the URL, then redirects to the target page.
 * WELCOME10 is also auto-applied site-wide in the root loader; this route
 * remains for /discount/:code landing URLs (e.g. Google Ads).
 *
 * @example
 * /discount/WELCOME10?redirect=/products
 *
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context, params}) {
  const {cart} = context;
  const {code} = params;

  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  let redirectParam =
    searchParams.get('redirect') || searchParams.get('return_to') || '/';

  try {
    const requestOrigin = new URL(request.url).origin;
    const parsed = new URL(redirectParam, requestOrigin);
    if (parsed.origin !== requestOrigin) {
      redirectParam = '/';
    }
  } catch {
    redirectParam = '/';
  }

  searchParams.delete('redirect');
  searchParams.delete('return_to');
  searchParams.delete('welcome');

  const [path, existingQs] = redirectParam.split('?');
  const remainingQs = searchParams.toString();
  const merged = [existingQs, remainingQs].filter(Boolean).join('&');
  const redirectTo = merged ? `${path}?${merged}` : path;

  if (!code) {
    return redirect(redirectTo);
  }

  const headers = new Headers();
  let cartResult = null;

  try {
    const existingCart = await cart.get();
    let result;

    if (existingCart?.id) {
      result = await cart.updateDiscountCodes([code]);
      if (result?.errors?.length) {
        console.warn(
          '[discount] updateDiscountCodes errors, retrying with cart.create:',
          JSON.stringify(result.errors),
        );
        result = await cart.create({discountCodes: [code]});
      }
    } else {
      result = await cart.create({discountCodes: [code]});
    }

    cartResult = result?.cart ?? null;

    const codeInvalid = (result?.warnings ?? []).some((warning) =>
      DISCOUNT_CODE_INVALID_WARNINGS.has(warning.code),
    );
    if (codeInvalid) {
      console.warn(
        '[discount] Code invalid:',
        code,
        JSON.stringify(result?.warnings),
      );
    }
  } catch (err) {
    console.error('[discount] Cart mutation threw for code:', code, err);
  }

  if (cartResult?.id) {
    cart.setCartId(cartResult.id).forEach((value, key) => {
      headers.append(key, value);
    });
  }

  return redirect(redirectTo, {
    status: 303,
    headers,
  });
}

/** @typedef {import('./+types/discount.$code').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
