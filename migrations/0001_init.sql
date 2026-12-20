CREATE TABLE waitlist_signups (
  id         TEXT NOT NULL PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  email      TEXT NOT NULL UNIQUE,
  name       TEXT,
  phone      TEXT,
  plan       TEXT,
  flagged    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE waitlist_attempts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash    TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX waitlist_attempts_ip_hash_created_at_idx ON waitlist_attempts (ip_hash, created_at DESC);

CREATE TABLE feature_ideas (
  id         TEXT NOT NULL PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  slug       TEXT NOT NULL UNIQUE,
  title      TEXT NOT NULL,
  detail     TEXT NOT NULL,
  category   TEXT NOT NULL CHECK (category IN ('Care','Health','AI','Family','Safety')),
  status     TEXT NOT NULL DEFAULT 'exploring' CHECK (status IN ('planned','exploring','in-progress','shipped')),
  author     TEXT NOT NULL DEFAULT 'Anonymous',
  -- Votes shown on the board = seed_votes + one per row in feature_votes.
  seed_votes INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE feature_votes (
  id         TEXT NOT NULL PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  idea_id    TEXT NOT NULL REFERENCES feature_ideas(id) ON DELETE CASCADE,
  voter_key  TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (idea_id, voter_key)
);
