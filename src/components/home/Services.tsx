'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { Globe, Smartphone, Bot, Zap, Palette, Layers, ArrowRight, Check } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const services = [
  {
    icon: Globe, title: 'Web Development', slug: 'web-development',
    iconBg: 'bg-indigo-500/10', iconColor: 'text-indigo-400', glowColor: 'rgba(99,102,241,',
    description: 'High-performance websites and web apps using Next.js, React, and modern tooling. Fast, SEO-optimised, and beautiful.',
    features: ['Next.js & React applications', 'SEO & performance optimised', 'Responsive across all devices'],
  },
  {
    icon: Smartphone, title: 'App Development', slug: 'app-development',
    iconBg: 'bg-violet-500/10', iconColor: 'text-violet-400', glowColor: 'rgba(139,92,246,',
    description: 'Native and cross-platform mobile apps for iOS and Android. From MVP to production-grade apps that users love.',
    features: ['React Native & Flutter', 'iOS & Android deployment', 'Offline-first architecture'],
  },
  {
    icon: Bot, title: 'AI Automation', slug: 'ai-automation',
    iconBg: 'bg-cyan-500/10', iconColor: 'text-cyan-400', glowColor: 'rgba(6,182,212,',
    description: 'Automate repetitive business workflows with intelligent AI agents. Save time, cut costs, and scale without growing headcount.',
    features: ['Custom AI agents & bots', 'Workflow automation', 'CRM & tool integrations'],
  },
  {
    icon: Zap, title: 'AI Integrations', slug: 'ai-integrations',
    iconBg: 'bg-blue-500/10', iconColor: 'text-blue-400', glowColor: 'rgba(59,130,246,',
    description: 'Embed state-of-the-art AI capabilities directly into your existing products using GPT-4, Claude, Gemini, and custom models.',
    features: ['GPT-4 & Claude integration', 'RAG & knowledge bases', 'Custom model fine-tuning'],
  },
  {
    icon: Palette, title: 'UI/UX Design', slug: 'ui-ux-design',
    iconBg: 'bg-pink-500/10', iconColor: 'text-pink-400', glowColor: 'rgba(236,72,153,',
    description: 'Design systems, prototypes, and pixel-perfect interfaces that delight users and drive conversions. Form meets function.',
    features: ['Design systems & components', 'User research & wireframes', 'Interactive prototypes'],
  },
  {
    icon: Layers, title: 'SaaS Development', slug: 'saas-development',
    iconBg: 'bg-emerald-500/10', iconColor: 'text-emerald-400', glowColor: 'rgba(16,185,129,',
    description: 'Full-stack SaaS platforms built for scale. Auth, billing, multi-tenancy, and everything you need to go to market fast.',
    features: ['Auth, billing & subscriptions', 'Multi-tenant architecture', 'Analytics & admin panels'],
  },
]

function ServiceCard({ svc, index }: { svc: typeof services[0]; index: number }) {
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
    const rotX = ((y - cy) / cy) * -10
    const rotY = ((x - cx) / cx) * 10
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: 20, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1100 }}
      className="group"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glow-card beam-card glow-border-anim relative h-full rounded-2xl p-7 flex flex-col cursor-default"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.07)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease, box-shadow 0.3s ease',
          '--mouse-x': '50%',
          '--mouse-y': '50%',
        } as React.CSSProperties}
      >
        {/* Cursor radial glow */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
          style={{
            background: `radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), ${svc.glowColor}0.10), transparent 60%)`,
          }}
        />

        {/* Icon */}
        <div className="relative z-10" style={{ transform: 'translateZ(15px)' }}>
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 3 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
            className={`w-12 h-12 rounded-xl ${svc.iconBg} flex items-center justify-center mb-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
          >
            <svc.icon size={22} className={svc.iconColor} />
          </motion.div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col flex-1" style={{ transform: 'translateZ(8px)' }}>
          <h3 className="text-lg font-bold text-white mb-3 group-hover:text-indigo-200 transition-colors">{svc.title}</h3>
          <p className="text-sm text-white/45 leading-relaxed mb-5 flex-1">{svc.description}</p>

          <ul className="space-y-2.5 mb-6">
            {svc.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-white/55">
                <div className={`w-4 h-4 rounded-full ${svc.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Check size={10} className={svc.iconColor} />
                </div>
                {f}
              </li>
            ))}
          </ul>

          <Link
            href={`/services/${svc.slug}`}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold ${svc.iconColor} group/link`}
          >
            <span className="group-hover/link:underline underline-offset-2 transition-all">Learn More</span>
            <ArrowRight size={14} className="group-hover/link:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#000' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute top-1/2 left-0 w-[700px] h-[700px] -translate-y-1/2 bg-indigo-600/5 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] -translate-y-1/2 bg-violet-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4"
          >
            What We Do
          </motion.p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5 tracking-tight">
            <RevealText delay={0.1}>Premium</RevealText>{' '}
            <span className="gradient-text"><RevealText delay={0.28}>Digital Services</RevealText></span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/45 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            From strategy to launch, we deliver end-to-end digital solutions that give your business a competitive edge.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {services.map((svc, i) => <ServiceCard key={svc.slug} svc={svc} index={i} />)}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-14"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/10 text-white font-semibold hover:bg-white/[0.04] hover:border-white/20 transition-all group"
          >
            View All Services
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
