import type { Metadata } from 'next'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'

export const metadata: Metadata = {
  title: 'Terms of Service | Next Craft',
  description: 'Read the Next Craft terms of service governing the use of our website and digital services.',
}

export default function TermsPage() {
  return (
    <section className="pt-32 pb-20 bg-[#070711]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <SectionReveal>
          <h1 className="text-5xl font-black text-white mb-4">Terms of <GradientText>Service</GradientText></h1>
          <p className="text-white/50 mb-12">Last updated: December 1, 2024</p>
        </SectionReveal>
        <div className="space-y-8 text-white/70 leading-relaxed">
          {[
            { title: '1. Acceptance of Terms', body: 'By accessing and using the Next Craft website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.' },
            { title: '2. Services', body: 'Next Craft provides digital agency services including web development, mobile app development, AI integrations, UI/UX design, and SaaS development. Specific terms for each project are outlined in individual project agreements or statements of work.' },
            { title: '3. Intellectual Property', body: 'Upon full payment, clients receive ownership of all custom work product created specifically for their project. Next Craft retains rights to general tools, frameworks, libraries, and methodologies used in the delivery of services.' },
            { title: '4. Payment Terms', body: 'Payment terms are specified in individual project agreements. Typically, projects require a 50% deposit before work begins, with the remaining balance due upon project completion. Late payments may incur interest charges.' },
            { title: '5. Confidentiality', body: 'Both parties agree to maintain confidentiality of proprietary information shared during the engagement. This includes business strategies, technical specifications, and any other non-public information.' },
            { title: '6. Limitation of Liability', body: 'Next Craft liability for any claim arising from our services shall not exceed the total fees paid for the specific project giving rise to the claim. We are not liable for indirect, consequential, or incidental damages.' },
            { title: '7. Governing Law', body: 'These terms are governed by applicable international digital commerce law. Any disputes will be resolved through good-faith negotiation, followed by binding arbitration if necessary.' },
            { title: '8. Contact', body: 'Questions about these terms should be directed to nextcraft.agency@gmail.com.' },
          ].map((section) => (
            <SectionReveal key={section.title}>
              <div>
                <h2 className="text-xl font-bold text-white mb-3">{section.title}</h2>
                <p>{section.body}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}