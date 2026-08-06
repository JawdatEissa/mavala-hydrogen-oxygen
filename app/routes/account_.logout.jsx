import {redirect} from 'react-router';
import {createChatAnonCookie} from '~/lib/chat-anon-cookie.server.js';

// if we don't implement this, /account/logout will get caught by account.$.tsx to do login

export async function loader() {
  return redirect('/');
}

/**
 * @param {Route.ActionArgs}
 */
export async function action({context}) {
  const response = await context.customerAccount.logout();
  try {
    const anonCookie = createChatAnonCookie(context.env);
    const cleared = await anonCookie.serialize(0, {maxAge: 0});
    response.headers.append('Set-Cookie', cleared);
  } catch (e) {
    console.warn('[logout] Failed to clear chat-anon cookie:', e);
  }
  return response;
}

/** @typedef {import('./+types/account_.logout').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof action>} ActionReturnData */
