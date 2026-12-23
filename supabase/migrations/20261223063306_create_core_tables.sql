/*
# Create core tables for RUDRA EXIM website

1. New Tables
- `blog_categories`: id, name, slug, created_at
- `products`: id, slug, name, category (text slug), short_description, long_description, hero_image_url, key_characteristics (text[]), quality_assurance_tags (text[]), packaging_tags (text[]), export_details_tags (text[]), logistics_tags (text[]), certifications (text), packaging_options (text), display_order (int), is_featured (bool), created_at
- `blog_posts`: id, slug, title, category_id (FK -> blog_categories), excerpt, body, hero_image_url, author_name, author_bio, read_time_minutes, published_at, is_published, created_at
- `certificates`: id, name, short_description, status_tags (text[]), detailed_description, checklist_items (text[]), certificate_image_url, pdf_url, display_order, created_at
- `enquiries`: id, full_name, email, phone, message, source_page, created_at
2. Security
- RLS enabled on every table.
- Public catalog tables (products, blog_posts, blog_categories, certificates) are intentionally public: anon + authenticated can SELECT. Posts require is_published = true.
- `enquiries`: INSERT allowed for anon + authenticated (contact form); no read access.
- Grants: SELECT on catalog tables; INSERT on enquiries; USAGE on enquiries id sequence not needed (uuid).
3. Notes
- No auth is used anywhere on this site; policies target anon, authenticated.
- Seed data is inserted in a follow-up migration referencing stable slugs.
*/

CREATE TABLE IF NOT EXISTS blog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  category text NOT NULL,
  short_description text NOT NULL,
  long_description text NOT NULL,
  hero_image_url text NOT NULL,
  key_characteristics text[] NOT NULL DEFAULT '{}',
  quality_assurance_tags text[] NOT NULL DEFAULT '{}',
  packaging_tags text[] NOT NULL DEFAULT '{}',
  export_details_tags text[] NOT NULL DEFAULT '{}',
  logistics_tags text[] NOT NULL DEFAULT '{}',
  certifications text NOT NULL DEFAULT '',
  packaging_options text NOT NULL DEFAULT '',
  display_order int NOT NULL DEFAULT 0,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category_id uuid REFERENCES blog_categories(id) ON DELETE SET NULL,
  excerpt text NOT NULL,
  body text NOT NULL,
  hero_image_url text NOT NULL,
  author_name text NOT NULL,
  author_bio text NOT NULL DEFAULT '',
  read_time_minutes int NOT NULL DEFAULT 5,
  published_at date DEFAULT now(),
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  short_description text NOT NULL,
  status_tags text[] NOT NULL DEFAULT '{}',
  detailed_description text NOT NULL,
  checklist_items text[] NOT NULL DEFAULT '{}',
  certificate_image_url text DEFAULT '',
  pdf_url text DEFAULT '',
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  message text NOT NULL,
  source_page text DEFAULT 'contact',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read categories" ON blog_categories;
CREATE POLICY "Public can read categories" ON blog_categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read products" ON products;
CREATE POLICY "Public can read products" ON products FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read published posts" ON blog_posts;
CREATE POLICY "Public can read published posts" ON blog_posts FOR SELECT TO anon, authenticated USING (is_published = true);

DROP POLICY IF EXISTS "Public can read certificates" ON certificates;
CREATE POLICY "Public can read certificates" ON certificates FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can submit enquiries" ON enquiries;
CREATE POLICY "Anyone can submit enquiries" ON enquiries FOR INSERT TO anon, authenticated WITH CHECK (true);

GRANT SELECT ON blog_categories, products, blog_posts, certificates TO anon, authenticated;
GRANT INSERT ON enquiries TO anon, authenticated;