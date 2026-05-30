-- ============================================================
-- Portfolio Supabase Schema
-- Run this in Supabase: Dashboard > SQL Editor > New Query
-- ============================================================

-- Settings (key-value store for profile data)
CREATE TABLE IF NOT EXISTS portfolio_settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);

-- Projects
CREATE TABLE IF NOT EXISTS projects (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  tech_stack  JSONB NOT NULL DEFAULT '[]',
  url         TEXT NOT NULL DEFAULT '',
  github_url  TEXT NOT NULL DEFAULT '',
  featured    INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Work experience
CREATE TABLE IF NOT EXISTS experience (
  id          BIGSERIAL PRIMARY KEY,
  company     TEXT NOT NULL DEFAULT '',
  role        TEXT NOT NULL DEFAULT '',
  start_date  TEXT NOT NULL DEFAULT '',
  end_date    TEXT NOT NULL DEFAULT '',
  is_current  INTEGER NOT NULL DEFAULT 0,
  description JSONB NOT NULL DEFAULT '[]',
  location    TEXT NOT NULL DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0
);

-- Skills
CREATE TABLE IF NOT EXISTS skills (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT NOT NULL DEFAULT '',
  category    TEXT NOT NULL DEFAULT '',
  order_index INTEGER NOT NULL DEFAULT 0
);

-- Contact form submissions
CREATE TABLE IF NOT EXISTS messages (
  id         BIGSERIAL PRIMARY KEY,
  name       TEXT NOT NULL DEFAULT '',
  email      TEXT NOT NULL DEFAULT '',
  message    TEXT NOT NULL DEFAULT '',
  read       INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -- Row Level Security ----------------------------------------
ALTER TABLE portfolio_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects            ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience          ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills              ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages            ENABLE ROW LEVEL SECURITY;

-- Public can read portfolio content (admin_password excluded via app logic)
CREATE POLICY "read_projects"    ON projects    FOR SELECT USING (true);
CREATE POLICY "read_experience"  ON experience  FOR SELECT USING (true);
CREATE POLICY "read_skills"      ON skills      FOR SELECT USING (true);
CREATE POLICY "read_settings"    ON portfolio_settings FOR SELECT USING (key != 'admin_password');

-- Anyone can submit a contact message
CREATE POLICY "insert_messages"  ON messages    FOR INSERT WITH CHECK (true);
