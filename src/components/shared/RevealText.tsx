'use client'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'

interface RevealTextProps {
  children: string
  className?: string
  delay?: number
  stagger?: number
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3'
}

export default function RevealText({
  children,
  className = '',
  delay = 0,
  stagger = 0.06,
  as: Tag = 'span',
}: RevealTextProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const words = children.split(' ')

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
          className={i < words.length - 1 ? 'mr-[0.28em]' : ''}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '115%', opacity: 0, rotateZ: 1.5 }}
            animate={inView ? { y: '0%', opacity: 1, rotateZ: 0 } : {}}
            transition={{
              duration: 0.75,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
