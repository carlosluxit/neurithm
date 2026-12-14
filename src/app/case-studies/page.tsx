'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import {
  ArrowRight,
  Filter,
} from 'lucide-react'
import Link from 'next/link'

const Orb = dynamic(() => import('@/components/reactbits/Orb'), { ssr: false })

const industries = ['All', 'Healthcare', 'Financial Services', 'E-Commerce', 'Legal'] as const
type Industry = (typeof industries)[number]

interface CaseStudy {
  id: string
  industry: Exclude<Industry, 'All'>
  headline: string
  company: string
  challenge: string
  solution: string
  results: { label: string; value: string }[]
  capabilities: string[]
}

const caseStudies: CaseStudy[] = [
  {
    id: 'healthcare-patient-flow',
    industry: 'Healthcare',
    headline: 'Patient Flow Optimization',
    company: 'Regional Healthcare Network',
    challenge: 'AI triage and predictive scheduling reduced wait times and no-shows across all clinic locations.',
    solution: '',
    results: [{ label: 'Wait time reduction', value: '62%' }],
    capabilities: ['AI Triage Agent', 'Predictive Scheduling', 'Capacity Dashboard'],
  },
  {
    id: 'finance-compliance-automation',
    industry: 'Financial Services',
    headline: 'Compliance Automation',
    company: 'Mid-Market Investment Advisory',
    challenge: 'AI document analysis replaced manual compliance reviews, cutting processing time and eliminating errors.',
    solution: '',
    results: [{ label: 'Faster reviews', value: '89%' }],
    capabilities: ['Document Analysis AI', 'Regulatory Monitoring', 'Audit-Ready Reporting'],
  },
  {
    id: 'ecommerce-customer-experience',
    industry: 'E-Commerce',
    headline: 'Customer Experience',
    company: 'DTC Lifestyle Brand',
    challenge: 'Multi-channel AI agent with personalized recommendations transformed response times and conversion.',
    solution: '',
    results: [{ label: 'Cart abandonment', value: '-34%' }],
    capabilities: ['Multi-Channel AI Agent', 'Product Recommendations', 'Cart Recovery'],
  },
  {
    id: 'legal-document-intelligence',
    industry: 'Legal',
    headline: 'Document Intelligence',
    company: 'National Commercial Law Firm',
    challenge: 'AI contract analysis freed associates from manual review, redirecting hours to billable strategic work.',
    solution: '',
    results: [{ label: 'Faster review', value: '75%' }],
    capabilities: ['Contract Analysis AI', 'Precedent Search', 'Risk Flagging'],
  },
]

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState<Industry>('All')

  const filteredStudies =
    activeFilter === 'All'
      ? caseStudies
      : caseStudies.filter((s) => s.industry === activeFilter)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[70vh] flex items-center">
        <div className="absolute inset-0 z-0 opacity-80">
          <Orb
            hue={0}
            hoverIntensity={15}
            rotateOnHover
            forceHoverState={false}
            backgroundColor="#06061a"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-32 pb-20">
          <p className="section-label mb-6">Proven Outcomes</p>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl xl:text-[7rem] 2xl:text-[8rem] heading-display uppercase mb-8">
            Real Results. Real Transformation.
          </h1>
          <p className="text-2xl sm:text-3xl text-muted leading-relaxed max-w-3xl mx-auto">
            See how organizations have leveraged AI to eliminate
            inefficiencies, unlock revenue, and transform operations.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section aria-label="Filter by industry" className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <Filter className="w-5 h-5 text-muted" />
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setActiveFilter(industry)}
              className={`px-6 py-3 rounded-full text-base font-bold transition-all duration-300 cursor-pointer ${
                activeFilter === industry
                  ? 'btn-primary'
                  : 'glass-card text-muted hover:text-foreground'
              }`}
            >
              {industry}
            </button>
          ))}
        </div>
      </section>

      {/* Case Study Cards */}
      <section aria-label="Case studies" className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className="glass-card rounded-2xl p-8 group transition-all duration-300 hover:border-accent/20"
            >
              <div className="mb-6">
                <span className="section-label text-accent-light">
                  {study.industry}
                </span>
              </div>

              <h3 className="text-2xl font-bold heading-section text-white mb-2">
                {study.headline}
              </h3>

              <p className="text-base text-muted leading-relaxed mb-6">
                {study.challenge}
              </p>

              <div className="flex flex-wrap gap-2">
                {study.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-medium text-accent-light"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="orb-gradient orb-purple w-[700px] h-[700px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25 animate-pulse-glow" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="section-label mb-6">Your Turn</p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold heading-display uppercase mb-8">
            Ready To Be Next?
          </h2>
          <p className="text-2xl text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
            Every transformation starts with a conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/assessment"
              className="btn-primary text-lg py-4 px-8 inline-flex items-center justify-center gap-3 group"
            >
              Get Your Free Assessment
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary text-lg py-4 px-8 inline-flex items-center justify-center gap-3"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
