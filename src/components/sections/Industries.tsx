'use client'

import { Heart, BarChart3, Building, ShoppingBag, Scale, Cog, Briefcase, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const industries: { name: string; icon: LucideIcon; description: string }[] = [
  { name: 'Healthcare', icon: Heart, description: 'Patient scheduling, clinical documentation, revenue cycle' },
  { name: 'Financial Services', icon: BarChart3, description: 'KYC automation, fraud detection, portfolio analysis' },
  { name: 'Real Estate', icon: Building, description: 'Lead qualification, property valuation, CRM automation' },
  { name: 'E-Commerce', icon: ShoppingBag, description: 'Dynamic pricing, personalization, customer service' },
  { name: 'Legal', icon: Scale, description: 'Contract review, legal research, client intake' },
  { name: 'Manufacturing', icon: Cog, description: 'Predictive maintenance, quality control, supply chain' },
  { name: 'Professional Services', icon: Briefcase, description: 'Proposal generation, project management, billing' },
  { name: 'Technology', icon: Cpu, description: 'DevOps automation, code review, documentation' },
]

export default function Industries() {
  return (
    <section id="industries" className="section-spacing relative section-elevated noise-overlay">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-5xl mx-auto text-center mb-20 lg:mb-28">
          <p className="section-label mb-6">Industry Expertise</p>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-[7rem] 2xl:text-[8rem] heading-display uppercase">
            Fast. Efficient. Sector-Smart.
          </h2>
          <p className="mt-8 text-2xl sm:text-3xl text-muted leading-relaxed max-w-3xl mx-auto">
            We understand your industry's unique challenges. AI solutions
            tailored to deliver maximum impact.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="glass-card rounded-2xl p-8 text-center group cursor-pointer transition-all duration-300 hover:border-accent/20"
            >
              <div className="w-14 h-14 rounded-xl mx-auto mb-6 flex items-center justify-center bg-gradient-to-br from-[#7c5cfc]/20 to-[#121127]/80 border border-accent/20 shadow-[0_0_20px_rgba(124,92,252,0.15)]">
                <industry.icon className="w-6 h-6 text-accent-light" />
              </div>
              <h3 className="font-bold text-xl mb-3 heading-section">{industry.name}</h3>
              <p className="text-base text-muted leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
