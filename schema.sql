-- GAIDEUS Learn: database tables (Cloudflare D1).
-- Safe to run more than once.

CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL,
  age         INTEGER NOT NULL,
  email       TEXT    NOT NULL UNIQUE,   -- always stored lowercase
  pass_hash   TEXT    NOT NULL,          -- PBKDF2, never the real password
  created_at  INTEGER NOT NULL,
  last_login  INTEGER,
  consent_at  INTEGER                -- when they ticked "13 or older / my parent says it's OK"
);

CREATE TABLE IF NOT EXISTS progress (
  user_id     INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data        TEXT    NOT NULL,          -- the learner's full progress (JSON)
  summary     TEXT    NOT NULL,          -- per-lesson summary the admin portal shows (JSON)
  xp          INTEGER NOT NULL DEFAULT 0,
  mastered    INTEGER NOT NULL DEFAULT 0,
  stars       INTEGER NOT NULL DEFAULT 0,
  pct         INTEGER NOT NULL DEFAULT 0,
  streak      INTEGER NOT NULL DEFAULT 0,
  updated_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash  TEXT    PRIMARY KEY,       -- SHA-256 of the cookie value
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,  -- NULL = admin
  role        TEXT    NOT NULL,          -- 'user' or 'admin'
  expires_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS attempts (    -- slows down password guessing and spam sign-ups
  k           TEXT    NOT NULL,
  ts          INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_attempts ON attempts(k, ts);
CREATE INDEX IF NOT EXISTS idx_sessions_exp ON sessions(expires_at);

-- Groups inside each course (also in migrations/0002_groups.sql for databases created earlier).
CREATE TABLE IF NOT EXISTS course_groups (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  course      TEXT    NOT NULL,
  name        TEXT    NOT NULL,
  created_at  INTEGER NOT NULL,
  UNIQUE (course, name)
);

CREATE TABLE IF NOT EXISTS group_members (
  group_id    INTEGER NOT NULL REFERENCES course_groups(id) ON DELETE CASCADE,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  added_at    INTEGER NOT NULL,
  PRIMARY KEY (group_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_group_members_user ON group_members(user_id);

CREATE TABLE IF NOT EXISTS contact_messages (   -- messages from the /contact/ form (also emailed to info@gaideus.org)
  id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT NOT NULL, last_name TEXT, email TEXT NOT NULL,
  subject TEXT, message TEXT NOT NULL, ip TEXT, emailed INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS events (            -- events people RSVP to at /rsvp/<slug>
  id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, speaker TEXT,
  starts_at TEXT NOT NULL, venue TEXT, address TEXT, details TEXT,
  capacity INTEGER NOT NULL DEFAULT 0, open INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL,
  zelle TEXT, zelle_name TEXT, pay_note TEXT, zelle_qr TEXT, zelle_link TEXT  -- optional Zelle box (zelle_qr = QR image as a data URL, zelle_link = payment link read from it)
);

CREATE TABLE IF NOT EXISTS rsvps (
  id INTEGER PRIMARY KEY AUTOINCREMENT, event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, guests INTEGER NOT NULL DEFAULT 1, note TEXT,
  ip TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE (event_id, email)
);

CREATE INDEX IF NOT EXISTS idx_rsvps_event ON rsvps(event_id);

CREATE TABLE IF NOT EXISTS course_release (    -- when each course's lessons open (admin > Challenge). Also created on first use.
  track TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL   -- data: {"mode":"open|manual|daily","start":"YYYY-MM-DD","time":"HH:MM","on":["l1","c1",...]}
);

CREATE TABLE IF NOT EXISTS password_resets (   -- one-time "forgot password" email links (1 hour). Also created on first use.
  token_hash TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
