/**
 * Cross-isolate rate limiting backed by Supabase.
 *
 * getRateLimitId(request) resolves a stable per-client identifier:
 *   1. CF-Connecting-IP / x-forwarded-for / x-real-ip  (native CF Workers)
 *   2. Persistent `rl-id` cookie                        (Oxygen — IP headers absent)
 *   3. Fresh UUID set via Set-Cookie                    (first-ever visit)
 *
 * Callers must forward the returned `cookieHeader` in their response so the
 * identifier persists across requests for the same browser.
 *
 *
 * On Oxygen (Cloudflare Workers) each Worker isolate has its own memory, so
 * module-level Maps reset on every cold start and give zero protection across
 * simultaneous isolates. Storing counters in Supabase makes the limit global
 * across all isolates, data-centres, and deploys.
 *
 * Requires the `rate_limits` table and `check_rate_limit` RPC function to exist
 * in your Supabase project (see migration in docs/migrations/rate_limits.sql).
 *
 * Falls back to an in-memory Map when Supabase env vars are absent (local dev).
 */

import {createClient} from '@supabase/supabase-js';

// ─── Client identifier resolution ────────────────────────────────────────────

const RL_COOKIE = 'rl-id';
const RL_COOKIE_RE = /^[0-9a-f]{32}$/;

/**
 * Resolve a stable per-client identifier for rate limiting.
 *
 * Returns `{id, cookieHeader}` where `cookieHeader` is a `Set-Cookie` string
 * that must be appended to the response when not null (first-visit only).
 *
 * @param {Request} request
 * @returns {{id: string, cookieHeader: string | null}}
 */
export function getRateLimitId(request) {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip');

  if (ip) return {id: `ip:${ip}`, cookieHeader: null};

  const rawCookies = request.headers.get('Cookie') || '';
  for (const part of rawCookies.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const name = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    if (name === RL_COOKIE && RL_COOKIE_RE.test(val)) {
      return {id: `anon:${val}`, cookieHeader: null};
    }
  }

  const freshId = crypto.randomUUID().replace(/-/g, '');
  return {
    id: `anon:${freshId}`,
    cookieHeader: `${RL_COOKIE}=${freshId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`,
  };
}

// ─── In-memory fallback (local dev only) ─────────────────────────────────────

/** @type {Map<string, {t: number; n: number}>} */
const _fallback = new Map();

/**
 * @param {string} identifier
 * @param {number} windowMs
 * @param {number} maxCalls
 */
function _inMemoryCheck(identifier, windowMs, maxCalls) {
  const now = Date.now();
  const b = _fallback.get(identifier);
  if (!b || now - b.t > windowMs) {
    _fallback.set(identifier, {t: now, n: 1});
    return false;
  }
  b.n += 1;
  return b.n > maxCalls;
}

/**
 * Check (and increment) the rate-limit counter for `identifier`.
 * Returns `true` when the caller has exceeded `maxCalls` within `windowMs`.
 *
 * @param {{SUPABASE_URL?: string; SUPABASE_SERVICE_ROLE?: string} | null | undefined} env
 * @param {string}  identifier  - e.g. `ip:1.2.3.4` or `customer:gid://...`
 * @param {number}  windowMs    - window size in milliseconds
 * @param {number}  maxCalls    - maximum allowed calls per window
 * @returns {Promise<boolean>}
 */
export async function isRateLimited(env, identifier, windowMs, maxCalls) {
  if (!env?.SUPABASE_URL || !env?.SUPABASE_SERVICE_ROLE) {
    return _inMemoryCheck(identifier, windowMs, maxCalls);
  }

  try {
    const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE, {
      auth: {persistSession: false, autoRefreshToken: false},
    });

    const {data, error} = await supabase.rpc('check_rate_limit', {
      p_key: identifier,
      p_window_ms: windowMs,
      p_max_calls: maxCalls,
      p_now: Date.now(),
    });

    if (error) {
      console.error(
        '[rate-limit] Supabase RPC error — allowing request through:',
        error.message,
      );
      return false;
    }

    return data === true;
  } catch (err) {
    console.error('[rate-limit] Unexpected error — allowing request through:', err);
    return false;
  }
}
