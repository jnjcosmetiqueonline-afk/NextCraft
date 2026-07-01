'use client'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
  hover?: boolean
}

export default function GlowCard({
  children,
  className,
  glowColor = 'rgba(99,102,241,0.15)',
  hover = true,
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={cn('relative rounded-2xl p-px overflow-hidden group', className)}
    >
      {/* Animated gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Inner card */}
      <div className="relative rounded-[calc(1rem-1px)] bg-white/[0.03] dark:bg-white/[0.03] backdrop-blur-xl border border-white/[0.07] dark:border-white/[0.07] h-full">
        {/* Inner glow spot */}
        <div
          className="absolute inset-0 rounded-[calc(1rem-1px)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${glowColor}, transparent 70%)` }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  )
}
