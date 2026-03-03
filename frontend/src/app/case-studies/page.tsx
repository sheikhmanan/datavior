import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllCaseStudies } from '@/lib/case-studies'
import Badge from '@/components/ui/Badge'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Production AI systems built and documented: RAG assistants, multi-tenant SaaS, and observability stacks — with benchmarks and architecture decisions.',
  alternates: {
    canonical: 'https://www.datavior.com/case-studies/',
  },
}

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies()

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container-site">
        {/* Page header */}
        <div className="max-w-2xl mb-16">
          <div className="section-label mb-4">Proof of Work</div>
          <h1 className="text-h1-mobile lg:text-[52px] font-bold text-ink leading-[1.08]">
            Case Studies
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted">
            Real systems. Real constraints. Real benchmarks. Each write-up covers architecture,
            key decisions, and measurable outcomes — no vague impact claims.
          </p>
        </div>

        {/* Case study list */}
        <div className="space-y-8">
          {caseStudies.map((cs, i) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}/`}
              className="group block card hover:shadow-card-hover hover:border-primary/20 transition-all duration-200"
              aria-label={`Read case study: ${cs.title}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Number */}
                <div className="flex-shrink-0 text-4xl font-bold text-ink/10 lg:w-16 select-none" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </div>

                <div className="flex-1">
                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-xs font-bold tracking-wide text-ink-muted uppercase">{cs.industry}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-ink mb-2 group-hover:text-primary transition-colors leading-snug">
                    {cs.title}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">{cs.summary}</p>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-4">
                    {cs.heroMetrics.map((m) => (
                      <div key={m.label} className="bg-soft rounded-card px-4 py-2">
                        <span className="text-sm font-bold text-ink">{m.value}</span>
                        <span className="text-xs text-ink-muted ml-1.5">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0 self-center">
                  <svg
                    className="text-ink-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-150"
                    width="20"
                    height="20"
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
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 border-t border-line pt-12">
          <p className="text-ink-muted text-body-lg mb-6">
            Working on a problem that looks similar? I'm available for new engagements.
          </p>
          <a
            href="https://calendly.com/sheikhmanan/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book a Strategy Call
          </a>
        </div>
      </div>
    </div>
  )
}
