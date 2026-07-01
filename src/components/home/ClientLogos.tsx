'use client'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'

const clients = ['TechCorp', 'StartupHub', 'InnovateCo', 'GrowthLab', 'DigitalEdge', 'CloudBase', 'DataPeak', 'FutureTech', 'NexaGroup', 'Brightline']

const accentColors = [
  'group-hover:text-indigo-400',
  'group-hover:text-violet-400',
  'group-hover:text-cyan-400',
  'group-hover:text-blue-400',
  'group-hover:text-emerald-400',
  'group-hover:text-pink-400',
  'group-hover:text-amber-400',
  'group-hover:text-rose-400',
  'group-hover:text-teal-400',
  'group-hover:text-orange-400',
]

function ClientLogo({ name, index }: { name: string; index: number }) {
  return (
    <div className={`group flex-shrink-0 flex items-center justify-center px-10 py-4 cursor-default`}>
      <span className={`text-base font-bold text-white/18 ${accentColors[index % accentColors.length]} transition-all duration-300 whitespace-nowrap select-none group-hover:scale-110 inline-block`}>
        {name}
      </span>
    </div>
  )
}

export default function ClientLogos() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="relative py-16 overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)', background: '#020202' }}>
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020202] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020202] to-transparent z-10 pointer-events-none" />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 relative z-10"
      >
        <p className="text-xs text-white/20 uppercase tracking-[0.25em] font-semibold">Trusted by businesses worldwide</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="flex animate-marquee" style={{ width: 'max-content' }}>
          {[...clients, ...clients].map((c, i) => (
            <ClientLogo key={i} name={c} index={i % clients.length} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
