import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Server-side client (same client for now; can swap to service role key if needed)
export function createServerSupabaseClient() {
  return createClient(supabaseUrl, supabaseKey)
}

export interface Contact {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  service?: string
  budget?: string
  message: string
  status: 'new' | 'read' | 'replied'
  created_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content?: string
  excerpt?: string
  cover_image?: string
  category?: string
  tags?: string[]
  published: boolean
  author: string
  meta_title?: string
  meta_description?: string
  created_at: string
  updated_at: string
}

export interface NewsletterSubscriber {
  id: string
  email: string
  created_at: string
}
