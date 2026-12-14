import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI ROI Calculator',
  description:
    'Estimate the return on AI automation for your business. Enter your team size and costs to project annual savings, payback period, and ROI.',
  alternates: { canonical: '/calculator' },
  openGraph: {
    title: 'AI ROI Calculator | Neurithm',
    description:
      'Estimate the return on AI automation for your business. Enter your team size and costs to project annual savings, payback period, and ROI.',
    type: 'website',
    siteName: 'Neurithm',
    url: '/calculator',
  },
}

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return children
}
