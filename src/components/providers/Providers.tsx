'use client'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import dynamic from 'next/dynamic'
import LoadingScreen from '@/components/shared/LoadingScreen'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import LenisProvider from '@/components/providers/LenisProvider'
import ScrollProgress from '@/components/shared/ScrollProgress'

const CustomCursor = dynamic(() => import('@/components/layout/CustomCursor'), { ssr: false })
const NoiseOverlay  = dynamic(() => import('@/components/shared/NoiseOverlay'), { ssr: false })

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <LenisProvider>
        <LoadingScreen />
        <NoiseOverlay />
        <CustomCursor />
        <ScrollProgress />
        {children}
        <WhatsAppButton />
        <Toaster position="top-right" richColors closeButton />
      </LenisProvider>
    </ThemeProvider>
  )
}
