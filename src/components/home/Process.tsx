'use client'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { Search, Pencil, Code2, Rocket, CheckCircle2 } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const steps = [
  {
    number: '01', icon: Search, title: 'Discovery & Strategy',
    description: 'We deep-dive into your business, goals, competitors, and target audience to craft a tailored digital strategy.',
    deliverables: ['Requirements analysis', 'Technical architecture', 'Project roadmap', 'Timeline & milestones'],
    color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', glow: 'rgba(99,102,241,',
  },
  {
    number: '02', icon: Pencil, title: 'Design & Prototype',
    description: 'Our designers create stunning wireframes and high-fidelity prototypes you can interact with before a single line of code is written.',
    deliverables: ['Wireframes & user flows', 'Brand identity system', 'Interactive prototypes', 'Design system'],
    color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', glow: 'rgba(139,92,246,',
  },
  {
    number: '03', icon: Code2, title: 'Development & Testing',
    description: 'Our engineers build your product with clean, scalable code. Rigorous testing ensures everything works flawlessly across all devices.',
    deliverables: ['Frontend & backend development', 'API integrations', 'QA & performance testing', 'Security audits'],
    color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', glow: 'rgba(6,182,212,',
  },
  {
    number: '04', icon: Rocket, title: 'Launch & Growth',
    description: 'We deploy your product with zero downtime, monitor performance, and continuously iterate based on real user data.',
    deliverables: ['Production deployment', 'Performance monitoring', 'SEO optimisation', 'Ongoing support'],
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', glow: 'rgba(16,185,129,',
  },
]

export default function Process() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#050505' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/5 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        <div ref={ref} className="text-center mb-20">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4">
            How We Work
          </motion.p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
            <RevealText delay={0.1}>Our</RevealText>{' '}
            <span className="gradient-text"><RevealText delay={0.22}>Development</RevealText></span>{' '}
            <RevealText delay={0.52}>Process</RevealText>
          </h2>
          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
            className="text-white/40 max-w-2xl mx-auto text-lg">
            A proven 4-step process that takes your idea from concept to launch with precision, quality, and speed.
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              className="w-full h-full origin-top bg-gradient-to-b from-indigo-500/0 via-indigo-500/30 to-indigo-500/0"
            />
          </div>

          <div className="space-y-14">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid lg:grid-cols-2 gap-8 items-center"
                >
                  {!isEven && <div className="hidden lg:block" />}

                  <div className={isEven ? 'lg:pr-20' : 'lg:pl-20'}>
                    <div
                      className="group relative rounded-2xl p-8 overflow-hidden cursor-default"
                      style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        transition: 'border-color 0.3s, box-shadow 0.3s',
                      }}
                    >
                      {/* Glow on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                        style={{ background: `radial-gradient(circle at 30% 40%, ${step.glow}0.08), transparent 70%)` }}
                      />
                      {/* Top shimmer line */}
                      <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ background: `linear-gradient(90deg, transparent, ${step.glow}0.6), transparent)` }}
                      />

                      {/* Header */}
                      <div className="flex items-center gap-4 mb-6">
                        <motion.div
                          animate={{ y: [-3, 3, -3] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                          className={`w-14 h-14 rounded-2xl ${step.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <step.icon size={24} className={step.color} />
                        </motion.div>
                        <span className={`text-6xl font-black ${step.color} opacity-[0.12] leading-none select-none`}>{step.number}</span>
                      </div>

                      <h3 className={`text-xl font-bold text-white mb-3 group-hover:${step.color} transition-colors`}>{step.title}</h3>
                      <p className="text-white/45 leading-relaxed mb-6 text-sm">{step.description}</p>

                      <div className="grid grid-cols-2 gap-2.5">
                        {step.deliverables.map((d) => (
                          <div key={d} className="flex items-center gap-2 text-xs text-white/50 group-hover:text-white/70 transition-colors">
                            <CheckCircle2 size={13} className={`${step.color} flex-shrink-0`} />
                            {d}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {isEven && <div className="hidden lg:block" />}

                  {/* Center node */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className={`w-12 h-12 rounded-full ${step.bg} border-2 ${step.border} flex items-center justify-center`}
                      style={{ boxShadow: `0 0 24px ${step.glow}0.25)` }}
                    >
                      <span className={`text-xs font-black ${step.color}`}>{step.number}</span>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
