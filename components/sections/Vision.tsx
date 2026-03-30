'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Vision() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const pillars = [
    {
      number: '01',
      title: 'Curated Community',
      description: 'A selective membership of visionary professionals, entrepreneurs, and global citizens who call Lisbon home.',
    },
    {
      number: '02',
      title: 'The Architecture',
      description: 'Soaring vaulted ceilings and original stonework, thoughtfully restored and reimagined for contemporary life.',
    },
    {
      number: '03',
      title: 'Bespoke Services',
      description: 'From concierge to accounting, wellness to workspace — every service designed around the expatriate experience.',
    },
  ]

  return (
    <section id="vision" className="relative overflow-hidden parchment-section">

      {/* Upper half — editorial manifesto */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 md:pt-32 lg:pt-40 pb-20 md:pb-24">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="label-sm text-copper"
          >
            The Vision
          </motion.span>

          {/* Big pull quote */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="display-lg font-serif italic text-parchment-text mt-6 max-w-4xl leading-[1.1]"
          >
            &ldquo;Your living room<br />
            in the heart of Lisbon.&rdquo;
          </motion.h2>

          {/* Two-column body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-20 mt-12 lg:mt-16"
          >
            <p className="text-parchment-muted font-sans font-light text-base lg:text-lg leading-relaxed">
              LX Club emerges from a transformed sacred space — a historic building
              in central Lisbon, reimagined as a sanctuary for the globally-minded.
              Here, in the city&rsquo;s cultural heart, we create an oasis where
              continental elegance meets modern sophistication.
            </p>
            <p className="text-parchment-muted font-sans font-light text-base lg:text-lg leading-relaxed">
              A place for quiet reflection, spirited conversation, and the kind
              of connections that define a life well-lived. For when you need
              to step away, find inspiration, or simply be among like-minded
              individuals.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Thin copper divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-px bg-copper/20" />
      </div>

      {/* Pillars — editorial list, not cards */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 md:pb-32 lg:pb-40">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.number}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 + idx * 0.12 }}
            className="grid grid-cols-12 gap-4 lg:gap-8 items-baseline py-8 lg:py-10 border-b border-parchment-text/10 group"
          >
            {/* Number */}
            <div className="col-span-2 lg:col-span-1">
              <span className="font-serif text-sm text-copper/50">{pillar.number}</span>
            </div>
            {/* Title */}
            <div className="col-span-10 lg:col-span-4">
              <span className="font-serif text-xl lg:text-2xl text-parchment-text group-hover:text-copper transition-colors duration-400">
                {pillar.title}
              </span>
            </div>
            {/* Description */}
            <div className="col-span-12 lg:col-span-7 lg:pl-4">
              <p className="text-parchment-muted font-sans font-light text-sm lg:text-base leading-relaxed">
                {pillar.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  )
}
