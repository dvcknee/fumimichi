CREATE TABLE IF NOT EXISTS admin_security (
  singleton_id INTEGER PRIMARY KEY CHECK (singleton_id = 1),
  pin_hash TEXT NOT NULL,
  pin_salt TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
