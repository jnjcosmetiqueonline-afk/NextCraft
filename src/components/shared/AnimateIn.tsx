'use client'
import { motion, MotionProps, TargetAndTransition } from 'motion/react'
import { ReactNode } from 'react'

type Mode = 'fadeUp' | 'fadeIn' | '3d' | 'slideLeft' | 'slideRight' | 'scaleUp' | 'clipUp'

const variants: Record<Mode, { initial: TargetAndTransition; animate: TargetAndTransition }> = {
  fadeUp: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  '3d': {
    initial: { opacity: 0, y: 70, rotateX: 22, scale: 0.92 },
    animate: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
  },
  slideLeft: {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
  },
  slideRight: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
  },
  scaleUp: {
    initial: { opacity: 0, scale: 0.8, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0 },
  },
  clipUp: {
    initial: { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
    animate: { clipPath: 'inset(0% 0 0 0)', opacity: 1 },
  },
}

interface AnimateInProps extends MotionProps {
  children: ReactNode
  mode?: Mode
  delay?: number
  duration?: number
  className?: string
  once?: boolean
  margin?: string
  perspective?: boolean
}

export default function AnimateIn({
  children,
  mode = 'fadeUp',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
  margin = '-60px',
  perspective = false,
  ...rest
}: AnimateInProps) {
  const { initial, animate } = variants[mode]

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once, margin }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={perspective ? { transformPerspective: 1200, ...(rest.style ?? {}) } : rest.style}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
