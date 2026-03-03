import Link from 'next/link'

const CALENDLY_URL = 'https://calendly.com/sheikhmanan/30min'

const FOOTER_LINKS = {
  Work: [
    { label: 'Case Studies', href: '/case-studies/' },
    { label: 'Capabilities', href: '/#capabilities' },
    { label: 'Process', href: '/#process' },
  ],
  Connect: [
    { label: 'Writing', href: '/writing/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Book a Call', href: CALENDLY_URL, external: true },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white" aria-label="Site footer">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <div>
            <Link
              href="/"
              className="font-bold text-xl text-white hover:text-primary transition-colors"
            >
              Datavior
            </Link>
            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-xs">
              Production-Grade AI Systems for real businesses. RAG systems, multi-tenant SaaS
              architecture, and LLM infrastructure that performs at scale.
            </p>
            {/* Social */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.linkedin.com/in/sheikhmanan"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="LinkedIn profile"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-white/40 mb-5">
                {heading}
              </h3>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.href}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {year} Sheikh Manan. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Benchmarks shown from production deployments.
          </p>
        </div>
      </div>
    </footer>
  )
}
