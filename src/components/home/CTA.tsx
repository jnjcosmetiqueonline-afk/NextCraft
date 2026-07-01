'use client'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import MagneticButton from '@/components/shared/MagneticButton'
import RevealText from '@/components/shared/RevealText'

export default function CTA() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <AuroraBackground intensity="medium" />
      <div className="relative container mx-auto px-4 sm:px-6 max-w-5xl text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-white/[0.03] border border-white/[0.1] p-12 lg:p-20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/5 rounded-3xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

          <div className="relative">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">
              Ready to Start?
            </motion.p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
              <RevealText delay={0.2}>Let&apos;s Build Something</RevealText>{' '}
              <span className="gradient-text"><RevealText delay={0.5}>Extraordinary</RevealText></span>
            </h2>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }} className="text-white/50 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Have a project in mind? Tell us about it. We reply within 24 hours and can have a proposal ready within 48 hours.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <MagneticButton>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow">
                  Start Your Project <ArrowRight size={20} />
                </Link>
              </MagneticButton>
              <a href="https://wa.me/923022432685" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-semibold text-base hover:bg-white/10 transition-all">
                <MessageCircle size={20} className="text-green-400" /> WhatsApp Us
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }} className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/40">
              {['Free consultation', 'No commitment required', 'Reply within 24 hours', 'Fixed-price projects'].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-indigo-400 flex-shrink-0" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
