import { supabase } from '@/lib/supabase'
import { MessageSquare, FileText, Users, TrendingUp } from 'lucide-react'

async function getStats() {
  const [contacts, posts, subscribers] = await Promise.all([
    supabase.from('contacts').select('*', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
    supabase.from('newsletter_subscribers').select('*', { count: 'exact', head: true }),
  ])
  return {
    contacts: contacts.count ?? 0,
    posts: posts.count ?? 0,
    subscribers: subscribers.count ?? 0,
  }
}

async function getRecentContacts() {
  const { data } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)
  return data ?? []
}

export default async function AdminDashboard() {
  const [stats, recentContacts] = await Promise.all([getStats(), getRecentContacts()])

  const cards = [
    { icon: MessageSquare, label: 'Total Contacts', value: stats.contacts, color: 'text-indigo-400 bg-indigo-500/10' },
    { icon: FileText, label: 'Blog Posts', value: stats.posts, color: 'text-violet-400 bg-violet-500/10' },
    { icon: Users, label: 'Subscribers', value: stats.subscribers, color: 'text-cyan-400 bg-cyan-500/10' },
    { icon: TrendingUp, label: 'This Month', value: '—', color: 'text-emerald-400 bg-emerald-500/10' },
  ]

  return (
    <div className="p-4 sm:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Dashboard</h1>
        <p className="text-white/50 text-sm mt-1">Welcome back to Next Craft admin panel.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-5">
            <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center mb-3`}>
              <card.icon size={18} />
            </div>
            <p className="text-2xl font-black text-white">{card.value}</p>
            <p className="text-white/50 text-xs mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6">
        <h2 className="font-bold text-white mb-4">Recent Contact Submissions</h2>
        {recentContacts.length === 0 ? (
          <p className="text-white/40 text-sm">No contacts yet.</p>
        ) : (
          <div className="space-y-3">
            {recentContacts.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div>
                  <p className="font-semibold text-white text-sm">{c.name}</p>
                  <p className="text-white/50 text-xs">{c.email} · {c.service}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${c.status === 'new' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}