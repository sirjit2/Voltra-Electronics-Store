CREATE TABLE IF NOT EXISTS categories (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id       TEXT PRIMARY KEY,
  name     TEXT    NOT NULL,
  category TEXT    NOT NULL REFERENCES categories (slug),
  tagline  TEXT    NOT NULL DEFAULT '',
  price    INTEGER NOT NULL CHECK (price > 0), -- Nepali rupees
  image    TEXT,
  popular  BOOLEAN NOT NULL DEFAULT FALSE
);

-- Added later; these lines also upgrade an existing table.
ALTER TABLE products ADD COLUMN IF NOT EXISTS caption TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;
-- The versions of a model (storage, size, ...), each with its price and colours.
ALTER TABLE products ADD COLUMN IF NOT EXISTS variants JSON NOT NULL DEFAULT '[]';

CREATE INDEX IF NOT EXISTS products_category_index ON products (category);
