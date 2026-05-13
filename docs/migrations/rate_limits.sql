-- Rate-limit counter table.
-- One row per unique identifier (IP or customer ID); rows are updated in-place
-- so the table stays small and never needs manual pruning.
--
-- Run this once in the Supabase dashboard: SQL Editor → New query → paste → Run.

CREATE TABLE IF NOT EXISTS rate_limits (
  key         TEXT        PRIMARY KEY,
  count       INTEGER     NOT NULL DEFAULT 0,
  window_start BIGINT     NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Atomic upsert + check.
-- Returns TRUE  when the caller has EXCEEDED p_max_calls in the current window
--         (request should be blocked).
-- Returns FALSE when the caller is still within the limit
--         (request is allowed, counter has been incremented).
CREATE OR REPLACE FUNCTION check_rate_limit(
  p_key       TEXT,
  p_window_ms BIGINT,
  p_max_calls INTEGER,
  p_now       BIGINT
) RETURNS BOOLEAN
LANGUAGE plpgsql
AS $$
DECLARE
  v_count INTEGER;
BEGIN
  INSERT INTO rate_limits (key, count, window_start, updated_at)
  VALUES (p_key, 1, p_now, NOW())
  ON CONFLICT (key) DO UPDATE SET
    count = CASE
              WHEN rate_limits.window_start < (p_now - p_window_ms) THEN 1
              ELSE rate_limits.count + 1
            END,
    window_start = CASE
                     WHEN rate_limits.window_start < (p_now - p_window_ms) THEN p_now
                     ELSE rate_limits.window_start
                   END,
    updated_at = NOW()
  RETURNING count INTO v_count;

  RETURN v_count > p_max_calls;
END;
$$;

-- Optional: restrict direct table access; the RPC runs as the service role.
-- ALTER TABLE rate_limits ENABLE ROW LEVEL SECURITY;
