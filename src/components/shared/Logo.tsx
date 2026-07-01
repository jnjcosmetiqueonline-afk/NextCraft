import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  asLink?: boolean
}

export default function Logo({ className, size = 'md', asLink = true }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  }

  const content = (
    <span className={cn('font-black tracking-tight select-none', sizeClasses[size], className)}>
      <span className="text-white">Next</span>
      <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent"> Craft</span>
    </span>
  )

  if (!asLink) return content
  return <Link href="/">{content}</Link>
}
