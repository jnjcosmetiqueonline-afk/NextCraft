'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'

export default function NewBlogPostPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', category: '', content: '', published: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
      ...(name === 'title' ? { slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') } : {}),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/admin/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, created_at: new Date().toISOString() }),
      })
      if (res.ok) router.push('/admin/blog')
    } catch {}
    setSaving(false)
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/blog" className="text-white/50 hover:text-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-black text-white">New Blog Post</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50" placeholder="Post title" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2">Slug *</label>
            <input name="slug" value={form.slug} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50" placeholder="url-slug" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50">
              <option value="" className="bg-gray-900">Select category</option>
              <option value="AI" className="bg-gray-900">AI</option>
              <option value="Web Dev" className="bg-gray-900">Web Dev</option>
              <option value="SaaS" className="bg-gray-900">SaaS</option>
              <option value="Design" className="bg-gray-900">Design</option>
              <option value="Mobile" className="bg-gray-900">Mobile</option>
              <option value="Case Study" className="bg-gray-900">Case Study</option>
            </select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="w-4 h-4 rounded accent-indigo-600" />
              <span className="text-sm font-semibold text-white/70">Publish immediately</span>
            </label>
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-white/70 mb-2">Excerpt</label>
          <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 resize-none" placeholder="Short description for SEO and listings" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white/70 mb-2">Content (Markdown) *</label>
          <textarea name="content" value={form.content} onChange={handleChange} required rows={16} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 resize-none font-mono text-sm" placeholder="Write your blog post content here in Markdown..." />
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity">
            <Save size={16} />{saving ? 'Saving...' : 'Save Post'}
          </button>
          <Link href="/admin/blog" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 font-semibold hover:text-white transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}