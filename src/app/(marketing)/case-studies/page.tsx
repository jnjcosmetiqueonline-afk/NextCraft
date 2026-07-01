import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, TrendingUp } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Case Studies -- Project Deep Dives | Next Craft',
  description: 'In-depth case studies showing how Next Craft solved real business challenges with premium digital solutions.',
}

const caseStudies = [
  { title: 'How We Helped TechFlow 3x Their Revenue With a Custom SaaS', client: 'TechFlow Inc.', industry: 'Project Management SaaS', challenge: 'Manual processes and disconnected tools were costing TechFlow 20+ hours per week per team member.', solution: 'We built a full-featured SaaS platform with real-time collaboration, AI task suggestions, and automated reporting.', results: ['3x revenue growth in 6 months', '20 hours/week saved per employee', '98% user satisfaction score', 'Raised $500K seed round post-launch'], color: 'from-indigo-600 to-indigo-800', slug: 'techflow' },
  { title: 'AI Automation That Saved ShopifyBot 40 Hours Per Week', client: 'ShopifyBot', industry: 'E-Commerce AI', challenge: 'Customer service team was overwhelmed with repetitive queries about orders, returns, and product recommendations.', solution: 'We built a custom AI agent using GPT-4 and LangChain that handles 85% of queries autonomously, 24/7.', results: ['40 hours/week saved in CS', '85% automation rate', '$15K/month saved in labour', '4.9/5 customer satisfaction'], color: 'from-violet-600 to-violet-800', slug: 'shopifybot' },
  { title: 'HealthTrack App Hits 50K Downloads in 3 Months', client: 'HealthTrack', industry: 'HealthTech Mobile', challenge: 'Existing health apps felt generic. HealthTrack wanted an AI-personalised experience that drives real behaviour change.', solution: 'We built a React Native app with AI workout plans, nutrition tracking, wearable integration, and doctor consultations.', results: ['50K downloads in 3 months', '#1 Health app in category', '$2M Series A raised', '4.8 App Store rating'], color: 'from-cyan-600 to-cyan-800', slug: 'healthtrack' },
]

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Case Studies</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Real Work, <GradientText>Real Results</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">Deep dives into how we solved real business challenges and the measurable outcomes we delivered.</p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="space-y-10">
            {caseStudies.map((cs, i) => (
              <SectionReveal key={i} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="grid lg:grid-cols-5 gap-8 rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden p-8 lg:p-10">
                  <div className={`lg:col-span-2 rounded-xl h-48 lg:h-full bg-gradient-to-br ${cs.color} flex items-center justify-center min-h-[200px]`}>
                    <TrendingUp size={64} className="text-white/30" />
                  </div>
                  <div className="lg:col-span-3">
                    <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">{cs.industry} -- {cs.client}</span>
                    <h2 className="text-2xl font-black text-white mt-2 mb-4">{cs.title}</h2>
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-2">Challenge</p>
                        <p className="text-sm text-white/60">{cs.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-2">Solution</p>
                        <p className="text-sm text-white/60">{cs.solution}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {cs.results.map((r) => (
                        <span key={r} className="px-3 py-1.5 rounded-full bg-indigo-500/10 text-xs text-indigo-400 font-medium">{r}</span>
                      ))}
                    </div>
                    <Link href="/contact" className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold text-sm transition-colors">
                      Start a Similar Project <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}