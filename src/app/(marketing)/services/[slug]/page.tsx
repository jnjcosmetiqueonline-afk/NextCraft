import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Globe, Smartphone, Bot, Zap, Palette, Layers, ArrowRight, Check } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

const services: Record<string, {
  icon: React.FC<{ size?: number; className?: string }>
  title: string
  headline: string
  description: string
  color: string
  iconColor: string
  features: string[]
  process: { step: string; title: string; desc: string }[]
  technologies: string[]
  deliverables: string[]
}> = {
  'web-development': {
    icon: Globe, title: 'Web Development', headline: 'Blazing-Fast Websites & Web Applications', color: 'text-indigo-400', iconColor: 'bg-indigo-500/10',
    description: 'We build high-performance websites and web apps using the latest technology stack. Every site we ship is fast, secure, accessible, and beautifully designed.',
    features: ['Next.js 15 with App Router', 'TypeScript for type safety', 'Tailwind CSS & shadcn/ui', 'Supabase or PostgreSQL', 'Stripe payment integration', 'Full SEO optimisation', 'Performance & Core Web Vitals', 'Accessibility (WCAG 2.1)'],
    process: [{ step: '01', title: 'Discovery', desc: 'We analyse your business, goals, and audience.' }, { step: '02', title: 'Design', desc: 'Wireframes and prototypes you can interact with.' }, { step: '03', title: 'Development', desc: 'Clean, scalable code built with best practices.' }, { step: '04', title: 'Launch', desc: 'Deploy with CI/CD and performance monitoring.' }],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel', 'Stripe'],
    deliverables: ['Production-ready website', 'CMS integration', 'SEO setup', 'Analytics integration', 'Documentation', '30-day support'],
  },
  'app-development': {
    icon: Smartphone, title: 'App Development', headline: 'Mobile Apps Users Actually Love', color: 'text-violet-400', iconColor: 'bg-violet-500/10',
    description: 'Cross-platform mobile apps for iOS and Android. We use React Native and Flutter to build beautiful, performant apps that feel native on every device.',
    features: ['React Native & Flutter', 'iOS & Android deployment', 'Offline-first architecture', 'Push notifications', 'In-app purchases', 'Social authentication', 'Analytics integration', 'App Store optimisation'],
    process: [{ step: '01', title: 'Strategy', desc: 'User research, persona definition, feature scoping.' }, { step: '02', title: 'UX Design', desc: 'Intuitive flows and pixel-perfect UI design.' }, { step: '03', title: 'Development', desc: 'Cross-platform development with native feel.' }, { step: '04', title: 'Deployment', desc: 'App Store and Play Store submission and launch.' }],
    technologies: ['React Native', 'Flutter', 'Expo', 'TypeScript', 'Firebase', 'Supabase', 'Redux', 'React Query'],
    deliverables: ['iOS & Android apps', 'Backend API', 'Admin panel', 'Analytics dashboard', 'Documentation', '60-day support'],
  },
  'ai-automation': {
    icon: Bot, title: 'AI Automation', headline: 'Automate Work. Scale Without Limits.', color: 'text-cyan-400', iconColor: 'bg-cyan-500/10',
    description: 'We build intelligent automation systems that handle repetitive tasks, process data, and make decisions so your team can focus on high-value work.',
    features: ['Custom AI agents', 'Multi-step workflows', 'LangChain & LangGraph', 'CRM & tool integrations', 'Email & Slack automation', 'Data extraction (ETL)', 'Scheduled automation', 'Monitoring & logging'],
    process: [{ step: '01', title: 'Audit', desc: 'Map out your current workflows and bottlenecks.' }, { step: '02', title: 'Design', desc: 'Design the automation architecture and logic.' }, { step: '03', title: 'Build', desc: 'Develop, test, and validate the automation.' }, { step: '04', title: 'Deploy', desc: 'Roll out with monitoring and success metrics.' }],
    technologies: ['Python', 'LangChain', 'LangGraph', 'OpenAI', 'Anthropic', 'n8n', 'Make', 'Zapier'],
    deliverables: ['Production automation', 'Monitoring dashboard', 'Integration setup', 'Documentation', 'Team training', '90-day support'],
  },
  'ai-integrations': {
    icon: Zap, title: 'AI Integrations', headline: 'Embed AI Into Your Existing Products', color: 'text-blue-400', iconColor: 'bg-blue-500/10',
    description: 'We integrate state-of-the-art AI capabilities directly into your existing systems. From intelligent chatbots to semantic search, we make your products smarter.',
    features: ['GPT-4 & Claude API', 'Custom chatbots', 'RAG knowledge bases', 'Semantic search', 'Document analysis', 'Code generation tools', 'AI recommendations', 'Model fine-tuning'],
    process: [{ step: '01', title: 'Assessment', desc: 'Evaluate your system and identify AI opportunities.' }, { step: '02', title: 'Architecture', desc: 'Design the AI integration architecture.' }, { step: '03', title: 'Integration', desc: 'Build and test the AI components.' }, { step: '04', title: 'Optimise', desc: 'Monitor performance and improve model accuracy.' }],
    technologies: ['OpenAI GPT-4', 'Claude', 'Gemini', 'LangChain', 'Pinecone', 'Chroma', 'Python', 'Node.js'],
    deliverables: ['AI integration', 'API endpoints', 'Admin controls', 'Usage analytics', 'Documentation', '60-day support'],
  },
  'ui-ux-design': {
    icon: Palette, title: 'UI/UX Design', headline: 'Design That Converts, Not Just Impresses', color: 'text-pink-400', iconColor: 'bg-pink-500/10',
    description: 'We design intuitive, beautiful interfaces backed by user research and data. Every design decision is intentional and aligned with your business goals.',
    features: ['User research & personas', 'Information architecture', 'Wireframing', 'Interactive prototypes', 'Design systems', 'Figma deliverables', 'Usability testing', 'Handoff to developers'],
    process: [{ step: '01', title: 'Research', desc: 'Understand users, competitors, and business goals.' }, { step: '02', title: 'Wireframes', desc: 'Low-fidelity layouts to validate structure.' }, { step: '03', title: 'Prototypes', desc: 'High-fidelity, interactive designs in Figma.' }, { step: '04', title: 'Handoff', desc: 'Annotated designs with developer documentation.' }],
    technologies: ['Figma', 'FigJam', 'Framer', 'Adobe XD', 'Principle', 'Maze', 'Hotjar', 'Notion'],
    deliverables: ['Design system', 'All screen designs', 'Interactive prototype', 'Component library', 'Style guide', 'Dev handoff files'],
  },
  'saas-development': {
    icon: Layers, title: 'SaaS Development', headline: 'Your SaaS Product, Built to Scale', color: 'text-emerald-400', iconColor: 'bg-emerald-500/10',
    description: 'End-to-end SaaS platform development. We handle everything from architecture and development to payment integration and launch strategy.',
    features: ['Multi-tenant architecture', 'Authentication & RBAC', 'Stripe subscription billing', 'Admin dashboard', 'Analytics & reporting', 'API development', 'Webhooks & integrations', 'White-label options'],
    process: [{ step: '01', title: 'Architecture', desc: 'Design scalable multi-tenant infrastructure.' }, { step: '02', title: 'Core Build', desc: 'Auth, billing, and core features first.' }, { step: '03', title: 'Features', desc: 'Build out your unique value proposition.' }, { step: '04', title: 'Launch', desc: 'Go-to-market with monitoring and support.' }],
    technologies: ['Next.js', 'Supabase', 'Stripe', 'PostgreSQL', 'Redis', 'AWS', 'Vercel', 'TypeScript'],
    deliverables: ['Full SaaS platform', 'Admin dashboard', 'Stripe billing', 'Documentation', 'Deployment setup', '90-day support'],
  },
}

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const svc = services[slug]
  if (!svc) return {}
  return {
    title: `${svc.title} -- Next Craft`,
    description: svc.description,
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const svc = services[slug]
  if (!svc) notFound()

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="max-w-3xl">
            <div className={`w-16 h-16 rounded-2xl ${svc.iconColor} flex items-center justify-center mb-6`}>
              <svc.icon size={30} className={svc.color} />
            </div>
            <p className={`text-sm font-semibold uppercase tracking-widest mb-4 ${svc.color}`}>{svc.title}</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              <GradientText>{svc.headline}</GradientText>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed mb-8">{svc.description}</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:opacity-90 transition-opacity">
              Start This Project <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16">
            <SectionReveal direction="left">
              <div>
                <h2 className="text-3xl font-black text-white mb-8">What Is Included</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {svc.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5 text-white/70">
                      <Check size={16} className="text-indigo-400 flex-shrink-0" /><span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div>
                <h2 className="text-3xl font-black text-white mb-8">Deliverables</h2>
                <div className="space-y-3">
                  {svc.deliverables.map((d, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                      <div className={`w-2 h-2 rounded-full ${svc.color.replace('text-','bg-')}`} />
                      <span className="text-white/70 text-sm">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#070711]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <SectionReveal>
            <h2 className="text-3xl font-black text-white mb-10 text-center">Our <GradientText>Process</GradientText></h2>
          </SectionReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {svc.process.map((p) => (
              <SectionReveal key={p.step}>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 text-center">
                  <div className={`text-5xl font-black ${svc.color} opacity-20 mb-3`}>{p.step}</div>
                  <h3 className="font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-white/50 text-sm">{p.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <SectionReveal>
            <div className="text-center">
              <h2 className="text-2xl font-black text-white mb-8">Technologies We Use</h2>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {svc.technologies.map((t) => (
                  <span key={t} className="px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-sm text-white/60">{t}</span>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
      <CTA />
    </>
  )
}