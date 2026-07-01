'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { ArrowRight, CheckCircle } from 'lucide-react'

const schema = z.object({ email: z.email('Invalid email') })
type FormData = z.infer<typeof schema>

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
    } catch {}
    setSubmitted(true)
  }

  if (submitted)
    return (
      <div className="flex items-center gap-2 text-green-400 text-sm">
        <CheckCircle size={16} />
        <span>You&apos;re subscribed!</span>
      </div>
    )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <input
        {...register('email')}
        type="email"
        placeholder="Your email"
        className="flex-1 min-w-0 px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500 transition-colors"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors text-white disabled:opacity-50 flex-shrink-0"
        aria-label="Subscribe to newsletter"
      >
        <ArrowRight size={16} />
      </button>
    </form>
  )
}
