'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const categories = ['AI & Tech', 'SaaS', 'Design', 'Development', 'Mobile', 'Business', 'Tutorials']

export default function EditBlogPostPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string

  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    read_time: 5,
    published: false,
  })

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/blog')
        const { data } = await res.json()
        const post = data?.find((p: { id: string }) => p.id === postId)
        if (post) {
          setForm({
            title: post.title || '',
            slug: post.slug || '',
            excerpt: post.excerpt || '',
            content: post.content || '',
            category: post.category || '',
            read_time: post.read_time || 5,
            published: post.published || false,
          })
        }
      } catch {}
      setFetching(false)
    }
    load()
  }, [postId])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/blog/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      toast.success('Post updated!')
      router.push('/admin/blog')
    } catch {
      toast.error('Failed to update post.')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <div className="p-8 flex items-center justify-center h-64">
        <Loader2 size={24} className="animate-spin text-white/30" />
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/blog" className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors">
          <ArrowLeft size={14} /> Back to Blog
        </Link>
        <div className="h-4 w-px bg-white/[0.1]" />
        <h1 className="text-2xl font-black text-white">Edit Post</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Title *</label>
          <input name="title" value={form.title} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-colors" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Slug</label>
            <input name="slug" value={form.slug} onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-colors font-mono" />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Category</label>
            <select name="category" value={form.category} onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-colors appearance-none">
              <option value="" className="bg-[#0f0f1a]">Select category</option>
              {categories.map((c) => <option key={c} value={c} className="bg-[#0f0f1a]">{c}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Excerpt</label>
          <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-colors resize-none" />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Content *</label>
          <textarea name="content" value={form.content} onChange={handleChange} rows={20}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-colors resize-none font-mono" />
        </div>

        <div className="flex items-center gap-6">
          <div>
            <label className="block text-sm font-medium text-white/60 mb-2">Read Time (mins)</label>
            <input name="read_time" type="number" value={form.read_time} onChange={handleChange} min={1} max={60}
              className="w-32 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-colors" />
          </div>
          <label className="flex items-center gap-3 cursor-pointer mt-5">
            <input type="checkbox" name="published" checked={form.published} onChange={handleChange}
              className="w-5 h-5 rounded border border-white/20 bg-white/5 accent-indigo-600" />
            <span className="text-sm text-white">Published</span>
          </label>
        </div>

        <div className="flex gap-4">
          <button type="submit" disabled={loading}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-500 transition-colors disabled:opacity-60">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <Link href="/admin/blog"
            className="px-7 py-3.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white/60 text-sm font-semibold hover:bg-white/[0.08] transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
