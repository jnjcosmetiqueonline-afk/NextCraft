import { cn } from '@/lib/utils'

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  from?: string
  via?: string
  to?: string
  animate?: boolean
}

export default function GradientText({
  children,
  className,
  from = '#6366f1',
  via = '#8b5cf6',
  to = '#06b6d4',
  animate = true,
}: GradientTextProps) {
  return (
    <span
      className={cn('bg-clip-text text-transparent', animate && 'animate-gradient-x', className)}
      style={{
        backgroundImage: `linear-gradient(135deg, ${from} 0%, ${via} 50%, ${to} 100%)`,
        backgroundSize: animate ? '200% auto' : 'auto',
      }}
    >
      {children}
    </span>
  )
}
