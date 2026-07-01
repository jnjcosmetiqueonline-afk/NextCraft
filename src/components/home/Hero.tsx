'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Sparkles, Star, Zap, Shield, Clock } from 'lucide-react'
import MagneticButton from '@/components/shared/MagneticButton'
import GradientText from '@/components/shared/GradientText'

const particles = [
  { left: '8%',  top: '15%', delay: 0,   dur: 6 },
  { left: '20%', top: '70%', delay: 0.5, dur: 7 },
  { left: '35%', top: '30%', delay: 1,   dur: 5 },
  { left: '65%', top: '20%', delay: 0.3, dur: 6 },
  { left: '78%', top: '55%', delay: 0.8, dur: 7 },
  { left: '90%', top: '35%', delay: 1.2, dur: 5 },
  { left: '15%', top: '45%', delay: 2,   dur: 9 },
  { left: '88%', top: '75%', delay: 1.8, dur: 7 },
]

const statsRow = [
  { value: '50+',  label: 'Projects Delivered'  },
  { value: '98%',  label: 'Client Satisfaction' },
  { value: '5+',   label: 'Years Experience'    },
  { value: '24/7', label: 'Support Available'   },
]

const words = ['We Build', 'Digital', 'Experiences', 'That Convert']

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-black">

      {/* ── Background Layer ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/4 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] bg-indigo-600/12 rounded-full blur-[120px] sm:blur-[200px] animate-aurora" />
        <div className="absolute -bottom-40 right-1/4 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-violet-600/12 rounded-full blur-[100px] sm:blur-[160px] animate-aurora" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-cyan-600/6 rounded-full blur-[80px] sm:blur-[120px] animate-aurora" style={{ animationDelay: '-10s' }} />

        {/* Grid mesh */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Radial vignette */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)' }} />

        {/* Floating particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-indigo-400/50"
            style={{ left: p.left, top: p.top }}
            animate={{ y: [-20, 20, -20], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 w-full container mx-auto px-4 sm:px-6 max-w-7xl pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">

          {/* Left Column */}
          <div className="flex flex-col justify-center">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="inline-flex items-center gap-2 mb-6 sm:mb-8 self-start"
            >
              <div className="relative flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-indigo-500/30 bg-indigo-500/8 backdrop-blur-sm badge-glow overflow-hidden">
                <div className="absolute inset-0 animate-shimmer"
                  style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.06) 50%, transparent 100%)', backgroundSize: '200% 100%' }} />
                <Sparkles size={12} className="text-indigo-400 relative z-10" />
                <span className="text-xs sm:text-sm text-white/80 font-medium relative z-10 tracking-wide">AI-Powered Digital Agency</span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse relative z-10" />
              </div>
            </motion.div>

            {/* Heading */}
            <div className="mb-5 sm:mb-6">
              {words.map((word, i) => (
                <div key={i} className="overflow-hidden leading-[1.05]">
                  <motion.div
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.75, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {i === 2 ? (
                      <GradientText className="text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight block">
                        {word}
                      </GradientText>
                    ) : (
                      <span className="text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-white block">
                        {word}
                      </span>
                    )}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* ── Mobile image (lg:hidden) ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden flex items-center justify-center my-4 sm:my-6"
            >
              <div className="relative w-[220px] h-[220px] sm:w-[280px] sm:h-[280px]">
                {/* Glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/30 to-violet-500/30 blur-3xl" />
                {/* Orbit ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-[-24px] rounded-full"
                  style={{ border: '1px solid rgba(99,102,241,0.2)' }}
                />
                {/* Dot on ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-[-24px]"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
                </motion.div>
                {/* Floating image */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full h-full"
                >
                  <Image
                    src="/images/hero-nobg.png"
                    alt="Next Craft"
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-base sm:text-lg text-white/50 leading-relaxed mb-8 sm:mb-10 max-w-lg"
            >
              Next Craft is a premium AI-powered agency. We combine expert engineering with cutting-edge AI to deliver websites, apps, and digital products that grow your business.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.72 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <MagneticButton>
                <Link href="/contact"
                  className="relative inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-2xl text-white font-bold text-sm sm:text-base group overflow-hidden w-full sm:w-auto"
                  style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)' }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'radial-gradient(circle at 50% 120%, rgba(255,255,255,0.2), transparent 60%)' }} />
                  <span className="relative z-10">Start Your Project</span>
                  <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-2xl border border-white/10 text-white font-semibold text-sm sm:text-base hover:bg-white/5 hover:border-white/20 transition-all backdrop-blur-sm group w-full sm:w-auto"
                >
                  View Our Work
                  <ArrowRight size={18} className="opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <div className="flex -space-x-2">
                {['A','B','C','D','E'].map((l, i) => (
                  <div key={i}
                    style={{ zIndex: 5 - i, background: `linear-gradient(135deg, hsl(${240 + i*20} 70% 65%), hsl(${270 + i*20} 70% 55%))` }}
                    className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center text-white text-xs font-bold"
                  >
                    {l}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-xs text-white/40">Trusted by <span className="text-white/70 font-semibold">50+ businesses</span> worldwide</p>
              </div>
              <div className="hidden sm:block h-8 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                <span className="text-xs text-white/50"><span className="text-green-400 font-semibold">Available</span> for new projects</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Desktop only */}
          <div className="relative hidden lg:flex items-center justify-center min-h-[580px]">
            <div className="absolute w-80 h-80 rounded-full bg-indigo-600/20 blur-[100px] animate-glow" />
            <div className="absolute w-56 h-56 rounded-full bg-violet-600/20 blur-[80px] animate-glow" style={{ animationDelay: '1.5s' }} />

            {/* Rotating rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[440px] h-[440px] xl:w-[540px] xl:h-[540px] rounded-full"
              style={{ border: '1px solid rgba(99,102,241,0.15)' }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[520px] h-[520px] xl:w-[620px] xl:h-[620px] rounded-full"
              style={{ border: '1px dashed rgba(139,92,246,0.1)' }}
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[440px] h-[440px] xl:w-[540px] xl:h-[540px]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[520px] h-[520px] xl:w-[620px] xl:h-[620px]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
            </motion.div>

            {/* Hero image */}
            <motion.div
              animate={{ y: [-14, 14, -14] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-[420px] h-[420px] xl:w-[520px] xl:h-[520px]"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/25 to-violet-500/25 blur-3xl" />
              <Image
                src="/images/hero-nobg.png"
                alt="Next Craft"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>

            {/* Floating info cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="absolute top-8 -right-4 z-20"
            >
              <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
                <div className="glass-card p-4 min-w-[170px]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/15 flex items-center justify-center flex-shrink-0">
                      <Zap size={16} className="text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 mb-0.5">Performance</p>
                      <p className="text-sm font-bold text-yellow-400">99 / 100</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="absolute bottom-28 -left-6 z-20"
            >
              <motion.div animate={{ y: [5, -5, 5] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}>
                <div className="glass-card p-4 min-w-[160px]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center flex-shrink-0">
                      <Shield size={16} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 mb-0.5">Client Rating</p>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-green-400 mr-1">5.0</span>
                        {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-amber-400 fill-amber-400" />)}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="absolute bottom-6 right-4 z-20"
            >
              <motion.div animate={{ y: [-4, 6, -4] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}>
                <div className="glass-card p-4 min-w-[155px]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center flex-shrink-0">
                      <Clock size={16} className="text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 mb-0.5">Avg. Delivery</p>
                      <p className="text-sm font-bold text-indigo-400">4 Weeks</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-10 sm:mt-16 rounded-2xl overflow-hidden border border-white/[0.06]"
          style={{ background: 'rgba(255,255,255,0.03)' }}
        >
          {statsRow.map((s, i) => (
            <div key={i} className="px-4 sm:px-6 py-4 sm:py-5 text-center hover:bg-white/[0.03] active:bg-white/[0.05] transition-colors group">
              <p className="text-2xl sm:text-3xl font-black gradient-text mb-1 group-hover:scale-110 transition-transform">{s.value}</p>
              <p className="text-[10px] sm:text-xs text-white/40 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] text-white/20 uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-indigo-500/60 to-transparent" />
      </motion.div>
    </section>
  )
}
