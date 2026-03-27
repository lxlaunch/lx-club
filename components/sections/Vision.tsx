'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Vision() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
    <section id="vision" className="relative py-32 bg-black border-t border-gold/10 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -mr-40" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Section label */}
          <motion.div variants={itemVariants}>
            <span className="text-gold text-sm font-sans font-600 tracking-widest uppercase">
              The Vision
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-7xl font-serif font-bold text-cream max-w-4xl leading-tight"
          >
            A Private Haven Beyond the Ordinary
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-xl text-cream/80 max-w-3xl font-light leading-relaxed"
          >
            LX Club emerges from a transformed sacred space—a former church reimagined as a bastion of contemporary luxury. Here, in the very heart of Lisbon, we create an oasis for the world's most discerning individuals. A place where continental elegance meets modern sophistication; where meaningful connections flourish over craft cocktails and curated conversations.
          </motion.p>

          {/* Key pillars */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {[
              {
                number: '01',
                title: 'Curated Community',
                description: 'A selective membership of visionary professionals, entrepreneurs, and tastemakers from around the globe.',
              },
              {
                number: '02',
                title: 'Timeless Spaces',
                description: 'Architecturally significant rooms with soaring ceilings, intimate lounges, and carefully appointed conference facilities.',
              },
              {
                number: '03',
                title: 'Bespoke Services',
                description: 'From concierge to conferences, wellness to work—every service crafted around the member experience.',
              },
            ].map((pillar) => (
              <motion.div
                key={pillar.number}
                variants={itemVariants}
                className="border border-gold/20 p-8 hover:border-gold/50 transition-all duration-300 group"
              >
                <span className="text-4xl font-serif font-bold text-gold/40 group-hover:text-gold/100 transition-colors">
                  {pillar.number}
                </span>
                <h3 className="text-2xl font-serif font-bold text-cream mt-6 mb-4">
                  {pillar.title}
                </h3>
                <p className="text-cream/70 font-light leading-relaxed">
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
