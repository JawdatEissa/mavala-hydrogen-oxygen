import {isRateLimited, getRateLimitId} from '~/lib/rate-limit.server.js';

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 20;

/**
 * IP / cookie-based rate limit for auth routes.
 *
 * Returns `{limited, cookieHeader}`. Callers must append `cookieHeader` (when
 * non-null) to every response so the per-client identifier persists for
 * subsequent requests.
 *
 * @param {Request} request
 * @param {{SUPABASE_URL?: string; SUPABASE_SERVICE_ROLE?: string}} env
 * @returns {Promise<{limited: boolean, cookieHeader: string | null}>}
 */
export async function isAuthRateLimited(request, env) {
  const {id, cookieHeader} = getRateLimitId(request);
  const limited = await isRateLimited(env, `auth:${id}`, WINDOW_MS, MAX_ATTEMPTS);
  return {limited, cookieHeader};
}
