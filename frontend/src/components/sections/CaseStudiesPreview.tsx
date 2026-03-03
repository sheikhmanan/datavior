import Link from 'next/link'
import { getAllCaseStudies } from '@/lib/case-studies'
import Badge from '@/components/ui/Badge'

export default function CaseStudiesPreview() {
  const caseStudies = getAllCaseStudies()

  return (
    <section className="section-padding bg-white" aria-labelledby="case-studies-heading">
      <div className="container-site">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <div className="section-label mb-4">Proof of Work</div>
            <h2 id="case-studies-heading" className="text-h2-mobile lg:text-h2-desktop font-bold text-ink">
              Case Studies
            </h2>
            <p className="mt-4 text-body-lg text-ink-muted">
              Real systems, real constraints, real benchmarks. Each write-up covers architecture,
              key decisions, and measurable outcomes.
            </p>
          </div>
          <Link href="/case-studies/" className="btn-secondary shrink-0">
            View All Case Studies
          </Link>
        </div>

        {/* Cards — show first 3 (Whapos leads, then 2 others). Full list at /case-studies/ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.slice(0, 3).map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}/`}
              className="group card flex flex-col hover:shadow-card-hover hover:border-primary/20 transition-all duration-200"
              aria-label={`Read case study: ${cs.title}`}
            >
              {/* Industry pill */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wide text-ink-muted">{cs.industry}</span>
                <svg
                  className="text-ink-muted group-hover:text-primary group-hover:translate-x-0.5 -translate-y-0.5 transition-all duration-150"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>

              <h3 className="text-base font-bold text-ink leading-snug mb-3 group-hover:text-primary transition-colors">
                {cs.title}
              </h3>

              <p className="text-sm text-ink-muted leading-relaxed mb-5 flex-1">{cs.tagline}</p>

              {/* Metrics row */}
              <div className="grid grid-cols-2 gap-2 mb-5">
                {cs.heroMetrics.slice(0, 2).map((m) => (
                  <div key={m.label} className="bg-soft rounded-card px-3 py-2">
                    <div className="text-sm font-bold text-ink">{m.value}</div>
                    <div className="text-[11px] text-ink-muted mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line">
                {cs.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
