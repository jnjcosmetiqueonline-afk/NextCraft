import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Plus, FileText, Calendar } from 'lucide-react'

async function getBlogPosts() {
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .order('created_at', { ascending: false })
  return data ?? []
}

export default async function AdminBlogPage() {
  const posts = await getBlogPosts()

  return (
    <div className="p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">Blog Posts</h1>
          <p className="text-white/50 text-sm mt-1">{posts.length} total posts</p>
        </div>
        <Link href="/admin/blog/new" className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity">
          <Plus size={16} /> New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-12 text-center">
          <FileText size={32} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/50 mb-4">No blog posts yet.</p>
          <Link href="/admin/blog/new" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity">
            <Plus size={14} /> Create First Post
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/[0.07] p-5 gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white text-sm truncate">{post.title}</h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                  <span className="flex items-center gap-1"><Calendar size={10} />{new Date(post.created_at).toLocaleDateString()}</span>
                  {post.category && <span>{post.category}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${post.published ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  {post.published ? 'Published' : 'Draft'}
                </span>
                <Link href={`/admin/blog/${post.id}/edit`} className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 hover:text-white text-xs font-semibold transition-colors">
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}