'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const statuses = ['new', 'contacted', 'closed']

export default function ContactStatusToggle({ contactId, currentStatus }: { contactId: string; currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function updateStatus(newStatus: string) {
    setLoading(true)
    try {
      await fetch(`/api/admin/contacts/${contactId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      setStatus(newStatus)
      router.refresh()
    } catch {}
    setLoading(false)
  }

  return (
    <select
      value={status}
      onChange={(e) => updateStatus(e.target.value)}
      disabled={loading}
      className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/70 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors appearance-none disabled:opacity-50"
    >
      {statuses.map((s) => (
        <option key={s} value={s} className="bg-[#0f0f1a]">
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </option>
      ))}
    </select>
  )
}
