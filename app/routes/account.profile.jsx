import {CUSTOMER_UPDATE_MUTATION} from '~/graphql/customer-account/CustomerUpdateMutation';
import {
  data,
  Form,
  useActionData,
  useNavigation,
  useOutletContext,
} from 'react-router';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Profile | MAVALA Switzerland'},
    {name: 'robots', content: 'noindex, nofollow'},
  ];
};

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({context}) {
  await context.customerAccount.handleAuthStatus();

  return {};
}

/**
 * @param {Route.ActionArgs}
 */
export async function action({request, context}) {
  const {customerAccount} = context;

  if (request.method !== 'PUT') {
    return data({error: 'Method not allowed'}, {status: 405});
  }

  const form = await request.formData();

  try {
    const customer = {};
    const validInputKeys = ['firstName', 'lastName'];
    for (const [key, value] of form.entries()) {
      if (!validInputKeys.includes(key)) {
        continue;
      }
      if (typeof value === 'string' && value.length) {
        customer[key] = value;
      }
    }

    // update customer and possibly password
    const {data, errors} = await customerAccount.mutate(
      CUSTOMER_UPDATE_MUTATION,
      {
        variables: {
          customer,
          language: customerAccount.i18n.language,
        },
      },
    );

    if (errors?.length) {
      throw new Error(errors[0].message);
    }

    if (!data?.customerUpdate?.customer) {
      throw new Error('Customer profile update failed.');
    }

    return {
      error: null,
      customer: data?.customerUpdate?.customer,
    };
  } catch (error) {
    return data(
      {error: error.message, customer: null},
      {
        status: 400,
      },
    );
  }
}

export default function AccountProfile() {
  const account = useOutletContext();
  const {state} = useNavigation();
  /** @type {ActionReturnData} */
  const action = useActionData();
  const customer = action?.customer ?? account?.customer;

  return (
    <div className="font-['Archivo']">
      <h2 className="text-lg font-bold text-gray-900 mb-6">My Profile</h2>

      <div className="bg-white border border-solid border-gray-200 rounded-2xl shadow-sm p-4 md:p-6 max-w-lg">
        <Form method="PUT" className="space-y-5">
          <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
            Personal Information
          </p>

          {action?.error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-800 text-sm" role="alert">
              {action.error}
            </div>
          )}

          <div>
            <label
              htmlFor="firstName"
              className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5"
            >
              First name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              aria-label="First name"
              defaultValue={customer.firstName ?? ''}
              minLength={2}
              className="w-full px-4 py-3 border-2 border-solid border-gray-200 focus:border-[#AE1932] rounded-lg focus:outline-none text-sm text-gray-900"
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5"
            >
              Last name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              placeholder="Last name"
              aria-label="Last name"
              defaultValue={customer.lastName ?? ''}
              minLength={2}
              className="w-full px-4 py-3 border-2 border-solid border-gray-200 focus:border-[#AE1932] rounded-lg focus:outline-none text-sm text-gray-900"
            />
          </div>

          <button
            type="submit"
            disabled={state !== 'idle'}
            className="w-full px-6 py-3 bg-[#AE1932] text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-[#8d1428] disabled:opacity-50 transition-colors"
          >
            {state !== 'idle' ? 'Updating…' : 'Update Profile'}
          </button>
        </Form>
      </div>
    </div>
  );
}

/**
 * @typedef {{
 *   error: string | null;
 *   customer: CustomerFragment | null;
 * }} ActionResponse
 */

/** @typedef {import('customer-accountapi.generated').CustomerFragment} CustomerFragment */
/** @typedef {import('@shopify/hydrogen/customer-account-api-types').CustomerUpdateInput} CustomerUpdateInput */
/** @typedef {import('./+types/account.profile').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof action>} ActionReturnData */
