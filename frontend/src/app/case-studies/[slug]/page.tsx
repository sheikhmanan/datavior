import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllCaseStudies, getCaseStudy, getCaseStudySlugs } from '@/lib/case-studies'
import Badge from '@/components/ui/Badge'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const cs = getCaseStudy(params.slug)
  if (!cs) return {}

  return {
    title: cs.title,
    description: cs.summary,
    alternates: {
      canonical: `https://www.datavior.com/case-studies/${params.slug}/`,
    },
    openGraph: {
      title: cs.title,
      description: cs.summary,
    },
  }
}

export default function CaseStudyPage({ params }: PageProps) {
  const cs = getCaseStudy(params.slug)
  if (!cs) notFound()

  const allCaseStudies = getAllCaseStudies()
  const currentIndex = allCaseStudies.findIndex((c) => c.slug === cs.slug)
  const nextCs = allCaseStudies[(currentIndex + 1) % allCaseStudies.length]

  return (
    <article className="pt-32 pb-24 min-h-screen">
      <div className="container-site">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex items-center gap-2 text-sm text-ink-muted">
            <li>
              <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            </li>
            <li aria-hidden="true" className="text-line">/</li>
            <li>
              <Link href="/case-studies/" className="hover:text-ink transition-colors">Case Studies</Link>
            </li>
            <li aria-hidden="true" className="text-line">/</li>
            <li className="text-ink font-bold truncate max-w-[200px]" aria-current="page">
              {cs.title.split('—')[0].trim()}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16">
          {/* Main content */}
          <div>
            {/* Header */}
            <header className="mb-12">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-xs font-bold tracking-wide text-ink-muted uppercase">{cs.industry}</span>
                {cs.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}
              </div>
              <h1 className="text-h1-mobile lg:text-[44px] font-bold text-ink leading-[1.1] mb-5">
                {cs.title}
              </h1>
              <p className="text-body-lg text-ink-muted max-w-2xl">{cs.summary}</p>
            </header>

            {/* Hero metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14 p-6 bg-soft rounded-card border border-line">
              {cs.heroMetrics.map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-2xl font-bold text-ink">{m.value}</div>
                  <div className="text-xs text-ink-muted mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-14">
              {/* What it solves */}
              {cs.whatItSolves && cs.whatItSolves.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-ink mb-5 pb-4 border-b border-line">
                    What It Solves
                  </h2>
                  <ul className="space-y-4" role="list">
                    {cs.whatItSolves.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center mt-0.5"
                          aria-hidden="true"
                        >
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        <p className="text-ink-muted leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Screenshot gallery */}
              {cs.screenshots && cs.screenshots.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-ink mb-5 pb-4 border-b border-line">
                    Product Walkthrough
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cs.screenshots.map((shot, idx) => (
                      <figure
                        key={shot.src}
                        className="rounded-card border border-line overflow-hidden bg-white"
                      >
                        {/* First image: eager-load (likely in LCP zone). Rest: lazy. */}
                        {/* width/height set the 16:10 aspect ratio so the browser reserves space before load */}
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={1280}
                          height={800}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="w-full h-auto block"
                        />
                        {shot.caption && (
                          <figcaption className="px-4 py-3 text-xs text-ink-muted border-t border-line bg-soft leading-relaxed">
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {/* Content sections */}
              {cs.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-ink mb-5 pb-4 border-b border-line">
                    {section.heading}
                  </h2>

                  {/* Architecture diagram (if present) */}
                  {section.diagram && (
                    <div
                      className="mb-6 overflow-x-auto rounded-card border border-line bg-white p-6"
                      dangerouslySetInnerHTML={{ __html: section.diagram }}
                    />
                  )}

                  <div
                    className="prose-article"
                    dangerouslySetInnerHTML={{ __html: section.body }}
                  />
                </section>
              ))}

              {/* Features by business type */}
              {cs.featuresByType && cs.featuresByType.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-ink mb-5 pb-4 border-b border-line">
                    Top Features by Business Type
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {cs.featuresByType.map((group) => (
                      <div key={group.type} className="card">
                        <div className="section-label mb-2">Business Profile</div>
                        <h3 className="font-bold text-ink mb-1 leading-snug text-base">
                          {group.type}
                        </h3>
                        <p className="text-xs text-ink-muted mb-5 font-medium">{group.volume}</p>
                        <ol className="space-y-3 list-none p-0 m-0">
                          {group.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="flex-shrink-0 text-xs font-bold text-primary w-4 mt-0.5 tabular-nums">
                                {i + 1}.
                              </span>
                              <span className="text-sm text-ink-muted leading-relaxed">{feature}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Performance benchmarks */}
              <section>
                <h2 className="text-2xl font-bold text-ink mb-5 pb-4 border-b border-line">
                  Performance Benchmarks
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left font-bold text-ink bg-soft px-4 py-3 border border-line">Metric</th>
                        <th className="text-left font-bold text-ink bg-soft px-4 py-3 border border-line">Result</th>
                        <th className="text-left font-bold text-ink bg-soft px-4 py-3 border border-line">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cs.benchmarks.map((b, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-soft/50'}>
                          <td className="px-4 py-3 border border-line font-bold text-ink">{b.metric}</td>
                          <td className="px-4 py-3 border border-line text-primary font-bold">{b.value}</td>
                          <td className="px-4 py-3 border border-line text-ink-muted">{b.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Business impact */}
              <section>
                <h2 className="text-2xl font-bold text-ink mb-5 pb-4 border-b border-line">
                  Business Impact
                </h2>
                <ul className="space-y-4" role="list">
                  {cs.businessImpact.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center mt-0.5" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <p className="text-ink-muted leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* CTA card */}
              <div className="card">
                <h3 className="font-bold text-ink mb-2">Working on something similar?</h3>
                <p className="text-sm text-ink-muted mb-5 leading-relaxed">
                  If this architecture looks relevant to a problem you're solving, let's talk.
                </p>
                <a
                  href="https://calendly.com/sheikhmanan/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  Book a Call
                </a>
                <Link
                  href="/contact/"
                  className="btn-secondary w-full mt-3"
                >
                  Send a Message
                </Link>
              </div>

              {/* Next case study */}
              {nextCs && nextCs.slug !== cs.slug && (
                <div className="card">
                  <div className="section-label mb-3">Next Case Study</div>
                  <Link
                    href={`/case-studies/${nextCs.slug}/`}
                    className="block group"
                  >
                    <h4 className="text-sm font-bold text-ink group-hover:text-primary transition-colors leading-snug mb-2">
                      {nextCs.title}
                    </h4>
                    <p className="text-xs text-ink-muted leading-relaxed">{nextCs.tagline}</p>
                    <div className="flex items-center gap-1 mt-3 text-xs font-bold text-primary">
                      Read more
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}
