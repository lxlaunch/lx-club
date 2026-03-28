'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Experiences() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  const experiences = [
    {
      title: 'The Bar & Lounge',
      description: 'Craft cocktails, rare spirits, and an expertly curated wine selection. Settle into deep sofas, catch up with a friend, or simply enjoy a moment of quiet with a perfectly mixed drink.',
      icon: (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M8 4h16l-4 12H12L8 4z" />
          <line x1="16" y1="16" x2="16" y2="26" />
          <line x1="10" y1="26" x2="22" y2="26" />
          <circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      title: 'Networking & Events',
      description: 'Curated member gatherings, thought leadership forums, and social evenings throughout the year. Meet like-minded individuals in an environment designed for genuine connection.',
      icon: (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="16" cy="10" r="4" />
          <circle cx="8" cy="14" r="3" />
          <circle cx="24" cy="14" r="3" />
          <path d="M10 26c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        </svg>
      ),
    },
    {
      title: 'Bookable Workspaces',
      description: 'Private conference rooms and phone booths for meetings and calls. High-speed connectivity, professional setting, and instant booking through the LX Club app.',
      icon: (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="4" y="8" width="24" height="16" rx="2" />
          <line x1="4" y1="14" x2="28" y2="14" />
          <circle cx="16" cy="21" r="1.5" />
        </svg>
      ),
    },
    {
      title: 'Art & Culture Programme',
      description: 'Curated gallery visits, private viewings, artist talks, and cultural excursions. Immerse yourself in Lisbon\'s vibrant creative scene through privileged access.',
      icon: (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="6" y="4" width="20" height="24" rx="1" />
          <rect x="10" y="8" width="12" height="9" rx="0.5" />
          <line x1="10" y1="21" x2="22" y2="21" />
          <line x1="10" y1="24" x2="18" y2="24" />
        </svg>
      ),
    },
    {
      title: 'Wine & Spirits Club',
      description: 'Portuguese wine education, tasting evenings, and access to a curated cellar. Explore the depth of Iberian winemaking with fellow enthusiasts.',
      icon: (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M10 4h12v8c0 4.4-2.7 8-6 8s-6-3.6-6-8V4z" />
          <line x1="16" y1="20" x2="16" y2="26" />
          <line x1="11" y1="26" x2="21" y2="26" />
          <path d="M10 8h12" />
        </svg>
      ),
    },
    {
      title: '24/7 Member Access',
      description: 'Your sanctuary awaits whenever you need it. Early morning focus sessions, late-night inspiration, or a midday escape — the club is always open for members.',
      icon: (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="16" cy="16" r="11" />
          <polyline points="16 8 16 16 22 19" />
        </svg>
      ),
    },
  ]

  return (
    <section id="experiences" className="relative py-24 md:py-32 lg:py-40 bg-charcoal-900 overflow-hidden">
      <div className="divider max-w-7xl mx-auto mb-24 md:mb-32" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16 md:mb-20">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[11px] font-sans font-medium tracking-[0.3em] text-brass uppercase"
              >
                Experiences
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-ivory mt-6 leading-[1.15]"
              >
                Your Retreat,
                <br />
                <span className="italic text-brass/80">Your Way</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-ivory/50 font-sans font-light leading-relaxed lg:pt-16"
            >
              Whether you&apos;re here for a quiet afternoon with a book, a spirited
              evening at the bar, or a productive morning in a private meeting room —
              every corner of LX Club is designed around how you want to spend your time.
            </motion.p>
          </div>

          {/* Experiences grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-brass/10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + idx * 0.08 }}
                className="bg-charcoal-900 p-8 md:p-10 group hover:bg-charcoal-800 transition-colors duration-500"
              >
                <div className="text-brass/50 group-hover:text-brass transition-colors duration-500 mb-6">
                  {exp.icon}
                </div>
                <h3 className="text-lg font-serif text-ivory mb-3">
                  {exp.title}
                </h3>
                <p className="text-ivory/40 font-sans font-light text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
