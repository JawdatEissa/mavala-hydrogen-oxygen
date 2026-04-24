import {data, redirect} from 'react-router';
import {SignInQuiz} from '~/components/SignInQuiz';
import {isAuthRateLimited} from '~/lib/auth-rate-limit.server';
import {setCustomerQuizMetafields} from '~/lib/customer-quiz-metafields.server';
import {storefrontCustomerCreate} from '~/lib/customer-create-storefront.server';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Join Mavala | Create Your Account'},
    {
      name: 'description',
      content:
        'Join the Mavala community and get personalized beauty recommendations. Sign up for exclusive offers and discover your perfect products.',
    },
  ];
};

/**
 * @param {string} messages
 */
function mapSignupError(messages) {
  const lower = messages.toLowerCase();
  if (
    lower.includes('taken') ||
    lower.includes('exists') ||
    lower.includes('already been taken') ||
    lower.includes('unique')
  ) {
    return 'An account with this email already exists. Sign in instead.';
  }
  return messages;
}

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({context}) {
  const loggedIn = await context.customerAccount.isLoggedIn();
  if (loggedIn) {
    return redirect('/');
  }
  return null;
}

/**
 * @param {Route.ActionArgs}
 */
export async function action({request, context}) {
  if (request.method !== 'POST') {
    return data({ok: false, error: 'Method not allowed'}, {status: 405});
  }

  if (isAuthRateLimited(request)) {
    return data(
      {
        ok: false,
        error: 'Too many attempts. Please wait a minute and try again.',
      },
      {status: 429},
    );
  }

  const form = await request.formData();
  const firstName = String(form.get('firstName') || '').trim();
  const email = String(form.get('email') || '').trim().toLowerCase();
  const password = String(form.get('password') || '');
  const gender = String(form.get('gender') || '').trim();
  const ageRange = String(form.get('ageRange') || '').trim();
  const interests = String(form.get('interests') || '').trim();

  if (!firstName || !email || !password) {
    return data(
      {ok: false, error: 'Please complete all required fields.'},
      {status: 400},
    );
  }

  if (password.length < 8) {
    return data(
      {ok: false, error: 'Password must be at least 8 characters.'},
      {status: 400},
    );
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return data(
      {ok: false, error: 'Enter a valid email address.'},
      {status: 400},
    );
  }

  const created = await storefrontCustomerCreate(context.storefront, {
    email,
    password,
    firstName,
    acceptsMarketing: false,
  });

  if (!created.ok) {
    const msg = created.errors
      .map((e) => (e && e.message) || String(e))
      .join(' ');
    return data({ok: false, error: mapSignupError(msg)}, {status: 400});
  }

  if (gender && ageRange && interests) {
    await setCustomerQuizMetafields(context.env, created.customerId, {
      gender,
      ageRange,
      interests,
    });
  }

  return data({ok: true, loginHint: email});
}

export default function JoinPage() {
  return <SignInQuiz />;
}

/** @typedef {import('./+types/join').Route} Route */
