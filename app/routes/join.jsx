import {data, redirect} from 'react-router';
import {SignInQuiz} from '~/components/SignInQuiz';
import {isAuthRateLimited} from '~/lib/auth-rate-limit.server';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Join MAVALA | Create Your Account'},
    {
      name: 'description',
      content:
        'Join the MAVALA community and get personalized beauty recommendations. Sign up for exclusive offers and discover your perfect products.',
    },
    {name: 'robots', content: 'noindex, nofollow'},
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

  const {limited: authRateLimited, cookieHeader: rlCookieHeader} =
    await isAuthRateLimited(request, context.env);
  if (authRateLimited) {
    const headers = new Headers();
    if (rlCookieHeader) headers.append('Set-Cookie', rlCookieHeader);
    return data(
      {
        ok: false,
        error: 'Too many attempts. Please wait a minute and try again.',
      },
      {status: 429, headers},
    );
  }

  const form = await request.formData();
  const firstName = String(form.get('firstName') || '').trim();
  const email = String(form.get('email') || '').trim().toLowerCase();
  const primaryInterest = String(form.get('primaryInterest') || '').trim();
  const gender = String(form.get('gender') || '').trim();
  const ageRange = String(form.get('ageRange') || '').trim();

  if (!firstName || !email || !primaryInterest) {
    return data(
      {ok: false, error: 'Please complete all required fields.'},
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

  // New Customer Accounts flow (Customer Account API):
  // Storefront `customerCreate` is not compatible with passwordless/OAuth accounts.
  // We collect profile fields here, stash them in session, then start OAuth login.
  context.session.set('pendingProfile', {
    firstName,
    primaryInterest,
    gender,
    ageRange,
    email,
  });

  // Ensure rate-limit cookie is preserved through the redirect.
  if (rlCookieHeader) {
    context.session.flash('join_rl_cookie', rlCookieHeader);
  }

  // Redirect to the OAuth login entry route with an email hint.
  return redirect(`/account/login?login_hint=${encodeURIComponent(email)}`);
}

export default function JoinPage() {
  return <SignInQuiz />;
}

/** @typedef {import('./+types/join').Route} Route */
