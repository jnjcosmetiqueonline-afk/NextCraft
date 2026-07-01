'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'

export default function BlogTogglePublish({ postId, published }: { postId: string; published: boolean }) {
  const [isPublished, setIsPublished] = useState(published)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function toggle() {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/blog/${postId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !isPublished }),
      })
      if (res.ok) {
        setIsPublished(!isPublished)
        router.refresh()
      }
    } catch {}
    setLoading(false)
  }

  return (
    <button onClick={toggle} disabled={loading}
      className={`p-2 rounded-lg border transition-all ${isPublished ? 'bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20' : 'bg-white/[0.04] border-white/[0.08] text-white/40 hover:text-white'}`}
      title={isPublished ? 'Unpublish' : 'Publish'}
    >
      {isPublished ? <Eye size={14} /> : <EyeOff size={14} />}
    </button>
  )
}
