CREATE TYPE api.session_type AS ENUM ('talk', 'bof');

CREATE TABLE IF NOT EXISTS api.sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  conference_id UUID NOT NULL REFERENCES api.conferences(id) ON DELETE CASCADE,
  type api.session_type NOT NULL,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON api.sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_conference_id ON api.sessions(conference_id);

