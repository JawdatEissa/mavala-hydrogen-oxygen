-- Fix: Remove SUPABASE_SERVICE_ROLE key from the Oxygen Worker.
--
-- The two functions below previously required the service-role client because
-- they write to qa_cache. Marking them SECURITY DEFINER means they execute
-- with the privileges of their owner (the DB admin role) regardless of the
-- caller's key. The Worker can therefore call them using only the anon key.
--
-- SECURITY DEFINER functions MUST pin `search_path` to prevent search-path
-- injection attacks. Because pgvector is installed in Supabase's `extensions`
-- schema, we include it explicitly so vector types/operators resolve in the
-- function body.
--
-- Run this once in the Supabase dashboard:
--   SQL Editor → New query → paste → Run
--
-- If either ALTER fails with "function does not exist", your function has a
-- different name or is overloaded. Run the inspection query below first to
-- find the exact signature, then substitute the exact identity arguments into
-- the ALTER statements below (Postgres requires an exact signature match).
--
-- Inspection query (run separately if needed):
--   SELECT
--     p.proname                                  AS function_name,
--     pg_get_userbyid(p.proowner)                AS owner,
--     p.prosecdef                                AS is_security_definer,
--     p.proconfig                                AS config_settings,
--     pg_get_function_identity_arguments(p.oid)  AS args
--   FROM pg_proc p
--   JOIN pg_namespace n ON n.oid = p.pronamespace
--   WHERE n.nspname = 'public'
--     AND p.proname IN ('upsert_qa_cache', 'increment_cache_hit');

-- IMPORTANT: Replace the argument lists below with the exact `args` values
-- returned by the inspection query if your database reports e.g.
-- `extensions.vector(1536)` instead of `vector(1536)`.

-- 1) Ensure the function owner can bypass RLS (Supabase `postgres` has BYPASSRLS).
-- NOTE: In our production DB, `args` reports `text, vector, text, jsonb` (no dimensions),
-- so we use `vector` here. Always prefer the inspection query’s `args` value.
ALTER FUNCTION public.upsert_qa_cache(text, vector, text, jsonb) OWNER TO postgres;
ALTER FUNCTION public.increment_cache_hit(uuid) OWNER TO postgres;

-- 2) Ensure SECURITY DEFINER is set (idempotent).
ALTER FUNCTION public.upsert_qa_cache(text, vector, text, jsonb) SECURITY DEFINER;
ALTER FUNCTION public.increment_cache_hit(uuid) SECURITY DEFINER;

-- 3) Pin search_path (security) + include extensions (pgvector resolution).
ALTER FUNCTION public.upsert_qa_cache(text, vector, text, jsonb) SET search_path = public, extensions;
ALTER FUNCTION public.increment_cache_hit(uuid) SET search_path = public, extensions;

-- Grant anon and authenticated roles the right to INVOKE these functions.
-- SECURITY DEFINER means the function body runs as its owner (postgres
-- superuser) and therefore bypasses RLS for its internal writes — no
-- INSERT/UPDATE RLS policy on qa_cache is required.
-- Without this GRANT the anon client call is rejected before the function
-- body executes, and the error is swallowed by the fire-and-forget caller.
GRANT EXECUTE ON FUNCTION public.upsert_qa_cache(text, vector, text, jsonb) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.increment_cache_hit(uuid) TO anon, authenticated, service_role;
