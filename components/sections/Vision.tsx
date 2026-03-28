'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Vision() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="vision" className="relative py-24 md:py-32 lg:py-40 bg-charcoal-900 overflow-hidden">
      {/* Decorative line */}
      <div className="divider max-w-7xl mx-auto mb-24 md:mb-32" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Two-column editorial layout */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left column — heading */}
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[11px] font-sans font-medium tracking-[0.3em] text-brass uppercase"
              >
                The Vision
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-ivory mt-6 leading-[1.15]"
              >
                A Private Haven
                <br />
                <span className="italic text-brass/80">Beyond the Ordinary</span>
              </motion.h2>
            </div>

            {/* Right column — description */}
            <div className="lg:col-span-7 lg:pt-16">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-lg md:text-xl text-ivory/60 font-sans font-light leading-relaxed"
              >
                LX Club emerges from a transformed sacred space — a historic church in central
                Lisbon, reimagined as a sanctuary for the globally-minded. Here, in the city&apos;s
                cultural heart, we create an oasis where continental elegance meets modern
                sophistication. A place for quiet reflection, spirited conversation, and the kind
                of connections that define a life well-lived.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-ivory/60 font-sans font-light leading-relaxed mt-6"
              >
                Think of it as your living room in the heart of the city — for when you need
                to step away, find inspiration, or simply be among like-minded individuals.
              </motion.p>
            </div>
          </div>

          {/* Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid md:grid-cols-3 gap-px mt-24 md:mt-32 bg-brass/10"
          >
            {[
              {
                number: '01',
                title: 'Curated Community',
                description: 'A selective membership of visionary professionals, entrepreneurs, and global citizens who call Lisbon home.',
              },
              {
                number: '02',
                title: 'Sacred Architecture',
                description: 'Soaring vaulted ceilings and original stonework, thoughtfully restored and reimagined for contemporary life.',
              },
              {
                number: '03',
                title: 'Bespoke Services',
                description: 'From concierge to accounting, wellness to workspace — every service designed around the expatriate experience.',
              },
            ].map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + idx * 0.1 }}
                className="bg-charcoal-800 p-8 md:p-10 lg:p-12 group hover:bg-charcoal-700 transition-colors duration-500"
              >
                <span className="text-3xl font-serif text-brass/30 group-hover:text-brass/60 transition-colors duration-500">
                  {pillar.number}
                </span>
                <h3 className="text-xl font-serif text-ivory mt-4 mb-4">
                  {pillar.title}
                </h3>
                <p className="text-ivory/50 font-sans font-light text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
