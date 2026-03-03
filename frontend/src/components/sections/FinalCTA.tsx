const CALENDLY_URL = 'https://calendly.com/sheikhmanan/30min'

export default function FinalCTA() {
  return (
    <section className="bg-ink py-24" aria-labelledby="cta-heading">
      <div className="container-site text-center">
        <div className="max-w-2xl mx-auto">
          <h2
            id="cta-heading"
            className="text-h2-mobile lg:text-h2-desktop font-bold text-white"
          >
            AI is easy to demo.{' '}
            <span className="text-primary">Hard to run in production.</span>
          </h2>

          <p className="mt-6 text-body-lg text-white/60 max-w-xl mx-auto">
            Most AI projects fail between the proof of concept and the production deployment.
            If you need a system that performs reliably under real load, I can help you build it
            — and prove it before launch.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book Technical Consultation
            </a>
            <a
              href="mailto:sheikhmanan@datavior.com"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 border border-white/20 text-white hover:border-white/50 font-bold rounded-card transition-colors duration-150 text-sm tracking-wide"
            >
              Send an Email
            </a>
          </div>

          <p className="mt-8 text-xs text-white/30">
            Initial call is 30 minutes. No commitment required.
          </p>
        </div>
      </div>
    </section>
  )
}
