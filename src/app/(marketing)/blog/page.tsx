import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import AuroraBackground from '@/components/shared/AuroraBackground'
import GradientText from '@/components/shared/GradientText'
import SectionReveal from '@/components/shared/SectionReveal'

export const metadata: Metadata = {
  title: 'Blog -- Digital Agency Insights | Next Craft',
  description: 'Expert insights on web development, AI, mobile apps, SaaS, and the future of digital business from the Next Craft team.',
}

const posts = [
  { title: 'The Future of AI in Web Development: What to Expect in 2025', excerpt: 'AI is reshaping how websites are built, designed, and personalised. Explore the trends defining web development this year.', category: 'AI', categoryColor: 'bg-cyan-500/10 text-cyan-400', date: 'Dec 15, 2024', readTime: '8 min read', slug: 'future-of-ai-web-development' },
  { title: 'Why Your Business Needs a Custom SaaS Solution', excerpt: 'Generic software holds you back. A custom SaaS built for your workflow can 10x your team efficiency.', category: 'SaaS', categoryColor: 'bg-violet-500/10 text-violet-400', date: 'Dec 8, 2024', readTime: '6 min read', slug: 'custom-saas-solution' },
  { title: 'Top UI/UX Design Trends Dominating 2025', excerpt: 'From glassmorphism 2.0 to AI-generated layouts, these design trends are shaping premium digital products.', category: 'Design', categoryColor: 'bg-pink-500/10 text-pink-400', date: 'Nov 28, 2024', readTime: '5 min read', slug: 'ui-ux-design-trends-2025' },
  { title: 'How We Built a SaaS Platform in 6 Weeks', excerpt: 'A behind-the-scenes look at our process for rapidly building and shipping a production SaaS application.', category: 'Case Study', categoryColor: 'bg-emerald-500/10 text-emerald-400', date: 'Nov 15, 2024', readTime: '10 min read', slug: 'saas-platform-6-weeks' },
  { title: 'Next.js 15 vs Remix: Which Should You Choose in 2025?', excerpt: 'An in-depth comparison of the two leading React frameworks to help you make the right choice for your next project.', category: 'Web Dev', categoryColor: 'bg-indigo-500/10 text-indigo-400', date: 'Nov 5, 2024', readTime: '12 min read', slug: 'nextjs-vs-remix-2025' },
  { title: 'Building AI Agents with LangChain and GPT-4: A Practical Guide', excerpt: 'A hands-on tutorial for building production-ready AI agents that automate complex business workflows.', category: 'AI', categoryColor: 'bg-cyan-500/10 text-cyan-400', date: 'Oct 22, 2024', readTime: '15 min read', slug: 'ai-agents-langchain-gpt4' },
]

export default function BlogPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#070711]">
        <AuroraBackground intensity="low" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <SectionReveal>
            <p className="text-sm text-indigo-400 font-semibold uppercase tracking-widest mb-6">Our Blog</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
              Insights From <GradientText>Our Team</GradientText>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">Expert perspectives on web, AI, mobile, design, and the business of digital products.</p>
          </SectionReveal>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a14]">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <SectionReveal key={i} delay={(i % 3) * 0.1}>
                <article className="group rounded-2xl bg-white/[0.03] border border-white/[0.07] overflow-hidden hover:border-white/[0.12] transition-all hover:-translate-y-1">
                  <div className="h-48 bg-gradient-to-br from-indigo-900/50 to-violet-900/50 relative">
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${post.categoryColor}`}>{post.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-white/30 mb-3">
                      <span className="flex items-center gap-1"><Calendar size={12} />{post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                    </div>
                    <h2 className="font-bold text-white text-base leading-snug mb-3 group-hover:text-indigo-300 transition-colors">{post.title}</h2>
                    <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}