import {
  data as remixData,
  NavLink,
  Outlet,
  useLoaderData,
} from 'react-router';
import {CUSTOMER_DETAILS_QUERY} from '~/graphql/customer-account/CustomerDetailsQuery';

export function shouldRevalidate() {
  return true;
}

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({context}) {
  const {customerAccount} = context;
  const {data, errors} = await customerAccount.query(CUSTOMER_DETAILS_QUERY, {
    variables: {
      language: customerAccount.i18n.language,
    },
  });

  if (errors?.length || !data?.customer) {
    throw new Error('Customer not found');
  }

  return remixData(
    {customer: data.customer},
    {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    },
  );
}

const NAV_ITEMS = [
  {to: '/account/orders', label: 'Orders'},
  {to: '/account/profile', label: 'Profile'},
  {to: '/account/addresses', label: 'Addresses'},
];

export default function AccountLayout() {
  /** @type {LoaderReturnData} */
  const {customer} = useLoaderData();

  const heading = customer
    ? customer.firstName
      ? `Welcome, ${customer.firstName}`
      : 'Welcome to your account.'
    : 'Account Details';

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12 font-['Archivo']">
      <h1 className="text-2xl md:text-3xl font-bold text-[#AE1932] mb-6">
        {heading}
      </h1>

      <AccountMenu />

      <div className="mt-8">
        <Outlet context={{customer}} />
      </div>
    </div>
  );
}

function AccountMenu() {
  return (
    <nav
      role="navigation"
      className="flex flex-wrap items-center gap-2"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({isActive, isPending}) =>
            `px-5 py-2.5 rounded-full text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 ${
              isActive
                ? 'bg-[#AE1932] text-white'
                : isPending
                  ? 'bg-gray-200 text-gray-500'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-[#AE1932]'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

/** @typedef {import('./+types/account').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
