import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free AI Readiness Assessment',
  description:
    'Score your organization’s AI readiness in minutes. Get a personalized result across data, process, team, technology, and strategy, with next steps.',
  alternates: { canonical: '/assessment' },
  openGraph: {
    title: 'Free AI Readiness Assessment | Neurithm',
    description:
      'Score your organization’s AI readiness in minutes. Get a personalized result across data, process, team, technology, and strategy, with next steps.',
    type: 'website',
    siteName: 'Neurithm',
    url: '/assessment',
  },
}

export default function AssessmentLayout({ children }: { children: React.ReactNode }) {
  return children
}
