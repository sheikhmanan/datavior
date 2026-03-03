import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
}

export default function NotFound() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center">
      <div className="container-site">
        <div className="max-w-lg">
          <div className="text-7xl font-bold text-ink/10 mb-6" aria-hidden="true">404</div>
          <h1 className="text-3xl font-bold text-ink mb-4">Page not found</h1>
          <p className="text-ink-muted text-body-lg mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/" className="btn-primary">Back to Home</Link>
            <Link href="/case-studies/" className="btn-secondary">View Case Studies</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
