/*
# Filarm demo schema

1. New Tables
- `concerts`: one row per season concert. Columns: `id` (serial pk), `title`, `date`
  (date), `time` (text, e.g. "20:00"), `hall` (text), `conductor` (text), `soloist`
  (text, nullable), `program` (text[] of works), `description` (text), `image_url`
  (text), `price_normal` (int), `price_student` (int), `sort_order` (int).
- `orchestra_sections`: instrument groups for the roster tabs. Columns: `id` (serial
  pk), `name` (text), `sort_order` (int), `members` (text[] of names).
- `announcements`: `id` (serial pk), `title`, `body`, `date`, `tag` (text).
- `contact_messages`: `id` (uuid pk), `name`, `email`, `subject`, `message`,
  `created_at`. Public insert-only storage for the contact form.
2. Security
- RLS enabled on all four tables.
- Concerts, sections, announcements: public read (`anon, authenticated`), no writes.
- `contact_messages`: anyone may INSERT; nobody may read, update or delete through the
  Data API (the demo only needs to store the message and confirm to the visitor).
3. Grants
- SELECT for `anon, authenticated` on the three read tables; INSERT on
  `contact_messages` only. No sequence grants needed (uuid / serial inserts via the
  Data API require sequence usage only for serial; the three read tables are read-only
  and `contact_messages` uses uuid, so none is required).
*/

CREATE TABLE IF NOT EXISTS concerts (
  id serial PRIMARY KEY,
  title text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  hall text NOT NULL,
  conductor text NOT NULL,
  soloist text,
  program text[] NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  price_normal integer NOT NULL DEFAULT 400,
  price_student integer NOT NULL DEFAULT 120,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orchestra_sections (
  id serial PRIMARY KEY,
  name text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  members text[] NOT NULL
);

CREATE TABLE IF NOT EXISTS announcements (
  id serial PRIMARY KEY,
  title text NOT NULL,
  body text NOT NULL,
  date date NOT NULL,
  tag text NOT NULL DEFAULT 'Duyuru'
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE concerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE orchestra_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON concerts, orchestra_sections, announcements TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "public read concerts" ON concerts;
CREATE POLICY "public read concerts" ON concerts
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public read sections" ON orchestra_sections;
CREATE POLICY "public read sections" ON orchestra_sections
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public read announcements" ON announcements;
CREATE POLICY "public read announcements" ON announcements
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public insert contact messages" ON contact_messages;
CREATE POLICY "public insert contact messages" ON contact_messages
FOR INSERT TO anon, authenticated WITH CHECK (true);