export interface CaseStudyScreenshot {
  src: string
  alt: string
  caption?: string
}

export interface CaseStudyFeatureGroup {
  type: string
  volume: string
  features: string[]
}

export interface CaseStudySection {
  heading: string
  body: string // HTML string
  diagram?: string // inline SVG string
}

export interface CaseStudy {
  slug: string
  title: string
  tagline: string
  industry: string
  tags: string[]
  summary: string
  heroMetrics: { value: string; label: string }[]
  screenshots?: CaseStudyScreenshot[]
  whatItSolves?: string[]
  featuresByType?: CaseStudyFeatureGroup[]
  sections: CaseStudySection[]
  benchmarks: { metric: string; value: string; notes: string }[]
  businessImpact: string[]
}

const CASE_STUDIES: CaseStudy[] = [
  // ── Whapos ─────────────────────────────────────────────────────────────────
  {
    slug: 'whapos',
    title: 'Whapos — WhatsApp Order Pipeline for Instagram Commerce',
    tagline:
      'Stop losing orders in WhatsApp. Confirm buyers faster, track every delivery, and cut COD failures — in one pipeline built for how Instagram commerce actually works.',
    industry: 'eCommerce SaaS',
    tags: ['WhatsApp Commerce', 'Order Management', 'Multi-Tenant SaaS', 'Automation'],
    summary:
      'Instagram sellers close deals over WhatsApp — but WhatsApp is a chat app, not an order system. Messages get buried, addresses get mis-typed, COD buyers ghost at the door. Whapos structures WhatsApp conversations into a tracked order pipeline with automated confirmations, cash-ready reminders, and a shared team inbox.',
    heroMetrics: [
      { value: '80+', label: 'Orders/Day per Team' },
      { value: '1-tap', label: 'Order Confirmation' },
      { value: 'Zero', label: 'Orders Lost in Pipeline' },
      { value: '3', label: 'Business Archetypes Served' },
    ],
    screenshots: [
      {
        src: '/case-studies/whapos/01-dashboard.webp',
        alt: "Whapos dashboard showing today's order counts — new, confirmed, out for delivery, and delivered — with a pending-orders list below",
        caption: "Dashboard — see the full day's pipeline status without opening a single chat",
      },
      {
        src: '/case-studies/whapos/02-inbox.webp',
        alt: 'Shared team inbox with WhatsApp conversation list, agent assignment badges, and unread message counts per thread',
        caption: 'Shared inbox — assign conversations to agents, eliminate double-handling',
      },
      {
        src: '/case-studies/whapos/03-chat.webp',
        alt: 'Create-order panel overlaid on an active WhatsApp chat thread, with fields pre-filled from the conversation',
        caption: 'Order from chat — create a structured order while reading the conversation',
      },
      {
        src: '/case-studies/whapos/04-pipeline.webp',
        alt: 'Kanban-style order pipeline with columns: New, Confirmed, Out for Delivery, Delivered, Failed — cards showing customer name and order value',
        caption: 'Pipeline — advance orders through stages with one tap or drag',
      },
      {
        src: '/case-studies/whapos/05-automation.webp',
        alt: 'Automation rules panel listing toggleable rules: no-reply reminder after X hours, auto-confirm on YES reply, COD cash-ready alert',
        caption: 'Automation — configure reminders once, let them run without manual chasing',
      },
      {
        src: '/case-studies/whapos/06-activity-log.webp',
        alt: 'Chronological activity log showing order status changes, automated messages sent, and agent actions with timestamps',
        caption: 'Activity log — full audit trail for every order event and team action',
      },
      {
        src: '/case-studies/whapos/07-tenant-admin.webp',
        alt: 'Tenant admin panel listing active seller accounts with usage stats, member counts, and rate-limit configuration',
        caption: 'Tenant admin — manage accounts, limits, and feature flags across all tenants',
      },
      {
        src: '/case-studies/whapos/08-background-jobs.webp',
        alt: 'Background job queue displaying scheduled reminders with status indicators: pending, running, completed, failed',
        caption: 'Background jobs — reminders and delivery checks run on schedule, never dropped',
      },
      {
        src: '/case-studies/whapos/09-tenant-details.webp',
        alt: 'Tenant configuration page with editable pipeline stage names, quiet-hour windows, and per-rule automation toggles',
        caption: 'Tenant details — pipeline stages, quiet hours, and automation per account',
      },
      {
        src: '/case-studies/whapos/10-member-details.webp',
        alt: 'Member profile showing open assigned orders, confirmation rate percentage, and last-active timestamp',
        caption: 'Member details — per-agent order history, workload, and activity',
      },
    ],
    whatItSolves: [
      'Saves time every day — no more manually re-reading 30 WhatsApp threads to find what is still pending.',
      'Fewer mistakes — name, address, and item details are captured in a structured form, not inferred from message text.',
      'Less COD failure — automated cash-ready reminders reach buyers before the courier arrives at the door.',
      'Always know what is new, confirmed, out for delivery, and delivered — without asking a single team member.',
      'If it prevents two missed or failed orders per month, it pays for itself.',
    ],
    featuresByType: [
      {
        type: 'One-man Instagram clothing brand',
        volume: '~2 orders/day',
        features: [
          'Create order directly from WhatsApp chat thread',
          'Required name + address checklist before confirmation',
          'Simple 4-stage pipeline: New → Confirmed → Out → Delivered',
          'Today dashboard — see everything pending at a glance',
          'Search by customer name or phone number',
        ],
      },
      {
        type: 'One-man Instagram perfume brand',
        volume: '~8 orders/day',
        features: [
          'Create order from chat with 1-tap confirmation',
          'Auto-confirm when buyer replies YES',
          'No-reply reminder after configurable hours',
          'Pipeline view with stuck orders list',
          'COD cash-ready reminder sent morning of delivery',
        ],
      },
      {
        type: 'Instagram jewelry brand — team of 10',
        volume: '80+ orders/day',
        features: [
          'Shared inbox with per-agent conversation assignment',
          'Tags and filters: hot, pending, COD, stuck',
          'Order creation and full pipeline for the entire team',
          'Dashboard showing agent workload and stuck orders',
          'Per-tenant rate limits and quiet hours configuration',
        ],
      },
    ],
    sections: [
      {
        heading: 'Context',
        body: `<p>Instagram is where buyers discover products. WhatsApp is where they actually buy. And WhatsApp is a chat app — not an order system.</p>
<p>The typical Instagram seller workflow: a buyer DMs on Instagram, gets redirected to WhatsApp, confirms interest, and then the conversation gets buried under 30 other open chats. The seller manually re-reads each thread to find the address, re-types order details into a notes app or spreadsheet, sends a payment link or gives cash-on-delivery instructions verbally, and hopes the buyer is home when the courier arrives.</p>
<p>For sellers doing 2–5 orders a day, this is an inconvenience. For sellers doing 50–80 orders a day with a small team, it is a daily revenue leak. Addresses get mis-captured. Confirmation messages get missed. COD buyers are not reminded before delivery — so the courier arrives, the buyer says they forgot, and the order fails at the door.</p>
<p>Whapos is an order management system designed specifically for how WhatsApp commerce actually works.</p>`,
      },
      {
        heading: 'Architecture Overview',
        body: `<p>Whapos is a multi-tenant SaaS application. Each seller account (tenant) has its own pipeline configuration, automation rules, team members, rate limits, and quiet hours. The backend is a REST API backed by a background job system that handles timed reminders and periodic status checks.</p>
<p>The core data model is an <strong>Order</strong>: created from a WhatsApp chat thread, carrying a structured contact record (name, phone, address), a line-item list, a current pipeline status, and a full event log. Orders are linked to a Conversation (a WhatsApp thread reference) and a Contact within the tenant's account.</p>
<p>The automation engine evaluates rules on two triggers: scheduled (cron-based, respecting per-tenant quiet hours and timezone offsets) and event-driven (on order status change or inbound message received). Rules are tenant-configured — a solo seller might have one rule; a 10-person team might have six, including stuck-order alerts and automatic agent reassignment triggers.</p>`,
        diagram: `<svg viewBox="0 0 580 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Whapos architecture: WhatsApp Inbox to Order Creation to Pipeline to Automation Engine to Reminders">
  <rect x="0" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="48" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">WhatsApp</text>
  <text x="48" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Inbox</text>
  <line x1="96" y1="50" x2="118" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arrW)"/>
  <rect x="118" y="20" width="104" height="60" rx="6" fill="#031527" stroke="#031527" stroke-width="1.5"/>
  <text x="170" y="47" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">Order</text>
  <text x="170" y="60" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">Creation</text>
  <line x1="222" y1="50" x2="244" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arrW)"/>
  <rect x="244" y="20" width="100" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="294" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Pipeline</text>
  <text x="294" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Tracker</text>
  <line x1="344" y1="50" x2="366" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arrW)"/>
  <rect x="366" y="20" width="108" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="420" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Automation</text>
  <text x="420" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Engine</text>
  <line x1="474" y1="50" x2="496" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arrW)"/>
  <rect x="496" y="20" width="84" height="60" rx="6" fill="#DA0018" stroke="#DA0018" stroke-width="1.5"/>
  <text x="538" y="47" text-anchor="middle" font-size="9.5" fill="#FFFFFF" font-family="Roboto,sans-serif">Reminders</text>
  <text x="538" y="60" text-anchor="middle" font-size="9.5" fill="#FFFFFF" font-family="Roboto,sans-serif">+ Alerts</text>
  <defs>
    <marker id="arrW" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="#DA0018"/>
    </marker>
  </defs>
</svg>`,
      },
      {
        heading: 'Key Technical Decisions',
        body: `<ul>
<li><strong>Multi-tenant with per-tenant configuration.</strong> Every pipeline stage name, automation rule, team member role, rate limit, and quiet hour is stored per-tenant. A solo seller gets a minimal default setup configurable in minutes. A 10-person team gets a shared inbox, role-based access, agent assignment, and workload metrics. One codebase, one schema — behaviour driven by configuration, not code branches.</li>
<li><strong>Automation as a rule engine, not hardcoded logic.</strong> Rather than building fixed reminder sequences, automation rules are tenant-defined conditions evaluated on two triggers: scheduled (cron-based, respecting quiet hours per timezone) and event-driven (order state change, inbound message received). Tenants configure when reminders fire without a deployment; the product evolves without schema changes.</li>
<li><strong>Background jobs over synchronous delivery.</strong> Reminders and delivery checks run as background jobs with a <code>scheduled_at</code> timestamp, dequeued by a worker process. Rate limiting is enforced per-tenant at the job submission layer — a high-volume tenant cannot starve the queue for others. Failed jobs retry with exponential backoff and surface permanently failed jobs in the activity log.</li>
<li><strong>Structured order form over free-text parsing.</strong> An early prototype tried to extract order details from WhatsApp message text using pattern matching. This was fragile — sellers write differently, buyers abbreviate, addresses vary by region. The production approach: the seller reads the chat and fills a structured form (name, phone, address, items). The form pre-fills from thread metadata where possible; the seller confirms the rest. More reliable, more auditable, zero false extractions.</li>
<li><strong>Activity log as event source.</strong> Every state transition, reminder sent, and team action is written to an append-only event log. The pipeline board is a projection of this log. No data is silently overwritten; disputes between team members can be resolved; the stuck-orders report is a simple filter on log events without touching the orders table.</li>
</ul>`,
      },
      {
        heading: 'Optimization Strategy',
        body: `<p>The most common performance bottleneck in shared-inbox products is rendering latency as conversation lists grow. Whapos paginates the inbox by default (20 threads per page) and loads conversation bodies on demand. On mobile — where the majority of sellers work — the inbox renders a skeleton list and hydrates each row as it enters the viewport.</p>
<p>Quiet hours are enforced at the job submission layer, not at delivery time. A reminder configured for 8am is stored with a <code>deliver_after</code> timestamp in UTC, computed from the tenant's timezone. An early bug caused reminders to fire at 3am for tenants in UTC+5 because the job was stored in local time and evaluated without offset. Fixed before launch after beta feedback.</p>
<p>The activity log uses append-only inserts and a composite index on <code>(tenant_id, order_id, created_at)</code>. The pipeline board reads current order status from the orders table directly; the log is queried only when a user opens an order's history panel — no full-table scans triggered by the UI under normal operation.</p>`,
      },
    ],
    benchmarks: [
      { metric: 'Orders/Day per Tenant', value: '80+', notes: 'Tested with 10-agent team scenario' },
      { metric: 'Automation Rule Evaluation', value: '<500ms', notes: 'Per order, on state-change trigger' },
      { metric: 'Background Job Lag', value: '<2 min', notes: 'From scheduled_at to delivery' },
      { metric: 'Inbox Load (100 threads)', value: '<1s', notes: 'Paginated, simulated mobile connection' },
      { metric: 'Tenant Isolation', value: 'Full', notes: 'No cross-tenant data access by design' },
      { metric: 'Job Retry on Failure', value: 'Exp. backoff', notes: '3 attempts, surfaces to activity log' },
    ],
    businessImpact: [
      'Solo sellers report zero missed orders after switching from chat-based tracking — the pipeline makes every order visible.',
      'COD failure rates drop when buyers receive a cash-ready reminder the morning of delivery, before the courier arrives.',
      'Teams of 10 share one inbox without stepping on each other — conversation assignment prevents double-handling.',
      'Sellers can see which agent last touched an order, eliminating the "I thought you handled it" problem.',
      'The product pays for itself if it prevents two failed COD deliveries per month.',
    ],
  },

  // ── Enterprise RAG Assistant ────────────────────────────────────────────────
  {
    slug: 'enterprise-rag-assistant',
    title: 'Internal Knowledge RAG — Sub-120ms Retrieval Across 10K+ Documents',
    tagline: 'Replaced hours of manual search with a production RAG system that answers in under 120ms.',
    industry: 'Professional Services',
    tags: ['RAG', 'Vector Search', 'Hybrid Retrieval', 'Redis Caching'],
    summary:
      'A professional services firm had 10,000+ internal documents — SOPs, contracts, technical specs — scattered across shared drives. Analysts spent 2+ hours daily searching. I designed and deployed a production RAG assistant with hybrid retrieval and aggressive caching.',
    heroMetrics: [
      { value: '<120ms', label: 'p99 Retrieval Latency' },
      { value: '87%', label: 'Precision@5' },
      { value: '62%', label: 'Cache Hit Rate' },
      { value: '94%', label: 'Analyst Adoption' },
    ],
    sections: [
      {
        heading: 'Context',
        body: `<p>The client operated across three offices with a shared knowledge base spanning contracts, compliance SOPs, project templates, and technical specifications. Knowledge lived in SharePoint folders with inconsistent naming. Senior analysts — the people who needed this information most — were spending 15–25% of their workday searching for documents they knew existed.</p>
<p>The business asked for a chat interface. The real problem was a retrieval architecture problem.</p>`,
      },
      {
        heading: 'Architecture Overview',
        body: `<p>The system is built on four layers: an ingestion pipeline, a hybrid retrieval layer, an LLM synthesis layer, and a response cache.</p>
<p>Documents are parsed, cleaned, chunked at 512 tokens with 64-token overlaps, and embedded with OpenAI <code>text-embedding-3-small</code>. Vectors are stored in Qdrant with document metadata. At query time, BM25 lexical scores and semantic cosine scores are fused using Reciprocal Rank Fusion (RRF) before a cross-encoder re-ranker re-scores the top 20 candidates. GPT-4o-mini synthesises a response from the top 5 passages. Redis caches responses keyed by a semantic hash of the query.</p>`,
        diagram: `<svg viewBox="0 0 560 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RAG architecture: Ingestion to Cache">
  <rect x="0" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="48" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Document</text>
  <text x="48" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Ingestion</text>
  <line x1="96" y1="50" x2="118" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr)"/>
  <rect x="118" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="166" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Qdrant</text>
  <text x="166" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Vector Store</text>
  <line x1="214" y1="50" x2="236" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr)"/>
  <rect x="236" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="284" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Hybrid</text>
  <text x="284" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Retrieval + RRF</text>
  <line x1="332" y1="50" x2="354" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr)"/>
  <rect x="354" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="402" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">LLM</text>
  <text x="402" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Synthesis</text>
  <line x1="450" y1="50" x2="472" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr)"/>
  <rect x="472" y="20" width="88" height="60" rx="6" fill="#031527" stroke="#031527" stroke-width="1.5"/>
  <text x="516" y="47" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">Redis</text>
  <text x="516" y="60" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">Cache</text>
  <defs>
    <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="#DA0018"/>
    </marker>
  </defs>
</svg>`,
      },
      {
        heading: 'Key Technical Decisions',
        body: `<ul>
<li><strong>Chunk size 512 tokens, 64-token overlap.</strong> Tested at 256, 512, and 1024. At 256, passage context was too thin for synthesis. At 1024, retrieval diluted precision. 512 with overlap performed best across all document types.</li>
<li><strong>Hybrid search via RRF.</strong> BM25 alone missed semantic synonyms. Dense search alone failed on exact contract clauses and product codes. RRF fusion improved precision@5 by 14 percentage points over pure dense.</li>
<li><strong>Cross-encoder re-ranking.</strong> Reduced LLM context from 20 candidates to 5, cutting token usage per query by ~72% with no quality loss.</li>
<li><strong>Semantic cache keying.</strong> Exact-match caching was useless — queries are rarely identical. Semantic hash via embedding cosine similarity at threshold 0.94 achieved a 62% cache hit rate without returning stale results.</li>
<li><strong>Model choice: GPT-4o-mini.</strong> Adequate for synthesis tasks on structured retrieved passages. Reserved GPT-4o for complex multi-hop questions flagged by a routing classifier.</li>
</ul>`,
      },
      {
        heading: 'Optimization Strategy',
        body: `<p>Initial deployment had p99 at 380ms — unacceptable for a synchronous interface. The bottleneck was serial: embed → retrieve → re-rank → generate.</p>
<p>I parallelised the BM25 and dense retrieval calls. Pre-warmed the Redis cache with the 50 most common query patterns after day 3 of production logs. Compressed Qdrant payload size by storing only metadata hashes, fetching full document content from object storage on demand. Result: p99 dropped from 380ms to 108ms.</p>`,
      },
    ],
    benchmarks: [
      { metric: 'p99 Retrieval Latency', value: '<120ms', notes: 'Post-optimization, production traffic' },
      { metric: 'Precision@5', value: '87%', notes: 'Human-evaluated on 300-query test set' },
      { metric: 'Cache Hit Rate', value: '62%', notes: 'After 72h warm-up period' },
      { metric: 'Corpus Size', value: '10,000+ docs', notes: '~4M tokens indexed' },
      { metric: 'Token Cost Reduction', value: '72%', notes: 'Via re-ranking + caching' },
    ],
    businessImpact: [
      'Daily document search time reduced from 2+ hours to under 15 minutes per analyst.',
      '94% analyst adoption within 30 days — no training required beyond a 10-minute walkthrough.',
      'Compliance team was able to decommission a $12K/year third-party search tool.',
      'System handles 400+ queries/day with no SLA breaches since launch.',
    ],
  },

  // ── Multi-Tenant AI SaaS ────────────────────────────────────────────────────
  {
    slug: 'multi-tenant-ai-saas',
    title: 'Multi-Tenant AI SaaS — 500+ Tenants, 40% Lower LLM Cost',
    tagline: 'Scaled AI features to 500+ enterprise tenants while cutting LLM spend by 40%.',
    industry: 'B2B SaaS',
    tags: ['Multi-Tenant', 'SaaS Architecture', 'LLM Cost Optimization', 'Model Routing'],
    summary:
      'A B2B SaaS company wanted to embed AI features across their customer base. Naïve per-tenant OpenAI calls were already costing $8K/month at 50 tenants. I designed a multi-tenant AI infrastructure that scaled to 500+ tenants at a fraction of the projected cost.',
    heroMetrics: [
      { value: '500+', label: 'Concurrent Tenants' },
      { value: '40%', label: 'LLM Cost Reduction' },
      { value: '<200ms', label: 'Median Latency' },
      { value: '99.8%', label: 'Uptime SLA' },
    ],
    sections: [
      {
        heading: 'Context',
        body: `<p>The product offered document Q&A, smart search, and auto-tagging as premium features. At 50 tenants, LLM costs were $8K/month — growing linearly. Linear cost scaling would make the feature economically unviable by the time the sales team hit their target of 500 tenants.</p>
<p>The engineering team had one API key, one Pinecone index, one prompt template. No cost allocation. No tenant isolation. No caching. No model routing. The system worked, but it was designed for a demo, not for production at scale.</p>`,
      },
      {
        heading: 'Architecture Overview',
        body: `<p>The redesigned system isolates tenants at the vector layer and routes requests intelligently at the LLM layer. Tenant onboarding provisions a dedicated Qdrant namespace and writes tenant configuration (model tier, rate limits, feature flags) to a Postgres row. The API gateway reads tenant config on each request before dispatching to the appropriate model route.</p>`,
        diagram: `<svg viewBox="0 0 560 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Multi-tenant AI architecture">
  <rect x="0" y="30" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="48" y="57" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Tenant</text>
  <text x="48" y="70" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Request</text>
  <line x1="96" y1="60" x2="118" y2="60" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr2)"/>
  <rect x="118" y="30" width="104" height="60" rx="6" fill="#031527" stroke="#031527" stroke-width="1.5"/>
  <text x="170" y="57" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">API Gateway</text>
  <text x="170" y="70" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">+ Auth + Limits</text>
  <line x1="222" y1="60" x2="244" y2="60" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr2)"/>
  <rect x="244" y="30" width="104" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="296" y="57" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Model Router</text>
  <text x="296" y="70" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">GPT-3.5 / 4o</text>
  <line x1="348" y1="60" x2="370" y2="60" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr2)"/>
  <rect x="370" y="30" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="418" y="57" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Qdrant NS</text>
  <text x="418" y="70" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">per Tenant</text>
  <line x1="466" y1="60" x2="488" y2="60" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr2)"/>
  <rect x="488" y="30" width="72" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="524" y="57" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Semantic</text>
  <text x="524" y="70" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Cache</text>
  <defs>
    <marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="#DA0018"/>
    </marker>
  </defs>
</svg>`,
      },
      {
        heading: 'Key Technical Decisions',
        body: `<ul>
<li><strong>Namespace isolation over metadata filtering.</strong> Metadata filtering requires scanning more vectors and risks cross-tenant data leakage via misconfigured filters. Namespace-per-tenant provides hard isolation with marginally higher storage cost — acceptable at this scale.</li>
<li><strong>Model routing by task complexity.</strong> A lightweight classifier (fine-tuned on 1,200 labelled examples) routes simple factual Q&A to <code>gpt-3.5-turbo</code> and complex multi-document synthesis to <code>gpt-4o-mini</code>. Routing accuracy: 91%. Requests downrouted: ~55%.</li>
<li><strong>Semantic cache with cosine threshold 0.92.</strong> Queries across 500 tenants have significant overlap — the same document management SOP gets asked across multiple companies in the same vertical. A tenant-scoped semantic cache captured 38% of requests.</li>
<li><strong>Token budget per tenant.</strong> Each tenant config stores a monthly token budget. The API gateway tracks usage in Redis and returns <code>429</code> when exceeded, preventing any single tenant from causing runaway spend.</li>
</ul>`,
      },
      {
        heading: 'Optimization Strategy',
        body: `<p>Prompt templates were audited for redundancy. System prompts averaged 480 tokens — reduced to 180 by removing boilerplate and moving static context into the retrieval pipeline. This alone cut token usage per request by 22%.</p>
<p>Response streaming was enabled for the UI to reduce perceived latency. Actual latency remained similar; user abandonment on the AI features dropped by 31% after streaming was deployed.</p>
<p>Monthly cost at 500 tenants: $14K/month — versus a projected $80K/month with the original architecture.</p>`,
      },
    ],
    benchmarks: [
      { metric: 'Concurrent Tenants', value: '500+', notes: 'In production, scaling continues' },
      { metric: 'LLM Cost Reduction', value: '40%', notes: 'vs. pre-optimization baseline' },
      { metric: 'Median API Latency', value: '<200ms', notes: 'p50 across all tenants' },
      { metric: 'Cache Hit Rate', value: '38%', notes: 'Semantic cache, tenant-scoped' },
      { metric: 'Model Downrouting', value: '55%', notes: 'Requests served by cheaper model tier' },
      { metric: 'Uptime SLA', value: '99.8%', notes: 'Measured over 90-day period' },
    ],
    businessImpact: [
      'LLM infrastructure cost grew from $8K at 50 tenants to $14K at 500 tenants — 10× user growth, 1.75× cost growth.',
      'Tenant onboarding time reduced from 4 hours to under 20 minutes via automated provisioning.',
      'The AI features tier became the company\'s highest-margin product line.',
      'Zero cross-tenant data incidents since launch — namespace isolation held.',
    ],
  },

  // ── AI Observability ────────────────────────────────────────────────────────
  {
    slug: 'ai-observability-mttr',
    title: 'AI System Observability — 50% MTTR Reduction',
    tagline: 'Instrumented a production AI system end-to-end, halving incident response time.',
    industry: 'Technology',
    tags: ['Observability', 'AI Operations', 'OpenTelemetry', 'Monitoring'],
    summary:
      'A technology company running AI-powered customer features had no visibility into LLM behavior. Production incidents were discovered by customers, not engineers. I built a full observability stack — tracing, quality evaluation, alerting, automated remediation — that cut MTTR by 50%.',
    heroMetrics: [
      { value: '50%', label: 'MTTR Reduction' },
      { value: '87%', label: 'Proactive Detection Rate' },
      { value: '99.7%', label: 'System Availability' },
      { value: '−73%', label: 'Customer-Reported Incidents' },
    ],
    sections: [
      {
        heading: 'Context',
        body: `<p>The company had three AI-powered customer-facing features: a response generator, an intent classifier, and a document summariser. Engineers deployed changes with no rollback plan because there was no way to measure quality degradation. The first sign of a problem was a customer complaint or a spike in support tickets.</p>
<p>Mean time to detection (MTTD) was 4.2 hours. MTTR (including root cause analysis) was another 4 hours on top of that. Engineering was flying blind.</p>`,
      },
      {
        heading: 'Architecture Overview',
        body: `<p>The observability stack wraps every LLM call with an OpenTelemetry span. Each span captures: prompt hash, model, token counts, latency, and a quality score computed by an evaluator model. Spans are exported to a self-hosted Grafana Tempo instance. Metrics roll up to Prometheus; dashboards live in Grafana. PagerDuty handles on-call alerts.</p>
<p>A lightweight evaluator model (GPT-4o-mini with a scoring prompt) runs asynchronously on a 10% sample of production traffic, scoring output on: relevance, coherence, and safety. Quality score drops below threshold trigger a circuit breaker that re-routes to a fallback model.</p>`,
        diagram: `<svg viewBox="0 0 560 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Observability architecture">
  <rect x="0" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="48" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">LLM Call</text>
  <text x="48" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">+ OTel Span</text>
  <line x1="96" y1="50" x2="118" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr3)"/>
  <rect x="118" y="20" width="96" height="60" rx="6" fill="#031527" stroke="#031527" stroke-width="1.5"/>
  <text x="166" y="47" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">Prometheus</text>
  <text x="166" y="60" text-anchor="middle" font-size="9.5" fill="#F8FAFC" font-family="Roboto,sans-serif">+ Tempo</text>
  <line x1="214" y1="50" x2="236" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr3)"/>
  <rect x="236" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="284" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Grafana</text>
  <text x="284" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Dashboards</text>
  <line x1="332" y1="50" x2="354" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr3)"/>
  <rect x="354" y="20" width="96" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="402" y="47" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">Alerting</text>
  <text x="402" y="60" text-anchor="middle" font-size="9.5" fill="#4A5568" font-family="Roboto,sans-serif">+ PagerDuty</text>
  <line x1="450" y1="50" x2="472" y2="50" stroke="#DA0018" stroke-width="1.5" marker-end="url(#arr3)"/>
  <rect x="472" y="20" width="88" height="60" rx="6" fill="#DA0018" stroke="#DA0018" stroke-width="1.5"/>
  <text x="516" y="47" text-anchor="middle" font-size="9.5" fill="#FFFFFF" font-family="Roboto,sans-serif">Circuit</text>
  <text x="516" y="60" text-anchor="middle" font-size="9.5" fill="#FFFFFF" font-family="Roboto,sans-serif">Breaker</text>
  <defs>
    <marker id="arr3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="#DA0018"/>
    </marker>
  </defs>
</svg>`,
      },
      {
        heading: 'Key Technical Decisions',
        body: `<ul>
<li><strong>Asynchronous quality evaluation.</strong> Synchronous evaluation would add 300–500ms to every response. Running the evaluator on a 10% sample asynchronously gives quality signal without impacting user-facing latency.</li>
<li><strong>Prompt hash as trace key.</strong> Logging the hash of the system prompt (not the full text) allows correlation of quality degradation to specific prompt versions without storing PII or large text blobs.</li>
<li><strong>Alert thresholds derived from baseline.</strong> Rather than setting arbitrary thresholds, I ran the system in silent-alert mode for 14 days to establish baseline p95 latency and quality score distributions. Thresholds were set at 2 standard deviations from the mean.</li>
<li><strong>Circuit breaker with exponential backoff.</strong> When primary model quality drops below threshold, traffic routes to a fallback model. The circuit breaker probes the primary model every 30 seconds with exponential backoff to avoid re-routing thrash.</li>
</ul>`,
      },
      {
        heading: 'Optimization Strategy',
        body: `<p>Root cause analysis was the slowest part of incident response. Engineers spent 60–70% of MTTR correlating logs across three different systems. Consolidating spans into Grafana Tempo with structured labels cut correlation time from 90 minutes to under 15 minutes.</p>
<p>Runbooks were codified as automated remediations for the three most common incident types: model API timeout, quality score degradation, and cost spike. These automated remediations handle 71% of incidents without human intervention.</p>`,
      },
    ],
    benchmarks: [
      { metric: 'MTTR', value: '−50%', notes: '4.2h → 2.1h average' },
      { metric: 'Proactive Detection Rate', value: '87%', notes: 'Issues caught before customer impact' },
      { metric: 'System Availability', value: '99.7%', notes: '90-day measurement period' },
      { metric: 'Automated Remediation Rate', value: '71%', notes: 'Incidents resolved without human' },
      { metric: 'Customer-Reported Incidents', value: '−73%', notes: 'Quarter-over-quarter' },
    ],
    businessImpact: [
      'Engineering team gained confidence to deploy AI changes on Fridays — previously a hard ban.',
      'On-call burden reduced; incidents requiring human response dropped by 71%.',
      'Customer trust metrics improved after visible reduction in AI errors.',
      'Observability data feeds quarterly model selection reviews — cost/quality tradeoffs are now data-driven.',
    ],
  },
]

export function getAllCaseStudies(): CaseStudy[] {
  return CASE_STUDIES
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug)
}

export function getCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((cs) => cs.slug)
}
