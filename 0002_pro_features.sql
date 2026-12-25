-- SIR ENGLISH AI — Migration 0002: Pro Academic Features
-- Additive & idempotent: adds Mistake Notebook, Spaced-Repetition Vocabulary,
-- Portfolio, and Adaptive Daily Study Plan tables without altering existing records.

CREATE TABLE IF NOT EXISTS mistakes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid TEXT NOT NULL,
  original TEXT NOT NULL,
  corrected TEXT DEFAULT '',
  explanation TEXT DEFAULT '',
  category TEXT DEFAULT 'grammar',
  status TEXT DEFAULT 'open',
  created REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS vocab_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid TEXT NOT NULL,
  word TEXT NOT NULL,
  meaning TEXT DEFAULT '',
  bn TEXT DEFAULT '',
  example TEXT DEFAULT '',
  interval_days INTEGER DEFAULT 1,
  next_review REAL NOT NULL,
  created REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS portfolio_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid TEXT NOT NULL,
  kind TEXT DEFAULT 'writing',
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  score INTEGER,
  created REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS study_plans (
  uid TEXT PRIMARY KEY,
  daily_minutes INTEGER DEFAULT 15,
  goal TEXT DEFAULT 'Speaking & Professional Communication',
  updated REAL NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mistakes_uid ON mistakes (uid, status, created DESC);
CREATE INDEX IF NOT EXISTS idx_vocab_uid_due ON vocab_items (uid, next_review ASC);
CREATE INDEX IF NOT EXISTS idx_portfolio_uid ON portfolio_items (uid, created DESC);

INSERT OR IGNORE INTO schema_migrations (version, applied_at)
VALUES ('0002_pro_features', unixepoch());
