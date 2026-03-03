const METRICS = [
  { value: '500+', label: 'Concurrent Tenants Supported' },
  { value: '40%', label: 'LLM Cost Reduction Delivered' },
  { value: '<120ms', label: 'p99 Backend Latency Achieved' },
  { value: '50%', label: 'MTTR Reduction' },
]

export default function MetricsBar() {
  return (
    <section className="bg-ink py-16" aria-label="Key performance benchmarks">
      <div className="container-site">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {METRICS.map((m, i) => (
            <div
              key={i}
              className={`text-center lg:text-left ${
                i < METRICS.length - 1 ? 'lg:border-r lg:border-white/10 lg:pr-12' : ''
              }`}
            >
              <div className="text-3xl lg:text-4xl font-bold text-white">{m.value}</div>
              <div className="text-sm text-white/50 mt-2 leading-snug">{m.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-white/30 text-center lg:text-left">
          Benchmarks shown from production deployments. Details in case studies.
        </p>
      </div>
    </section>
  )
}
