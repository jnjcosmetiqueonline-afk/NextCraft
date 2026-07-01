import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Next Craft – AI-Powered Digital Agency'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column',
          background: '#000000',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Background gradient orbs */}
        <div style={{
          position: 'absolute', top: -200, left: 100,
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: -150, right: 50,
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '20%',
          width: 300, height: 300,
          background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />

        {/* Grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', padding: '60px 80px', flex: 1, justifyContent: 'space-between', position: 'relative' }}>
          {/* Top badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '8px 20px', borderRadius: 100,
            background: 'rgba(99,102,241,0.15)',
            border: '1px solid rgba(99,102,241,0.3)',
            width: 'fit-content',
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80' }} />
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: 600, letterSpacing: 2 }}>
              AI-POWERED DIGITAL AGENCY
            </span>
          </div>

          {/* Main heading */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{
              fontSize: 72, fontWeight: 900, lineHeight: 1.05,
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)',
              backgroundClip: 'text', color: 'transparent',
              letterSpacing: -2,
            }}>
              Build Something
            </div>
            <div style={{
              fontSize: 72, fontWeight: 900, lineHeight: 1.05,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
              backgroundClip: 'text', color: 'transparent',
              letterSpacing: -2,
            }}>
              Extraordinary
            </div>
            <div style={{
              fontSize: 22, color: 'rgba(255,255,255,0.45)',
              maxWidth: 600, lineHeight: 1.5, fontWeight: 400,
            }}>
              Web Development · Mobile Apps · AI Automation · SaaS Platforms · UI/UX Design
            </div>
          </div>

          {/* Bottom row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            {/* Logo text */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, fontWeight: 900, color: '#fff',
              }}>
                N
              </div>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#ffffff', letterSpacing: -0.5 }}>
                Next Craft
              </span>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 32 }}>
              {[
                { val: '50+', label: 'Projects' },
                { val: '98%', label: 'Satisfaction' },
                { val: '5★', label: 'Rating' },
              ].map((s) => (
                <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
                  <span style={{ fontSize: 26, fontWeight: 900, color: '#818cf8' }}>{s.val}</span>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
