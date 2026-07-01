'use client'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, ExternalLink } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const projects = [
  {
    title: 'TechFlow SaaS',
    category: 'SaaS Platform',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    glow: 'rgba(99,102,241,',
    slug: 'techflow-saas',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    accent: 'from-indigo-600/80 to-blue-700/80',
  },
  {
    title: 'ShopifyBot AI',
    category: 'AI E-Commerce',
    tags: ['Python', 'OpenAI', 'React'],
    glow: 'rgba(139,92,246,',
    slug: 'shopifybot-ai',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    accent: 'from-violet-600/80 to-purple-700/80',
  },
  {
    title: 'HealthTrack App',
    category: 'Mobile App',
    tags: ['React Native', 'Node.js', 'ML'],
    glow: 'rgba(6,182,212,',
    slug: 'healthtrack-app',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    accent: 'from-cyan-600/80 to-teal-700/80',
  },
  {
    title: 'CryptoDesk',
    category: 'DeFi Platform',
    tags: ['Web3', 'React', 'TypeScript'],
    glow: 'rgba(59,130,246,',
    slug: 'cryptodesk',
    image: 'https://images.unsplash.com/photo-1642790551116-18e150f248e3?auto=format&fit=crop&w=800&q=80',
    accent: 'from-blue-600/80 to-indigo-700/80',
  },
  {
    title: 'EduLearn Platform',
    category: 'EdTech',
    tags: ['Next.js', 'AI', 'WebRTC'],
    glow: 'rgba(16,185,129,',
    slug: 'edulearn',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80',
    accent: 'from-emerald-600/80 to-green-700/80',
  },
  {
    title: 'AutoMate Pro',
    category: 'Business Automation',
    tags: ['Node.js', 'AI', 'APIs'],
    glow: 'rgba(244,63,94,',
    slug: 'automate-pro',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    accent: 'from-rose-600/80 to-pink-700/80',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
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
    const rotX = ((y - cy) / cy) * -8
    const rotY = ((x - cx) / cx) * 8
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`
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
      initial={{ opacity: 0, y: 80, rotateX: 18, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1100 }}
      className="group"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-2xl overflow-hidden cursor-default"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.07)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        }}
      >
        {/* Cursor glow overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          style={{ background: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${project.glow}0.07), transparent 65%)` }}
        />

        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t ${project.accent} opacity-60`} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

          {/* Category badge */}
          <div className="absolute top-4 left-4 z-20">
            <span className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-xs text-white font-semibold border border-white/15">
              {project.category}
            </span>
          </div>

          {/* Hover CTA */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-20">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                href={`/portfolio/${project.slug}`}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-gray-900 font-bold text-sm shadow-xl hover:bg-indigo-50 transition-colors"
              >
                View Project <ExternalLink size={14} />
              </Link>
            </motion.div>
          </div>

          {/* Shine beam */}
          <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/12 to-transparent skew-x-[-15deg] group-hover:left-full transition-[left] duration-700 z-10 pointer-events-none" />
        </div>

        {/* Card body */}
        <div className="p-5">
          <h3 className="font-bold text-white text-lg mb-3 group-hover:text-indigo-300 transition-colors duration-300">{project.title}</h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag}
                className="px-2.5 py-1 rounded-lg text-xs text-white/50 border border-white/[0.06] transition-colors group-hover:border-white/10 group-hover:text-white/70"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedProjects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#050505' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-violet-600/4 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-600/4 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        <div ref={ref} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4">
              Our Portfolio
            </motion.p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
              <RevealText delay={0.1}>Featured</RevealText>{' '}
              <span className="gradient-text"><RevealText delay={0.28}>Projects</RevealText></span>
            </h2>
          </div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <Link href="/portfolio"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors group">
              View All Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
