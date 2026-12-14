import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Transformation Case Studies',
  description:
    'How organizations across industries use AI agents and automation with Neurithm, and the results they measured.',
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'AI Transformation Case Studies | Neurithm',
    description:
      'How organizations across industries use AI agents and automation with Neurithm, and the results they measured.',
    type: 'website',
    siteName: 'Neurithm',
    url: '/case-studies',
  },
}

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children
}
