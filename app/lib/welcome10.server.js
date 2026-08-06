/** Site-wide welcome discount — keep in sync with Shopify Admin. */
export const WELCOME10_CODE = 'WELCOME10';

const DISCOUNT_CODE_INVALID_WARNINGS = new Set([
  'DISCOUNT_NOT_FOUND',
  'DISCOUNT_CURRENTLY_INACTIVE',
]);

const BOT_UA =
  /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|semrushbot|ahrefsbot|mj12bot|petalbot/i;

/**
 * Attach WELCOME10 to the session cart when it is not already present.
 * Mirrors the resilient apply logic in app/routes/discount.$code.jsx.
 *
 * @param {import('@shopify/hydrogen').CartHandler} cart
 * @param {import('@shopify/hydrogen').CartReturn | null} cartData
 * @param {Request} request
 * @returns {Promise<{cart: import('@shopify/hydrogen').CartReturn | null; headers: Headers | null}>}
 */
export async function ensureWelcome10Discount(cart, cartData, request) {
  const ua = request.headers.get('user-agent') || '';
  if (BOT_UA.test(ua)) {
    return {cart: cartData, headers: null};
  }

  const pathname = new URL(request.url).pathname;
  if (pathname.startsWith('/discount/')) {
    return {cart: cartData, headers: null};
  }

  const existingCodes = (cartData?.discountCodes ?? [])
    .map((entry) => entry?.code)
    .filter(Boolean);

  if (
    existingCodes.some(
      (code) => code.toUpperCase() === WELCOME10_CODE.toUpperCase(),
    )
  ) {
    return {cart: cartData, headers: null};
  }

  const codesToApply = [...existingCodes, WELCOME10_CODE];

  try {
    let result;

    if (cartData?.id) {
      result = await cart.updateDiscountCodes(codesToApply);
      if (result?.errors?.length) {
        console.warn(
          '[welcome10] updateDiscountCodes errors, retrying with cart.create:',
          JSON.stringify(result.errors),
        );
        result = await cart.create({discountCodes: [WELCOME10_CODE]});
      }
    } else {
      result = await cart.create({discountCodes: [WELCOME10_CODE]});
    }

    const codeInvalid = (result?.warnings ?? []).some((warning) =>
      DISCOUNT_CODE_INVALID_WARNINGS.has(warning.code),
    );
    if (codeInvalid || !result?.cart?.id) {
      if (codeInvalid) {
        console.warn(
          '[welcome10] Code invalid:',
          WELCOME10_CODE,
          JSON.stringify(result?.warnings),
        );
      }
      return {cart: cartData, headers: null};
    }

    return {cart: result.cart, headers: cart.setCartId(result.cart.id)};
  } catch (err) {
    console.error('[welcome10] auto-apply failed:', err);
    return {cart: cartData, headers: null};
  }
}
