ALTER TABLE user_progress ADD COLUMN highest_level TEXT NOT NULL DEFAULT 'n5';
ALTER TABLE user_progress ADD COLUMN total_xp INTEGER NOT NULL DEFAULT 0;
ALTER TABLE user_progress ADD COLUMN completed_chapters INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_user_progress_highest_level ON user_progress(highest_level);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at DESC);
