import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts, formatDate } from '@/lib/writing'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Technical writing on production AI systems — RAG architecture, multi-tenant LLM infrastructure, observability, and cost optimisation.',
  alternates: {
    canonical: 'https://www.datavior.com/writing/',
  },
}

export default function WritingPage() {
  const posts = getAllPosts()

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container-site">
        {/* Page header */}
        <div className="max-w-2xl mb-16">
          <div className="section-label mb-4">Technical Writing</div>
          <h1 className="text-h1-mobile lg:text-[52px] font-bold text-ink leading-[1.08]">
            Writing
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted">
            Practical notes on building AI systems that work in production — architecture
            decisions, failure modes, and the reasoning behind trade-offs.
          </p>
        </div>

        {/* Post list */}
        <div className="space-y-px border border-line rounded-card overflow-hidden">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}/`}
              className={`group flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 p-6 sm:p-8 bg-white hover:bg-soft transition-colors duration-150 ${
                i < posts.length - 1 ? 'border-b border-line' : ''
              }`}
              aria-label={`Read article: ${post.title}`}
            >
              {/* Date */}
              <div className="flex-shrink-0 sm:w-32">
                <time dateTime={post.date} className="text-xs text-ink-muted">
                  {formatDate(post.date)}
                </time>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-base font-bold text-ink group-hover:text-primary transition-colors mb-2 leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                  <span className="text-xs text-ink-muted ml-auto">{post.readTime}</span>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 self-start sm:self-center mt-1">
                <svg
                  className="text-ink-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-150"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* CMS upgrade note — remove when you integrate MDX */}
        <p className="mt-8 text-xs text-ink-muted">
          Content is statically managed. Blog-ready structure in place for MDX / CMS integration.
        </p>
      </div>
    </div>
  )
}
