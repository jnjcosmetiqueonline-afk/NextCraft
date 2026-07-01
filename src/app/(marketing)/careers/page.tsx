import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Clock, ArrowRight, Zap, Heart, Globe, Users } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'Careers -- Join Next Craft | Next Craft',
  description: 'Join Next Craft and help build the future of digital. We are always looking for talented engineers, designers, and AI specialists.',
}

const perks = [
  { icon: Globe, title: 'Remote-First', desc: 'Work from anywhere in the world. We are fully remote and async-friendly.' },
  { icon: Zap, title: 'Cutting-Edge Tech', desc: 'Work with the latest tools and technologies in web, AI, and mobile development.' },
  { icon: Heart, title: 'Work You Are Proud Of', desc: 'Every project is a portfolio piece. We only take on work we believe in.' },
  { icon: Users, title: 'Small Team, Big Impact', desc: 'No bureaucracy. Your work ships to real clients and creates real impact.' },
]

const openings = [
  { title: 'Senior Full-Stack Developer', type: 'Full-time', location: 'Remote', tags: ['Next.js', 'TypeScript', 'Supabase'] },
  { title: 'AI/ML Engineer', type: 'Full-time', location: 'Remote', tags: ['Python', 'LangChain', 'OpenAI'] },
  { title: 'React Native Developer', type: 'Contract', location: 'Remote', tags: ['React Native', 'TypeScript', 'Expo'] },
  { title: 'UI/UX Designer', type: 'Full-time', location: 'Remote', tags: ['Figma', 'Prototyping', 'Design Systems'] },
]

export default function CareersPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Join Our Team</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Build the Future With <GradientText>Next Craft</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">We are always looking for exceptional people who care deeply about craft, quality, and making a real difference.</p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <SectionReveal>
            <h2 className="text-3xl font-black text-white mb-10 text-center">Why Join <GradientText>Us</GradientText>?</h2>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {perks.map((perk, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4">
                    <perk.icon size={22} className="text-indigo-400" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{perk.title}</h3>
                  <p className="text-white/50 text-sm">{perk.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <h2 className="text-3xl font-black text-white mb-8 text-center">Open <GradientText>Positions</GradientText></h2>
          </SectionReveal>
          <div className="space-y-4 max-w-3xl mx-auto">
            {openings.map((job, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-indigo-500/30 transition-all group">
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2 group-hover:text-indigo-300 transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-white/50 mb-3">
                      <span className="flex items-center gap-1"><Clock size={12} />{job.type}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                    </div>
                    <div className="flex gap-2">
                      {job.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/5 text-xs text-white/50">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <Link href="/contact" className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity">
                    Apply <ArrowRight size={14} />
                  </Link>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal>
            <div className="mt-10 text-center rounded-2xl bg-white/[0.03] border border-white/[0.07] p-8">
              <h3 className="font-bold text-white text-xl mb-3">Do not see the right role?</h3>
              <p className="text-white/50 mb-6">Send us your portfolio and tell us why you would be a great fit. We hire for talent, not just open positions.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:opacity-90 transition-opacity">
                Send Your CV <ArrowRight size={18} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
      <CTA />
    </>
  )
}