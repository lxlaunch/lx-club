'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  const services = [
    {
      title: 'Certified Accounting',
      description: 'Certified accounting for LDA and Unipessoal companies. Bookkeeping, financial statements, payroll, invoicing, Finanças compliance, and registered address — all handled by our accounting team.',
      tag: 'Available Now',
      partner: null,
      note: null,
      cta: { label: 'Learn more', href: 'https://lx-accounting.com?from=lx-club' },
    },
    {
      title: 'Tax Advisory',
      description: 'Personalised tax strategy to optimise your position in Portugal. IFICI & NHR regime advisory, cross-border tax planning, IRS/IRC optimisation, and international treaty guidance.',
      tag: 'Available Now',
      partner: 'In partnership with Fresh Portugal',
      note: null,
      cta: null,
    },
    {
      title: 'Expat Concierge',
      description: 'Your dedicated point of contact for life in Portugal — 7 days a week, in person at the club or through our app. Translation support, managing local services, navigating bureaucracy, planning your life here with someone who knows the ropes. Free invites to our monthly member events included. We handle the friction so you can focus on what brought you to Lisbon.',
      tag: 'Members Only',
      partner: null,
      note: 'This will become a premium add-on for future members. Founding members receive it as a core benefit.',
      cta: null,
    },
    {
      title: 'Medical Concierge',
      description: 'Priority access to premium healthcare providers and wellness programmes. Personalised medical coordination, specialist referrals, and health management for you and your family.',
      tag: 'Partner Network',
      partner: 'In partnership with Serenity Portugal',
      note: null,
      cta: null,
    },
    {
      title: 'Residency Advisory',
      description: 'Comprehensive support for relocating to Portugal — visa and immigration guidance, NHR tax regime advisory, family relocation, international school placement, and cultural orientation.',
      tag: 'Concierge Service',
      partner: null,
      note: null,
      cta: null,
    },
    {
      title: 'Financial & Wealth Advisory',
      description: 'Access to trusted financial planners and investment advisors. Portfolio management, wealth structuring, and strategic financial planning for globally-mobile individuals.',
      tag: 'Partner Network',
      partner: 'In partnership with Green Ocean',
      note: null,
      cta: null,
    },
    {
      title: 'Real Estate Introductions',
      description: 'Vetted property partners for purchasing, renting, or investing in Portuguese real estate. From city apartments to coastal retreats, we connect you with the right opportunities.',
      tag: 'Concierge Service',
      partner: null,
      note: null,
      cta: null,
    },
  ]

  return (
    <section id="services" className="relative py-24 md:py-32 lg:py-40 overflow-hidden parchment-section">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16 md:mb-20">
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="label-sm text-copper"
              >
                Member Services
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="display-md font-serif text-parchment-text mt-5"
              >
                Beyond the Club,
                <br />
                <em className="italic text-copper">At Your Service.</em>
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-6 lg:col-start-7 lg:pt-10"
            >
              <p className="text-parchment-muted font-sans font-light text-base lg:text-lg leading-relaxed">
                For the globally-minded professional making Lisbon home, we&apos;ve curated
                partnerships with the finest service providers. From accounting to wellness,
                we handle the complexities so you can focus on what matters.
              </p>
            </motion.div>
          </div>

          {/* Services list — editorial style on parchment */}
          <div>
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + idx * 0.08 }}
                className="group border-t border-parchment-text/10 py-8 md:py-10 cursor-default"
              >
                <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                  {/* Title + tag */}
                  <div className="md:col-span-4">
                    <h3 className="text-xl font-serif text-parchment-text group-hover:text-copper transition-colors duration-400">
                      {service.title}
                    </h3>
                    <span className="inline-block mt-2 text-[10px] font-sans font-medium tracking-[0.2em] text-copper/60 uppercase border border-copper/20 px-3 py-1">
                      {service.tag}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-6">
                    <p className="text-parchment-muted font-sans font-light text-sm leading-relaxed">
                      {service.description}
                    </p>
                    {service.note && (
                      <p className="mt-3 text-[11px] font-sans text-copper/50 italic leading-relaxed border-l border-copper/20 pl-3">
                        {service.note}
                      </p>
                    )}
                  </div>

                  {/* Partner / CTA */}
                  <div className="md:col-span-2 md:text-right flex md:flex-col md:items-end gap-3">
                    {service.partner && (
                      <span className="text-[11px] font-sans text-parchment-muted/60 leading-snug block">
                        {service.partner}
                      </span>
                    )}
                    {service.cta && (
                      <a
                        href={service.cta.href}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 text-[11px] font-sans font-medium tracking-[0.15em] text-copper uppercase border border-copper/30 px-3 py-1.5 hover:bg-copper hover:text-charcoal-900 transition-all duration-300"
                      >
                        {service.cta.label} &rarr;
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="border-t border-parchment-text/10" />
          </div>

          {/* Enquiry note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
          >
            <p className="text-parchment-muted font-sans font-light text-sm">
              All services are available exclusively to LX Club members.
            </p>
            <a
              href="#membership"
              className="text-copper text-sm font-sans font-medium tracking-wider hover:text-copper-dark transition-colors shrink-0 underline-grow"
            >
              Register your interest &rarr;
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
