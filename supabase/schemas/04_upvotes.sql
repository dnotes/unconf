CREATE TABLE IF NOT EXISTS api.upvotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES api.sessions(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, session_id)
);

CREATE INDEX IF NOT EXISTS idx_upvotes_user_id ON api.upvotes(user_id);
CREATE INDEX IF NOT EXISTS idx_upvotes_session_id ON api.upvotes(session_id);

