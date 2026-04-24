import {CartForm, Image, Money} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';
import {Link, useFetcher} from 'react-router';
import {useRef} from 'react';
import {ProductPrice} from './ProductPrice';
import {useAside} from './Aside';

/**
 * @param {{
 *   layout: CartLayout;
 *   line: CartLine;
 *   childrenMap: LineItemChildrenMap;
 * }}
 */
export function CartLineItem({layout, line, childrenMap}) {
  if (layout === 'page') {
    return (
      <CartLineItemPage line={line} childrenMap={childrenMap} />
    );
  }
  return (
    <CartLineItemAside line={line} childrenMap={childrenMap} />
  );
}

/**
 * @param {{
 *   line: CartLine;
 *   childrenMap: LineItemChildrenMap;
 * }}
 */
function CartLineItemPage({line, childrenMap}) {
  const {id, merchandise} = line;
  const {product, title, image, selectedOptions} = merchandise;
  const lineItemUrl = useVariantUrl(product.handle, selectedOptions);
  const lineItemChildren = childrenMap[id];
  const childrenLabelId = `cart-line-children-${id}`;
  const displayName = title && title !== 'Default Title' ? title : product.title;
  const showProductTitle = displayName !== product.title;

  return (
    <li className="border-b border-gray-100 pb-6 list-none">
      <div className="flex flex-col gap-4 lg:hidden">
        <div className="flex gap-4">
          <Link
            prefetch="intent"
            to={lineItemUrl}
            className="shrink-0 w-20 h-24 bg-[#f5f5f5] rounded-[3px] overflow-hidden flex items-center justify-center"
          >
            {image ? (
              <Image
                alt={title}
                aspectRatio="1/1"
                data={image}
                height={96}
                loading="lazy"
                width={80}
                className="max-w-full max-h-full object-contain"
              />
            ) : null}
          </Link>
          <div className="min-w-0 flex-1">
            <Link
              prefetch="intent"
              to={lineItemUrl}
              className="font-medium text-[#272724] hover:underline"
            >
              {displayName}
            </Link>
            {showProductTitle ? (
              <p className="text-sm text-mavala-gray mt-1">{product.title}</p>
            ) : null}
            <CartLineRemoveFormPage lineId={id} disabled={!!line.isOptimistic} />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
          <div>
            <p className="text-xs text-mavala-gray uppercase tracking-wider mb-1">
              Price
            </p>
            <p className="text-sm">
              {line?.cost?.amountPerQuantity ? (
                <Money data={line.cost.amountPerQuantity} />
              ) : null}
            </p>
          </div>
          <div>
            <p className="text-xs text-mavala-gray uppercase tracking-wider mb-1">
              Quantity
            </p>
            <CartLineQuantityFormPage line={line} />
          </div>
          <div className="sm:text-right">
            <p className="text-xs text-mavala-gray uppercase tracking-wider mb-1">
              Total
            </p>
            <p className="text-sm font-medium">
              {line?.cost?.totalAmount ? (
                <Money data={line.cost.totalAmount} />
              ) : null}
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center">
        <div className="col-span-6 flex gap-4">
          <Link
            prefetch="intent"
            to={lineItemUrl}
            className="shrink-0 w-20 h-24 bg-[#f5f5f5] rounded-[3px] overflow-hidden flex items-center justify-center"
          >
            {image ? (
              <Image
                alt={title}
                aspectRatio="1/1"
                data={image}
                height={96}
                loading="lazy"
                width={80}
                className="max-w-full max-h-full object-contain"
              />
            ) : null}
          </Link>
          <div>
            <Link
              prefetch="intent"
              to={lineItemUrl}
              className="font-medium text-[#272724] hover:underline"
            >
              {displayName}
            </Link>
            {showProductTitle ? (
              <p className="text-sm text-mavala-gray mt-1">{product.title}</p>
            ) : null}
            <CartLineRemoveFormPage lineId={id} disabled={!!line.isOptimistic} />
          </div>
        </div>
        <div className="col-span-2 text-center text-sm">
          {line?.cost?.amountPerQuantity ? (
            <Money data={line.cost.amountPerQuantity} />
          ) : null}
        </div>
        <div className="col-span-2 flex justify-center">
          <CartLineQuantityFormPage line={line} compact />
        </div>
        <div className="col-span-2 text-right text-sm font-medium">
          {line?.cost?.totalAmount ? (
            <Money data={line.cost.totalAmount} />
          ) : null}
        </div>
      </div>

      {lineItemChildren ? (
        <div className="mt-4 pl-2 border-l-2 border-gray-100">
          <p id={childrenLabelId} className="sr-only">
            Line items with {product.title}
          </p>
          <ul aria-labelledby={childrenLabelId} className="space-y-4">
            {lineItemChildren.map((childLine) => (
              <CartLineItem
                childrenMap={childrenMap}
                key={childLine.id}
                line={childLine}
                layout="page"
              />
            ))}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

/**
 * CartForm stores lines in a hidden JSON field; read quantity from a native input on submit.
 * @param {{line: CartLine; compact?: boolean}}
 */
function CartLineQuantityFormPage({line, compact = false}) {
  if (!line || typeof line?.quantity === 'undefined') return null;
  const {id: lineId, quantity, isOptimistic} = line;
  const inputRef = useRef(null);
  const fetcher = useFetcher({key: getUpdateKey([lineId])});
  const inputClass = compact
    ? 'w-14 border border-gray-200 rounded px-2 py-1 text-center text-sm'
    : 'w-16 min-w-0 border border-gray-200 rounded px-2 py-2 text-center text-sm';
  const btnClass = compact
    ? 'text-xs uppercase tracking-wider px-2 py-1 border border-gray-300 rounded hover:bg-gray-50'
    : 'shrink-0 text-xs uppercase tracking-wider px-3 py-2 border border-gray-300 rounded hover:bg-gray-50';

  const busy = fetcher.state !== 'idle';

  return (
    <fetcher.Form
      method="post"
      action="/cart"
      className="flex flex-wrap items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const raw = Number(inputRef.current?.value);
        const q = Math.max(1, Math.min(99, Math.floor(Number.isFinite(raw) ? raw : quantity)));
        const fd = new FormData();
        fd.set(
          CartForm.INPUT_NAME,
          JSON.stringify({
            action: CartForm.ACTIONS.LinesUpdate,
            inputs: {lines: [{id: lineId, quantity: q}]},
          }),
        );
        fetcher.submit(fd, {method: 'post', action: '/cart'});
      }}
    >
      <input
        ref={inputRef}
        type="number"
        min={1}
        max={99}
        defaultValue={quantity}
        className={inputClass}
        aria-label="Quantity"
      />
      <button
        type="submit"
        disabled={!!isOptimistic || busy}
        className={btnClass}
      >
        Update
      </button>
    </fetcher.Form>
  );
}

/**
 * @param {{lineId: string; disabled: boolean}}
 */
function CartLineRemoveFormPage({lineId, disabled}) {
  return (
    <div className="mt-2">
      <CartForm
        fetcherKey={[CartForm.ACTIONS.LinesRemove, lineId].join('-')}
        route="/cart"
        action={CartForm.ACTIONS.LinesRemove}
        inputs={{lineIds: [lineId]}}
      >
        <button
          type="submit"
          disabled={disabled}
          className="group inline-flex items-center gap-1 text-xs text-gray-400 hover:text-red-600 transition-colors duration-200 disabled:opacity-40"
          aria-label="Remove item"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
          <span className="hidden sm:inline group-hover:underline">Remove</span>
        </button>
      </CartForm>
    </div>
  );
}

/**
 * @param {{
 *   line: CartLine;
 *   childrenMap: LineItemChildrenMap;
 * }}
 */
function CartLineItemAside({line, childrenMap}) {
  const {id, merchandise} = line;
  const {product, title, image, selectedOptions} = merchandise;
  const lineItemUrl = useVariantUrl(product.handle, selectedOptions);
  const {close} = useAside();
  const lineItemChildren = childrenMap[id];
  const childrenLabelId = `cart-line-children-${id}`;
  const displayName = title && title !== 'Default Title' ? title : product.title;
  const showProductTitle = displayName !== product.title;

  return (
    <li key={id} className="cart-line">
      <div className="cart-line-inner">
        {image && (
          <Image
            alt={title}
            aspectRatio="1/1"
            data={image}
            height={100}
            loading="lazy"
            width={100}
          />
        )}

        <div>
          <Link
            prefetch="intent"
            to={lineItemUrl}
            onClick={() => {
              close();
            }}
          >
            <p>
              <strong>{displayName}</strong>
            </p>
          </Link>
          {showProductTitle ? (
            <p>
              <small>{product.title}</small>
            </p>
          ) : null}
          <ProductPrice price={line?.cost?.totalAmount} />
          <ul>
            {selectedOptions.map((option) => (
              <li key={option.name}>
                <small>
                  {option.name}: {option.value}
                </small>
              </li>
            ))}
          </ul>
          <CartLineQuantityAside line={line} />
        </div>
      </div>

      {lineItemChildren ? (
        <div>
          <p id={childrenLabelId} className="sr-only">
            Line items with {product.title}
          </p>
          <ul aria-labelledby={childrenLabelId} className="cart-line-children">
            {lineItemChildren.map((childLine) => (
              <CartLineItem
                childrenMap={childrenMap}
                key={childLine.id}
                line={childLine}
                layout="aside"
              />
            ))}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

/**
 * @param {{line: CartLine}}
 */
function CartLineQuantityAside({line}) {
  if (!line || typeof line?.quantity === 'undefined') return null;
  const {id: lineId, quantity, isOptimistic} = line;
  const prevQuantity = Number(Math.max(0, quantity - 1).toFixed(0));
  const nextQuantity = Number((quantity + 1).toFixed(0));

  return (
    <div className="cart-line-quantity">
      <small>Quantity: {quantity} &nbsp;&nbsp;</small>
      <CartLineUpdateButton lines={[{id: lineId, quantity: prevQuantity}]}>
        <button
          aria-label="Decrease quantity"
          disabled={quantity <= 1 || !!isOptimistic}
          name="decrease-quantity"
          value={prevQuantity}
        >
          <span>&#8722; </span>
        </button>
      </CartLineUpdateButton>
      &nbsp;
      <CartLineUpdateButton lines={[{id: lineId, quantity: nextQuantity}]}>
        <button
          aria-label="Increase quantity"
          name="increase-quantity"
          value={nextQuantity}
          disabled={!!isOptimistic}
        >
          <span>&#43;</span>
        </button>
      </CartLineUpdateButton>
      &nbsp;
      <CartLineRemoveButton lineIds={[lineId]} disabled={!!isOptimistic} />
    </div>
  );
}

/**
 * @param {{
 *   lineIds: string[];
 *   disabled: boolean;
 * }}
 */
function CartLineRemoveButton({lineIds, disabled}) {
  return (
    <CartForm
      fetcherKey={getUpdateKey(lineIds)}
      route="/cart"
      action={CartForm.ACTIONS.LinesRemove}
      inputs={{lineIds}}
    >
      <button disabled={disabled} type="submit">
        Remove
      </button>
    </CartForm>
  );
}

/**
 * @param {{
 *   children: React.ReactNode;
 *   lines: CartLineUpdateInput[];
 * }}
 */
function CartLineUpdateButton({children, lines}) {
  const lineIds = lines.map((l) => l.id);

  return (
    <CartForm
      fetcherKey={getUpdateKey(lineIds)}
      route="/cart"
      action={CartForm.ACTIONS.LinesUpdate}
      inputs={{lines}}
    >
      {children}
    </CartForm>
  );
}

/**
 * @param {string[]} lineIds
 */
function getUpdateKey(lineIds) {
  return [CartForm.ACTIONS.LinesUpdate, ...lineIds].join('-');
}

/** @typedef {OptimisticCartLine<CartApiQueryFragment>} CartLine */

/** @typedef {import('@shopify/hydrogen/storefront-api-types').CartLineUpdateInput} CartLineUpdateInput */
/** @typedef {import('~/components/CartMain').CartLayout} CartLayout */
/** @typedef {import('~/components/CartMain').LineItemChildrenMap} LineItemChildrenMap */
/** @typedef {import('@shopify/hydrogen').OptimisticCartLine} OptimisticCartLine */
/** @typedef {import('storefrontapi.generated').CartApiQueryFragment} CartApiQueryFragment */
/** @typedef {import('storefrontapi.generated').CartLineFragment} CartLineFragment */
