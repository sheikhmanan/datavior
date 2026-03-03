const COLLAB_POINTS = [
  {
    title: 'Remote-First by Design',
    description:
      'All engagements are structured for distributed collaboration. Documentation is the primary communication medium — not Slack messages.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Async Communication',
    description:
      'Weekly written updates with clear status, blockers, and next steps. Meetings are for decisions, not status reporting.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: 'Timezone Flexible',
    description:
      'Clients across North America, Europe, and the Middle East. I schedule overlap hours to fit your working day.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Decision-Driven Documentation',
    description:
      'Every architectural decision is documented with context and rationale. Your team can extend, debug, and on-board without me in the room.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
]

export default function GlobalCollaboration() {
  return (
    <section className="section-padding bg-white" aria-labelledby="collab-heading">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <div className="section-label mb-4">How We Work Together</div>
            <h2 id="collab-heading" className="text-h2-mobile lg:text-h2-desktop font-bold text-ink">
              Built for Global Collaboration
            </h2>
            <p className="mt-4 text-body-lg text-ink-muted">
              Geography is not a constraint. The tools, rhythms, and documentation practices I use
              are designed for distributed teams — and for clients who want to stay informed without
              scheduling unnecessary calls.
            </p>
            <p className="mt-4 text-body-lg text-ink-muted">
              You will always know what's happening, why a decision was made, and what comes next.
            </p>
          </div>

          {/* Right: feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {COLLAB_POINTS.map((point) => (
              <div key={point.title} className="flex gap-4">
                <div className="flex-shrink-0 w-9 h-9 rounded-card bg-soft border border-line flex items-center justify-center text-ink-muted">
                  {point.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink mb-1">{point.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
