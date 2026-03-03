const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Async intake questionnaire + a 45-minute technical call. I map your data, existing infrastructure, and the specific outcome you need. No pitch, no upsell — just diagnosis.',
  },
  {
    number: '02',
    title: 'Architect',
    description:
      'I produce a system design document: component selection, data flow, evaluation criteria, and risk flags. You review before any code is written. This is the deliverable most engagements skip and most production failures trace back to.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Iterative delivery in weekly checkpoints. Code lives in your repository from day one. I document decisions as I make them — you are never dependent on my memory.',
  },
  {
    number: '04',
    title: 'Optimise',
    description:
      'Before handoff, I run the system against its baseline benchmarks: latency, cost per query, retrieval accuracy. If it doesn\'t hit the targets defined in the architecture document, we\'re not done.',
  },
  {
    number: '05',
    title: 'Monitor',
    description:
      'Every system I build ships with observability instrumented: spans, dashboards, and alerts configured before I close the engagement. You see what the system is doing from day one of production.',
  },
  {
    number: '06',
    title: 'Scale',
    description:
      'Post-launch, the architecture is documented for your team to extend. I remain available for a defined post-launch period. When you need to scale — more tenants, more models, more load — the groundwork is already there.',
  },
]

export default function Process() {
  return (
    <section id="process" className="section-padding bg-soft" aria-labelledby="process-heading">
      <div className="container-site">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <div className="section-label mb-4">How I Engage</div>
          <h2 id="process-heading" className="text-h2-mobile lg:text-h2-desktop font-bold text-ink">
            Production AI Delivery Framework
          </h2>
          <p className="mt-4 text-body-lg text-ink-muted">
            A structured engagement model built around the failure modes I've seen most often.
            Each step has a defined output so you always know where the work stands.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div key={step.number} className="card relative">
              {/* Step number — large background watermark */}
              <div
                className="absolute top-5 right-6 text-5xl font-bold text-ink/[0.04] select-none pointer-events-none"
                aria-hidden="true"
              >
                {step.number}
              </div>

              <div className="section-label mb-3">{step.number}</div>
              <h3 className="text-lg font-bold text-ink mb-3">{step.title}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
