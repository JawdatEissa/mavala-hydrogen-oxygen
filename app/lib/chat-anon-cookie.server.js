/**
 * Signed cookie tracking anonymous chat turns.
 *
 * Ported from legacy-reference/mavala-hydrogen/app/lib/chat-anon-cookie.server.ts — in Hydrogen
 * we cannot read `process.env` at module scope (Oxygen Worker), so this
 * exports a factory that takes `env` from the route's `context`.
 *
 * Cookie name and behaviour match Remix: `mavala_chat_anon_uses` signed with
 * SESSION_SECRET, 1-year max-age, counts successful assistant replies.
 */

import {createCookie} from 'react-router';

const COOKIE_NAME = 'mavala_chat_anon_uses';

/**
 * Build a chat-anon cookie helper bound to the Worker's env.
 * @param {{SESSION_SECRET?: string; NODE_ENV?: string}} env
 */
export function createChatAnonCookie(env) {
  const secret =
    (env?.SESSION_SECRET && String(env.SESSION_SECRET).trim()) ||
    'mavala-dev-insecure-cookie-secret';

  const cookie = createCookie(COOKIE_NAME, {
    path: '/',
    sameSite: 'lax',
    httpOnly: true,
    secure: env?.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 365,
    secrets: [secret],
  });

  /**
   * Parse the current anon-uses count from the incoming request's cookies.
   * @param {Request} request
   * @returns {Promise<{count: number}>}
   */
  async function parse(request) {
    try {
      const raw = await cookie.parse(request.headers.get('Cookie'));
      if (
        raw &&
        typeof raw === 'object' &&
        'count' in raw &&
        typeof raw.count === 'number'
      ) {
        return {count: Math.max(0, Math.floor(raw.count))};
      }
    } catch {
      // invalid signature / corrupt
    }
    return {count: 0};
  }

  /**
   * Serialize an updated count into a Set-Cookie header value.
   * @param {number} count
   * @param {{maxAge?: number}} [options]
   * @returns {Promise<string>}
   */
  function serialize(count, options) {
    const payload = {count};
    if (options && typeof options.maxAge === 'number') {
      return cookie.serialize(payload, {maxAge: options.maxAge});
    }
    return cookie.serialize(payload);
  }

  return {cookie, parse, serialize, COOKIE_NAME};
}

export const CHAT_ANON_COOKIE_NAME = COOKIE_NAME;
