import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

const projects: Record<string, { title: string; category: string; description: string; tags: string[]; color: string; overview: string; results: { metric: string; label: string }[] }> = {
  'techflow-saas': {
    title: 'TechFlow SaaS',
    category: 'SaaS Platform',
    color: 'from-indigo-600 to-violet-800',
    description: 'Project management SaaS with real-time collaboration, analytics dashboard, and team workspaces.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'Tailwind CSS', 'PostgreSQL'],
    overview: 'TechFlow needed a unified project management platform to replace 5 disconnected tools. We built a full-stack SaaS with real-time features, AI insights, and Stripe billing — shipped in 6 weeks.',
    results: [{ metric: '3x', label: 'Revenue Growth' }, { metric: '60%', label: 'Faster Onboarding' }, { metric: '6 weeks', label: 'Delivery Time' }, { metric: '4.8★', label: 'User Rating' }],
  },
  'shopifybot-ai': {
    title: 'ShopifyBot AI',
    category: 'AI E-Commerce',
    color: 'from-violet-600 to-violet-800',
    description: 'AI-powered e-commerce automation handling customer queries, inventory, and order tracking.',
    tags: ['Python', 'OpenAI', 'React', 'Node.js', 'LangChain'],
    overview: 'We built an AI customer service automation system that handles 95% of customer queries without human intervention, saving 180 hours per month and boosting sales by 340%.',
    results: [{ metric: '180hrs', label: 'Saved/Month' }, { metric: '340%', label: 'Sales Growth' }, { metric: '95%', label: 'Auto-Resolved' }, { metric: '2 weeks', label: 'Implementation' }],
  },
  'healthtrack-app': {
    title: 'HealthTrack App',
    category: 'Mobile Health App',
    color: 'from-cyan-600 to-cyan-800',
    description: 'Cross-platform health monitoring app with AI diagnostics, wearable integrations, and doctor consultations.',
    tags: ['React Native', 'TypeScript', 'Node.js', 'ML', 'Firebase'],
    overview: 'From concept to 50,000 downloads in under 4 months. We built a React Native health app with AI-powered insights, Apple Watch & Fitbit integration, and a doctor booking system.',
    results: [{ metric: '50K+', label: 'Downloads' }, { metric: '4.9★', label: 'App Rating' }, { metric: '3 months', label: 'To Launch' }, { metric: '98%', label: 'Uptime' }],
  },
  'cryptodesk': {
    title: 'CryptoDesk',
    category: 'DeFi Platform',
    color: 'from-blue-600 to-blue-800',
    description: 'DeFi dashboard with real-time portfolio tracking, DEX integrations, and yield farming analytics.',
    tags: ['Web3', 'React', 'TypeScript', 'Chart.js', 'Ethers.js'],
    overview: 'A comprehensive DeFi dashboard supporting 10+ blockchains with real-time price data, automated yield optimization, and portfolio analytics.',
    results: [{ metric: '$2M+', label: 'TVL Tracked' }, { metric: '10+', label: 'Blockchains' }, { metric: '500+', label: 'Active Users' }, { metric: '99.9%', label: 'Uptime' }],
  },
  'edulearn': {
    title: 'EduLearn Platform',
    category: 'EdTech',
    color: 'from-emerald-600 to-emerald-800',
    description: 'Adaptive learning platform with AI tutors, live classes, and progress tracking.',
    tags: ['Next.js', 'AI', 'WebRTC', 'PostgreSQL', 'Stripe'],
    overview: 'An adaptive e-learning platform serving 50,000+ students with AI-personalized content delivery, live video classes, and gamified progress tracking.',
    results: [{ metric: '50K+', label: 'Students' }, { metric: '35%', label: 'Better Outcomes' }, { metric: '4.7★', label: 'User Rating' }, { metric: '4 months', label: 'Build Time' }],
  },
  'automate-pro': {
    title: 'AutoMate Pro',
    category: 'Business Automation',
    color: 'from-rose-600 to-rose-800',
    description: 'No-code automation platform connecting 200+ business apps with AI-powered triggers.',
    tags: ['Node.js', 'n8n', 'OpenAI', 'PostgreSQL', 'React'],
    overview: 'A business automation platform that connects 200+ apps with AI-powered workflows. Clients report average 5x productivity gains within the first month.',
    results: [{ metric: '200+', label: 'Integrations' }, { metric: '5x', label: 'Productivity' }, { metric: '1000+', label: 'Active Users' }, { metric: '3 months', label: 'Build Time' }],
  },
}

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects[slug]
  if (!project) return {}
  return { title: `${project.title} | Next Craft Portfolio`, description: project.description }
}

export default async function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects[slug]
  if (!project) notFound()

  return (
    <div className="bg-[#070711]">
      <div className={`h-72 sm:h-96 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[200px] font-black text-white/5 select-none leading-none">{project.title[0]}</span>
        </div>
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-10 pt-32">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6">
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs text-white font-semibold">{project.category}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white">{project.title}</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <SectionReveal>
              <h2 className="text-2xl font-black text-white mb-4">Project Overview</h2>
              <p className="text-white/60 leading-relaxed text-lg mb-8">{project.overview}</p>

              <h3 className="text-xl font-bold text-white mb-5">Results Achieved</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {project.results.map((r) => (
                  <div key={r.label} className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.06] text-center">
                    <p className="text-2xl font-black text-white mb-1">{r.metric}</p>
                    <p className="text-xs text-white/40">{r.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm text-white/60">{tag}</span>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          <div>
            <SectionReveal direction="right">
              <div className="p-6 rounded-2xl bg-white/[0.025] border border-white/[0.06]">
                <h3 className="text-base font-bold text-white mb-5">Want Similar Results?</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-5">Let&apos;s talk about your project. We&apos;ll give you a free consultation and proposal within 48 hours.</p>
                <Link href="/contact"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors w-full">
                  Start Your Project
                </Link>
                <Link href="/portfolio" className="flex items-center justify-center gap-2 py-3 rounded-xl text-white/40 hover:text-white text-sm mt-2 transition-colors w-full">
                  ← More Projects
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>

      <CTA />
    </div>
  )
}
