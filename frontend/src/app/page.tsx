import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import MetricsBar from '@/components/sections/MetricsBar'
import Capabilities from '@/components/sections/Capabilities'
import CaseStudiesPreview from '@/components/sections/CaseStudiesPreview'
import Process from '@/components/sections/Process'
import GlobalCollaboration from '@/components/sections/GlobalCollaboration'
import FinalCTA from '@/components/sections/FinalCTA'

export const metadata: Metadata = {
  title: 'Datavior — Production-Grade AI Systems Architect',
  alternates: {
    canonical: 'https://www.datavior.com',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <MetricsBar />
      <Capabilities />
      <CaseStudiesPreview />
      <Process />
      <GlobalCollaboration />
      <FinalCTA />
    </>
  )
}
