/**
 * Mavala AI Chatbot - Shared runtime constants.
 *
 * Ported from legacy-reference/mavala-hydrogen/app/lib/chat.types.ts (only the runtime
 * `CHAT_CONSTANTS` values are needed here; TypeScript interfaces are
 * compile-only and are not re-declared in the JS port).
 */

export const CHAT_CONSTANTS = Object.freeze({
  EMBEDDING_MODEL: 'text-embedding-3-small',
  EMBEDDING_DIMENSIONS: 1536,

  CHAT_MODEL_PRIMARY: 'gpt-4o-mini',
  CHAT_MODEL_FALLBACK: 'gpt-4o-mini',
  // 400 gives room for support answers (apology + alternative + email + link)
  // while the system prompt still enforces short replies.
  MAX_OUTPUT_TOKENS: 400,
  TEMPERATURE: 0.3,

  MAX_CHUNKS: 10,
  MIN_SIMILARITY: 0.15,
  CACHE_HIT_THRESHOLD: 0.88,
  DUPLICATE_THRESHOLD: 0.98,

  RATE_LIMIT_WINDOW_MS: 60_000,
  RATE_LIMIT_MAX_CALLS: 20,

  CHUNK_SIZE_TOKENS: 600,
  CHUNK_OVERLAP_TOKENS: 100,
});
