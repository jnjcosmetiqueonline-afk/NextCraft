import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Target, Eye, Heart, Users, Award, Globe } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'About Next Craft — Our Story, Mission & Team',
  description: 'Learn about Next Craft — who we are, what drives us, and the people behind the premium digital products we build for clients worldwide.',
}

const values = [
  { icon: Target, title: 'Precision', description: 'Every pixel, every line of code, every interaction is deliberate. We do not ship anything we are not proud of.', color: 'text-indigo-400 bg-indigo-500/10' },
  { icon: Eye, title: 'Transparency', description: 'Open communication at every stage. No surprises, no hidden fees — just honest collaboration.', color: 'text-violet-400 bg-violet-500/10' },
  { icon: Heart, title: 'Passion', description: 'We genuinely care about your business. Your wins are our wins. We go above and beyond on every project.', color: 'text-pink-400 bg-pink-500/10' },
  { icon: Globe, title: 'Innovation', description: 'We stay ahead of the curve so you do not have to. Cutting-edge technology is standard, not premium.', color: 'text-cyan-400 bg-cyan-500/10' },
]

const teamMembers = [
  { name: 'Asif Ali', role: 'Founder & CEO', image: '/images/founder-nobg.png', bio: 'Visionary founder with a passion for building digital products that make a real difference. 5+ years in web and AI development.' },
  { name: 'Development Team', role: 'Engineering Excellence', image: '/images/team-nobg.png', bio: 'A handpicked team of engineers and designers dedicated to crafting world-class digital experiences.' },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl">
          <SectionReveal>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Who We Are</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight mb-6">
                We Are <GradientText>Next Craft</GradientText>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-3xl mx-auto">
                A premium digital agency obsessed with quality, innovation, and delivering results that move the needle. We do not just build websites — we build digital assets that power business growth.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal direction="left">
              <div>
                <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-4">Our Story</p>
                <h2 className="text-4xl font-black text-white mb-6">Born from a <GradientText>Passion</GradientText> for Craft</h2>
                <div className="space-y-4 text-white/60 leading-relaxed">
                  <p>Next Craft was founded with a simple belief: businesses deserve digital products that are as good as the ambitions behind them. Too many agencies deliver mediocre work — we set out to change that.</p>
                  <p>We combine premium design, cutting-edge engineering, and the power of AI to create digital experiences that not only look stunning but perform exceptionally well in the real world.</p>
                  <p>From startups launching their first product to established businesses scaling their digital presence, we bring the same level of craft, care, and commitment to every engagement.</p>
                </div>
                <div className="mt-8 flex gap-4">
                  <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:opacity-90 transition-opacity">
                    Work With Us <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal direction="right">
              <div className="relative rounded-2xl overflow-hidden">
                <div className="aspect-[4/3] bg-gradient-to-br from-indigo-900/50 to-violet-900/50 rounded-2xl flex items-center justify-center">
                  <Image src="/images/team.jpeg" alt="Next Craft Team" fill className="object-cover opacity-80" />
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#070711]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <SectionReveal>
            <div className="text-center mb-14">
              <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-4">What Drives Us</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white">Our Core <GradientText>Values</GradientText></h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-7 h-full">
                  <div className={`w-12 h-12 rounded-xl ${v.color} flex items-center justify-center mb-5`}>
                    <v.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{v.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{v.description}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <SectionReveal>
            <div className="text-center mb-14">
              <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-4">Meet the Team</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white">The People Behind <GradientText>Next Craft</GradientText></h2>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {teamMembers.map((m, i) => (
              <SectionReveal key={i} delay={i * 0.15}>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden group">
                  <div className="relative h-72 bg-gradient-to-br from-indigo-900/50 to-violet-900/50">
                    <Image src={m.image} alt={m.name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-white text-lg">{m.name}</h3>
                    <p className="text-indigo-400 text-sm mb-3">{m.role}</p>
                    <p className="text-white/50 text-sm leading-relaxed">{m.bio}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
