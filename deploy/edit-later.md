# Edit Later — Quick Reference

Everything you might want to change after launch, with the exact file location.

---

## Personal links & contact

| What | File | Key |
|------|------|-----|
| Calendly URL | `frontend/src/components/layout/Navbar.tsx` | `CALENDLY_URL` constant (line 7) |
| Calendly URL | `frontend/src/components/sections/Hero.tsx` | `CALENDLY_URL` constant (line 3) |
| Calendly URL | `frontend/src/components/sections/FinalCTA.tsx` | `CALENDLY_URL` constant (line 1) |
| Calendly URL | `frontend/src/app/contact/page.tsx` | `CALENDLY_URL` constant (line 5) |
| Calendly URL | `frontend/src/app/contact/ContactForm.tsx` | hardcoded in success state (~line 65) |
| LinkedIn URL | `frontend/src/components/layout/Footer.tsx` | Footer social link |
| LinkedIn URL | `frontend/src/app/writing/[slug]/page.tsx` | sidebar + post footer |
| Contact email | `frontend/src/app/contact/ContactForm.tsx` | fallback email text |
| Contact email | `frontend/src/components/sections/FinalCTA.tsx` | "Send an Email" button |
| Email (PHP) | `backend/api/config.php` | `MAIL_TO` constant |

---

## Copy + content

### Homepage headline / subheadline
File: `frontend/src/components/sections/Hero.tsx`
Look for the `<h1>` and `<p>` inside the left column.

### Metrics bar numbers
File: `frontend/src/components/sections/MetricsBar.tsx`
Edit the `METRICS` array at the top.

### Capabilities descriptions
File: `frontend/src/components/sections/Capabilities.tsx`
Edit the `CAPABILITIES` array. Each item has `title`, `description`, `bullets[]`, and `proof`.

### Process steps
File: `frontend/src/components/sections/Process.tsx`
Edit the `STEPS` array.

### Final CTA headline
File: `frontend/src/components/sections/FinalCTA.tsx`
Edit the `<h2>` content.

---

## Case studies

All case study content lives in one file:
`frontend/src/lib/case-studies.ts`

The `CASE_STUDIES` array contains all three. Each has:
- `title`, `tagline`, `industry`, `tags[]`
- `heroMetrics[]` — the 4 numbers at the top of the detail page
- `sections[]` — content blocks (heading, body HTML, optional SVG diagram)
- `benchmarks[]` — the performance table
- `businessImpact[]` — the impact bullet list

To **add a case study**:
1. Add a new object to `CASE_STUDIES` in `case-studies.ts`
2. Add its slug to `frontend/public/sitemap.xml`
3. Rebuild and re-deploy

---

## Writing / blog articles

File: `frontend/src/lib/writing.ts`

The `WRITING_POSTS` array contains all articles. Each has:
- `slug`, `title`, `date`, `excerpt`, `readTime`, `tags[]`
- `content` — HTML string (replace with MDX when you move to a CMS)

To **add an article**:
1. Add a new object to `WRITING_POSTS`
2. Add its URL to `frontend/public/sitemap.xml`
3. Rebuild and re-deploy

### Moving to MDX / a CMS later
The interface in `writing.ts` stays the same. Replace the `content` field
with a dynamic import or a `next-mdx-remote` call. The page components
(`writing/[slug]/page.tsx`) render `post.content` via `dangerouslySetInnerHTML`
which you'd swap for an MDX component renderer.

---

## SEO

### Page-level metadata
Each page file exports `metadata` (Next.js App Router convention).
- Home: `frontend/src/app/page.tsx`
- Case Studies list: `frontend/src/app/case-studies/page.tsx`
- Case Study detail: `frontend/src/app/case-studies/[slug]/page.tsx` (auto-generated from data)
- Writing list: `frontend/src/app/writing/page.tsx`
- Writing detail: auto-generated from data
- Contact: `frontend/src/app/contact/page.tsx`

### Person JSON-LD schema
File: `frontend/src/app/layout.tsx`
The `personJsonLd` object near the top. Update `knowsAbout` as your focus areas evolve.

### Sitemap
File: `frontend/public/sitemap.xml`
Update when you add new pages or articles.

---

## Design tokens

All custom colours, font, spacing, and shadows are defined in one file:
`frontend/tailwind.config.ts`

Primary red: `primary.DEFAULT` (#DA0018)
Primary text: `ink.DEFAULT` (#031527)
Muted text: `ink.muted` (#4A5568)
Light section BG: `soft` (#F8FAFC)
Borders: `line` (#E2E8F0)

---

## Backend / PHP

| What | File |
|------|------|
| Destination email | `backend/api/config.php` → `MAIL_TO` |
| SMTP credentials | `backend/api/config.php` → `SMTP_*` constants |
| Rate limit (per hour) | `backend/api/config.php` → `RATE_LIMIT_MAX` |
| Submission log path | `backend/api/config.php` → `LOG_FILE` |
| Turnstile CAPTCHA | `backend/api/config.php` → `TURNSTILE_ENABLED`, `TURNSTILE_SECRET` |

---

## Adding Google Analytics / Plausible

Add the script tag to `frontend/src/app/layout.tsx` inside the `<head>`.
For Plausible: `<script defer data-domain="datavior.com" src="https://plausible.io/js/script.js"></script>`
Update the `Content-Security-Policy` in `deploy/public_html.htaccess` to allow the script domain.
