import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-roboto',
})

const BASE_URL = 'https://www.datavior.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Datavior — Production-Grade AI Systems Architect',
    template: '%s | Datavior',
  },
  description:
    'Sheikh Manan designs scalable AI infrastructure — RAG systems, multi-tenant SaaS, and LLM optimisation — built for performance, accuracy, and reliability in production.',
  keywords: [
    'AI systems architect',
    'RAG system',
    'production AI',
    'multi-tenant AI',
    'LLM optimisation',
    'enterprise AI',
    'vector search',
  ],
  authors: [{ name: 'Sheikh Manan', url: BASE_URL }],
  creator: 'Sheikh Manan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Datavior',
    title: 'Datavior — Production-Grade AI Systems Architect',
    description:
      'Sheikh Manan designs scalable AI infrastructure — RAG systems, multi-tenant SaaS, and LLM optimisation — built for performance, accuracy, and reliability in production.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Datavior — Production-Grade AI Systems Architect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Datavior — Production-Grade AI Systems Architect',
    description:
      'Sheikh Manan designs scalable AI infrastructure — RAG, multi-tenant SaaS, LLM optimisation — for real production systems.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sheikh Manan',
  url: BASE_URL,
  jobTitle: 'AI Systems Architect',
  description:
    'Production-Grade AI Systems Architect specialising in RAG systems, multi-tenant SaaS AI infrastructure, and LLM optimisation.',
  sameAs: ['https://www.linkedin.com/in/sheikhmanan'],
  knowsAbout: [
    'Retrieval-Augmented Generation',
    'Large Language Models',
    'Multi-tenant SaaS',
    'Vector Databases',
    'LLM Observability',
    'AI System Architecture',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={roboto.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
