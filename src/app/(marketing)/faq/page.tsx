import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import HomeFAQ from '@/components/home/HomeFAQ'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'FAQ -- Frequently Asked Questions | Next Craft',
  description: 'Answers to the most common questions about working with Next Craft. Process, pricing, timelines, and more.',
}

export default function FAQPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">FAQ</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Got <GradientText>Questions?</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">We have got answers. If you cannot find what you are looking for, just reach out directly.</p>
            <div className="mt-8">
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:opacity-90 transition-opacity">
                Ask Us Directly <ArrowRight size={18} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
      <HomeFAQ />
      <CTA />
    </>
  )
}