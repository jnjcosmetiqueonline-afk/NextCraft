'use client'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const row1 = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Vercel']
const row2 = ['Tailwind CSS', 'GraphQL', 'Docker', 'Kubernetes', 'OpenAI', 'LangChain', 'Stripe', 'Firebase', 'Supabase', 'Prisma']

const colors = [
  'text-indigo-400 bg-indigo-500/8 border-indigo-500/15',
  'text-violet-400 bg-violet-500/8 border-violet-500/15',
  'text-cyan-400 bg-cyan-500/8 border-cyan-500/15',
  'text-blue-400 bg-blue-500/8 border-blue-500/15',
  'text-emerald-400 bg-emerald-500/8 border-emerald-500/15',
  'text-pink-400 bg-pink-500/8 border-pink-500/15',
  'text-amber-400 bg-amber-500/8 border-amber-500/15',
  'text-rose-400 bg-rose-500/8 border-rose-500/15',
  'text-teal-400 bg-teal-500/8 border-teal-500/15',
  'text-orange-400 bg-orange-500/8 border-orange-500/15',
]

function TechBadge({ name, index }: { name: string; index: number }) {
  const cls = colors[index % colors.length]
  const parts = cls.split(' ')
  const textCls = parts[0]
  const bgCls = parts[1]
  const borderCls = parts[2]
  return (
    <div className={`group flex items-center gap-2.5 px-5 py-3 rounded-full ${bgCls} border ${borderCls} flex-shrink-0 cursor-default hover:scale-105 transition-transform duration-200`}>
      <div className={`w-1.5 h-1.5 rounded-full ${textCls.replace('text-', 'bg-')} group-hover:scale-150 transition-transform`} />
      <span className={`text-sm font-medium ${textCls} whitespace-nowrap`}>{name}</span>
    </div>
  )
}

export default function TechStack() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#000' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(99,102,241,0.04), transparent 70%)' }} />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl text-center mb-14">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4">
          Technology Stack
        </motion.p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
          <RevealText delay={0.1}>Built With</RevealText>{' '}
          <span className="gradient-text"><RevealText delay={0.3}>Best-in-Class</RevealText></span>{' '}
          <RevealText delay={0.58}>Tools</RevealText>
        </h2>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
          className="text-white/40 mt-5 max-w-xl mx-auto">
          We use the most modern, proven technologies to build scalable and maintainable digital products.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative overflow-hidden"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex gap-4 mb-4 animate-marquee" style={{ width: 'max-content' }}>
          {[...row1, ...row1].map((t, i) => <TechBadge key={i} name={t} index={i} />)}
        </div>
        <div className="flex gap-4 animate-marquee-rev" style={{ width: 'max-content' }}>
          {[...row2, ...row2].map((t, i) => <TechBadge key={i} name={t} index={i + 3} />)}
        </div>
      </motion.div>
    </section>
  )
}
