import type { Metadata } from 'next'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'

export const metadata: Metadata = {
  title: 'Privacy Policy | Next Craft',
  description: 'Read Next Craft privacy policy to understand how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-20 bg-[#070711]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <SectionReveal>
          <h1 className="text-5xl font-black text-white mb-4">Privacy <GradientText>Policy</GradientText></h1>
          <p className="text-white/50 mb-12">Last updated: December 1, 2024</p>
        </SectionReveal>
        <div className="space-y-8 text-white/70 leading-relaxed">
          {[
            { title: '1. Information We Collect', body: 'We collect information you provide directly to us, such as when you fill out our contact form, subscribe to our newsletter, or apply for a job. This may include your name, email address, company name, phone number, and project details.' },
            { title: '2. How We Use Your Information', body: 'We use the information we collect to respond to your inquiries, deliver our services, send you updates and marketing communications (with your consent), improve our website, and comply with legal obligations.' },
            { title: '3. Information Sharing', body: 'We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.' },
            { title: '4. Data Security', body: 'We implement industry-standard security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. Your data is stored on secure servers with encryption in transit and at rest.' },
            { title: '5. Cookies', body: 'Our website uses cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect some functionality of our website.' },
            { title: '6. Your Rights', body: 'You have the right to access, correct, or delete your personal information at any time. To exercise these rights, please contact us at nextcraft.agency@gmail.com.' },
            { title: '7. Contact Us', body: 'If you have questions about this Privacy Policy, please contact us at nextcraft.agency@gmail.com or via our contact page.' },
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