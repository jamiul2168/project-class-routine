-- Run once in Cloudflare dashboard: D1 -> tgkeys -> Console
CREATE TABLE IF NOT EXISTS keys (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  api_id   INTEGER NOT NULL,
  api_hash TEXT    NOT NULL,
  active   INTEGER NOT NULL DEFAULT 1,
  fails    INTEGER NOT NULL DEFAULT 0,   -- times a phone reported this key as rejected by Telegram
  last_fail INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS devices (
  device      TEXT PRIMARY KEY,   -- random id made by the app (not a phone number)
  key_id      INTEGER,
  model       TEXT,
  app_ver     TEXT,
  first_seen  INTEGER,
  last_seen   INTEGER,
  activity    TEXT    DEFAULT 'open',
  act_at      INTEGER,
  downloads   INTEGER DEFAULT 0,
  bytes       INTEGER DEFAULT 0,
  banned      INTEGER DEFAULT 0,
  tg_user     INTEGER             -- Telegram user id of the account on this device (1 user = 1 device)
);
CREATE INDEX IF NOT EXISTS idx_devices_user ON devices(tg_user);
-- Add your api_id / api_hash from the dashboard (/admin) after deploying.

-- App update popup settings (single row, edited from /admin). The worker also creates this table by itself.
CREATE TABLE IF NOT EXISTS app_update (
  id             INTEGER PRIMARY KEY CHECK (id = 1),
  enabled        INTEGER NOT NULL DEFAULT 0,
  version_code   INTEGER NOT NULL DEFAULT 0,
  version_name   TEXT    NOT NULL DEFAULT '',
  apk_url        TEXT    NOT NULL DEFAULT '',
  notes          TEXT    NOT NULL DEFAULT '',
  mandatory      INTEGER NOT NULL DEFAULT 0,
  interval_hours INTEGER NOT NULL DEFAULT 24,   -- -1 once per version, 0 every app open, N hours
  show_after     INTEGER NOT NULL DEFAULT 0,    -- unix time, 0 = immediately
  updated_at     INTEGER NOT NULL DEFAULT 0
);
