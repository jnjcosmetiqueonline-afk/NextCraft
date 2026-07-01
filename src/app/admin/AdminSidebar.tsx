'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, MessageSquare, FileText, Settings, LogOut, PlusCircle } from 'lucide-react'

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { href: '/admin/contacts', icon: MessageSquare, label: 'Contacts' },
  { href: '/admin/blog', icon: FileText, label: 'Blog Posts' },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 bg-[#07070f] border-r border-white/[0.05] flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/[0.05]">
        <div>
          <p className="text-base font-black">
            <span className="text-white">Next</span>
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Craft</span>
          </p>
          <p className="text-xs text-white/30 font-medium mt-0.5">Admin Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-white/50 hover:text-white hover:bg-white/[0.05]'}`}>
              <item.icon size={16} />
              {item.label}
            </Link>
          )
        })}

        <div className="pt-3">
          <p className="text-xs text-white/20 uppercase tracking-wider px-4 mb-2">Actions</p>
          <Link href="/admin/blog/new"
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
        <button onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all">
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  )
}
