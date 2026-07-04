'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, MessageSquare, FileText, Settings, LogOut, PlusCircle, X } from 'lucide-react'

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { href: '/admin/contacts', icon: MessageSquare, label: 'Contacts' },
  { href: '/admin/blog', icon: FileText, label: 'Blog Posts' },
]

export default function AdminSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()

  return (
    <>
      {open && (
        <div onClick={onClose} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 h-screen bg-[#07070f] border-r border-white/[0.05] flex flex-col transition-transform duration-300 md:sticky md:top-0 md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/[0.05] flex items-center justify-between">
          <div>
            <p className="text-base font-black">
              <span className="text-white">Next</span>
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Craft</span>
            </p>
            <p className="text-xs text-white/30 font-medium mt-0.5">Admin Panel</p>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors md:hidden" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
            return (
              <Link key={item.href} href={item.href} onClick={onClose}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-white/50 hover:text-white hover:bg-white/[0.05]'}`}>
                <item.icon size={16} />
                {item.label}
              </Link>
            )
          })}

          <div className="pt-3">
            <p className="text-xs text-white/20 uppercase tracking-wider px-4 mb-2">Actions</p>
            <Link href="/admin/blog/new" onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-indigo-400 hover:bg-indigo-500/10 transition-all">
              <PlusCircle size={16} />
              New Blog Post
            </Link>
          </div>
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/[0.05]">
          <Link href="/" target="_blank"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/[0.05] transition-all mb-1">
            <Settings size={15} />
            View Live Site
          </Link>
          <a href="/api/admin/logout"
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all">
            <LogOut size={15} />
            Logout
          </a>
        </div>
      </aside>
    </>
  )
}
