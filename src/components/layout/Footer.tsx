import Link from 'next/link'
import Image from 'next/image'
import { FaFacebook, FaInstagram, FaWhatsapp, FaGithub } from 'react-icons/fa'
import { Mail, Phone, MapPin } from 'lucide-react'
import NewsletterForm from './NewsletterForm'

const serviceLinks = [
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'App Development', href: '/services/app-development' },
  { label: 'AI Automation', href: '/services/ai-automation' },
  { label: 'AI Integrations', href: '/services/ai-integrations' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { label: 'SaaS Development', href: '/services/saas-development' },
]

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
  { label: 'FAQ', href: '/faq' },
]

const socials = [
  { icon: FaFacebook, href: 'https://www.facebook.com/profile.php?id=61591551297144', label: 'Facebook', color: 'hover:text-blue-400' },
  { icon: FaInstagram, href: 'https://www.instagram.com/nextcraft.agency/', label: 'Instagram', color: 'hover:text-pink-400' },
  { icon: FaWhatsapp, href: 'https://wa.me/923022432685', label: 'WhatsApp', color: 'hover:text-green-400' },
  { icon: FaGithub, href: 'https://github.com/jnjcosmetiqueonline-afk/NextCraft.git', label: 'GitHub', color: 'hover:text-white' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#070711] border-t border-white/[0.05] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px]" />
        <div className="absolute -top-20 right-1/4 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
              <div className="relative w-8 h-8 shrink-0">
                <Image src="/logo/Dark%20Logo%20Without%20text%20and%20Background.png" alt="Next Craft" fill className="object-contain" />
              </div>
              <span className="text-lg font-black text-white">
                Next<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Craft</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Premium AI-powered digital agency. We build digital experiences that convert visitors into customers and turn ideas into reality.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50 transition-all hover:bg-white/10 hover:scale-110 ${s.color}`}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">Get In Touch</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <a href="mailto:nextcraft.agency@gmail.com" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
                  <Mail size={14} className="text-indigo-400 flex-shrink-0" />
                  nextcraft.agency@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+923022432685" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
                  <Phone size={14} className="text-indigo-400 flex-shrink-0" />
                  +92 302 2432685
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2 text-sm text-white/50">
                  <MapPin size={14} className="text-indigo-400 flex-shrink-0" />
                  Pakistan
                </span>
              </li>
            </ul>
            <div>
              <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Newsletter</p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.05] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} Next Craft. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
