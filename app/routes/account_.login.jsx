/**
 * @param {Route.LoaderArgs}
 */
export async function loader({request, context}) {
  const url = new URL(request.url);
  const acrValues = url.searchParams.get('acr_values') || undefined;
  const loginHint = url.searchParams.get('login_hint') || undefined;
  const loginHintMode = url.searchParams.get('login_hint_mode') || undefined;
  const locale = url.searchParams.get('locale') || undefined;

  const response = await context.customerAccount.login({
    countryCode: context.storefront.i18n.country,
    acrValues,
    loginHint,
    loginHintMode,
    locale,
  });

  // Preserve rate-limit cookie from /join (best-effort).
  try {
    const cookieHeader = context.session.get('join_rl_cookie');
    if (cookieHeader) {
      response.headers.append('Set-Cookie', cookieHeader);
      context.session.unset('join_rl_cookie');
    }
  } catch {
    // ignore
  }

  return response;
}

/** @typedef {import('./+types/account_.login').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
