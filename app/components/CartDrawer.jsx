import {Suspense, useEffect, useState} from 'react';
import {Await, useFetcher, useRouteLoaderData} from 'react-router';
import {CartForm, Image, Money, useOptimisticCart} from '@shopify/hydrogen';
import {useAside} from '~/components/Aside';

export function CartDrawer() {
  const {type, close} = useAside();
  const isOpen = type === 'cart';
  const [animationStage, setAnimationStage] = useState(0);
  const rootData = useRouteLoaderData('root');

  useEffect(() => {
    if (isOpen) {
      setAnimationStage(1);
      const timer = setTimeout(() => setAnimationStage(2), 250);
      return () => clearTimeout(timer);
    }
    setAnimationStage(0);
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') close();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.documentElement.style.overflow = 'clip';
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.documentElement.style.overflow = '';
    };
  }, [isOpen, close]);

  if (!isOpen && animationStage === 0) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[10020] ${
          animationStage >= 1
            ? 'bg-black/40 backdrop-blur-[2px]'
            : 'bg-transparent pointer-events-none'
        }`}
        style={{
          transition:
            animationStage >= 1
              ? 'background-color 0.35s ease-out, backdrop-filter 0.35s ease-out'
              : 'background-color 0.15s ease-in, backdrop-filter 0.15s ease-in',
        }}
        onClick={close}
        role="presentation"
      />

      {/* Panel */}
      <div
        aria-modal
        role="dialog"
        aria-label="My basket"
        className="fixed top-0 right-0 h-full z-[10030] flex flex-col overflow-hidden rounded-l-2xl bg-white shadow-2xl ring-1 ring-black/5"
        style={{
          transform: animationStage === 0 ? 'translateX(100%)' : 'translateX(0)',
          width:
            animationStage === 0
              ? '0px'
              : animationStage === 1
                ? '320px'
                : 'min(420px, 100vw)',
          transition:
            animationStage >= 1
              ? 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1), width 0.35s cubic-bezier(0.32, 0.72, 0, 1)'
              : 'transform 0.2s ease-in, width 0.15s ease-in',
        }}
      >
        {/* Header */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-base font-medium text-[#272724]">My basket</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close basket"
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable items (banner lives inside so it shares the same resolved cart) */}
        <div
          className="min-h-0 flex-1 overflow-y-auto"
          style={{
            opacity: animationStage === 2 ? 1 : 0,
            transition:
              animationStage >= 1
                ? 'opacity 0.25s ease-out 0.15s'
                : 'opacity 0.1s ease-in',
          }}
        >
          <Suspense
            fallback={
              <div className="px-5 py-8 text-center text-sm text-gray-400">
                Loading basket…
              </div>
            }
          >
            <Await resolve={rootData?.cart}>
              {(cart) => (
                <CartDrawerItems
                  cart={cart}
                  onClose={close}
                  animationStage={animationStage}
                />
              )}
            </Await>
          </Suspense>
        </div>

        {/* Footer */}
        <Suspense fallback={null}>
          <Await resolve={rootData?.cart}>
            {(cart) => (
              <CartDrawerFooter cart={cart} animationStage={animationStage} />
            )}
          </Await>
        </Suspense>
      </div>
    </>
  );
}

/**
 * @param {{ cart: CartApiQueryFragment | null; onClose: () => void; animationStage: number }}
 */
function CartDrawerItems({cart: originalCart, onClose, animationStage}) {
  const cart = useOptimisticCart(originalCart);
  const lineNodes = cart?.lines?.nodes ?? [];
  const visibleLines = lineNodes.filter(
    (line) =>
      !('parentRelationship' in line && line.parentRelationship?.parent),
  );

  if (!visibleLines.length) {
    return (
      <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
        <svg
          className="mb-5 h-12 w-12 text-gray-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
        <p className="mb-5 text-sm text-gray-400">Your basket is empty</p>
        <button
          type="button"
          onClick={onClose}
          className="text-xs uppercase tracking-widest text-[#272724] underline underline-offset-4"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-100 px-5">
      {visibleLines.map((line, index) => (
        <CartDrawerItem
          key={line.id}
          line={line}
          index={index}
          animationStage={animationStage}
        />
      ))}
    </ul>
  );
}

/**
 * @param {{ line: any; index: number; animationStage: number }}
 */
function CartDrawerItem({line, index, animationStage}) {
  const {id, quantity, merchandise, cost, isOptimistic} = line;
  const {product, title: variantTitle, image} = merchandise;
  const prevQty = Math.max(1, quantity - 1);
  const nextQty = quantity + 1;
  const itemDelay = Math.min(index * 60, 240) + 120;
  const displayName =
    variantTitle && variantTitle !== 'Default Title' ? variantTitle : product.title;
  const showProductTitle = displayName !== product.title;

  return (
    <li
      className="flex gap-3 py-4"
      style={{
        opacity: animationStage === 2 ? 1 : 0,
        transform: animationStage === 2 ? 'translateY(0)' : 'translateY(10px)',
        transition:
          animationStage >= 1
            ? `opacity 0.22s ease-out ${itemDelay}ms, transform 0.28s cubic-bezier(0.32, 0.72, 0, 1) ${itemDelay}ms`
            : 'opacity 0.1s ease-in, transform 0.1s ease-in',
      }}
    >
      {/* Thumbnail */}
      <div className="h-[72px] w-[60px] flex-shrink-0 overflow-hidden rounded bg-[#f5f5f5] flex items-center justify-center">
        {image ? (
          <Image
            alt={product.title}
            data={image}
            width={60}
            height={72}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <svg
            className="h-6 w-6 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        )}
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1">
        {/* Category + price */}
        <div className="flex items-start justify-between gap-2">
          {product.productType ? (
            <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
              {product.productType}
            </span>
          ) : (
            <span />
          )}
          <span className="flex-shrink-0 text-sm font-medium text-[#272724]">
            {cost?.totalAmount ? <Money data={cost.totalAmount} /> : null}
          </span>
        </div>

        {/* Product name */}
        <p className="mt-0.5 text-sm font-medium leading-tight text-[#272724]">
          {displayName}
        </p>

        {/* Secondary label */}
        {showProductTitle ? (
          <p className="mt-0.5 text-xs text-gray-500">{product.title}</p>
        ) : null}

        {/* Qty controls + delete */}
        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center rounded border border-gray-200">
            <CartLineUpdateButton
              lines={[{id, quantity: prevQty}]}
              disabled={quantity <= 1 || !!isOptimistic}
            >
              <button
                type="submit"
                aria-label="Decrease quantity"
                disabled={quantity <= 1 || !!isOptimistic}
                className="flex h-7 w-7 items-center justify-center text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900 disabled:opacity-30"
              >
                <svg
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M20 12H4"
                  />
                </svg>
              </button>
            </CartLineUpdateButton>

            <span className="w-7 text-center text-sm tabular-nums text-[#272724]">
              {quantity}
            </span>

            <CartLineUpdateButton
              lines={[{id, quantity: nextQty}]}
              disabled={!!isOptimistic}
            >
              <button
                type="submit"
                aria-label="Increase quantity"
                disabled={!!isOptimistic}
                className="flex h-7 w-7 items-center justify-center text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900 disabled:opacity-30"
              >
                <svg
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
            </CartLineUpdateButton>
          </div>

          {/* Delete */}
          <CartLineRemoveButton lineId={id} disabled={!!isOptimistic} />
        </div>
      </div>
    </li>
  );
}

/**
 * @param {{ cart: CartApiQueryFragment | null; animationStage: number }}
 */
function CartDrawerFooter({cart: originalCart, animationStage}) {
  const cart = useOptimisticCart(originalCart);
  const checkoutUrl = cart?.checkoutUrl;
  const total = cart?.cost?.totalAmount;
  const hasItems = (cart?.totalQuantity ?? 0) > 0;

  if (!hasItems) return null;

  return (
    <div
      className="flex-shrink-0 border-t border-gray-100 bg-white px-5 pb-5 pt-4"
      style={{
        opacity: animationStage === 2 ? 1 : 0,
        transform: animationStage === 2 ? 'translateY(0)' : 'translateY(8px)',
        transition:
          animationStage >= 1
            ? 'opacity 0.25s ease-out 0.2s, transform 0.3s cubic-bezier(0.32, 0.72, 0, 1) 0.2s'
            : 'opacity 0.1s ease-in, transform 0.1s ease-in',
      }}
    >
      <a
        href={checkoutUrl ?? '/cart'}
        className="flex w-full items-center justify-center gap-2 rounded bg-[#272724] px-5 py-3.5 text-[13px] font-light uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-90"
      >
        <span>·</span>
        <span>Finalize my order</span>
        {total ? (
          <>
            <span>·</span>
            <Money data={total} />
          </>
        ) : null}
      </a>
      <p className="mt-2.5 text-center text-[11px] text-gray-400">
        Promo code and shipping cost calculation in the next step
      </p>
    </div>
  );
}

/**
 * @param {{ lines: Array<{id: string; quantity: number}>; children: React.ReactNode; disabled?: boolean }}
 */
function CartLineUpdateButton({lines, children, disabled}) {
  return (
    <CartForm
      fetcherKey={`update-${lines.map((l) => l.id).join('-')}`}
      route="/cart"
      action={CartForm.ACTIONS.LinesUpdate}
      inputs={{lines}}
    >
      {children}
    </CartForm>
  );
}

/**
 * @param {{ lineId: string; disabled: boolean }}
 */
function CartLineRemoveButton({lineId, disabled}) {
  const fetcher = useFetcher({key: `remove-${lineId}`});
  const isRemoving = fetcher.state !== 'idle';

  return (
    <CartForm
      fetcherKey={`remove-${lineId}`}
      route="/cart"
      action={CartForm.ACTIONS.LinesRemove}
      inputs={{lineIds: [lineId]}}
    >
      <button
        type="submit"
        disabled={disabled || isRemoving}
        aria-label="Remove item"
        className="flex h-7 w-7 items-center justify-center rounded text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-30"
      >
        {isRemoving ? (
          <svg
            className="h-3.5 w-3.5 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.75}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        )}
      </button>
    </CartForm>
  );
}

/** @typedef {import('storefrontapi.generated').CartApiQueryFragment} CartApiQueryFragment */
