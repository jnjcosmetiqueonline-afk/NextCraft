import type { Metadata } from 'next'
import Link from 'next/link'
import { Globe, Smartphone, Bot, Zap, Palette, Layers, ArrowRight, Check } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Services — Web, App, AI & SaaS Development | Next Craft',
  description: 'Full-service digital agency offering web development, mobile apps, AI automation, AI integrations, UI/UX design, and SaaS development.',
}

const services = [
  { icon: Globe, title: 'Web Development', slug: 'web-development', color: 'from-indigo-500/10 to-indigo-500/5', iconBg: 'bg-indigo-500/10 text-indigo-400', description: 'High-performance websites and web apps built with Next.js, React, and TypeScript. Fast, SEO-optimised, and beautiful.', features: ['Custom Next.js & React apps', 'E-commerce platforms', 'Corporate websites', 'Web portals & dashboards', 'CMS integration', 'Performance optimisation'] },
  { icon: Smartphone, title: 'App Development', slug: 'app-development', color: 'from-violet-500/10 to-violet-500/5', iconBg: 'bg-violet-500/10 text-violet-400', description: 'Native and cross-platform mobile apps for iOS and Android built with React Native and Flutter.', features: ['iOS & Android apps', 'React Native development', 'Flutter development', 'App UI/UX design', 'Backend API development', 'App Store deployment'] },
  { icon: Bot, title: 'AI Automation', slug: 'ai-automation', color: 'from-cyan-500/10 to-cyan-500/5', iconBg: 'bg-cyan-500/10 text-cyan-400', description: 'Intelligent automation systems that eliminate repetitive tasks and save your team hundreds of hours every month.', features: ['Custom AI agents', 'Workflow automation', 'CRM integrations', 'Data processing pipelines', 'Email automation', 'Report generation'] },
  { icon: Zap, title: 'AI Integrations', slug: 'ai-integrations', color: 'from-blue-500/10 to-blue-500/5', iconBg: 'bg-blue-500/10 text-blue-400', description: 'Embed state-of-the-art AI into your existing products. Chatbots, search, recommendations, and more.', features: ['GPT-4 & Claude integration', 'Custom AI chatbots', 'RAG knowledge bases', 'AI search systems', 'Recommendation engines', 'Model fine-tuning'] },
  { icon: Palette, title: 'UI/UX Design', slug: 'ui-ux-design', color: 'from-pink-500/10 to-pink-500/5', iconBg: 'bg-pink-500/10 text-pink-400', description: 'Design systems, prototypes, and pixel-perfect interfaces that delight users and drive conversions.', features: ['User research', 'Wireframing', 'High-fidelity prototypes', 'Design systems', 'Brand identity', 'Usability testing'] },
  { icon: Layers, title: 'SaaS Development', slug: 'saas-development', color: 'from-emerald-500/10 to-emerald-500/5', iconBg: 'bg-emerald-500/10 text-emerald-400', description: 'Full-stack SaaS platforms with auth, billing, multi-tenancy, and everything you need to go to market fast.', features: ['Multi-tenant architecture', 'Stripe billing integration', 'User authentication', 'Admin dashboards', 'Analytics & reporting', 'API development'] },
]

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">What We Do</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Premium <GradientText>Digital Services</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              End-to-end digital solutions that give your business a competitive edge. From concept to launch and beyond.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="space-y-8">
            {services.map((svc, i) => (
              <SectionReveal key={i} direction={i % 2 === 0 ? 'left' : 'right'} delay={0.05}>
                <div className={`rounded-2xl bg-gradient-to-br ${svc.color} border border-white/[0.07] p-8 lg:p-10`}>
                  <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1">
                      <div className={`w-14 h-14 rounded-xl ${svc.iconBg} flex items-center justify-center mb-5`}>
                        <svc.icon size={26} />
                      </div>
                      <h2 className="text-2xl font-black text-white mb-3">{svc.title}</h2>
                      <p className="text-white/60 leading-relaxed mb-6">{svc.description}</p>
                      <Link href={`/services/${svc.slug}`} className="inline-flex items-center gap-2 text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">
                        Learn More <ArrowRight size={16} />
                      </Link>
                    </div>
                    <div className="lg:col-span-2 grid grid-cols-2 gap-3">
                      {svc.features.map((f) => (
                        <div key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                          <Check size={14} className="text-indigo-400 flex-shrink-0" />{f}
                        </div>
                      ))}
                    </div>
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
