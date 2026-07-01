import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#070711] flex items-center justify-center relative overflow-hidden">
      <AuroraBackground intensity="medium" />
      <div className="relative text-center px-4">
        <p className="text-9xl font-black gradient-text mb-6 leading-none">404</p>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
          Page Not <GradientText>Found</GradientText>
        </h1>
        <p className="text-white/50 text-lg max-w-md mx-auto mb-10">
          The page you are looking for has been moved, deleted, or never existed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link href="/" className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:opacity-90 transition-opacity">
            <Home size={18} /> Back to Home
          </Link>
          <Link href="/contact" className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all">
            <ArrowLeft size={18} /> Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}