import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, ArrowRight } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Portfolio -- Our Work | Next Craft',
  description: 'Browse our portfolio of websites, mobile apps, SaaS platforms, and AI integrations built for clients worldwide.',
}

const categories = ['All', 'Web', 'Mobile', 'AI', 'SaaS', 'Design']

const projects = [
  { title: 'TechFlow SaaS', category: 'SaaS', description: 'Project management SaaS with real-time collaboration and analytics.', tags: ['Next.js', 'Supabase', 'Stripe'], color: 'from-indigo-600 to-indigo-800', slug: 'techflow-saas', results: '3x revenue growth' },
  { title: 'ShopifyBot AI', category: 'AI', description: 'AI-powered e-commerce automation handling customer queries and orders.', tags: ['Python', 'OpenAI', 'React'], color: 'from-violet-600 to-violet-800', slug: 'shopifybot-ai', results: '40 hrs/week saved' },
  { title: 'HealthTrack App', category: 'Mobile', description: 'Health monitoring app with AI insights and wearable integrations.', tags: ['React Native', 'Node.js'], color: 'from-cyan-600 to-cyan-800', slug: 'healthtrack-app', results: '50K+ downloads' },
  { title: 'CryptoDesk', category: 'Web', description: 'DeFi dashboard with real-time portfolio tracking and DEX integrations.', tags: ['Web3', 'React', 'TypeScript'], color: 'from-blue-600 to-blue-800', slug: 'cryptodesk', results: '$2M+ tracked' },
  { title: 'EduLearn Platform', category: 'SaaS', description: 'Adaptive learning with AI tutors, live classes, and progress tracking.', tags: ['Next.js', 'AI', 'WebRTC'], color: 'from-emerald-600 to-emerald-800', slug: 'edulearn', results: '98% satisfaction' },
  { title: 'AutoMate Pro', category: 'AI', description: 'No-code automation platform connecting 200+ business apps.', tags: ['Node.js', 'AI', 'APIs'], color: 'from-rose-600 to-rose-800', slug: 'automate-pro', results: '5x productivity' },
  { title: 'LuxeStore', category: 'Web', description: 'Premium e-commerce platform with AI product recommendations.', tags: ['Next.js', 'Shopify', 'AI'], color: 'from-amber-600 to-orange-700', slug: 'luxestore', results: '180% conversion lift' },
  { title: 'FitCoach App', category: 'Mobile', description: 'Personal fitness app with AI workout plans and nutrition tracking.', tags: ['Flutter', 'Firebase'], color: 'from-teal-600 to-teal-800', slug: 'fitcoach', results: '100K+ users' },
  { title: 'DesignStudio', category: 'Design', description: 'Brand identity and design system for a leading tech company.', tags: ['Figma', 'Brand', 'UI/UX'], color: 'from-pink-600 to-pink-800', slug: 'designstudio', results: 'Award winning design' },
]

export default function PortfolioPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Our Work</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Projects We Are <GradientText>Proud Of</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">Real projects. Real results. Every project in our portfolio was built with precision, creativity, and a relentless focus on outcomes.</p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <SectionReveal key={i} delay={(i % 3) * 0.1}>
                <Link href={`/portfolio/${p.slug}`} className="group block rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden hover:border-white/[0.12] transition-all hover:-translate-y-1">
                  <div className={`relative h-52 bg-gradient-to-br ${p.color} overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-8xl font-black text-white/10 select-none">{p.title[0]}</span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs text-white font-semibold">{p.category}</span>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <ExternalLink size={14} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs text-white/80 font-medium">{p.results}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-white text-lg mb-2 group-hover:text-indigo-300 transition-colors">{p.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60">{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}