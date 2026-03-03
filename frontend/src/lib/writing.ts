export interface WritingPost {
  slug: string
  title: string
  date: string
  excerpt: string
  readTime: string
  tags: string[]
  content: string // HTML string — replace with MDX loader when CMS is ready
}

// ─── EDIT THIS FILE to add / update articles ────────────────────────────────
// When you move to MDX: replace `content` with a file import and update the
// page to use next-mdx-remote or similar. The slug + metadata interface stays.
// ─────────────────────────────────────────────────────────────────────────────

const WRITING_POSTS: WritingPost[] = [
  {
    slug: 'why-rag-fails-in-production',
    title: 'Why Most RAG Implementations Fail in Production',
    date: '2025-02-18',
    excerpt:
      'RAG is easy to prototype. Chunking a few PDFs and calling an embedding API takes an afternoon. Making it reliable, fast, and accurate at scale is a different problem entirely — and most teams hit the same five walls.',
    readTime: '7 min read',
    tags: ['RAG', 'Production AI', 'Vector Search'],
    content: `<p>RAG is easy to prototype. Chunking a few PDFs and calling an embedding API takes an afternoon. Making it reliable, fast, and accurate at scale is a different problem entirely — and most teams hit the same five walls.</p>

<h2>1. Chunk size is treated as a hyperparameter to tune once</h2>
<p>It isn't. Optimal chunk size depends on document type, query distribution, and the model you're using for synthesis. SOPs with numbered steps need small, precise chunks. Legal contracts need larger windows that preserve context across clauses. A single chunk size for a heterogeneous corpus will be wrong for most of it.</p>
<p>The fix: classify documents by type during ingestion and apply different chunking strategies per class. This adds complexity but is the right trade-off.</p>

<h2>2. Pure dense retrieval breaks on exact-match queries</h2>
<p>Semantic embeddings are excellent at finding conceptually similar text. They are bad at exact keyword matches — product codes, contract numbers, names. A user querying for "Clause 4.3(b)" will get semantically adjacent content, not the clause itself.</p>
<p>Hybrid search (BM25 + dense, fused with Reciprocal Rank Fusion) handles both. The implementation cost is low. There's no reason to ship pure dense search to production.</p>

<h2>3. No re-ranking means you're sending noise to the LLM</h2>
<p>Top-k retrieval returns the k most similar chunks by score. Similarity is a proxy for relevance, not a guarantee. Cross-encoder re-ranking re-scores the top 20 candidates with a model that reads both query and passage together. It's 20–30% slower at the retrieval layer but dramatically improves the quality of what reaches the LLM — reducing hallucination and improving response accuracy.</p>

<h2>4. No caching means you're paying for the same query repeatedly</h2>
<p>Exact-match caching on the query string is nearly useless — users rephrase constantly. Semantic caching, keyed by the embedding vector of the query with a cosine similarity threshold, captures semantically equivalent queries. In a corporate deployment, the same 50 questions account for a surprisingly large fraction of total traffic. A 60%+ cache hit rate is achievable.</p>

<h2>5. No evaluation means you don't know when it breaks</h2>
<p>This is the most common failure mode in production. The system ships, works well in manual testing, and then silently degrades as the corpus changes, the query distribution shifts, or a prompt template gets updated. Without a continuous evaluation pipeline — even an async one running on a 5% traffic sample — you find out about quality degradation from users.</p>
<p>Set up a small golden set of query/expected-answer pairs. Run it weekly. Track precision@5 over time. This is not optional for a production system.</p>

<h2>The compounding problem</h2>
<p>These issues compound. Bad chunking → poor retrieval precision. Poor retrieval → re-ranker has nothing good to work with. No caching → high latency and cost. No evaluation → you don't catch any of this until users complain. Each failure mode amplifies the others.</p>
<p>Fixing them individually is straightforward. Fixing all five before go-live is the difference between a demo and a production AI system.</p>`,
  },
  {
    slug: 'real-cost-of-multi-tenant-llm-infrastructure',
    title: 'The Real Cost of Multi-Tenant LLM Infrastructure',
    date: '2025-01-09',
    excerpt:
      'Most SaaS companies discover LLM costs are a problem at the worst possible time: after signing enterprise contracts. Here is how to think about cost architecture before you scale.',
    readTime: '6 min read',
    tags: ['Multi-Tenant', 'LLM Cost', 'SaaS Architecture'],
    content: `<p>Most SaaS companies discover LLM costs are a problem at the worst possible time: after signing enterprise contracts that included AI features as a given, with no understanding of what those features cost per tenant.</p>

<h2>The unit economics problem</h2>
<p>LLM pricing is per-token. Your cost per tenant depends on: how many queries they run, how large your prompts are, which model you're using, and how much you can cache. None of these numbers are stable as you scale — they're all proportional to usage, which grows with adoption.</p>
<p>The naive architecture (one API key, one model, no caching, no routing) has costs that scale linearly with tenants and faster than linearly with usage growth. This is a business model problem, not a technical one — but the technical architecture is where it gets fixed.</p>

<h2>Model routing is the highest-leverage optimization</h2>
<p>Not every query requires your most capable model. Document Q&A on structured, simple content works fine with a smaller, cheaper model. Complex multi-document reasoning requires a stronger one. A routing layer that classifies query complexity before dispatch — even with 85–90% accuracy — can route 50%+ of traffic to the cheaper model.</p>
<p>At scale, this is the single biggest cost lever. More impactful than caching, more impactful than prompt compression.</p>

<h2>Prompt compression is underused</h2>
<p>System prompts bloat over time. Features get added, edge cases get handled with additional instructions, and nobody is measuring token counts. It is common to find system prompts that can be reduced by 50–60% without any quality loss — just by removing redundant instructions and moving static context into the retrieval layer where it's only included when relevant.</p>
<p>Audit your prompts with a token counter. Treat token count as a metric you track.</p>

<h2>Semantic caching has a better ROI than most engineers expect</h2>
<p>In a B2B SaaS product, tenants in the same vertical ask the same questions. A company using your platform for HR document management will ask about PTO policies, onboarding checklists, and termination procedures — in slightly different phrasings, repeatedly. A semantic cache with a well-tuned cosine threshold will hit 35–45% of traffic in these scenarios.</p>
<p>The ROI is direct: cached requests cost nothing at the LLM layer. The engineering cost is low: a Redis instance and an embedding call for cache lookup. The math is easy.</p>

<h2>Tenant isolation is not just a security requirement</h2>
<p>Namespace-per-tenant vector storage (rather than shared namespace with metadata filters) prevents retrieval cross-contamination and eliminates a class of data leakage bugs. It also makes per-tenant cost attribution trivial: track vector operations and LLM calls by tenant ID, write to a usage table, and you have the data you need for usage-based pricing.</p>
<p>Start with isolation from day one. Retrofitting it after you have 200 tenants sharing a namespace is painful.</p>

<h2>Budget enforcement prevents catastrophic surprises</h2>
<p>One misconfigured tenant or an API integration running in a loop can generate thousands of dollars in LLM costs in minutes. Token budgets per tenant, enforced at the API gateway with Redis-backed counters, are the equivalent of circuit breakers. They should be non-negotiable infrastructure, not an afterthought.</p>`,
  },
  {
    slug: 'observability-for-ai-systems',
    title: 'Observability for AI Systems: What to Monitor and Why',
    date: '2024-12-03',
    excerpt:
      "Traditional APM tools tell you if your server is up. They don't tell you if your AI system is producing good outputs. Here is the monitoring stack I use in every production AI deployment.",
    readTime: '8 min read',
    tags: ['Observability', 'AI Operations', 'Monitoring', 'LLM'],
    content: `<p>Traditional APM tools tell you if your server is up. They don't tell you if your AI system is producing good outputs. A system can have 99.9% uptime and response times under 200ms while generating responses that are factually wrong, off-topic, or damaging to user trust. None of that shows up in a latency chart.</p>
<p>AI systems need a different observability model. Here is how I approach it.</p>

<h2>The four signals to track</h2>
<p><strong>Latency</strong> is the same as traditional systems — p50, p95, p99, by endpoint and by model. Track it separately for the retrieval layer and the LLM layer so you can isolate bottlenecks. A latency spike in retrieval is a vector database problem. A spike in the LLM layer might be a model API degradation or a prompt that's gotten too long.</p>
<p><strong>Cost</strong> is a metric, not an accounting problem. Track token usage per request, per tenant, per model, and per day. Cost spikes are often the first signal of a prompt bug, a misconfigured integration, or a new query pattern hitting an expensive code path. If you're not tracking cost in your dashboards, you're flying blind.</p>
<p><strong>Error rate</strong> includes both infrastructure errors (5xx, timeouts) and AI-layer errors (refusals, empty responses, truncation). The latter often don't throw exceptions — they return HTTP 200 with a response that fails silently. You need explicit checks for them.</p>
<p><strong>Output quality</strong> is the hardest signal and the most important one. You cannot measure quality exhaustively in production, but you can sample. An asynchronous evaluator running on 5–10% of traffic, using a separate model to score outputs against your quality criteria, gives you a quality trend line. A declining quality score tells you something changed — a prompt, a model version, the query distribution — before users notice.</p>

<h2>Instrumentation architecture</h2>
<p>Wrap every LLM call in an OpenTelemetry span. The span should capture: prompt hash (not the full prompt — you don't want to log PII or large text), model name, token counts (prompt and completion), latency, response hash, and any evaluation scores. Export spans to a trace backend (Grafana Tempo, Jaeger, or a managed option like Honeycomb).</p>
<p>Roll metrics up to Prometheus. Visualise in Grafana. Alert via PagerDuty or OpsGenie. This is a standard observability stack — the AI-specific layer is the evaluator and the quality score metric.</p>

<h2>Setting alert thresholds</h2>
<p>Don't set thresholds arbitrarily. Run the system in silent-alert mode for 7–14 days to establish baseline distributions for latency, error rate, cost, and quality. Set alert thresholds at 2 standard deviations from the mean. This prevents alert fatigue from thresholds that are too tight and ensures you catch real anomalies.</p>
<p>Review thresholds after major changes (new prompts, model upgrades, significant traffic growth). Baselines shift.</p>

<h2>Circuit breakers for AI</h2>
<p>When output quality drops below a threshold, you have two choices: alert and wait for a human, or fail over automatically. For customer-facing AI features, the second option is almost always better. A circuit breaker that routes traffic to a fallback model (typically a smaller, slower, but more reliable option) keeps the product functional while you diagnose the primary model issue.</p>
<p>Implement with exponential backoff on the primary probe: check every 30s, then 60s, then 120s. This prevents re-routing thrash when the primary is intermittently degraded.</p>

<h2>Runbooks reduce MTTR more than tooling does</h2>
<p>The fastest improvement to mean time to resolution is having a written runbook for each alert type. Not a generic "investigate the logs" runbook — a specific decision tree: if X metric is elevated, check Y, if Y shows Z, run W command. Three well-written runbooks for your most common incident types will do more for MTTR than a better dashboard.</p>
<p>Automate the runbooks where the remediation is deterministic. Manual runbooks become automated remediations. Automated remediations become invisible incidents. This is the progression.</p>`,
  },
]

export function getAllPosts(): WritingPost[] {
  return WRITING_POSTS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPost(slug: string): WritingPost | undefined {
  return WRITING_POSTS.find((p) => p.slug === slug)
}

export function getPostSlugs(): string[] {
  return WRITING_POSTS.map((p) => p.slug)
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
