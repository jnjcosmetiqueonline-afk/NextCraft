'use client'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { cn } from '@/lib/utils'

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  type?: 'words' | 'chars'
  once?: boolean
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
}

export default function AnimatedText({
  text,
  className,
  delay = 0,
  type = 'words',
  once = true,
  tag: Tag = 'span',
}: AnimatedTextProps) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: once })
  const items = type === 'chars' ? text.split('') : text.split(' ')

  return (
    <Tag ref={ref} className={cn('inline-block', className)} aria-label={text}>
      {items.map((item, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{
            duration: 0.5,
            delay: delay + i * (type === 'chars' ? 0.03 : 0.07),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
          aria-hidden="true"
        >
          {item}
          {type === 'words' && ' '}
        </motion.span>
      ))}
    </Tag>
  )
}
