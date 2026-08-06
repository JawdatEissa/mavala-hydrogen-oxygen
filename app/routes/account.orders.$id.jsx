import {Link, redirect, useLoaderData} from 'react-router';
import {Money, Image} from '@shopify/hydrogen';
import {AddToCartButton} from '~/components/AddToCartButton';
import {useAside} from '~/components/Aside';
import {CUSTOMER_ORDER_QUERY} from '~/graphql/customer-account/CustomerOrderQuery';

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  return [
    {title: `Order ${data?.order?.name} | MAVALA Switzerland`},
    {name: 'robots', content: 'noindex, nofollow'},
  ];
};

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({params, context}) {
  const {customerAccount} = context;
  if (!params.id) {
    return redirect('/account/orders');
  }

  const orderId = atob(params.id);
  const {data, errors} = await customerAccount.query(CUSTOMER_ORDER_QUERY, {
    variables: {
      orderId,
      language: customerAccount.i18n.language,
    },
  });

  if (errors?.length || !data?.order) {
    throw new Error('Order not found');
  }

  const {order} = data;

  // Extract line items directly from nodes array
  const lineItems = order.lineItems.nodes;

  // Extract discount applications directly from nodes array
  const discountApplications = order.discountApplications.nodes;

  // Get fulfillment status from first fulfillment node
  const fulfillmentStatus = order.fulfillments.nodes[0]?.status ?? 'N/A';

  // Get first discount value with proper type checking
  const firstDiscount = discountApplications[0]?.value;

  // Type guard for MoneyV2 discount
  const discountValue =
    firstDiscount?.__typename === 'MoneyV2' ? firstDiscount : null;

  // Type guard for percentage discount
  const discountPercentage =
    firstDiscount?.__typename === 'PricingPercentageValue'
      ? firstDiscount.percentage
      : null;

  return {
    order,
    lineItems,
    discountValue,
    discountPercentage,
    fulfillmentStatus,
  };
}

export default function OrderRoute() {
  /** @type {LoaderReturnData} */
  const {
    order,
    lineItems,
    discountValue,
    discountPercentage,
    fulfillmentStatus,
  } = useLoaderData();

  const {open} = useAside();

  const reorderLines = lineItems
    .filter((line) => !line.giftCard && line.variantId)
    .map((line) => ({
      merchandiseId: line.variantId,
      quantity: line.quantity,
    }));

  return (
    <div className="font-['Archivo']">
      <Link
        to="/account/orders"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#AE1932] transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Orders
      </Link>

      <div className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm p-4 md:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Order {order.name}
            </h2>
            <p className="text-sm text-gray-500">
              Placed on {new Date(order.processedAt).toDateString()}
            </p>
            {order.confirmationNumber && (
              <p className="text-xs text-gray-400 mt-1">
                Confirmation: {order.confirmationNumber}
              </p>
            )}
          </div>
          <span className="inline-block self-start px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-gray-100 text-gray-600">
            {fulfillmentStatus}
          </span>
        </div>
      </div>

      <div className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-solid border-gray-200 bg-gray-50">
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Product</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Price</th>
                <th scope="col" className="text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Qty</th>
                <th scope="col" className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100" style={{borderStyle: 'solid'}}>
              {lineItems.map((lineItem, lineItemIndex) => (
                // eslint-disable-next-line react/no-array-index-key
                <OrderLineRow key={lineItemIndex} lineItem={lineItem} />
              ))}
            </tbody>
            <tfoot className="border-t border-solid border-gray-200 bg-gray-50">
              {((discountValue && discountValue.amount) ||
                discountPercentage) && (
                <tr>
                  <th scope="row" colSpan={3} className="text-right px-4 py-2 text-sm text-gray-600">
                    Discounts
                  </th>
                  <td className="text-right px-4 py-2 text-sm text-green-600 font-medium">
                    {discountPercentage ? (
                      <span>-{discountPercentage}% OFF</span>
                    ) : (
                      discountValue && <Money data={discountValue} />
                    )}
                  </td>
                </tr>
              )}
              <tr>
                <th scope="row" colSpan={3} className="text-right px-4 py-2 text-sm text-gray-600">
                  Subtotal
                </th>
                <td className="text-right px-4 py-2 text-sm text-gray-900">
                  <Money data={order.subtotal} />
                </td>
              </tr>
              <tr>
                <th scope="row" colSpan={3} className="text-right px-4 py-2 text-sm text-gray-600">
                  Tax
                </th>
                <td className="text-right px-4 py-2 text-sm text-gray-900">
                  <Money data={order.totalTax} />
                </td>
              </tr>
              <tr className="border-t border-solid border-gray-200">
                <th scope="row" colSpan={3} className="text-right px-4 py-3 text-sm font-bold text-gray-900">
                  Total
                </th>
                <td className="text-right px-4 py-3 text-base font-bold text-[#AE1932]">
                  <Money data={order.totalPrice} />
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm p-4 md:p-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
            Shipping Address
          </h3>
          {order?.shippingAddress ? (
            <address className="not-italic text-sm text-gray-700 space-y-1">
              <p className="font-medium">{order.shippingAddress.name}</p>
              {order.shippingAddress.formatted && (
                <p>{order.shippingAddress.formatted}</p>
              )}
              {order.shippingAddress.formattedArea && (
                <p>{order.shippingAddress.formattedArea}</p>
              )}
            </address>
          ) : (
            <p className="text-sm text-gray-400">No shipping address defined</p>
          )}
        </div>

        <div className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm p-4 md:p-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
            Fulfillment Status
          </h3>
          <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-gray-100 text-gray-600">
            {fulfillmentStatus}
          </span>
        </div>
      </div>

      <AddToCartButton
        plain
        disabled={reorderLines.length === 0}
        lines={reorderLines}
        onClick={() => open('cart')}
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#AE1932] text-white text-sm font-semibold uppercase tracking-wider rounded-lg hover:bg-[#8d1428] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>Buy it Again</span>
        <span aria-hidden="true" className="text-white/90">
          →
        </span>
      </AddToCartButton>
    </div>
  );
}

/**
 * @param {{lineItem: OrderLineItemFullFragment}}
 */
function OrderLineRow({lineItem}) {
  return (
    <tr key={lineItem.id}>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {lineItem?.image && (
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
              <Image data={lineItem.image} width={96} height={96} className="w-full h-full object-cover rounded-none" />
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-gray-900">{lineItem.title}</p>
            {lineItem.variantTitle && (
              <p className="text-xs text-gray-400 mt-0.5">{lineItem.variantTitle}</p>
            )}
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-gray-600">
        <Money data={lineItem.price} />
      </td>
      <td className="px-4 py-3 text-sm text-gray-600 text-center">
        {lineItem.quantity}
      </td>
      <td className="px-4 py-3 text-sm text-gray-900 font-medium text-right">
        <Money data={lineItem.totalDiscount} />
      </td>
    </tr>
  );
}

/** @typedef {import('./+types/account.orders.$id').Route} Route */
/** @typedef {import('customer-accountapi.generated').OrderLineItemFullFragment} OrderLineItemFullFragment */
/** @typedef {import('customer-accountapi.generated').OrderQuery} OrderQuery */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
