import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Transformation Insights & Whitepapers',
  description:
    'Practical guides on AI strategy, AI agents, readiness, and ROI, plus downloadable whitepapers from the Neurithm team.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'AI Transformation Insights & Whitepapers | Neurithm',
    description:
      'Practical guides on AI strategy, AI agents, readiness, and ROI, plus downloadable whitepapers from the Neurithm team.',
    type: 'website',
    siteName: 'Neurithm',
    url: '/blog',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
