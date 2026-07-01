import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Providers from '@/components/providers/Providers'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://nextcraft.agency'),
  title: {
    default: 'Next Craft – AI-Powered Digital Agency',
    template: '%s | Next Craft',
  },
  description:
    'Next Craft is a premium AI-powered digital agency specializing in Web Development, Mobile Apps, AI Automation, UI/UX Design, and SaaS Development.',
  keywords: [
    'digital agency', 'web development', 'AI automation', 'mobile app development',
    'UI/UX design', 'SaaS development', 'AI integrations', 'Next.js agency', 'Pakistan',
  ],
  authors: [{ name: 'Next Craft', url: 'https://nextcraft.agency' }],
  creator: 'Next Craft',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nextcraft.agency',
    siteName: 'Next Craft',
    title: 'Next Craft – AI-Powered Digital Agency',
    description: 'Premium AI-powered digital agency for Web, Mobile, AI & SaaS solutions.',
    images: [{ url: '/logo/banner.png', width: 1200, height: 630, alt: 'Next Craft Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Next Craft – AI-Powered Digital Agency',
    description: 'Premium AI-powered digital agency for Web, Mobile, AI & SaaS solutions.',
    images: ['/logo/banner.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/logo/logo.png', apple: '/logo/logo.png' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
