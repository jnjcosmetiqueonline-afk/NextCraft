'use client'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { Calendar, Clock, ArrowRight, Bot, Layers, Palette } from 'lucide-react'
import GradientText from '@/components/shared/GradientText'
import RevealText from '@/components/shared/RevealText'

const posts = [
  {
    title: 'The Future of AI in Web Development: What to Expect in 2025',
    excerpt: 'Artificial intelligence is reshaping how websites are built, designed, and personalised. We explore the trends that will define web development in the coming years.',
    category: 'AI', Icon: Bot,
    categoryColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
    date: 'Dec 15, 2024', readTime: '8 min read', slug: 'future-of-ai-web-development',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=800&q=80',
    accent: 'from-cyan-900/70 to-blue-900/70',
    glow: 'rgba(6,182,212,',
  },
  {
    title: 'Why Your Business Needs a Custom SaaS Solution (Not an Off-the-Shelf Tool)',
    excerpt: 'Generic software slows you down. A custom SaaS product built for your exact workflow can 10x your team efficiency and become a competitive moat.',
    category: 'SaaS', Icon: Layers,
    categoryColor: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
    date: 'Dec 8, 2024', readTime: '6 min read', slug: 'custom-saas-solution',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    accent: 'from-violet-900/70 to-purple-900/70',
    glow: 'rgba(139,92,246,',
  },
  {
    title: 'Top UI/UX Design Trends That Are Dominating 2025',
    excerpt: 'From glassmorphism 2.0 to AI-generated layouts, these are the design trends shaping premium digital products and the agencies building them.',
    category: 'Design', Icon: Palette,
    categoryColor: 'bg-pink-500/15 text-pink-400 border-pink-500/20',
    date: 'Nov 28, 2024', readTime: '5 min read', slug: 'ui-ux-design-trends-2025',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    accent: 'from-pink-900/70 to-rose-900/70',
    glow: 'rgba(236,72,153,',
  },
]

function BlogCard({ post, i }: { post: typeof posts[0]; i: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { Icon } = post

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 80, rotateX: 18, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: i * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1100 }}
      className="group"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="relative rounded-2xl overflow-hidden h-full flex flex-col cursor-default"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.07)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Cursor glow */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          style={{ background: `radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${post.glow}0.08), transparent 65%)` }}
        />

        {/* Image */}
        <div className="relative h-52 overflow-hidden flex-shrink-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${post.accent}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Category badge with icon */}
          <div className="absolute top-4 left-4 z-20">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md ${post.categoryColor}`}>
              <Icon size={11} />
              {post.category}
            </span>
          </div>

          {/* Shine */}
          <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-15deg] group-hover:left-full transition-[left] duration-600 z-10 pointer-events-none" />
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-4 text-xs text-white/30 mb-3">
            <span className="flex items-center gap-1.5"><Calendar size={11} />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={11} />{post.readTime}</span>
          </div>

          <h3 className="font-bold text-white text-base leading-snug mb-3 group-hover:text-indigo-300 transition-colors duration-300 flex-1">
            {post.title}
          </h3>

          <p className="text-white/45 text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>

          <Link href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors group/link mt-auto">
            Read Article
            <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default function BlogPreview() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden" style={{ background: '#000' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/4 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
        <div ref={ref} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.2em] mb-4">
              Latest Insights
            </motion.p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
              <RevealText delay={0.1}>From Our</RevealText>{' '}
              <span className="gradient-text"><RevealText delay={0.3}>Blog</RevealText></span>
            </h2>
          </div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <Link href="/blog"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors group flex-shrink-0">
              View All Posts <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {posts.map((post, i) => <BlogCard key={post.slug} post={post} i={i} />)}
        </div>
      </div>
    </section>
  )
}
