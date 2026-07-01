'use client'
import { useRef } from 'react'
import { motion } from 'motion/react'
import { Star, Quote } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import RevealText from '@/components/shared/RevealText'

const testimonials = [
  { name: 'Sarah Mitchell', role: 'CEO', company: 'TechVault Inc.', initials: 'SM', color: 'from-indigo-500 to-violet-600', glow: 'rgba(99,102,241,', rating: 5, content: 'Next Craft transformed our outdated platform into a stunning SaaS product. Their attention to detail and AI integration work was beyond anything we expected. Revenue increased 3x within 6 months of launch.' },
  { name: 'James Okafor', role: 'Founder', company: 'LaunchPad Labs', initials: 'JO', color: 'from-cyan-500 to-blue-600', glow: 'rgba(6,182,212,', rating: 5, content: 'We hired Next Craft to build our mobile app from scratch. They delivered an exceptional React Native app on time and under budget. The UI is gorgeous and the AI features work flawlessly. Our users love it.' },
  { name: 'Priya Sharma', role: 'Head of Product', company: 'FinFlow', initials: 'PS', color: 'from-violet-500 to-pink-600', glow: 'rgba(139,92,246,', rating: 5, content: 'The team built our entire fintech dashboard in just 8 weeks. The codebase is clean, the design is premium, and performance is incredible. They felt like an extension of our own team throughout the entire process.' },
  { name: 'Marcus Chen', role: 'CTO', company: 'DataPeak', initials: 'MC', color: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,', rating: 5, content: 'Exceptional work on our AI automation system. They integrated LangChain and built custom agents that save our team 40+ hours every week. The ROI was immediate. Planning our next project with them already.' },
  { name: 'Aisha Patel', role: 'Marketing Director', company: 'GrowthLab', initials: 'AP', color: 'from-pink-500 to-rose-600', glow: 'rgba(236,72,153,', rating: 5, content: 'Next Craft redesigned our entire web presence and the results were immediate. Conversion rates up 180%, bounce rate down significantly. They combine beautiful design with technical excellence.' },
  { name: 'Tom Eriksen', role: 'COO', company: 'CloudBase', initials: 'TE', color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,', rating: 5, content: 'We brought Next Craft in to rescue a failing project. They analysed the codebase, rebuilt the critical parts, and delivered a rock-solid product. Professional, communicative, and technically brilliant.' },
]

function StarRating({ rating, inView, delay = 0 }: { rating: number; inView: boolean; delay?: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(rating)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: -30, opacity: 0 }}
          animate={inView ? { scale: 1, rotate: 0, opacity: 1 } : {}}
          transition={{ duration: 0.35, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <Star size={13} className="text-amber-400 fill-amber-400" />
        </motion.div>
      ))}
    </div>
  )
}

function TestimonialCard({ t, index }: { t: typeof testimonials[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -7
    const rotY = ((x - cx) / cx) * 7
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }
  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)'
  }

  const row = Math.floor(index / 3)
  const col = index % 3
  const entryDelay = row * 0.1 + col * 0.08

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: 20, scale: 0.88 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay: entryDelay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className="group"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-full rounded-2xl p-7 flex flex-col overflow-hidden cursor-default"
        style={{
          background: 'rgba(255,255,255,0.025)',
          border: '1px solid rgba(255,255,255,0.07)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Cursor glow */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 rounded-2xl"
          style={{ background: `radial-gradient(260px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${t.glow}0.09), transparent 65%)` }}
        />
        {/* Top shimmer on hover */}
        <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-t-2xl"
          style={{ background: `linear-gradient(90deg, transparent, ${t.glow}0.6), transparent)` }}
        />
        {/* Shine beam */}
        <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent skew-x-[-15deg] group-hover:left-full transition-[left] duration-700 z-10 pointer-events-none" />

        {/* Quote mark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: entryDelay + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-5 flex-shrink-0"
        >
          <Quote size={32} className="text-indigo-400/30" />
        </motion.div>

        {/* Content */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: entryDelay + 0.3, duration: 0.6 }}
          className="relative z-10 text-white/55 leading-relaxed text-sm flex-1 mb-6 group-hover:text-white/75 transition-colors duration-300"
        >
          &ldquo;{t.content}&rdquo;
        </motion.p>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: entryDelay + 0.4, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center gap-3"
        >
          <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
            style={{ boxShadow: `0 0 20px ${t.glow}0.3)` }}
          >
            {t.initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{t.name}</p>
            <p className="text-xs text-white/35 truncate">{t.role} · {t.company}</p>
          </div>
          <StarRating rating={t.rating} inView={inView} delay={entryDelay + 0.5} />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#000' }}>
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.03) 40%, transparent 70%)' }}
        />
        {/* Animated blobs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-indigo-600/4 blur-[80px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-violet-600/4 blur-[100px]"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-5"
          >
            Testimonials
          </motion.p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            <RevealText delay={0.1}>Clients Who</RevealText>
            {' '}
            <span className="gradient-text">
              <RevealText delay={0.35}>Trust Us</RevealText>
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-white/40 mt-5 max-w-xl mx-auto text-lg"
          >
            Real results from businesses that trusted us to build something exceptional.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} index={i} />
          ))}
        </div>

        {/* Bottom trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-3 mt-14"
        >
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Star size={16} className="text-amber-400 fill-amber-400" />
              </motion.div>
            ))}
          </div>
          <p className="text-white/40 text-sm font-medium">
            <span className="text-white font-bold">5.0</span> average rating across 50+ projects
          </p>
        </motion.div>
      </div>
    </section>
  )
}
