import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell us about your organization and goals. Neurithm replies within 24 hours with a tailored perspective on how AI can move your business forward.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact',
    description:
      'Tell us about your organization and goals. Neurithm replies within 24 hours with a tailored perspective on how AI can move your business forward.',
    type: 'website',
    siteName: 'Neurithm',
    url: '/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
