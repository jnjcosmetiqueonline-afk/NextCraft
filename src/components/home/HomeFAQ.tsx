'use client'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import RevealText from '@/components/shared/RevealText'

const faqs = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary by scope. A landing page takes 1-2 weeks, a full website 4-6 weeks, a mobile app 8-16 weeks, and complex SaaS platforms 3-6 months. We always provide a detailed timeline before starting.' },
  { q: 'What is your development process?', a: 'We follow a 4-phase process: Discovery & Strategy, Design & Prototype, Development & Testing, then Launch & Growth. You are involved at every stage with regular check-ins and deliverable reviews.' },
  { q: 'Do you offer maintenance after launch?', a: 'Yes. We offer ongoing maintenance and support packages including bug fixes, security updates, performance monitoring, and feature additions. Many clients work with us on a monthly retainer.' },
  { q: 'Can you integrate AI into our existing system?', a: 'Absolutely. We specialise in AI integrations using GPT-4, Claude, Gemini, and open-source models. We can add AI features to any existing platform — from chatbots to intelligent automation pipelines.' },
  { q: 'What technologies do you use?', a: 'Our core stack includes Next.js, React, TypeScript, Node.js, Python, PostgreSQL, and Supabase. For mobile, we use React Native and Flutter. For AI, we leverage LangChain, OpenAI, and custom fine-tuned models.' },
  { q: 'Do you work with startups and small businesses?', a: 'Yes. We love working with startups and businesses of all sizes. We offer flexible packages that fit different budgets and can scale with you as you grow.' },
  { q: 'What makes Next Craft different from other agencies?', a: 'Three things: we use AI tools to deliver faster, we obsess over quality at every level, and we treat your business as our own. We do not outsource or use templates — every project is custom-built by our expert team.' },
  { q: 'How do we get started?', a: 'Simple. Click "Get a Quote", fill in your project details, and we will get back to you within 24 hours with a discovery call to discuss your vision. From there, we create a proposal tailored to your needs.' },
]

export default function HomeFAQ() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#050505' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/4 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-4xl">
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-5"
          >
            FAQ
          </motion.p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            <RevealText delay={0.1}>Frequently Asked</RevealText>{' '}
            <span className="gradient-text"><RevealText delay={0.4}>Questions</RevealText></span>
          </h2>
        </div>

        <Accordion className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <AccordionItem
                value={i}
                className="rounded-2xl px-6 overflow-hidden group transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <AccordionTrigger className="text-left text-white font-semibold hover:text-indigo-300 py-5 text-sm sm:text-base transition-colors group-data-[state=open]:text-indigo-300">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/50 leading-relaxed pb-5 text-sm">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
