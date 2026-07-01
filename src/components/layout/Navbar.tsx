'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ChevronDown, Globe, Smartphone, Bot, Palette, Layers, Zap } from 'lucide-react'
import ThemeSwitcher from '@/components/shared/ThemeSwitcher'
import MagneticButton from '@/components/shared/MagneticButton'
import { cn } from '@/lib/utils'

const services = [
  { title: 'Web Development', description: 'Modern, fast websites', href: '/services/web-development', icon: Globe, color: 'text-indigo-400' },
  { title: 'App Development', description: 'iOS & Android apps', href: '/services/app-development', icon: Smartphone, color: 'text-violet-400' },
  { title: 'AI Automation', description: 'Automate your workflows', href: '/services/ai-automation', icon: Bot, color: 'text-cyan-400' },
  { title: 'AI Integrations', description: 'Embed AI in your product', href: '/services/ai-integrations', icon: Zap, color: 'text-blue-400' },
  { title: 'UI/UX Design', description: 'Beautiful interfaces', href: '/services/ui-ux-design', icon: Palette, color: 'text-pink-400' },
  { title: 'SaaS Development', description: 'Scalable SaaS products', href: '/services/saas-development', icon: Layers, color: 'text-emerald-400' },
]

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Process', href: '/process' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'py-3 bg-[#070711]/90 backdrop-blur-2xl border-b border-white/[0.06]' : 'py-5 bg-transparent'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="relative w-9 h-9">
                <Image
                  src="/logo/Dark%20Logo%20Without%20text%20and%20Background.png"
                  alt="Next Craft"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <span className="text-lg font-black text-white hidden sm:block">
                Next<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Craft</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.label} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                    <button className={cn('flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer', pathname.startsWith('/services') ? 'text-indigo-400' : 'text-white/70 hover:text-white')}>
                      {link.label}
                      <motion.span animate={{ rotate: servicesOpen ? 180 : 0 }} transition={{ duration: 0.2 }}><ChevronDown size={14} /></motion.span>
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.2 }} className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[480px]">
                          <div className="bg-[#0f0f1a]/98 backdrop-blur-2xl border border-white/[0.07] rounded-2xl p-3 shadow-2xl">
                            <div className="grid grid-cols-2 gap-1">
                              {services.map((svc) => (
                                <Link key={svc.href} href={svc.href} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.05] transition-colors group">
                                  <div className="mt-0.5 p-2 rounded-lg bg-white/5 flex-shrink-0"><svc.icon size={16} className={svc.color} /></div>
                                  <div>
                                    <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">{svc.title}</p>
                                    <p className="text-xs text-white/40 mt-0.5">{svc.description}</p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                            <div className="border-t border-white/[0.05] mt-2 pt-2 px-2">
                              <Link href="/services" className="flex items-center justify-between text-sm text-indigo-400 hover:text-indigo-300 transition-colors py-1">
                                <span>View all services</span><span>→</span>
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={link.href} href={link.href} className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-colors', pathname === link.href ? 'text-indigo-400' : 'text-white/70 hover:text-white')}>
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <ThemeSwitcher />
              <MagneticButton>
                <Link href="/contact" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:from-indigo-500 hover:to-violet-500 transition-all shadow-lg shadow-indigo-500/20">
                  Get a Quote
                </Link>
              </MagneticButton>
            </div>

            <div className="lg:hidden flex items-center gap-3">
              <ThemeSwitcher />
              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-xl bg-white/5 border border-white/10 text-white" aria-label="Toggle menu">
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[#070711]/98 backdrop-blur-2xl lg:hidden overflow-y-auto">
            <div className="flex flex-col min-h-full pt-24 pb-8 px-6">
              {navLinks.map((link, i) => (
                <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                  <Link href={link.href} className={cn('flex items-center py-4 text-xl font-semibold border-b border-white/[0.05] transition-colors', pathname === link.href ? 'text-indigo-400' : 'text-white/80 hover:text-white')}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-6 grid grid-cols-2 gap-2">
                {services.map((svc, i) => (
                  <motion.div key={svc.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.05 }}>
                    <Link href={svc.href} className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-sm text-white/70 hover:text-white transition-colors">
                      <svc.icon size={14} className={svc.color} />{svc.title}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="mt-8">
                <Link href="/contact" className="flex items-center justify-center w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-lg">
                  Get a Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
