'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function TheSpace() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="space" className="relative py-32 bg-gradient-to-b from-black via-black to-black/90 border-t border-gold/10 overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/3 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Section label and heading */}
          <motion.div variants={itemVariants}>
            <span className="text-gold text-sm font-sans font-600 tracking-widest uppercase">
              Architectural Majesty
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream mt-4 max-w-4xl leading-tight">
              Hallowed Ground, Reimagined
            </h2>
            <p className="text-xl text-cream/70 mt-6 max-w-2xl font-light">
              A historic church transformed into a sanctuary for the modern mind. Soaring arches. Original marble. Ornate details. All preserved, reimagined, and elevated.
            </p>
          </motion.div>

          {/* Two column layout: visual + text */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-12 items-center mt-12">
            {/* Left: Architectural rendering */}
            <div className="relative h-96 md:h-full flex items-center justify-center">
              <SVGChurch />
            </div>

            {/* Right: Features */}
            <motion.div
              variants={containerVariants}
              className="space-y-8"
            >
              {[
                {
                  title: 'The Grand Atrium',
                  description: 'Soaring vaulted ceilings with original architectural detailing, perfectly suited for curated social gatherings and networking events.',
                },
                {
                  title: 'Intimate Lounges',
                  description: 'Discretely sectioned chambers offering privacy without isolation—ideal for business discussions or personal retreats with cocktails.',
                },
                {
                  title: 'Dedicated Workspaces',
                  description: 'Conference rooms, phone booths, and dedicated work areas with high-speed connectivity and bookable through the LX Club app.',
                },
                {
                  title: 'Member Wellness',
                  description: 'Curated spaces for relaxation, meditation, and wellness. Partner treatments and services available to all members.',
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="border-l-2 border-gold/30 pl-6 hover:border-gold transition-colors duration-300"
                >
                  <h4 className="text-xl font-serif font-bold text-cream mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-cream/70 font-light">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function SVGChurch() {
  return (
    <svg viewBox="0 0 400 500" className="w-full max-w-sm h-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="archGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#d4af37', stopOpacity: 0.4 }} />
          <stop offset="100%" style={{ stopColor: '#d4af37', stopOpacity: 0.1 }} />
        </linearGradient>
        <linearGradient id="wallGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#faf8f3', stopOpacity: 0.6 }} />
          <stop offset="100%" style={{ stopColor: '#faf8f3', stopOpacity: 0.3 }} />
        </linearGradient>
      </defs>

      {/* Main structure */}
      <g>
        {/* Base walls */}
        <rect x="50" y="200" width="300" height="250" fill="url(#wallGradient)" stroke="#d4af37" strokeWidth="2" />

        {/* Central arch */}
        <path
          d="M 100 200 Q 100 80 200 60 Q 300 80 300 200"
          fill="url(#archGradient)"
          stroke="#d4af37"
          strokeWidth="2.5"
        />

        {/* Side arches */}
        <path
          d="M 70 200 Q 70 130 120 115"
          fill="none"
          stroke="#d4af37"
          strokeWidth="2"
          opacity="0.6"
        />
        <path
          d="M 330 200 Q 330 130 280 115"
          fill="none"
          stroke="#d4af37"
          strokeWidth="2"
          opacity="0.6"
        />

        {/* Windows */}
        <circle cx="150" cy="130" r="20" fill="none" stroke="#d4af37" strokeWidth="2" opacity="0.7" />
        <circle cx="250" cy="130" r="20" fill="none" stroke="#d4af37" strokeWidth="2" opacity="0.7" />

        {/* Central window detail */}
        <path
          d="M 200 90 L 200 110 M 180 100 L 220 100"
          stroke="#d4af37"
          strokeWidth="1.5"
          opacity="0.5"
        />

        {/* Door/Entrance */}
        <rect x="170" y="400" width="60" height="80" fill="none" stroke="#d4af37" strokeWidth="2.5" />
        <line x1="200" y1="400" x2="200" y2="480" stroke="#d4af37" strokeWidth="1.5" opacity="0.5" />

        {/* Decorative elements */}
        <circle cx="100" cy="250" r="12" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.4" />
        <circle cx="300" cy="250" r="12" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.4" />
        <circle cx="100" cy="330" r="12" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.4" />
        <circle cx="300" cy="330" r="12" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.4" />

        {/* Spire hint */}
        <path
          d="M 200 60 L 195 30 L 200 20 L 205 30 Z"
          fill="#d4af37"
          opacity="0.5"
        />
      </g>
    </svg>
  )
}
