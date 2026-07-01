import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()
    if (!email) return NextResponse.json({ error: 'Email is required' }, { status: 400 })

    const { error } = await supabase.from('newsletter_subscribers').insert([{
      email, subscribed_at: new Date().toISOString(),
    }])

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ message: 'Already subscribed!' }, { status: 200 })
      }
      throw error
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('Newsletter error:', err)
    return NextResponse.json({ error: 'Failed to subscribe.' }, { status: 500 })
  }
}