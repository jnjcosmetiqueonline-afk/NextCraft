import { supabase } from '@/lib/supabase'
import { Mail, Phone, MessageSquare } from 'lucide-react'

async function getContacts() {
  const { data } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })
  return data ?? []
}

export default async function AdminContactsPage() {
  const contacts = await getContacts()

  return (
    <div className="p-4 sm:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">Contact Submissions</h1>
          <p className="text-white/50 text-sm mt-1">{contacts.length} total submissions</p>
        </div>
      </div>

      {contacts.length === 0 ? (
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-12 text-center">
          <MessageSquare size={32} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/50">No contact submissions yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {contacts.map((c) => (
            <div key={c.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-bold text-white">{c.name}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.status === 'new' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                      {c.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-white/60 mb-3">
                    <span className="flex items-center gap-1.5"><Mail size={12} />{c.email}</span>
                    {c.company && <span>Company: {c.company}</span>}
                    <span>Service: {c.service}</span>
                    <span>Budget: {c.budget}</span>
                  </div>
                  <p className="text-sm text-white/70 bg-white/5 rounded-lg p-3">{c.message}</p>
                  <p className="text-xs text-white/30 mt-2">{new Date(c.created_at).toLocaleString()}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-semibold hover:bg-indigo-500/20 transition-colors">
                    <Mail size={12} /> Reply
                  </a>
                  <a href={`https://wa.me/${c.phone || ''}`} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-500/10 text-green-400 text-xs font-semibold hover:bg-green-500/20 transition-colors">
                    <Phone size={12} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}