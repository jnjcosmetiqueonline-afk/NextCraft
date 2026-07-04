'use client'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import AdminSidebar from './AdminSidebar'

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#070711] flex">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#07070f] border-b border-white/[0.05]">
          <button onClick={() => setOpen(true)} className="text-white/70 hover:text-white transition-colors" aria-label="Open menu">
            <Menu size={22} />
          </button>
          <span className="text-sm font-black">
            <span className="text-white">Next</span>
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"> Craft</span>
          </span>
          <div className="w-[22px]" />
        </header>
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
