'use client'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { motion } from 'motion/react'
import { Rocket, TrendingUp, Star, Cpu, Award, Headphones } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const stats = [
  { value: 50,  suffix: '+',   label: 'Projects Completed',   desc: 'Web, mobile, AI & SaaS',    Icon: Rocket,      iconColor: 'text-indigo-400',  iconBg: 'bg-indigo-500/10' },
  { value: 2,   prefix: '$',   suffix: 'M+', label: 'Revenue Generated',    desc: 'For our clients worldwide',  Icon: TrendingUp,  iconColor: 'text-emerald-400', iconBg: 'bg-emerald-500/10' },
  { value: 98,  suffix: '%',   label: 'Client Satisfaction',  desc: 'We never compromise quality', Icon: Star,        iconColor: 'text-amber-400',   iconBg: 'bg-amber-500/10' },
  { value: 15,  suffix: '+',   label: 'Technologies Mastered', desc: 'In our expert toolkit',      Icon: Cpu,         iconColor: 'text-cyan-400',    iconBg: 'bg-cyan-500/10' },
  { value: 5,   suffix: '+',   label: 'Years of Excellence',   desc: 'Building premium products',  Icon: Award,       iconColor: 'text-violet-400',  iconBg: 'bg-violet-500/10' },
  { value: 24,  suffix: '/7',  label: 'Support Available',     desc: 'Always here for you',        Icon: Headphones,  iconColor: 'text-pink-400',    iconBg: 'bg-pink-500/10' },
]

function StatCard({ stat, i, inView }: { stat: typeof stats[0]; i: number; inView: boolean }) {
  const { Icon } = stat
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.88 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden flex flex-col items-center text-center p-8 lg:p-10 cursor-default"
    >
      {/* Hover radial glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(99,102,241,0.07), transparent 70%)' }} />

      {/* Top border beam on hover */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-indigo-500/70 to-transparent transition-all duration-700 w-0 group-hover:w-full" />

      {/* Animated icon */}
      <motion.div
        animate={inView ? { y: [0, -6, 0], rotate: [0, 8, -8, 0] } : {}}
        transition={{ delay: 0.4 + i * 0.09, duration: 0.7, ease: 'easeOut' }}
        className={`w-14 h-14 rounded-2xl ${stat.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
        style={{ boxShadow: inView ? `0 0 20px rgba(99,102,241,0.15)` : 'none' }}
      >
        <motion.div
          animate={inView ? { rotate: [0, 360] } : {}}
          transition={{ delay: 0.5 + i * 0.09, duration: 0.6, ease: 'easeOut' }}
        >
          <Icon size={22} className={stat.iconColor} />
        </motion.div>
      </motion.div>

      {/* Number */}
      <div className="text-4xl lg:text-5xl font-black mb-2.5 relative z-10">
        <span className="gradient-text">
          {stat.prefix || ''}
          {inView ? <CountUp end={stat.value} duration={2.2} delay={0.3 + i * 0.09} /> : 0}
          {stat.suffix}
        </span>
      </div>

      <p className="text-white font-semibold mb-1.5 relative z-10 group-hover:text-indigo-300 transition-colors">{stat.label}</p>
      <p className="text-white/35 text-sm relative z-10">{stat.desc}</p>
    </motion.div>
  )
}

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })
  return (
    <section ref={ref} className="relative py-28 overflow-hidden" style={{ background: '#000' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(99,102,241,0.05), transparent 70%)' }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4">
            Our Impact
          </motion.p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            <RevealText delay={0.1}>Numbers That</RevealText>{' '}
            <span className="gradient-text"><RevealText delay={0.38}>Speak</RevealText></span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-2 lg:grid-cols-3 rounded-3xl overflow-hidden border border-white/[0.06]"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.03) 0%, rgba(0,0,0,0) 50%, rgba(139,92,246,0.03) 100%)',
            boxShadow: '0 0 120px rgba(99,102,241,0.04)',
          }}
        >
          {stats.map((stat, i) => (
            <div key={i} className="relative"
              style={{
                borderRight: (i + 1) % 3 !== 0 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              }}
            >
              <StatCard stat={stat} i={i} inView={inView} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
