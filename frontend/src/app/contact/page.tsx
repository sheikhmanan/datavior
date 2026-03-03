import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a technical conversation. Book a strategy call or send a message about your AI infrastructure project.',
  alternates: {
    canonical: 'https://www.datavior.com/contact/',
  },
}

const CALENDLY_URL = 'https://calendly.com/sheikhmanan/30min'

const ENGAGEMENT_TYPES = [
  {
    title: 'RAG System Design & Build',
    description: 'End-to-end retrieval system over your document corpus.',
  },
  {
    title: 'Multi-Tenant AI Architecture',
    description: 'Scalable infrastructure for embedding AI in a SaaS product.',
  },
  {
    title: 'LLM Cost + Latency Sprint',
    description: '4-week structured audit and optimisation of an existing system.',
  },
  {
    title: 'AI Observability Setup',
    description: 'Tracing, dashboards, alerting, and quality evaluation for production LLMs.',
  },
]

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left column — context */}
          <div>
            <div className="section-label mb-4">Get in Touch</div>
            <h1 className="text-h1-mobile lg:text-[48px] font-bold text-ink leading-[1.1] mb-5">
              Start a Technical Conversation
            </h1>
            <p className="text-body-lg text-ink-muted mb-10">
              The best engagements start with a clear problem statement. Use the form to describe
              what you're building and where you're stuck. I'll respond within one business day.
            </p>

            {/* Preferred: Calendly */}
            <div className="card mb-8">
              <div className="section-label mb-3">Fastest path</div>
              <h2 className="font-bold text-ink mb-2">Book a 30-Minute Strategy Call</h2>
              <p className="text-sm text-ink-muted mb-5 leading-relaxed">
                Synchronous calls are more efficient for complex scoping. If you have a concrete
                problem to discuss, this is where we start.
              </p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book Strategy Call
              </a>
            </div>

            {/* Engagement types */}
            <div>
              <h2 className="text-sm font-bold text-ink mb-4">Common engagement types</h2>
              <div className="space-y-3">
                {ENGAGEMENT_TYPES.map((et) => (
                  <div key={et.title} className="flex gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center mt-0.5" aria-hidden="true">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4l1.5 1.5L6.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{et.title}</p>
                      <p className="text-xs text-ink-muted">{et.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
