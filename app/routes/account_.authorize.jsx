import {CUSTOMER_DETAILS_QUERY} from '~/graphql/customer-account/CustomerDetailsQuery';
import {CUSTOMER_UPDATE_MUTATION} from '~/graphql/customer-account/CustomerUpdateMutation';
import {setCustomerQuizMetafields} from '~/lib/customer-quiz-metafields.server';

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({context}) {
  const response = await context.customerAccount.authorize();

  // If /join stored extra fields pre-OAuth, persist them post-OAuth.
  const pending = context.session.get('pendingProfile');
  if (pending && typeof pending === 'object') {
    try {
      const firstName = String(pending.firstName || '').trim();
      const primaryInterest = String(pending.primaryInterest || '').trim();
      const gender = String(pending.gender || '').trim();
      const ageRange = String(pending.ageRange || '').trim();

      if (firstName) {
        const {data, errors} = await context.customerAccount.mutate(
          CUSTOMER_UPDATE_MUTATION,
          {
            variables: {
              customer: {firstName},
              language: context.customerAccount.i18n.language,
            },
          },
        );
        if (errors?.length) {
          console.warn(
            '[authorize] customerUpdate errors:',
            errors.map((e) => e.message).join('; '),
          );
        } else {
          const ue = data?.customerUpdate?.userErrors ?? [];
          if (ue.length) {
            console.warn(
              '[authorize] customerUpdate userErrors:',
              ue.map((e) => e.message).join('; '),
            );
          }
        }
      }

      // Admin API metafields write (best-effort).
      if (primaryInterest && gender && ageRange) {
        const {data: cdata} = await context.customerAccount.query(
          CUSTOMER_DETAILS_QUERY,
          {variables: {language: context.customerAccount.i18n.language}},
        );
        const customerId = cdata?.customer?.id;
        if (customerId) {
          await setCustomerQuizMetafields(context.env, customerId, {
            gender,
            ageRange,
            interests: primaryInterest,
          });
        } else {
          console.warn('[authorize] Could not resolve customer id for metafields');
        }
      }
    } catch (e) {
      console.warn('[authorize] Failed to persist pending profile:', e);
    } finally {
      context.session.unset('pendingProfile');
    }
  }

  return response;
}

/** @typedef {import('./+types/account_.authorize').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
