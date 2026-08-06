import {CartForm, Money} from '@shopify/hydrogen';
import {useEffect, useId, useRef, useState} from 'react';
import {useFetcher} from 'react-router';

/**
 * @param {CartSummaryProps}
 */
export function CartSummary({cart, layout}) {
  const summaryId = useId();
  const discountsHeadingId = useId();
  const discountCodeInputId = useId();
  const giftCardHeadingId = useId();
  const giftCardInputId = useId();

  if (layout === 'page') {
    return (
      <div className="bg-mavala-light-gray p-6" aria-labelledby={summaryId}>
        <h2
          id={summaryId}
          className="text-lg font-medium uppercase tracking-wider mb-6"
        >
          Order Summary
        </h2>
        <div className="space-y-4 mb-6">
          <div className="flex justify-between">
            <span className="text-mavala-gray">Subtotal</span>
            <span>
              {cart?.cost?.subtotalAmount?.amount ? (
                <Money data={cart.cost.subtotalAmount} />
              ) : (
                '—'
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-mavala-gray">Shipping</span>
            <span>Calculated at checkout</span>
          </div>
        </div>
        <CartDiscounts
          discountCodes={cart?.discountCodes}
          discountsHeadingId={discountsHeadingId}
          discountCodeInputId={discountCodeInputId}
          variant="page"
        />
        <CartGiftCard
          giftCardCodes={cart?.appliedGiftCards}
          giftCardHeadingId={giftCardHeadingId}
          giftCardInputId={giftCardInputId}
          variant="page"
        />
        <div className="border-t border-gray-300 pt-4 mb-6">
          <div className="flex justify-between text-lg font-medium">
            <span>Total</span>
            <span>
              {cart?.cost?.totalAmount?.amount ? (
                <Money data={cart.cost.totalAmount} />
              ) : (
                '—'
              )}
            </span>
          </div>
        </div>
        <CartCheckoutActions checkoutUrl={cart?.checkoutUrl} variant="page" />
        <p className="text-xs text-mavala-gray text-center mt-4">
          Shipping & taxes calculated at checkout
        </p>
      </div>
    );
  }

  const className = 'cart-summary-aside';

  return (
    <div aria-labelledby={summaryId} className={className}>
      <h4 id={summaryId}>Totals</h4>
      <dl role="group" className="cart-subtotal">
        <dt>Subtotal</dt>
        <dd>
          {cart?.cost?.subtotalAmount?.amount ? (
            <Money data={cart?.cost?.subtotalAmount} />
          ) : (
            '-'
          )}
        </dd>
      </dl>
      <CartDiscounts
        discountCodes={cart?.discountCodes}
        discountsHeadingId={discountsHeadingId}
        discountCodeInputId={discountCodeInputId}
      />
      <CartGiftCard
        giftCardCodes={cart?.appliedGiftCards}
        giftCardHeadingId={giftCardHeadingId}
        giftCardInputId={giftCardInputId}
      />
      <CartCheckoutActions checkoutUrl={cart?.checkoutUrl} />
    </div>
  );
}

/**
 * @param {{checkoutUrl?: string; variant?: 'page' | 'aside'}}
 */
function CartCheckoutActions({checkoutUrl, variant = 'aside'}) {
  if (!checkoutUrl) return null;

  if (variant === 'page') {
    return (
      <a
        href={checkoutUrl}
        target="_self"
        className="block w-full btn-primary py-4 text-center"
      >
        Proceed to Checkout
      </a>
    );
  }

  return (
    <div>
      <a href={checkoutUrl} target="_self">
        <p>Continue to Checkout &rarr;</p>
      </a>
      <br />
    </div>
  );
}

/**
 * @param {{
 *   discountCodes?: CartApiQueryFragment['discountCodes'];
 *   discountsHeadingId: string;
 *   discountCodeInputId: string;
 *   variant?: 'page' | 'aside';
 * }}
 */
function CartDiscounts({
  discountCodes,
  discountsHeadingId,
  discountCodeInputId,
  variant = 'aside',
}) {
  const codes =
    discountCodes
      ?.filter((discount) => discount.applicable)
      ?.map(({code}) => code) || [];

  const pageFieldClass =
    'w-full border border-gray-200 rounded px-3 py-2 text-sm mb-2';

  return (
    <section aria-label="Discounts" className={variant === 'page' ? 'mb-4' : ''}>
      <dl hidden={!codes.length}>
        <div>
          <dt
            id={discountsHeadingId}
            className={variant === 'page' ? 'text-sm text-mavala-gray mb-1' : ''}
          >
            Discounts
          </dt>
          <UpdateDiscountForm>
            <div
              className={
                variant === 'page'
                  ? 'flex flex-wrap items-center gap-2 text-sm mb-2'
                  : 'cart-discount'
              }
              role="group"
              aria-labelledby={discountsHeadingId}
            >
              <code>{codes?.join(', ')}</code>
              &nbsp;
              <button type="submit" aria-label="Remove discount">
                Remove
              </button>
            </div>
          </UpdateDiscountForm>
        </div>
      </dl>

      <UpdateDiscountForm discountCodes={codes}>
        <div className={variant === 'page' ? 'flex flex-col gap-2' : ''}>
          <label htmlFor={discountCodeInputId} className="sr-only">
            Discount code
          </label>
          <input
            id={discountCodeInputId}
            type="text"
            name="discountCode"
            placeholder="Discount code"
            className={variant === 'page' ? pageFieldClass : undefined}
          />
          {variant === 'page' ? null : <>&nbsp;</>}
          <button
            type="submit"
            aria-label="Apply discount code"
            className={
              variant === 'page'
                ? 'text-xs uppercase tracking-wider px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 self-start'
                : undefined
            }
          >
            Apply
          </button>
        </div>
      </UpdateDiscountForm>
    </section>
  );
}

/**
 * @param {{
 *   discountCodes?: string[];
 *   children: React.ReactNode;
 * }}
 */
function UpdateDiscountForm({discountCodes, children}) {
  return (
    <CartForm
      route="/cart"
      action={CartForm.ACTIONS.DiscountCodesUpdate}
      inputs={{
        discountCodes: discountCodes || [],
      }}
    >
      {children}
    </CartForm>
  );
}

/**
 * @param {{
 *   giftCardCodes: CartApiQueryFragment['appliedGiftCards'] | undefined;
 *   giftCardHeadingId: string;
 *   giftCardInputId: string;
 *   variant?: 'page' | 'aside';
 * }}
 */
function CartGiftCard({
  giftCardCodes,
  giftCardHeadingId,
  giftCardInputId,
  variant = 'aside',
}) {
  const giftCardCodeInput = useRef(null);
  const removeButtonRefs = useRef(new Map());
  const previousCardIdsRef = useRef([]);
  const giftCardAddFetcher = useFetcher({key: 'gift-card-add'});
  const [removedCardIndex, setRemovedCardIndex] = useState(null);

  useEffect(() => {
    if (giftCardAddFetcher.data) {
      if (giftCardCodeInput.current !== null) {
        giftCardCodeInput.current.value = '';
      }
    }
  }, [giftCardAddFetcher.data]);

  useEffect(() => {
    const currentCardIds = giftCardCodes?.map((card) => card.id) || [];

    if (removedCardIndex !== null && giftCardCodes) {
      const focusTargetIndex = Math.min(
        removedCardIndex,
        giftCardCodes.length - 1,
      );
      const focusTargetCard = giftCardCodes[focusTargetIndex];
      const focusButton = focusTargetCard
        ? removeButtonRefs.current.get(focusTargetCard.id)
        : null;

      if (focusButton) {
        focusButton.focus();
      } else if (giftCardCodeInput.current) {
        giftCardCodeInput.current.focus();
      }

      setRemovedCardIndex(null);
    }

    previousCardIdsRef.current = currentCardIds;
  }, [giftCardCodes, removedCardIndex]);

  const handleRemoveClick = (cardId) => {
    const index = previousCardIdsRef.current.indexOf(cardId);
    if (index !== -1) {
      setRemovedCardIndex(index);
    }
  };

  const pageInputClass =
    'w-full border border-gray-200 rounded px-3 py-2 text-sm mb-2';

  return (
    <section
      aria-label="Gift cards"
      className={variant === 'page' ? 'mb-4' : ''}
    >
      {giftCardCodes && giftCardCodes.length > 0 && (
        <dl>
          <dt
            id={giftCardHeadingId}
            className={variant === 'page' ? 'text-sm text-mavala-gray mb-1' : ''}
          >
            Applied Gift Card(s)
          </dt>
          {giftCardCodes.map((giftCard) => (
            <dd
              key={giftCard.id}
              className={variant === 'page' ? 'text-sm mb-1' : 'cart-discount'}
            >
              <RemoveGiftCardForm
                giftCardId={giftCard.id}
                lastCharacters={giftCard.lastCharacters}
                onRemoveClick={() => handleRemoveClick(giftCard.id)}
                buttonRef={(el) => {
                  if (el) {
                    removeButtonRefs.current.set(giftCard.id, el);
                  } else {
                    removeButtonRefs.current.delete(giftCard.id);
                  }
                }}
              >
                <code>***{giftCard.lastCharacters}</code>
                &nbsp;
                <Money data={giftCard.amountUsed} />
              </RemoveGiftCardForm>
            </dd>
          ))}
        </dl>
      )}

      <AddGiftCardForm fetcherKey="gift-card-add">
        <div className={variant === 'page' ? 'flex flex-col gap-2' : ''}>
          <label htmlFor={giftCardInputId} className="sr-only">
            Gift card code
          </label>
          <input
            id={giftCardInputId}
            type="text"
            name="giftCardCode"
            placeholder="Gift card code"
            ref={giftCardCodeInput}
            className={variant === 'page' ? pageInputClass : undefined}
          />
          {variant === 'page' ? null : <>&nbsp;</>}
          <button
            type="submit"
            disabled={giftCardAddFetcher.state !== 'idle'}
            aria-label="Apply gift card code"
            className={
              variant === 'page'
                ? 'text-xs uppercase tracking-wider px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 self-start'
                : undefined
            }
          >
            Apply
          </button>
        </div>
      </AddGiftCardForm>
    </section>
  );
}

/**
 * @param {{
 *   fetcherKey?: string;
 *   children: React.ReactNode;
 * }}
 */
function AddGiftCardForm({fetcherKey, children}) {
  return (
    <CartForm
      fetcherKey={fetcherKey}
      route="/cart"
      action={CartForm.ACTIONS.GiftCardCodesAdd}
    >
      {children}
    </CartForm>
  );
}

/**
 * @param {{
 *   giftCardId: string;
 *   lastCharacters: string;
 *   children: React.ReactNode;
 *   onRemoveClick?: () => void;
 *   buttonRef?: (el: HTMLButtonElement | null) => void;
 * }}
 */
function RemoveGiftCardForm({
  giftCardId,
  lastCharacters,
  children,
  onRemoveClick,
  buttonRef,
}) {
  return (
    <CartForm
      route="/cart"
      action={CartForm.ACTIONS.GiftCardCodesRemove}
      inputs={{
        giftCardCodes: [giftCardId],
      }}
    >
      {children}
      &nbsp;
      <button
        type="submit"
        aria-label={`Remove gift card ending in ${lastCharacters}`}
        onClick={onRemoveClick}
        ref={buttonRef}
      >
        Remove
      </button>
    </CartForm>
  );
}

/**
 * @typedef {{
 *   cart: OptimisticCart<CartApiQueryFragment | null>;
 *   layout: CartLayout;
 * }} CartSummaryProps
 */

/** @typedef {import('storefrontapi.generated').CartApiQueryFragment} CartApiQueryFragment */
/** @typedef {import('~/components/CartMain').CartLayout} CartLayout */
/** @typedef {import('@shopify/hydrogen').OptimisticCart} OptimisticCart */
