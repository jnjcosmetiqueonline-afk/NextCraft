'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { Check, ArrowRight, Star, Zap } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const plans = [
  {
    name: 'Starter', price: '$1,499', period: 'one-time', badge: null,
    description: 'Perfect for small businesses and startups needing a professional online presence.',
    features: ['Landing page design', 'Mobile responsive', 'Contact form', '3 revisions', '2-week delivery', 'Basic SEO setup'],
    highlighted: false, glow: 'rgba(99,102,241,',
  },
  {
    name: 'Professional', price: '$3,999', period: 'one-time', badge: 'Most Popular',
    description: 'Full-featured website with CMS, SEO optimisation, and everything you need to grow.',
    features: ['Up to 10 pages', 'CMS integration', 'Advanced SEO', '5 revisions', '1-month delivery', 'Analytics setup', 'Blog module', 'Speed optimisation'],
    highlighted: true, glow: 'rgba(139,92,246,',
  },
  {
    name: 'Enterprise', price: 'Custom', period: 'pricing', badge: null,
    description: 'Complete digital transformation with AI integrations, dedicated team, and ongoing support.',
    features: ['Unlimited pages', 'AI integrations', 'Custom features', 'Unlimited revisions', 'Dedicated team', '24/7 priority support', 'SLA guarantee', 'Custom timeline'],
    highlighted: false, glow: 'rgba(6,182,212,',
  },
]

function PlanCard({ plan, i }: { plan: typeof plans[0]; i: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -6
    const rotY = ((x - cx) / cx) * 6
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }
  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)'
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
    >
      {/* Outer glow for highlighted card */}
      {plan.highlighted && (
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/40 via-violet-500/30 to-cyan-500/30 blur-sm opacity-80" />
      )}

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative rounded-2xl p-8 flex flex-col h-full cursor-default overflow-hidden`}
        style={{
          background: plan.highlighted ? 'rgba(99,102,241,0.06)' : 'rgba(255,255,255,0.02)',
          border: plan.highlighted ? '1px solid rgba(99,102,241,0.35)' : '1px solid rgba(255,255,255,0.07)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Cursor glow */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
          style={{ background: `radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${plan.glow}0.09), transparent 65%)` }}
        />

        {/* Shine beam */}
        <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.05] to-transparent skew-x-[-15deg] group-hover:left-full transition-[left] duration-700 z-10 pointer-events-none" />

        {plan.badge && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
            <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/25">
              <Star size={10} className="fill-white" /> {plan.badge}
            </span>
          </div>
        )}

        <div className="relative z-10 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-sm text-white/50 font-semibold uppercase tracking-wider">{plan.name}</p>
            {plan.highlighted && <Zap size={14} className="text-indigo-400" />}
          </div>
          <div className="flex items-baseline gap-1 mb-3">
            <span className={`text-4xl font-black ${plan.highlighted ? 'gradient-text' : 'text-white'}`}>{plan.price}</span>
            <span className="text-white/35 text-sm">/ {plan.period}</span>
          </div>
          <p className="text-sm text-white/45">{plan.description}</p>
        </div>

        <ul className="relative z-10 space-y-3 flex-1 mb-8">
          {plan.features.map((f, fi) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12 + fi * 0.04 + 0.3 }}
              className="flex items-center gap-2.5 text-sm text-white/65 group-hover:text-white/80 transition-colors"
            >
              <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlighted ? 'bg-indigo-500/15' : 'bg-white/[0.05]'}`}>
                <Check size={10} className={plan.highlighted ? 'text-indigo-400' : 'text-white/50'} />
              </div>
              {f}
            </motion.li>
          ))}
        </ul>

        <Link href="/contact"
          className={`relative z-10 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all ${
            plan.highlighted
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25'
              : 'bg-white/[0.05] border border-white/10 text-white hover:bg-white/[0.09] hover:border-white/20'
          }`}
        >
          {plan.price === 'Custom' ? 'Contact Us' : 'Get Started'} <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  )
}

export default function PricingPreview() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#050505' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute bottom-0 right-1/3 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-indigo-600/4 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        <div ref={ref} className="text-center mb-16">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4">
            Pricing
          </motion.p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            <RevealText delay={0.1}>Transparent</RevealText>{' '}
            <span className="gradient-text"><RevealText delay={0.35}>Pricing</RevealText></span>
          </h2>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
            className="text-white/40 mt-5 max-w-xl mx-auto text-lg">
            No hidden fees. No surprises. Just premium work at fair prices.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {plans.map((plan, i) => <PlanCard key={plan.name} plan={plan} i={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/pricing"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors group">
            View Full Pricing Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
