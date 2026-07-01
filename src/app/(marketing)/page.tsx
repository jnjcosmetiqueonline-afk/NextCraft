import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Services from '@/components/home/Services'
import Stats from '@/components/home/Stats'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import TechStack from '@/components/home/TechStack'
import Process from '@/components/home/Process'
import Testimonials from '@/components/home/Testimonials'
import ClientLogos from '@/components/home/ClientLogos'
import PricingPreview from '@/components/home/PricingPreview'
import BlogPreview from '@/components/home/BlogPreview'
import HomeFAQ from '@/components/home/HomeFAQ'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Next Craft — Premium AI-Powered Digital Agency',
  description: 'We build world-class websites, mobile apps, SaaS platforms, and AI integrations that drive real business growth. Pakistan\'s #1 premium digital agency.',
  openGraph: {
    title: 'Next Craft — Premium AI-Powered Digital Agency',
    description: 'World-class web, mobile, AI & SaaS solutions. 50+ projects delivered, 98% client satisfaction.',
    url: 'https://nextcraft.agency',
    siteName: 'Next Craft',
    images: [{ url: '/logo/banner.png', width: 1200, height: 630, alt: 'Next Craft Digital Agency' }],
    locale: 'en_US',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Services />
      <Stats />
      <FeaturedProjects />
      <Process />
      <TechStack />
      <Testimonials />
      <PricingPreview />
      <BlogPreview />
      <HomeFAQ />
      <CTA />
    </>
  )
}
