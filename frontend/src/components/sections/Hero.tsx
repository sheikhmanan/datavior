import Link from 'next/link'

const CALENDLY_URL = 'https://calendly.com/sheikhmanan/30min'

function ArchitectureDiagram() {
  return (
    <div className="bg-white border border-line rounded-card shadow-card-hover p-6">
      {/* Card header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
        <span className="text-xs font-bold tracking-[0.1em] uppercase text-ink-muted">
          Architecture Snapshot
        </span>
      </div>

      {/* SVG diagram */}
      <svg
        viewBox="0 0 300 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full"
        aria-label="Simplified AI system architecture: User Query flows through Vector Store and LLM Router to produce a Response"
        role="img"
      >
        {/* User Query box */}
        <rect x="0" y="44" width="80" height="52" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="40" y="67" textAnchor="middle" fontSize="9" fill="#4A5568" fontFamily="Roboto,sans-serif" fontWeight="700">User</text>
        <text x="40" y="80" textAnchor="middle" fontSize="9" fill="#4A5568" fontFamily="Roboto,sans-serif">Query</text>

        {/* Arrow 1 */}
        <line x1="80" y1="70" x2="104" y2="70" stroke="#DA0018" strokeWidth="1.5" />
        <polygon points="104,65 114,70 104,75" fill="#DA0018" />

        {/* RAG / LLM Router box — highlighted */}
        <rect x="110" y="30" width="80" height="80" rx="6" fill="#031527" stroke="#031527" strokeWidth="1.5" />
        <text x="150" y="64" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="Roboto,sans-serif" fontWeight="700">RAG +</text>
        <text x="150" y="78" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontFamily="Roboto,sans-serif" fontWeight="700">LLM Router</text>

        {/* Vertical connector: Vector Store */}
        <line x1="150" y1="30" x2="150" y2="14" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="110" y="0" width="80" height="20" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="150" y="13" textAnchor="middle" fontSize="8" fill="#4A5568" fontFamily="Roboto,sans-serif">Vector Store</text>

        {/* Vertical connector: Observability */}
        <line x1="150" y1="110" x2="150" y2="126" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="110" y="122" width="80" height="18" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="150" y="134" textAnchor="middle" fontSize="8" fill="#4A5568" fontFamily="Roboto,sans-serif">Observability</text>

        {/* Arrow 2 */}
        <line x1="190" y1="70" x2="214" y2="70" stroke="#DA0018" strokeWidth="1.5" />
        <polygon points="214,65 224,70 214,75" fill="#DA0018" />

        {/* Response box */}
        <rect x="220" y="44" width="80" height="52" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="260" y="67" textAnchor="middle" fontSize="9" fill="#4A5568" fontFamily="Roboto,sans-serif" fontWeight="700">Structured</text>
        <text x="260" y="80" textAnchor="middle" fontSize="9" fill="#4A5568" fontFamily="Roboto,sans-serif">Response</text>
      </svg>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-line">
        {[
          { value: '<120ms', label: 'p99 Latency' },
          { value: '500+', label: 'Tenants' },
          { value: '40%', label: 'Cost Saved' },
        ].map((m) => (
          <div key={m.label} className="text-center">
            <div className="text-sm font-bold text-ink">{m.value}</div>
            <div className="text-[10px] text-ink-muted mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="pt-32 pb-24 bg-white" aria-labelledby="hero-heading">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div className="section-label mb-5">AI Systems Architect</div>

            <h1
              id="hero-heading"
              className="text-h1-mobile lg:text-h1-desktop font-bold text-ink"
            >
              Production-Grade AI Systems for Real Businesses.
            </h1>

            <p className="mt-6 text-body-lg text-ink-muted max-w-lg">
              I design scalable AI infrastructure—from RAG systems to multi-tenant SaaS—built
              for performance, accuracy, and reliability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book Strategy Call
              </a>
              <Link href="/case-studies/" className="btn-secondary">
                View Case Studies
              </Link>
            </div>

            {/* Trust footnote */}
            <p className="mt-8 text-xs text-ink-muted">
              Remote-first &bull; Async-friendly &bull; Production deployments across 3 continents
            </p>
          </div>

          {/* Right: diagram card */}
          <div className="lg:pl-8">
            <ArchitectureDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}
