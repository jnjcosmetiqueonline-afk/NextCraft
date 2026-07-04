'use client'
import { useState } from 'react'
import type { Metadata } from 'next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { motion } from 'motion/react'
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react'
import { FaWhatsapp, FaFacebook, FaInstagram, FaGithub } from 'react-icons/fa'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Please enter a valid email'),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().min(1, 'Please select a budget range'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type FormData = z.infer<typeof schema>

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'nextcraft.agency@gmail.com', href: 'mailto:nextcraft.agency@gmail.com' },
  { icon: Phone, label: 'WhatsApp', value: '+92 302 2432685', href: 'https://wa.me/923022432685' },
  { icon: MapPin, label: 'Location', value: 'Pakistan (Remote Worldwide)', href: null },
]

const socials = [
  { icon: FaFacebook, href: 'https://www.facebook.com/profile.php?id=61591551297144', label: 'Facebook' },
  { icon: FaInstagram, href: 'https://www.instagram.com/nextcraft.agency/', label: 'Instagram' },
  { icon: FaGithub, href: 'https://github.com/jnjcosmetiqueonline-afk/NextCraft.git', label: 'GitHub' },
  { icon: FaWhatsapp, href: 'https://wa.me/923022432685', label: 'WhatsApp' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) setSubmitted(true)
    } catch {}
  }

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Get In Touch</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Let us Build Something <GradientText>Together</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Tell us about your project. We reply within 24 hours and can have a proposal ready within 48 hours.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <SectionReveal direction="left">
                <div>
                  <h2 className="text-2xl font-black text-white mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    {contactInfo.map((info) => (
                      <div key={info.label} className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                          <info.icon size={18} className="text-indigo-400" />
                        </div>
                        <div>
                          <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1">{info.label}</p>
                          {info.href ? (
                            <a href={info.href} className="text-white/80 hover:text-white transition-colors font-medium">{info.value}</a>
                          ) : (
                            <p className="text-white/80 font-medium">{info.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionReveal>
              <SectionReveal direction="left" delay={0.1}>
                <div>
                  <h3 className="font-bold text-white mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all">
                        <s.icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            </div>

            <div className="lg:col-span-3">
              <SectionReveal direction="right">
                {submitted ? (
                  <div className="rounded-2xl bg-white/[0.03] border border-indigo-500/30 p-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-6">
                      <Check size={32} className="text-indigo-400" />
                    </div>
                    <h2 className="text-2xl font-black text-white mb-3">Message Received!</h2>
                    <p className="text-white/60">Thank you for reaching out. We will review your project details and get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-8 space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-white/70 mb-2">Your Name *</label>
                        <input {...register('name')} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 transition-colors" />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-white/70 mb-2">Email Address *</label>
                        <input {...register('email')} type="email" placeholder="john@company.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 transition-colors" />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white/70 mb-2">Company (Optional)</label>
                      <input {...register('company')} placeholder="Your Company Inc." className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 transition-colors" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-white/70 mb-2">Service Needed *</label>
                        <select {...register('service')} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 transition-colors">
                          <option value="" className="bg-gray-900">Select a service</option>
                          <option value="web" className="bg-gray-900">Web Development</option>
                          <option value="app" className="bg-gray-900">App Development</option>
                          <option value="ai-automation" className="bg-gray-900">AI Automation</option>
                          <option value="ai-integration" className="bg-gray-900">AI Integration</option>
                          <option value="design" className="bg-gray-900">UI/UX Design</option>
                          <option value="saas" className="bg-gray-900">SaaS Development</option>
                          <option value="other" className="bg-gray-900">Other</option>
                        </select>
                        {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-white/70 mb-2">Budget Range *</label>
                        <select {...register('budget')} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 transition-colors">
                          <option value="" className="bg-gray-900">Select budget</option>
                          <option value="under-1k" className="bg-gray-900">Under $1,000</option>
                          <option value="1k-5k" className="bg-gray-900">$1,000 - $5,000</option>
                          <option value="5k-15k" className="bg-gray-900">$5,000 - $15,000</option>
                          <option value="15k-50k" className="bg-gray-900">$15,000 - $50,000</option>
                          <option value="50k+" className="bg-gray-900">$50,000+</option>
                        </select>
                        {errors.budget && <p className="text-red-400 text-xs mt-1">{errors.budget.message}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white/70 mb-2">Project Details *</label>
                      <textarea {...register('message')} rows={5} placeholder="Tell us about your project, goals, timeline, and any other relevant details..." className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none" />
                      {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                    </div>
                    <button type="submit" disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-base disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                      {isSubmitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
                    </button>
                  </form>
                )}
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}