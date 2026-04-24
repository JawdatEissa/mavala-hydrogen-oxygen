import {adminGraphQL} from '~/lib/shopify-admin.server';

/* Admin API — not Storefront; keep untagged so Hydrogen codegen does not validate it. */
const METAFIELDS_SET = `
  mutation QuizMetafieldsSet($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const QUIZ_METAFIELD_NAMESPACE = 'custom';
export const QUIZ_METAFIELD_KEYS = {
  gender: 'quiz_gender',
  ageRange: 'quiz_age_range',
  interests: 'quiz_interests',
};

/**
 * Best-effort: failures are logged; signup still succeeds without metafields.
 * @param {import('~/lib/shopify-admin.server').EnvLike | Record<string, string | undefined>} env
 * @param {string} customerGid
 * @param {{ gender: string; ageRange: string; interests: string }} fields
 */
export async function setCustomerQuizMetafields(env, customerGid, fields) {
  const metafields = [
    {
      ownerId: customerGid,
      namespace: QUIZ_METAFIELD_NAMESPACE,
      key: QUIZ_METAFIELD_KEYS.gender,
      type: 'single_line_text_field',
      value: fields.gender.slice(0, 255),
    },
    {
      ownerId: customerGid,
      namespace: QUIZ_METAFIELD_NAMESPACE,
      key: QUIZ_METAFIELD_KEYS.ageRange,
      type: 'single_line_text_field',
      value: fields.ageRange.slice(0, 255),
    },
    {
      ownerId: customerGid,
      namespace: QUIZ_METAFIELD_NAMESPACE,
      key: QUIZ_METAFIELD_KEYS.interests,
      type: 'single_line_text_field',
      value: fields.interests.slice(0, 255),
    },
  ];

  const {data, errors} = await adminGraphQL(
    env,
    METAFIELDS_SET,
    {metafields},
  );

  if (errors.length) {
    console.error('[quiz-metafields] GraphQL:', errors.join('; '));
    return;
  }

  const ue = data?.metafieldsSet?.userErrors ?? [];
  if (ue.length) {
    console.error(
      '[quiz-metafields] userErrors:',
      ue.map((e) => e.message).join('; '),
    );
  }
}
