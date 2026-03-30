'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function TheSpace() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const spaces = [
    {
      title: 'The Members Lounge',
      description: 'The heart of the club. Warm lighting, considered furniture, a bar stocked with fine spirits and craft cocktails. The kind of room you settle into — whether you\'re catching up with a member or finally getting that thinking done.',
      accent: 'Bar & social lounge',
    },
    {
      title: 'Co-Working Floor',
      description: 'Thoughtfully designed for deep work. Ergonomic seating, high-speed connectivity, and enough separation from the social areas that you can actually focus.',
      accent: 'High-speed connectivity & hot desks',
    },
    {
      title: 'Private Meeting Rooms',
      description: 'Bookable conference rooms and phone booths equipped with high-speed connectivity. Reserve instantly via the LX Club app for meetings, calls, or focused work.',
      accent: 'Bookable via the LX Club app',
    },
    {
      title: 'The Library',
      description: 'A quiet retreat within the retreat. Curated collection, comfortable seating, and the kind of silence that lets you think clearly.',
      accent: 'Curated collection & reading room',
    },
  ]

  return (
    <section id="space" className="relative overflow-hidden bg-forest">

      {/* Subtle warm depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] -translate-x-1/2 bg-copper/[0.04] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header — full width, split */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-20 lg:mb-24">
            <div className="lg:col-span-5">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="label-sm text-copper/70"
              >
                The Space
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="display-md font-serif text-ivory mt-5 leading-[1.1]"
              >
                A Space to
                <br />
                <em className="italic text-copper">Call Your Own.</em>
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="lg:col-span-7 lg:pt-10"
            >
              <p className="text-ivory/45 font-sans font-light text-base lg:text-lg leading-relaxed">
                An intimate, beautifully designed club in central Lisbon — somewhere between
                a high-end lounge and a place you actually want to work. Come in to think,
                to meet, to unwind, or simply to be somewhere that feels nothing like an office.
              </p>
            </motion.div>
          </div>

          {/* Architectural illustration */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="relative w-full h-[280px] md:h-[420px] lg:h-[500px] overflow-hidden mb-20 lg:mb-24"
          >
            <div className="absolute inset-0 bg-forest-dark">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Artistic impression of the LX Club interior">
                <defs>
                  <linearGradient id="archGlow2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#B87333" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#B87333" stopOpacity="0.0" />
                  </linearGradient>
                  <radialGradient id="warmLight2" cx="50%" cy="25%" r="45%">
                    <stop offset="0%" stopColor="#B87333" stopOpacity="0.07" />
                    <stop offset="100%" stopColor="#B87333" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#warmLight2)" />
                <path d="M 400 500 L 400 220 Q 400 60 600 40 Q 800 60 800 220 L 800 500" fill="none" stroke="#B87333" strokeWidth="0.8" opacity="0.18" />
                <path d="M 400 500 L 400 220 Q 400 60 600 40 Q 800 60 800 220 L 800 500" fill="url(#archGlow2)" />
                <path d="M 100 500 L 100 270 Q 100 160 240 145 Q 390 160 390 270 L 390 500" fill="none" stroke="#B87333" strokeWidth="0.4" opacity="0.1" />
                <path d="M 810 500 L 810 270 Q 810 160 960 145 Q 1100 160 1100 270 L 1100 500" fill="none" stroke="#B87333" strokeWidth="0.4" opacity="0.1" />
                <circle cx="600" cy="130" r="45" fill="none" stroke="#B87333" strokeWidth="0.5" opacity="0.12" />
                <circle cx="600" cy="130" r="28" fill="none" stroke="#B87333" strokeWidth="0.4" opacity="0.08" />
                <line x1="0" y1="440" x2="1200" y2="440" stroke="#B87333" strokeWidth="0.3" opacity="0.1" />
              </svg>
              <div className="absolute bottom-6 left-8">
                <p className="text-copper/30 text-[10px] font-sans tracking-[0.3em] uppercase">
                  Artist&apos;s Impression · Interior renders coming soon
                </p>
              </div>
            </div>
          </motion.div>

          {/* Space list — editorial, not cards */}
          <div>
            {spaces.map((space, idx) => (
              <motion.div
                key={space.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
                className="grid grid-cols-12 gap-4 lg:gap-8 items-start py-8 lg:py-9 border-t border-ivory/8 group"
              >
                <div className="col-span-1 pt-1">
                  <span className="font-serif text-xs text-copper/40">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div className="col-span-11 lg:col-span-4">
                  <h3 className="font-serif text-lg lg:text-xl text-ivory group-hover:text-copper transition-colors duration-300">
                    {space.title}
                  </h3>
                  <span className="label-sm text-copper/40 mt-2 block" style={{fontSize: '10px'}}>
                    {space.accent}
                  </span>
                </div>
                <div className="col-span-12 lg:col-span-7 lg:pl-4">
                  <p className="text-ivory/40 font-sans font-light text-sm lg:text-base leading-relaxed">
                    {space.description}
                  </p>
                </div>
              </motion.div>
            ))}
            <div className="border-t border-ivory/8" />
          </div>

        </motion.div>
      </div>
    </section>
  )
}
