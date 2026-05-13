const CUSTOMER_CREATE = `#graphql
  mutation JoinCustomerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer {
        id
        email
        firstName
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

/**
 * Create a customer via Storefront API (same as Remix /join).
 * @param {import('@shopify/hydrogen').Storefront} storefront
 * @param {{
 *   email: string;
 *   password: string;
 *   firstName: string;
 *   acceptsMarketing?: boolean;
 * }} input
 */
export async function storefrontCustomerCreate(storefront, input) {
  let data;
  let errors;
  try {
    ({data, errors} = await storefront.mutate(CUSTOMER_CREATE, {
      variables: {
        input: {
          email: input.email,
          password: input.password,
          firstName: input.firstName,
          acceptsMarketing: input.acceptsMarketing ?? false,
        },
      },
    }));
  } catch (e) {
    console.error('[storefrontCustomerCreate] Storefront mutate threw:', e);
    return {
      ok: false,
      errors: [{message: 'Could not reach Shopify. Please try again.'}],
    };
  }

  if (errors?.length) {
    const msg = errors
      .map((e) =>
        typeof e === 'string' ? e : e?.message || JSON.stringify(e),
      )
      .join('; ');
    console.error('[storefrontCustomerCreate] GraphQL errors:', msg);
    return {ok: false, errors: [{message: msg}]};
  }

  const payload = data?.customerCreate;
  const userErrors = payload?.customerUserErrors ?? [];
  if (userErrors.length) {
    console.warn('[storefrontCustomerCreate] customerUserErrors:', userErrors);
    return {ok: false, errors: userErrors};
  }

  const customer = payload?.customer;
  if (!customer?.id) {
    console.error('[storefrontCustomerCreate] Missing customer id:', payload);
    return {
      ok: false,
      errors: [{message: 'Account could not be created.'}],
    };
  }

  return {
    ok: true,
    customerId: customer.id,
    email: customer.email,
    firstName: customer.firstName,
  };
}
