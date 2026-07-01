import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, ArrowRight, Star } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import HomeFAQ from '@/components/home/HomeFAQ'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Pricing -- Transparent Project Pricing | Next Craft',
  description: 'Clear, transparent pricing for web development, mobile apps, AI integrations, and SaaS development. No hidden fees.',
}

const plans = [
  {
    name: 'Starter', price: '$1,499', period: 'one-time', badge: null,
    description: 'Perfect for small businesses needing a professional landing page or simple website.',
    features: ['Landing page (up to 5 sections)', 'Mobile-responsive design', 'Contact form', '3 rounds of revisions', '2-week delivery', 'Basic SEO setup', 'Google Analytics integration', '30-day post-launch support'],
    cta: 'Get Started',
  },
  {
    name: 'Professional', price: '$3,999', period: 'one-time', badge: 'Most Popular',
    description: 'Full-featured website with CMS, SEO, and everything you need to grow online.',
    features: ['Up to 10 pages', 'CMS integration (Sanity or Contentful)', 'Advanced SEO optimisation', '5 rounds of revisions', '4-week delivery', 'Blog module', 'Speed optimisation', 'Newsletter integration', '60-day post-launch support', 'Analytics dashboard'],
    cta: 'Get Started',
  },
  {
    name: 'Enterprise', price: 'Custom', period: 'pricing', badge: null,
    description: 'Complete digital transformation with AI integrations, dedicated team, and ongoing support.',
    features: ['Unlimited pages & features', 'AI integrations', 'SaaS & mobile apps', 'Custom architecture', 'Unlimited revisions', 'Dedicated project team', '24/7 priority support', 'SLA guarantee', 'Custom timeline', 'Ongoing retainer available'],
    cta: 'Contact Us',
  },
]

const addons = [
  { name: 'Mobile App (React Native)', price: 'From $4,999' },
  { name: 'AI Chatbot Integration', price: 'From $999' },
  { name: 'AI Automation System', price: 'From $1,499' },
  { name: 'UI/UX Design Sprint', price: 'From $1,999' },
  { name: 'Monthly Maintenance', price: 'From $299/mo' },
  { name: 'SEO Management', price: 'From $499/mo' },
]

export default function PricingPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Pricing</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Transparent <GradientText>Pricing</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">No hidden fees. No nasty surprises. Just premium work at fair prices that grow your business.</p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {plans.map((plan, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="relative h-full">
                  {i === 1 && <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 blur-sm" />}
                  <div className={`relative rounded-2xl p-8 flex flex-col h-full ${i === 1 ? 'bg-white/[0.06] border border-indigo-500/40 shadow-2xl shadow-indigo-500/10' : 'bg-white/[0.03] border border-white/[0.07]'}`}>
                    {plan.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold">
                          <Star size={10} className="fill-white" />{plan.badge}
                        </span>
                      </div>
                    )}
                    <div className="mb-6">
                      <p className="text-sm font-bold text-white/50 uppercase tracking-wider mb-2">{plan.name}</p>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-5xl font-black text-white">{plan.price}</span>
                        <span className="text-white/40">/{plan.period}</span>
                      </div>
                      <p className="text-sm text-white/50">{plan.description}</p>
                    </div>
                    <ul className="space-y-3 flex-1 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                          <Check size={14} className="text-indigo-400 flex-shrink-0" />{f}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className={`flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm transition-all ${i === 1 ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:opacity-90 shadow-lg shadow-indigo-500/25' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}>
                      {plan.cta} <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-8">
              <h2 className="text-2xl font-black text-white mb-6 text-center">Add-On Services</h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {addons.map((addon) => (
                  <div key={addon.name} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-sm text-white/70">{addon.name}</span>
                    <span className="text-sm font-bold text-indigo-400">{addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
      <HomeFAQ />
      <CTA />
    </>
  )
}