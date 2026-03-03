import Link from 'next/link'

interface Capability {
  title: string
  description: string
  bullets: string[]
  proof: string
  icon: React.ReactNode
}

function CapabilityIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-card bg-primary/10 flex items-center justify-center text-primary mb-5">
      {children}
    </div>
  )
}

const CAPABILITIES: Capability[] = [
  {
    title: 'RAG Assistants for Internal Knowledge',
    description:
      'Production retrieval systems over proprietary document corpora. Hybrid search, re-ranking, semantic caching — built for accuracy, not just demos.',
    bullets: [
      'Hybrid BM25 + dense retrieval with RRF fusion',
      'Cross-encoder re-ranking to maximise precision',
      'Semantic response caching for cost + speed',
      'Evaluation pipelines to catch quality drift',
    ],
    proof: 'Deployed: 87% precision@5, <120ms p99 across 10K+ documents.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp AI Agents for Sales + Support',
    description:
      'Conversational AI agents over WhatsApp Business API — intent classification, multi-turn dialogue, escalation logic, and CRM integration.',
    bullets: [
      'Multi-turn dialogue with session management',
      'Intent classification with human escalation paths',
      'CRM and ticketing system integration',
      'Configurable guardrails and response policies',
    ],
    proof: 'Deployed: 80% automated resolution rate, 50% reduction in MTTR.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 11a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 0h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: 'Multi-Tenant SaaS Architecture',
    description:
      'AI infrastructure designed for multi-tenant products: tenant isolation, per-tenant cost allocation, model routing, and scalable vector storage.',
    bullets: [
      'Namespace-per-tenant vector isolation (no metadata filter risk)',
      'Model routing by task complexity',
      'Per-tenant token budget enforcement',
      'Automated tenant provisioning and onboarding',
    ],
    proof: 'Deployed: 500+ concurrent tenants, 40% lower LLM cost than projected.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: 'LLM Cost + Latency Optimisation Sprint',
    description:
      'A structured engagement to audit your existing AI system\'s cost and latency profile, identify the highest-leverage fixes, and implement them.',
    bullets: [
      'Prompt audit: token budget and compression',
      'Model routing analysis and routing layer design',
      'Caching strategy: exact-match vs. semantic',
      'Benchmarking before/after with documented results',
    ],
    proof: 'Typical outcome: 30–50% cost reduction in a 4-week sprint.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Observability for AI Systems',
    description:
      'Tracing, quality evaluation, alerting, and automated remediation for production LLM systems — so you know before your users do.',
    bullets: [
      'OpenTelemetry span instrumentation per LLM call',
      'Async quality evaluation on production traffic sample',
      'Latency, cost, and error-rate dashboards (Grafana)',
      'Circuit breaker + fallback model automation',
    ],
    proof: 'Deployed: 50% MTTR reduction, 87% proactive incident detection.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="section-padding bg-soft" aria-labelledby="capabilities-heading">
      <div className="container-site">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <div className="section-label mb-4">Core Capabilities</div>
          <h2 id="capabilities-heading" className="text-h2-mobile lg:text-h2-desktop font-bold text-ink">
            What I Build
          </h2>
          <p className="mt-4 text-body-lg text-ink-muted">
            Narrow, deep, and proven in production. Every capability listed here has shipped to real
            users and has measurable outcomes I can walk you through.
          </p>
        </div>

        {/* Cards — 3 top + 2 bottom centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.slice(0, 3).map((cap) => (
            <CapabilityCard key={cap.title} cap={cap} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 lg:max-w-[calc(66.666%+12px)]">
          {CAPABILITIES.slice(3).map((cap) => (
            <CapabilityCard key={cap.title} cap={cap} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex gap-4">
          <Link href="/contact/" className="btn-primary">
            Discuss Your Project
          </Link>
          <Link href="/case-studies/" className="btn-secondary">
            See Proof of Work
          </Link>
        </div>
      </div>
    </section>
  )
}

function CapabilityCard({ cap }: { cap: Capability }) {
  return (
    <article className="card flex flex-col">
      <CapabilityIcon>{cap.icon}</CapabilityIcon>
      <h3 className="text-base font-bold text-ink mb-2">{cap.title}</h3>
      <p className="text-sm text-ink-muted leading-relaxed mb-4">{cap.description}</p>
      <ul className="space-y-1.5 mb-5 flex-1" role="list">
        {cap.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-ink-muted">
            <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center" aria-hidden="true">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                <path d="M6.5 1.5L3 5 1.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </span>
            {b}
          </li>
        ))}
      </ul>
      <div className="pt-4 border-t border-line">
        <p className="text-xs font-bold text-primary">{cap.proof}</p>
      </div>
    </article>
  )
}
