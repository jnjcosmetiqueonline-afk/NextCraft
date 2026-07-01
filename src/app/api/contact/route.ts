import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

const serviceLabels: Record<string, string> = {
  web: 'Web Development', app: 'App Development', 'ai-automation': 'AI Automation',
  'ai-integration': 'AI Integration', design: 'UI/UX Design', saas: 'SaaS Development', other: 'Other',
}

const budgetLabels: Record<string, string> = {
  'under-1k': 'Under $1,000', '1k-5k': '$1,000–$5,000', '5k-15k': '$5,000–$15,000',
  '15k-50k': '$15,000–$50,000', '50k+': '$50,000+',
}

async function sendEmailNotification(data: {
  name: string; email: string; company?: string; service: string; budget: string; message: string
}) {
  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_EMAIL || 'asifaliwork788@gmail.com'

  if (!apiKey) return // Skip silently if no key configured

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0a0a14;color:#fff;border-radius:12px;overflow:hidden">
      <div style="background:linear-gradient(135deg,#6366f1,#8b5cf6);padding:30px 40px">
        <h1 style="margin:0;font-size:24px;font-weight:900">New Project Inquiry</h1>
        <p style="margin:8px 0 0;opacity:0.8;font-size:14px">From Next Craft Website</p>
      </div>
      <div style="padding:30px 40px">
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);font-size:13px;width:120px">Name</td><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-weight:600">${data.name}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);font-size:13px">Email</td><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06)"><a href="mailto:${data.email}" style="color:#818cf8">${data.email}</a></td></tr>
          ${data.company ? `<tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);font-size:13px">Company</td><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06)">${data.company}</td></tr>` : ''}
          <tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);font-size:13px">Service</td><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06)">${serviceLabels[data.service] || data.service}</td></tr>
          <tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);font-size:13px">Budget</td><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06)">${budgetLabels[data.budget] || data.budget}</td></tr>
        </table>
        <div style="margin-top:24px">
          <p style="color:rgba(255,255,255,0.5);font-size:13px;margin-bottom:10px">Message</p>
          <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:8px;padding:16px;color:rgba(255,255,255,0.8);line-height:1.6;font-size:14px">${data.message}</div>
        </div>
        <div style="margin-top:28px">
          <a href="mailto:${data.email}" style="display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;text-decoration:none;border-radius:8px;font-weight:700;font-size:14px">Reply to ${data.name}</a>
        </div>
      </div>
    </div>
  `

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Next Craft <onboarding@resend.dev>',
      to: [toEmail],
      subject: `New Inquiry from ${data.name} — ${serviceLabels[data.service] || data.service}`,
      html,
    }),
  })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, service, budget, message } = body

    if (!name || !email || !service || !budget || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Save to Supabase
    const { error } = await supabase.from('contacts').insert([{
      name, email, company: company || null, service, budget, message,
      status: 'new', created_at: new Date().toISOString(),
    }])

    if (error) throw error

    // Send email notification (non-blocking)
    sendEmailNotification({ name, email, company, service, budget, message }).catch(console.error)

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
