import type { Metadata } from 'next'
import TechStack from '@/components/home/TechStack'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Technologies -- Our Tech Stack | Next Craft',
  description: 'The cutting-edge technologies we use to build premium websites, mobile apps, AI integrations, and SaaS platforms.',
}

export default function TechnologiesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Technology Stack</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Built With <GradientText>Best-in-Class Tools</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">We use the most modern, proven technologies to build scalable, maintainable digital products that stand the test of time.</p>
          </SectionReveal>
        </div>
      </section>
      <TechStack />
      <CTA />
    </>
  )
}