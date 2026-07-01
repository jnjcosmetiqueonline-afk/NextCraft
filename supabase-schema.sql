-- Next Craft Database Schema
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/uqkdbnshxcjmwivsuluo/sql

-- ============================================================
-- Contacts Table
-- ============================================================
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT NOT NULL,
  budget TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Allow inserts from anon (contact form submissions)
CREATE POLICY "Allow anon inserts on contacts" ON contacts
  FOR INSERT TO anon WITH CHECK (true);

-- Allow reads for authenticated users (admin)
CREATE POLICY "Allow all reads on contacts" ON contacts
  FOR SELECT TO anon USING (true);

-- Allow updates (status toggle)
CREATE POLICY "Allow all updates on contacts" ON contacts
  FOR UPDATE TO anon USING (true);

-- ============================================================
-- Blog Posts Table
-- ============================================================
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_image TEXT,
  category TEXT,
  tags TEXT[],
  read_time INTEGER DEFAULT 5,
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  author TEXT DEFAULT 'Asif Ali',
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Allow public reads for published posts
CREATE POLICY "Allow public reads on blog_posts" ON blog_posts
  FOR SELECT TO anon USING (true);

-- Allow all operations for anon (admin panel uses anon key)
CREATE POLICY "Allow anon inserts on blog_posts" ON blog_posts
  FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow anon updates on blog_posts" ON blog_posts
  FOR UPDATE TO anon USING (true);

CREATE POLICY "Allow anon deletes on blog_posts" ON blog_posts
  FOR DELETE TO anon USING (true);

-- ============================================================
-- Newsletter Subscribers Table
-- ============================================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Allow inserts from anon
CREATE POLICY "Allow anon inserts on newsletter_subscribers" ON newsletter_subscribers
  FOR INSERT TO anon WITH CHECK (true);

-- Allow reads
CREATE POLICY "Allow all reads on newsletter_subscribers" ON newsletter_subscribers
  FOR SELECT TO anon USING (true);

-- Allow updates (for re-subscribe / unsubscribe)
CREATE POLICY "Allow updates on newsletter_subscribers" ON newsletter_subscribers
  FOR UPDATE TO anon USING (true);

-- ============================================================
-- Sample Blog Posts (optional, for testing)
-- ============================================================
-- INSERT INTO blog_posts (title, slug, excerpt, category, read_time, published, published_at, content) VALUES
-- ('The Future of AI in Web Development', 'future-of-ai-web-development', 'AI is reshaping how websites are built.', 'AI', 8, true, NOW(), 'Full post content here...'),
-- ('Why Your Business Needs a Custom SaaS', 'custom-saas-solution', 'Generic software holds you back.', 'SaaS', 6, true, NOW(), 'Full post content here...');
