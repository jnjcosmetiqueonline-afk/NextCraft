import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import CTA from '@/components/home/CTA'

const posts: Record<string, {
  title: string; excerpt: string; category: string; date: string; readTime: string; author: string
  content: string
}> = {
  'future-of-ai-web-development': {
    title: 'The Future of AI in Web Development: What to Expect in 2025', excerpt: 'AI is reshaping how websites are built, designed, and personalised.', category: 'AI', date: 'Dec 15, 2024', readTime: '8 min read', author: 'Asif Ali',
    content: 'Artificial intelligence is no longer a futuristic concept -- it is reshaping the web development industry right now. From AI-powered design tools that generate entire UI components from a prompt, to intelligent backend systems that auto-scale and self-optimise, the tools available to developers in 2025 are fundamentally different from what existed just two years ago.\n\nIn this post, we explore the key AI trends defining web development today and where the industry is headed in the next 12-24 months.\n\n## AI-Powered Code Generation\n\nGitHub Copilot, Cursor, and Claude Code have changed the way developers write code. Rather than typing boilerplate, developers now describe what they want in natural language and let AI generate the scaffolding. This has dramatically accelerated development timelines -- our team routinely ships features 2-3x faster than before AI tooling.\n\n## Intelligent UX Personalisation\n\nAI models can now personalise entire website experiences in real-time based on user behaviour, location, time of day, and even predicted intent. This means the homepage a first-time visitor sees can be completely different from what a returning customer sees.\n\n## AI Content Generation at Scale\n\nLLMs have made it possible to generate high-quality blog posts, product descriptions, and landing page copy at scale. Combined with human oversight, businesses can maintain content velocity without proportional headcount growth.\n\n## The Future: Autonomous Web Agents\n\nThe most exciting frontier is autonomous AI agents that can handle entire workflows independently -- from gathering requirements and generating designs, to writing code, testing it, and deploying it. We are still early, but the trajectory is clear.',
  },
  'custom-saas-solution': {
    title: 'Why Your Business Needs a Custom SaaS Solution', excerpt: 'Generic software holds you back.', category: 'SaaS', date: 'Dec 8, 2024', readTime: '6 min read', author: 'Asif Ali',
    content: 'Every business has unique processes. Yet most businesses use the same off-the-shelf tools everyone else uses -- and wonder why they cannot operate more efficiently than their competitors.\n\nA custom SaaS solution built specifically for your workflow can change everything.\n\n## The Problem With Generic Software\n\nGeneric tools are built for the average use case. They have hundreds of features you will never use, and they are missing the three specific things that would make your team twice as productive. You end up with workarounds, manual processes, and data living in multiple disconnected systems.\n\n## What a Custom SaaS Can Do\n\nA custom platform built for your exact workflow means no compromises. Your team works the way they naturally work, with software designed around them -- not the other way around. You own the data, you control the roadmap, and you build features that create genuine competitive advantage.\n\n## Real ROI\n\nClients who have moved from generic tools to custom platforms report average efficiency gains of 3-5x on core workflows. When you multiply that across your entire team, the ROI is almost always achieved within 12 months.',
  },
  'ui-ux-design-trends-2025': {
    title: 'Top UI/UX Design Trends Dominating 2025', excerpt: 'From glassmorphism to AI-generated layouts.', category: 'Design', date: 'Nov 28, 2024', readTime: '5 min read', author: 'Asif Ali',
    content: 'Design trends evolve rapidly, and staying current is critical for creating digital products that feel fresh and trustworthy. Here are the trends our design team is seeing dominate in 2025.\n\n## Glassmorphism 2.0\n\nThe frosted-glass aesthetic that took over in 2023-24 has matured into something more refined. Designers are using it more selectively -- as an accent rather than a primary treatment -- and pairing it with richer depth effects and dynamic light sources.\n\n## Variable Fonts & Expressive Typography\n\nVery large, bold typography with variable weight and optical size is everywhere in premium digital products. Combined with animated gradient text and kinetic text effects, type has become a primary design element -- not just a vehicle for content.\n\n## Dark-First Design Systems\n\nDark mode is no longer an afterthought. The best design systems are now built dark-first, with light mode being the adaptation. This results in more refined dark UIs that feel intentional rather than inverted.\n\n## Spatial / 3D Elements\n\nWith WebGL and Three.js becoming more accessible, 3D elements integrated into 2D interfaces are becoming a premium differentiator. Subtle floating meshes, interactive orbs, and particle systems add depth that screenshots cannot capture.',
  },
}

const slugs = Object.keys(posts)

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = posts[slug]
  if (!post) return {}
  return { title: `${post.title} -- Next Craft Blog`, description: post.excerpt }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts[slug]
  if (!post) notFound()

  return (
    <>
      <section className="relative pt-32 pb-16 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-8 text-sm">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          <div className="mb-4">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold">{post.category}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
            <GradientText>{post.title}</GradientText>
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/40">
            <span className="flex items-center gap-1.5"><User size={14} />{post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar size={14} />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} />{post.readTime}</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <div className="prose prose-invert prose-lg max-w-none">
            {post.content.split('\n\n').map((para, i) => {
              if (para.startsWith('## ')) {
                return <h2 key={i} className="text-2xl font-black text-white mt-10 mb-4">{para.replace('## ', '')}</h2>
              }
              return <p key={i} className="text-white/70 leading-relaxed mb-4">{para}</p>
            })}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}