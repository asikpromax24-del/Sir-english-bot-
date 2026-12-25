-- SIR ENGLISH AI — Cloudflare D1 Initial Schema (Migration 0001)
-- Preserves exact table and column compatibility with existing SQLite (bot.py, voice_pro.py, capstone.py).
-- Safe & idempotent: uses CREATE TABLE IF NOT EXISTS and never drops existing user data.

CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  uid TEXT PRIMARY KEY,
  name TEXT,
  data TEXT DEFAULT '{}',
  xp INTEGER DEFAULT 0,
  minutes INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  last_day TEXT,
  cefr TEXT DEFAULT 'A1',
  created REAL
);

CREATE TABLE IF NOT EXISTS academy_progress (
  uid TEXT NOT NULL,
  course TEXT NOT NULL,
  data TEXT DEFAULT '{}',
  updated REAL,
  PRIMARY KEY (uid, course)
);

CREATE TABLE IF NOT EXISTS pro_voice_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid TEXT NOT NULL,
  course TEXT,
  scenario TEXT,
  level TEXT,
  feedback TEXT,
  created REAL
);

CREATE TABLE IF NOT EXISTS capstone_projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid TEXT NOT NULL,
  company TEXT,
  industry TEXT,
  chat TEXT DEFAULT '[]',
  created REAL
);

CREATE TABLE IF NOT EXISTS capstone_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uid TEXT NOT NULL,
  project INTEGER,
  step TEXT,
  text TEXT,
  result TEXT,
  created REAL
);

CREATE INDEX IF NOT EXISTS idx_voice_uid ON pro_voice_sessions (uid, created DESC);
CREATE INDEX IF NOT EXISTS idx_cap_proj_uid ON capstone_projects (uid, created DESC);
CREATE INDEX IF NOT EXISTS idx_cap_att_uid ON capstone_attempts (uid, project);

INSERT OR IGNORE INTO schema_migrations (version, applied_at)
VALUES ('0001_init', unixepoch());
