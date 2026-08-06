import {useLoaderData, data} from 'react-router';
import {Analytics, CartForm} from '@shopify/hydrogen';
import {CartMain} from '~/components/CartMain';
import {GIFT_THRESHOLD_AMOUNT} from '~/config/shipping';

// ─── Free-gift auto-add/remove ───────────────────────────────────────────────
const FREE_GIFT_PRODUCT_GID = 'gid://shopify/Product/10358003269931';
const FREE_GIFT_THRESHOLD_CAD = GIFT_THRESHOLD_AMOUNT;

/**
 * PREFERRED: set this to the variant GID and the Storefront query is skipped
 * entirely — no publication-status dependency.
 *
 * How to find it:
 *   Shopify Admin → Products → Free Gift → click the variant row
 *   URL ends in /variants/XXXXXXXXXX → GID is gid://shopify/ProductVariant/XXXXXXXXXX
 *
 * Leave as '' to fall back to the dynamic Storefront API lookup (requires the
 * product to be published on the Hydrogen / custom-storefront sales channel).
 */
const FREE_GIFT_VARIANT_GID = '';

const FREE_GIFT_PRODUCT_QUERY = `#graphql
  query FreeGiftVariant($id: ID!) {
    product(id: $id) {
      variants(first: 1) {
        nodes { id }
      }
    }
  }
`;

/**
 * After every cart mutation, ensure the free gift is present iff the cart
 * subtotal of regular items meets the free-gift threshold (GIFT_THRESHOLD_AMOUNT).
 *
 * Variant resolution order:
 *   1. FREE_GIFT_VARIANT_GID constant (hardcoded — most reliable)
 *   2. Storefront API product query by product GID (requires product to be
 *      published on the Hydrogen sales channel in Shopify Admin)
 *
 * All steps log to console so failures are visible in dev-server output and
 * Cloudflare / Oxygen worker logs.
 *
 * @param {object} cartHandler  context.cart
 * @param {object} storefront   context.storefront
 * @param {object|null} currentCart  cart from the latest mutation result
 */
async function handleFreeGiftLogic(cartHandler, storefront, currentCart) {
  if (!currentCart) {
    console.log('[FreeGift] no cart in mutation result — skipping');
    return null;
  }

  const lines = currentCart?.lines?.nodes ?? [];

  // Identify the gift line by product GID (not handle — handle can vary).
  const freeGiftLine = lines.find(
    (l) => l.merchandise?.product?.id === FREE_GIFT_PRODUCT_GID,
  );

  // Exclude the gift's own line cost so it never inflates the comparison.
  const rawSubtotal = parseFloat(
    currentCart?.cost?.subtotalAmount?.amount ?? '0',
  );
  const giftLineCost = freeGiftLine
    ? parseFloat(freeGiftLine.cost?.totalAmount?.amount ?? '0')
    : 0;
  const regularSubtotal = rawSubtotal - giftLineCost;

  console.log(
    `[FreeGift] subtotal=$${regularSubtotal.toFixed(2)} | giftInCart=${!!freeGiftLine} | lines=${lines.length}`,
  );

  // ── Add gift ──────────────────────────────────────────────────────────────
  if (regularSubtotal >= FREE_GIFT_THRESHOLD_CAD && !freeGiftLine) {
    // 1. Try the hardcoded variant GID first (fastest, no API call).
    let variantId = FREE_GIFT_VARIANT_GID || null;

    // 2. Fall back to a Storefront API lookup.
    if (!variantId) {
      console.log('[FreeGift] FREE_GIFT_VARIANT_GID not set — querying Storefront API');
      try {
        const {product} = await storefront.query(FREE_GIFT_PRODUCT_QUERY, {
          variables: {id: FREE_GIFT_PRODUCT_GID},
        });
        console.log('[FreeGift] Storefront product result:', JSON.stringify(product));
        variantId = product?.variants?.nodes?.[0]?.id ?? null;
      } catch (err) {
        console.error('[FreeGift] Storefront query threw:', err?.message ?? String(err));
        return null;
      }
    }

    if (!variantId) {
      console.error(
        '[FreeGift] Could not resolve variant ID.\n' +
          '  → Either set FREE_GIFT_VARIANT_GID in cart.jsx (recommended)\n' +
          '  → Or publish the "Free Gift" product to the Hydrogen sales channel in Shopify Admin.',
      );
      return null;
    }

    console.log('[FreeGift] Adding gift — variantId:', variantId);
    const addResult = await cartHandler.addLines([
      {merchandiseId: variantId, quantity: 1},
    ]);
    console.log(
      '[FreeGift] addLines result — cartId:',
      addResult?.cart?.id ?? 'null',
      '| errors:',
      JSON.stringify(addResult?.errors ?? []),
    );
    return addResult?.cart ?? null;
  }

  // ── Remove gift ───────────────────────────────────────────────────────────
  if (regularSubtotal < FREE_GIFT_THRESHOLD_CAD && freeGiftLine) {
    console.log('[FreeGift] Below threshold — removing gift line:', freeGiftLine.id);
    const removeResult = await cartHandler.removeLines([freeGiftLine.id]);
    return removeResult?.cart ?? null;
  }

  return null; // no change needed
}
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Shopping Cart | MAVALA Switzerland'},
    {name: 'robots', content: 'noindex, nofollow'},
  ];
};

/**
 * @type {HeadersFunction}
 */
export const headers = ({actionHeaders}) => actionHeaders;

/**
 * @param {Route.ActionArgs}
 */
export async function action({request, context}) {
  const {cart, storefront} = context;

  const formData = await request.formData();

  const {action, inputs} = CartForm.getFormInput(formData);

  if (!action) {
    throw new Error('No action provided');
  }

  let status = 200;
  let result;

  switch (action) {
    case CartForm.ACTIONS.LinesAdd:
      console.log('[Cart] LinesAdd — lines received:', JSON.stringify(inputs.lines));
      result = await cart.addLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesUpdate:
      result = await cart.updateLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesRemove:
      result = await cart.removeLines(inputs.lineIds);
      break;
    case CartForm.ACTIONS.DiscountCodesUpdate: {
      const formDiscountCode = inputs.discountCode;

      // User inputted discount code
      const discountCodes = formDiscountCode ? [formDiscountCode] : [];

      // Combine discount codes already applied on cart
      discountCodes.push(...inputs.discountCodes);

      result = await cart.updateDiscountCodes(discountCodes);
      break;
    }
    case CartForm.ACTIONS.GiftCardCodesAdd: {
      const formGiftCardCode = inputs.giftCardCode;

      const giftCardCodes = formGiftCardCode ? [formGiftCardCode] : [];

      result = await cart.addGiftCardCodes(giftCardCodes);
      break;
    }
    case CartForm.ACTIONS.GiftCardCodesRemove: {
      const appliedGiftCardIds = inputs.giftCardCodes;
      result = await cart.removeGiftCardCodes(appliedGiftCardIds);
      break;
    }
    case CartForm.ACTIONS.BuyerIdentityUpdate: {
      result = await cart.updateBuyerIdentity({
        ...inputs.buyerIdentity,
      });
      break;
    }
    default:
      throw new Error(`${action} cart action is not defined`);
  }

  const cartId = result?.cart?.id;
  const headers = cartId ? cart.setCartId(result.cart.id) : new Headers();
  const {cart: cartResult, errors, warnings} = result;

  // Auto-add / auto-remove the free gift based on current subtotal.
  // If a change was made, use the latest cart so the UI reflects it immediately.
  const giftUpdatedCart = await handleFreeGiftLogic(cart, storefront, cartResult);
  const finalCart = giftUpdatedCart ?? cartResult;

  const redirectTo = formData.get('redirectTo') ?? null;
  if (typeof redirectTo === 'string') {
    status = 303;
    headers.set('Location', redirectTo);
  }

  return data(
    {
      cart: finalCart,
      errors,
      warnings,
      analytics: {
        cartId,
      },
    },
    {status, headers},
  );
}

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({context}) {
  const {cart} = context;
  return await cart.get();
}

export default function Cart() {
  /** @type {LoaderReturnData} */
  const cart = useLoaderData();

  return (
    <div className="cart mavala-cart-route">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 pb-24 md:pb-12">
        <h1 className="text-3xl font-display font-light tracking-[0.15em] uppercase text-center mb-8">
          Shopping Cart
        </h1>
        <CartMain layout="page" cart={cart} />
      </div>
      <Analytics.CartView />
    </div>
  );
}

/** @typedef {import('react-router').HeadersFunction} HeadersFunction */
/** @typedef {import('./+types/cart').Route} Route */
/** @typedef {import('@shopify/hydrogen').CartQueryDataReturn} CartQueryDataReturn */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof action>} ActionReturnData */
