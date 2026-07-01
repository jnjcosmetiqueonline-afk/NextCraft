import type { Metadata } from 'next'
import Process from '@/components/home/Process'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Our Process -- How We Work | Next Craft',
  description: 'Discover how Next Craft delivers exceptional digital products through our proven 4-step process: Discovery, Design, Development, Launch.',
}

export default function ProcessPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">How We Work</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Our <GradientText>Development Process</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">A proven 4-step framework that takes your idea from concept to launch with precision, speed, and quality.</p>
          </SectionReveal>
        </div>
      </section>
      <Process />
      <CTA />
    </>
  )
}