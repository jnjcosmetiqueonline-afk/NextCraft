import { cn } from '@/lib/utils'

interface AuroraBackgroundProps {
  className?: string
  children?: React.ReactNode
  intensity?: 'low' | 'medium' | 'high'
}

export default function AuroraBackground({
  className,
  children,
  intensity = 'medium',
}: AuroraBackgroundProps) {
  const opacityMap = { low: '0.06', medium: '0.10', high: '0.15' }
  const op = opacityMap[intensity]

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[120px] animate-aurora"
          style={{ background: `radial-gradient(circle, rgba(99,102,241,${op}) 0%, transparent 70%)` }}
        />
        <div
          className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full blur-[100px] animate-aurora"
          style={{
            background: `radial-gradient(circle, rgba(139,92,246,${op}) 0%, transparent 70%)`,
            animationDelay: '-3s',
          }}
        />
        <div
          className="absolute -bottom-40 left-1/3 w-[400px] h-[400px] rounded-full blur-[90px] animate-aurora"
          style={{
            background: `radial-gradient(circle, rgba(6,182,212,${op}) 0%, transparent 70%)`,
            animationDelay: '-6s',
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-[300px] h-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] animate-aurora"
          style={{
            background: `radial-gradient(circle, rgba(59,130,246,${op}) 0%, transparent 70%)`,
            animationDelay: '-2s',
          }}
        />
      </div>
      {children}
    </div>
  )
}
