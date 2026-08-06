import {
  Link,
  useLoaderData,
  useNavigation,
  useSearchParams,
} from 'react-router';
import {useRef} from 'react';
import {
  Money,
  getPaginationVariables,
  flattenConnection,
} from '@shopify/hydrogen';
import {
  buildOrderSearchQuery,
  parseOrderFilters,
  ORDER_FILTER_FIELDS,
} from '~/lib/orderFilters';
import {CUSTOMER_ORDERS_QUERY} from '~/graphql/customer-account/CustomerOrdersQuery';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Orders | MAVALA Switzerland'},
    {name: 'robots', content: 'noindex, nofollow'},
  ];
};

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context}) {
  const {customerAccount} = context;
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 20,
  });

  const url = new URL(request.url);
  const filters = parseOrderFilters(url.searchParams);
  const query = buildOrderSearchQuery(filters);

  const {data, errors} = await customerAccount.query(CUSTOMER_ORDERS_QUERY, {
    variables: {
      ...paginationVariables,
      query,
      language: customerAccount.i18n.language,
    },
  });

  if (errors?.length || !data?.customer) {
    throw Error('Customer orders not found');
  }

  return {customer: data.customer, filters};
}

export default function Orders() {
  /** @type {LoaderReturnData} */
  const {customer, filters} = useLoaderData();
  const {orders} = customer;

  return (
    <div className="font-['Archivo']">
      <OrderSearchForm currentFilters={filters} />
      <OrdersTable orders={orders} filters={filters} />
    </div>
  );
}

/**
 * @param {{
 *   orders: CustomerOrdersFragment['orders'];
 *   filters: OrderFilterParams;
 * }}
 */
function OrdersTable({orders, filters}) {
  const hasFilters = !!(filters.name || filters.confirmationNumber);

  return (
    <div aria-live="polite" className="mt-6">
      {orders?.nodes.length ? (
        <PaginatedResourceSection connection={orders}>
          {({node: order}) => <OrderItem key={order.id} order={order} />}
        </PaginatedResourceSection>
      ) : (
        <EmptyOrders hasFilters={hasFilters} />
      )}
    </div>
  );
}

/**
 * @param {{hasFilters?: boolean}}
 */
function EmptyOrders({hasFilters = false}) {
  return (
    <div className="text-center py-12">
      {hasFilters ? (
        <>
          <p className="text-gray-500 text-sm mb-3">
            No orders found matching your search.
          </p>
          <Link
            to="/account/orders"
            className="text-[#AE1932] text-sm font-medium hover:underline"
          >
            Clear filters →
          </Link>
        </>
      ) : (
        <>
          <p className="text-gray-500 text-sm mb-3">
            You haven&apos;t placed any orders yet.
          </p>
          <Link
            to="/collections"
            className="text-[#AE1932] text-sm font-medium hover:underline"
          >
            Start Shopping →
          </Link>
        </>
      )}
    </div>
  );
}

/**
 * @param {{
 *   currentFilters: OrderFilterParams;
 * }}
 */
function OrderSearchForm({currentFilters}) {
  const [, setSearchParams] = useSearchParams();
  const navigation = useNavigation();
  const isSearching =
    navigation.state !== 'idle' &&
    navigation.location?.pathname?.includes('orders');
  const formRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();

    const name = formData.get(ORDER_FILTER_FIELDS.NAME)?.toString().trim();
    const confirmationNumber = formData
      .get(ORDER_FILTER_FIELDS.CONFIRMATION_NUMBER)
      ?.toString()
      .trim();

    if (name) params.set(ORDER_FILTER_FIELDS.NAME, name);
    if (confirmationNumber)
      params.set(ORDER_FILTER_FIELDS.CONFIRMATION_NUMBER, confirmationNumber);

    setSearchParams(params);
  };

  const hasFilters = currentFilters.name || currentFilters.confirmationNumber;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      aria-label="Search orders"
      className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm p-4 md:p-6"
    >
      <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">
        Filter Orders
      </p>
      {/*
        Fields and actions on separate rows so Search + Clear never competes
        for width with the inputs (avoids tiny compressed inputs after search).
        Two-field row only from 500px+ so each input has room; below that, stack.
      */}
      <div className="flex w-full min-w-0 max-w-full flex-col gap-4">
        <div className="grid w-full min-w-0 grid-cols-1 gap-3 min-[500px]:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]">
          <input
            type="search"
            name={ORDER_FILTER_FIELDS.NAME}
            placeholder="Order #"
            autoComplete="off"
            maxLength={128}
            inputMode="search"
            enterKeyHint="search"
            aria-label="Order number"
            defaultValue={currentFilters.name || ''}
            className="min-w-0 w-full h-11 box-border px-4 border-2 border-solid border-gray-200 focus:border-[#AE1932] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AE1932]/25 text-sm text-gray-900"
          />
          <input
            type="search"
            name={ORDER_FILTER_FIELDS.CONFIRMATION_NUMBER}
            placeholder="Confirmation #"
            autoComplete="off"
            maxLength={128}
            inputMode="search"
            enterKeyHint="search"
            aria-label="Confirmation number"
            defaultValue={currentFilters.confirmationNumber || ''}
            className="min-w-0 w-full h-11 box-border px-4 border-2 border-solid border-gray-200 focus:border-[#AE1932] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#AE1932]/25 text-sm text-gray-900"
          />
        </div>
        <div
          className="flex w-full min-w-0 max-w-full flex-wrap items-stretch justify-stretch gap-2 sm:justify-end"
          role="group"
          aria-label="Filter actions"
        >
          <button
            type="submit"
            disabled={isSearching}
            className="inline-flex h-11 min-w-[5.5rem] flex-1 shrink-0 items-center justify-center box-border border-2 border-solid border-[#AE1932] bg-[#AE1932] px-4 text-xs font-semibold uppercase tracking-wider text-white rounded-lg hover:bg-[#8d1428] hover:border-[#8d1428] disabled:opacity-50 transition-colors sm:flex-initial sm:px-6"
          >
            {isSearching ? 'Searching…' : 'Search'}
          </button>
          {hasFilters && (
            <button
              type="button"
              disabled={isSearching}
              onClick={() => {
                setSearchParams(new URLSearchParams());
                formRef.current?.reset();
              }}
              className="inline-flex h-11 min-w-[5.5rem] flex-1 shrink-0 items-center justify-center box-border border-2 border-solid border-gray-200 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500 rounded-lg hover:bg-gray-100 disabled:opacity-50 transition-colors sm:flex-initial sm:px-5"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

/**
 * @param {{order: OrderItemFragment}}
 */
function OrderItem({order}) {
  const fulfillmentStatus = flattenConnection(order.fulfillments)[0]?.status;
  return (
    <div className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm p-4 md:p-6 mb-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <Link
            to={`/account/orders/${btoa(order.id)}`}
            className="text-base font-bold text-gray-900 hover:text-[#AE1932] transition-colors"
          >
            #{order.number}
          </Link>
          <p className="text-sm text-gray-500">
            {new Date(order.processedAt).toDateString()}
          </p>
          {order.confirmationNumber && (
            <p className="text-xs text-gray-400">
              Confirmation: {order.confirmationNumber}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:text-right">
          <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-gray-100 text-gray-600">
            {order.financialStatus}
          </span>
          {fulfillmentStatus && (
            <span className="inline-block px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-gray-100 text-gray-600">
              {fulfillmentStatus}
            </span>
          )}
          <span className="text-base font-bold text-[#AE1932]">
            <Money data={order.totalPrice} />
          </span>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-solid border-gray-100">
        <Link
          to={`/account/orders/${btoa(order.id)}`}
          className="text-sm font-semibold text-[#AE1932] hover:underline"
        >
          View Order →
        </Link>
      </div>
    </div>
  );
}

/**
 * @typedef {{
 *   customer: CustomerOrdersFragment;
 *   filters: OrderFilterParams;
 * }} OrdersLoaderData
 */

/** @typedef {import('./+types/account.orders._index').Route} Route */
/** @typedef {import('~/lib/orderFilters').OrderFilterParams} OrderFilterParams */
/** @typedef {import('customer-accountapi.generated').CustomerOrdersFragment} CustomerOrdersFragment */
/** @typedef {import('customer-accountapi.generated').OrderItemFragment} OrderItemFragment */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
