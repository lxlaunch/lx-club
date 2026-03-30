'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export default function Experiences() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const experiences = [
    {
      title: 'The Bar & Lounge',
      tag: 'Daily',
      description: 'Craft cocktails, rare spirits, and an expertly curated wine selection. Settle into deep sofas, catch up with a friend, or simply enjoy a moment of quiet with a perfectly mixed drink.',
    },
    {
      title: 'Networking & Events',
      tag: 'Monthly',
      description: 'Curated member gatherings, thought leadership forums, and social evenings throughout the year. Meet like-minded individuals in an environment designed for genuine connection.',
    },
    {
      title: 'Bookable Workspaces',
      tag: 'On Demand',
      description: 'Private conference rooms and phone booths for meetings and calls. High-speed connectivity, professional setting, and instant booking through the LX Club app.',
    },
    {
      title: 'Art & Culture Programme',
      tag: 'Quarterly',
      description: 'Curated gallery visits, private viewings, artist talks, and cultural excursions. Immerse yourself in Lisbon\'s vibrant creative scene through privileged access.',
    },
    {
      title: 'Wine & Spirits Club',
      tag: 'Monthly',
      description: 'Portuguese wine education, tasting evenings, and access to a curated cellar. Explore the depth of Iberian winemaking with fellow enthusiasts.',
    },
    {
      title: '7-Day Member Access',
      tag: 'Always',
      description: 'Your sanctuary awaits whenever you need it. Early morning focus sessions, late evenings at the bar, or a midday escape — the club is always open for members.',
    },
  ]

  return (
    <section id="experiences" className="relative overflow-hidden bg-charcoal-900">

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="grid lg:grid-cols-12 gap-8 mb-16 lg:mb-20">
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="label-sm text-copper"
              >
                Experiences
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="display-md font-serif text-ivory mt-5"
              >
                Your Retreat,
                <br />
                <em className="italic text-copper">Your Way.</em>
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-6 lg:col-start-7 lg:pt-10"
            >
              <p className="text-ivory/45 font-sans font-light text-base lg:text-lg leading-relaxed">
                Whether you&rsquo;re here for a quiet afternoon with a book, a spirited
                evening at the bar, or a productive morning in a private meeting room —
                every corner of LX Club is designed around how you want to spend your time.
              </p>
            </motion.div>
          </div>

          {/* Experiences — accordion list */}
          <div>
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.07 }}
                className="border-t border-ivory/8"
              >
                <button
                  className="w-full grid grid-cols-12 gap-4 lg:gap-8 items-center py-6 lg:py-7 group text-left"
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                >
                  {/* Number */}
                  <div className="col-span-1">
                    <span className="font-serif text-xs text-copper/35">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {/* Title */}
                  <div className="col-span-8 lg:col-span-6">
                    <span className={`font-serif text-lg lg:text-xl transition-colors duration-300 ${openIdx === idx ? 'text-copper' : 'text-ivory group-hover:text-copper'}`}>
                      {exp.title}
                    </span>
                  </div>
                  {/* Tag */}
                  <div className="hidden lg:block lg:col-span-3">
                    <span className="label-sm text-ivory/20" style={{fontSize: '10px'}}>{exp.tag}</span>
                  </div>
                  {/* Toggle indicator */}
                  <div className="col-span-3 lg:col-span-2 flex justify-end">
                    <span className={`text-copper/50 transition-transform duration-300 text-lg font-light ${openIdx === idx ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </div>
                </button>

                {/* Description — expands */}
                <motion.div
                  initial={false}
                  animate={{ height: openIdx === idx ? 'auto' : 0, opacity: openIdx === idx ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="pb-7 pl-[calc(100%/12+1rem)] lg:pl-[calc(100%/12+2rem)] pr-4 lg:pr-16">
                    <p className="text-ivory/40 font-sans font-light text-sm lg:text-base leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
            <div className="border-t border-ivory/8" />
          </div>

        </motion.div>
      </div>
    </section>
  )
}
