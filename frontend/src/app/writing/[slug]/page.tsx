import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllPosts, getPost, getPostSlugs, formatDate } from '@/lib/writing'
import Badge from '@/components/ui/Badge'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.datavior.com/writing/${params.slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: ['Sheikh Manan'],
    },
  }
}

export default function WritingPostPage({ params }: PageProps) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const allPosts = getAllPosts()
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug)
  const nextPost = allPosts[(currentIndex + 1) % allPosts.length]

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Person',
      name: 'Sheikh Manan',
      url: 'https://www.datavior.com',
    },
    datePublished: post.date,
    publisher: {
      '@type': 'Person',
      name: 'Sheikh Manan',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="pt-32 pb-24 min-h-screen">
        <div className="container-site">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-sm text-ink-muted">
              <li><Link href="/" className="hover:text-ink transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-line">/</li>
              <li><Link href="/writing/" className="hover:text-ink transition-colors">Writing</Link></li>
              <li aria-hidden="true" className="text-line">/</li>
              <li className="text-ink font-bold truncate max-w-[200px]" aria-current="page">
                {post.title.split(':')[0].trim()}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-16">
            {/* Main */}
            <div>
              {/* Post header */}
              <header className="mb-12">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <time dateTime={post.date} className="text-xs text-ink-muted">
                    {formatDate(post.date)}
                  </time>
                  <span className="text-line" aria-hidden="true">·</span>
                  <span className="text-xs text-ink-muted">{post.readTime}</span>
                </div>
                <h1 className="text-h1-mobile lg:text-[44px] font-bold text-ink leading-[1.1] mb-5">
                  {post.title}
                </h1>
                <p className="text-body-lg text-ink-muted max-w-2xl">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {post.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
                </div>
              </header>

              {/* Divider */}
              <div className="border-t border-line mb-12" />

              {/* Article body */}
              <div
                className="prose-article"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Post footer */}
              <div className="mt-16 pt-8 border-t border-line">
                <p className="text-ink-muted mb-6">
                  Questions, pushback, or a related problem? I'm reachable by email or LinkedIn.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://calendly.com/sheikhmanan/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Book a Call
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sheikhmanan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="sticky top-24 space-y-6">
                {/* Author */}
                <div className="card">
                  <div className="section-label mb-3">Written by</div>
                  <p className="font-bold text-ink mb-1">Sheikh Manan</p>
                  <p className="text-sm text-ink-muted mb-4">AI Systems Architect</p>
                  <a
                    href="https://www.linkedin.com/in/sheikhmanan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    LinkedIn →
                  </a>
                </div>

                {/* Next article */}
                {nextPost && nextPost.slug !== post.slug && (
                  <div className="card">
                    <div className="section-label mb-3">Next Article</div>
                    <Link href={`/writing/${nextPost.slug}/`} className="block group">
                      <h4 className="text-sm font-bold text-ink group-hover:text-primary transition-colors leading-snug mb-2">
                        {nextPost.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs font-bold text-primary mt-3">
                        Read more
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                )}

                {/* Case Studies link */}
                <div className="card bg-soft">
                  <p className="text-sm font-bold text-ink mb-2">See these concepts in production</p>
                  <p className="text-xs text-ink-muted mb-4">Architecture decisions and benchmarks from real deployments.</p>
                  <Link href="/case-studies/" className="text-xs font-bold text-primary hover:underline">
                    View Case Studies →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  )
}
