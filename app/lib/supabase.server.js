/**
 * Mavala AI Chatbot - Supabase Client (Hydrogen/Oxygen port).
 *
 * Server-side only. Exports a factory so the client is constructed with the
 * Worker's `context.env` rather than `process.env`. Keeps only the runtime
 * helpers used by the `/api/chat` action; ingestion-only functions remain in
 * the Remix source (ingestion scripts run under Node).
 *
 * Source of truth: legacy-reference/mavala-hydrogen/app/lib/supabase.server.ts.
 */

import {createClient} from '@supabase/supabase-js';

/**
 * Build Supabase clients + RAG helpers bound to a Worker env.
 *
 * Only the anon key is used here. Write operations (upsertCache,
 * incrementCacheHit) call SECURITY DEFINER RPCs that run with elevated
 * privileges inside Postgres — the service-role key is not needed in the
 * Worker at all. See docs/migrations/service_role_rpc.sql.
 *
 * @param {{SUPABASE_URL?: string, SUPABASE_ANON_KEY?: string}} env
 */
export function createSupabaseClients(env) {
  const SUPABASE_URL = env?.SUPABASE_URL;
  const SUPABASE_ANON_KEY = env?.SUPABASE_ANON_KEY;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.warn(
      '[Supabase] Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variables',
    );
  } else {
    // Safe to log: URL host only (no keys).
    try {
      console.warn('[Supabase] Using project host:', new URL(SUPABASE_URL).host);
    } catch {
      console.warn('[Supabase] Using project URL (unparsed):', SUPABASE_URL);
    }
  }

  const supabase = createClient(SUPABASE_URL || '', SUPABASE_ANON_KEY || '', {
    auth: {persistSession: false, autoRefreshToken: false},
  });

  /**
   * Retrieve relevant content chunks using vector similarity search.
   * @param {number[]} queryEmbedding
   * @param {number} [maxChunks]
   * @param {number} [minSimilarity]
   */
  async function retrieveChunks(
    queryEmbedding,
    maxChunks = 6,
    minSimilarity = 0.25,
  ) {
    try {
      const {data, error} = await supabase.rpc('match_chunks', {
        query_embedding: queryEmbedding,
        match_count: maxChunks,
      });

      if (error) {
        console.error('[retrieveChunks] RPC error:', error);
        return {chunks: [], bestSimilarity: 0, isRelevant: false};
      }

      if (!Array.isArray(data) || data.length === 0) {
        console.warn('[retrieveChunks] No matching chunks found');
        return {chunks: [], bestSimilarity: 0, isRelevant: false};
      }

      const bestSimilarity =
        typeof data[0]?.similarity === 'number' ? data[0].similarity : 0;
      const isRelevant = bestSimilarity >= minSimilarity;

      if (!isRelevant) {
        return {chunks: [], bestSimilarity, isRelevant: false};
      }

      const chunks = data.map((row) => ({
        id: row.id,
        source: row.source,
        source_id: row.source_id ?? null,
        section: row.section ?? null,
        content: row.content,
        similarity: row.similarity,
        metadata: row.metadata,
      }));

      return {chunks, bestSimilarity, isRelevant: true};
    } catch (e) {
      console.error('[retrieveChunks] Error:', e);
      return {chunks: [], bestSimilarity: 0, isRelevant: false};
    }
  }

  /**
   * Check semantic cache for a similar question; returns `{hit: false}` on miss.
   * @param {number[]} queryEmbedding
   * @param {number} [threshold]
   */
  async function checkSemanticCache(queryEmbedding, threshold = 0.9) {
    try {
      const {data, error} = await supabase.rpc('match_questions', {
        query_embedding: queryEmbedding,
        match_threshold: 0.7,
        match_count: 5,
      });

      if (error || !Array.isArray(data) || data.length === 0) {
        return {hit: false};
      }

      const best = data[0];
      const similarity =
        typeof best?.similarity === 'number' ? best.similarity : 0;

      if (similarity >= threshold && best?.answer) {
        // WARN so it shows up in Oxygen "Warnings" log view.
        console.warn('[checkSemanticCache] HIT', {id: best.id, similarity});
        return {
          hit: true,
          answer: best.answer,
          products: best.products ?? [],
          id: best.id,
        };
      }

      return {hit: false};
    } catch (e) {
      console.warn('[checkSemanticCache] Error:', e);
      return {hit: false};
    }
  }

  /**
   * Insert or update a cache entry (best-effort, non-blocking).
   * @param {string} question
   * @param {number[]} embedding
   * @param {string} answer
   * @param {Array<{handle: string, title: string, image: string, price: string, category?: string}>} [products]
   */
  async function upsertCache(question, embedding, answer, products = []) {
    try {
      // upsert_qa_cache is SECURITY DEFINER — callable with the anon key but
      // executes with DB-owner privileges internally (see service_role_rpc.sql).
      const {data, error} = await supabase.rpc('upsert_qa_cache', {
        p_question: question,
        p_q_embedding: embedding,
        p_answer: answer,
        p_products: products,
      });

      if (error) {
        // Log full error object: message alone often drops Postgres details.
        console.warn('[upsertCache] RPC failed:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
          data,
        });
      }
    } catch (e) {
      console.warn('[upsertCache] Cache insert failed:', e);
    }
  }

  /**
   * Increment the hit counter on a cached QA row.
   * @param {string} cacheId
   */
  async function incrementCacheHit(cacheId) {
    try {
      // increment_cache_hit is SECURITY DEFINER — same pattern as upsertCache.
      const {data, error} = await supabase.rpc('increment_cache_hit', {
        cache_id: cacheId,
      });
      if (error) {
        console.warn('[incrementCacheHit] RPC failed:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
          data,
        });
      }
    } catch (e) {
      console.warn('[incrementCacheHit] Error:', e);
    }
  }

  return {
    supabase,
    retrieveChunks,
    checkSemanticCache,
    upsertCache,
    incrementCacheHit,
  };
}
