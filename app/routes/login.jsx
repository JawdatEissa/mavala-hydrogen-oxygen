import {data, Form, Link, redirect, useLoaderData} from 'react-router';
import {useState} from 'react';
import {AuthFlowShell} from '~/components/AuthFlowShell';

const OAUTH_ERROR_MESSAGES = {
  oauth_state_missing: 'Sign-in session expired. Please try again.',
  oauth_state_mismatch: 'Sign-in session invalid. Please try again.',
  oauth_missing_code: 'Sign-in was cancelled or incomplete.',
  oauth_token_exchange: 'Could not complete sign-in. Please try again.',
  oauth_nonce_mismatch: 'Sign-in security check failed. Please try again.',
};

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => [
  {title: 'Sign In | MAVALA Switzerland'},
  {name: 'description', content: 'Sign in to your MAVALA Canada account.'},
  {name: 'robots', content: 'noindex, nofollow'},
];

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context}) {
  const loggedIn = await context.customerAccount.isLoggedIn();
  if (loggedIn) {
    return redirect('/');
  }

  const url = new URL(request.url);
  const errKey = url.searchParams.get('error');
  const oauthError =
    errKey && OAUTH_ERROR_MESSAGES[errKey]
      ? OAUTH_ERROR_MESSAGES[errKey]
      : null;
  const rawOAuthError = errKey && !oauthError ? errKey : null;

  const domain = (context.env.PUBLIC_STORE_DOMAIN || '')
    .replace(/^https?:\/\//, '')
    .trim();
  const recoverUrl = domain ? `https://${domain}/account/recover` : '#';

  const loginHint = url.searchParams.get('login_hint')?.trim() || '';
  const acrValues = url.searchParams.get('acr_values')?.trim() || '';
  const loginHintMode = url.searchParams.get('login_hint_mode')?.trim() || '';
  const locale = url.searchParams.get('locale')?.trim() || '';

  const oauthConfigured = Boolean(
    context.env.PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID?.trim(),
  );

  return data({
    recoverUrl,
    loginHint,
    acrValues,
    loginHintMode,
    locale,
    oauthConfigured,
    oauthError,
    rawOAuthError,
  });
}

export default function LoginPage() {
  const {
    recoverUrl,
    loginHint,
    acrValues,
    loginHintMode,
    locale,
    oauthConfigured,
    oauthError,
    rawOAuthError,
  } = useLoaderData();

  const [language, setLanguage] = useState(
    /** @type {'en' | 'fr'} */ ('en'),
  );

  const t =
    language === 'en'
      ? {
          title: 'Sign in',
          subtitle: oauthConfigured
            ? 'Continue with your Mavala account — same login as orders and account settings.'
            : 'Welcome back — access your account and unlimited chat.',
          oauthSubmit: 'Sign in with Mavala account',
          legacyNote:
            'Customer Account API is not configured — sign-in is unavailable.',
          create: 'Create an account',
          createHint: 'New to Mavala?',
          forgot: 'Forgot password?',
        }
      : {
          title: 'Se connecter',
          subtitle: oauthConfigured
            ? 'Continuez avec votre compte Mavala — la même connexion que pour les commandes.'
            : 'Bon retour — accédez à votre compte et au chat illimité.',
          oauthSubmit: 'Se connecter avec le compte Mavala',
          legacyNote:
            "L'API Customer Account n'est pas configurée — connexion indisponible.",
          create: 'Créer un compte',
          createHint: 'Nouveau chez Mavala?',
          forgot: 'Mot de passe oublié?',
        };

  return (
    <AuthFlowShell
      imageSrc="/quiz/step9.jpg"
      imageAlt=""
      language={language}
      onToggleLanguage={() => setLanguage(language === 'en' ? 'fr' : 'en')}
    >
      <div className="max-w-md mx-auto w-full">
        <h1 className="auth-flow-heading font-['Archivo'] text-2xl md:text-4xl font-bold text-[#AE1932] mb-2 md:mb-3 mt-0">
          {t.title}
        </h1>
        <p className="auth-flow-text font-['Archivo'] text-sm text-gray-600 mb-6 md:mb-8">
          {t.subtitle}
        </p>

        {(oauthError || rawOAuthError) && (
          <div
            className="mb-4 p-3 rounded-lg bg-red-50 text-red-800 text-sm font-['Archivo']"
            role="alert"
          >
            {oauthError || rawOAuthError}
          </div>
        )}

        {!oauthConfigured && (
          <p className="auth-flow-text mb-4 text-xs text-amber-800 bg-amber-50 p-2 rounded font-['Archivo']">
            {t.legacyNote}
          </p>
        )}

        <Form
          method="get"
          action="/account/login"
          className="auth-flow-form space-y-4 max-w-none w-full"
        >
          {loginHint ? (
            <input type="hidden" name="login_hint" value={loginHint} />
          ) : null}
          {acrValues ? (
            <input type="hidden" name="acr_values" value={acrValues} />
          ) : null}
          {loginHintMode ? (
            <input type="hidden" name="login_hint_mode" value={loginHintMode} />
          ) : null}
          {locale ? (
            <input type="hidden" name="locale" value={locale} />
          ) : null}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <a
              href={recoverUrl}
              target={recoverUrl === '#' ? undefined : '_blank'}
              rel={recoverUrl === '#' ? undefined : 'noopener noreferrer'}
              className="auth-flow-link font-['Archivo'] text-sm text-[#AE1932] hover:underline"
            >
              {t.forgot}
            </a>
          </div>

          <button
            type="submit"
            disabled={!oauthConfigured}
            className="w-full px-6 py-3.5 bg-[#AE1932] text-white font-['Archivo'] text-sm font-semibold uppercase tracking-wider rounded-lg hover:bg-[#8d1428] disabled:opacity-50 transition-colors"
          >
            {oauthConfigured ? t.oauthSubmit : '…'}
          </button>
        </Form>

        <p className="auth-flow-text mt-8 text-center font-['Archivo'] text-sm text-gray-500">
          {t.createHint}{' '}
          <Link
            to="/join"
            className="auth-flow-link text-[#AE1932] font-medium hover:underline"
          >
            {t.create}
          </Link>
        </p>
      </div>
    </AuthFlowShell>
  );
}

/** @typedef {import('./+types/login').Route} Route */
