'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react'

type CursorState = 'default' | 'hover' | 'click' | 'text'

export default function CustomCursor() {
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const ringX = useSpring(dotX, { stiffness: 150, damping: 20 })
  const ringY = useSpring(dotY, { stiffness: 150, damping: 20 })

  const [state, setState] = useState<CursorState>('default')
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.body.style.cursor = 'none'
    setVisible(true)

    const move = (e: MouseEvent) => {
      rafRef.current = requestAnimationFrame(() => {
        dotX.set(e.clientX)
        dotY.set(e.clientY)
      })
    }

    const onEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement
      const tag = el.tagName.toLowerCase()
      const role = el.getAttribute('role')
      const dataLabel = el.getAttribute('data-cursor')

      if (dataLabel) {
        setLabel(dataLabel)
        setState('text')
      } else if (tag === 'a' || role === 'link') {
        setState('hover')
        setLabel('Visit')
      } else if (tag === 'button' || role === 'button') {
        setState('hover')
        setLabel('Click')
      } else if (tag === 'input' || tag === 'textarea') {
        setState('text')
        setLabel('')
      } else {
        setState('hover')
        setLabel('')
      }
    }
    const onLeave = () => { setState('default'); setLabel('') }
    const onDown = () => setState('click')
    const onUp = () => setState(label ? 'text' : 'hover')

    const attach = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, [data-cursor]')
        .forEach(el => {
          el.addEventListener('mouseenter', onEnter)
          el.addEventListener('mouseleave', onLeave)
        })
    }

    document.addEventListener('mousemove', move)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    attach()

    const obs = new MutationObserver(attach)
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.body.style.cursor = 'auto'
      cancelAnimationFrame(rafRef.current)
      obs.disconnect()
    }
  }, [dotX, dotY, label])

  if (!visible) return null

  const isHover = state === 'hover' || state === 'text'
  const isClick = state === 'click'

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Inner dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isClick ? 0.4 : isHover ? 0 : 1,
          opacity: isHover ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="absolute w-2.5 h-2.5 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />

      {/* Outer ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isClick ? 28 : isHover ? (label ? 80 : 48) : 40,
          height: isClick ? 28 : isHover ? (label ? 80 : 48) : 40,
          opacity: isClick ? 0.6 : 1,
          backgroundColor: isHover ? 'rgba(99,102,241,0.15)' : 'transparent',
          borderColor: isHover ? 'rgba(99,102,241,0.8)' : 'rgba(255,255,255,0.4)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute rounded-full border -translate-x-1/2 -translate-y-1/2 flex items-center justify-center backdrop-blur-sm"
      >
        <AnimatePresence mode="wait">
          {label && isHover && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.15 }}
              className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider select-none whitespace-nowrap"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Trailing glow */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: isHover ? 0.4 : 0,
          scale: isHover ? 1 : 0.3,
        }}
        transition={{ duration: 0.3 }}
        className="absolute w-24 h-24 rounded-full -translate-x-1/2 -translate-y-1/2 bg-indigo-500/20 blur-xl pointer-events-none"
      />
    </div>
  )
}
