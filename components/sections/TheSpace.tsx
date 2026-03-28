'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function TheSpace() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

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
    <section id="space" className="relative py-24 md:py-32 lg:py-40 bg-atmosphere-warm overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[11px] font-sans font-medium tracking-[0.3em] text-brass uppercase"
            >
              The Space
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-ivory mt-6 leading-[1.15]"
            >
              A Space to
              <br />
              <span className="italic text-brass/80">Call Your Own</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-ivory/50 font-sans font-light leading-relaxed mt-6"
            >
              An intimate, beautifully designed club in central Lisbon — somewhere between
              a high-end lounge and a place you actually want to work. Come in to think,
              to meet, to unwind, or simply to be somewhere that feels nothing like an office.
            </motion.p>
          </div>

          {/* Image placeholder — architectural atmosphere */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 mb-20"
          >
            <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px] overflow-hidden">
              {/* Architectural atmosphere render */}
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal-700 via-charcoal-800 to-charcoal-900">
                {/* Arch shapes */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Artistic impression of the LX Club interior featuring vaulted arches and warm ambient lighting">
                  <defs>
                    <linearGradient id="archGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#B87333" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#B87333" stopOpacity="0.02" />
                    </linearGradient>
                    <radialGradient id="warmLight" cx="50%" cy="30%" r="50%">
                      <stop offset="0%" stopColor="#B87333" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#B87333" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Ambient light */}
                  <rect width="100%" height="100%" fill="url(#warmLight)" />

                  {/* Central arch */}
                  <path d="M 400 600 L 400 250 Q 400 80 600 60 Q 800 80 800 250 L 800 600" fill="none" stroke="#B87333" strokeWidth="1" opacity="0.2" />
                  <path d="M 400 600 L 400 250 Q 400 80 600 60 Q 800 80 800 250 L 800 600" fill="url(#archGlow)" />

                  {/* Side arches */}
                  <path d="M 100 600 L 100 300 Q 100 180 250 160 Q 400 180 400 300 L 400 600" fill="none" stroke="#B87333" strokeWidth="0.5" opacity="0.12" />
                  <path d="M 800 600 L 800 300 Q 800 180 950 160 Q 1100 180 1100 300 L 1100 600" fill="none" stroke="#B87333" strokeWidth="0.5" opacity="0.12" />

                  {/* Decorative rosette */}
                  <circle cx="600" cy="160" r="50" fill="none" stroke="#B87333" strokeWidth="0.5" opacity="0.15" />
                  <circle cx="600" cy="160" r="35" fill="none" stroke="#B87333" strokeWidth="0.5" opacity="0.1" />

                  {/* Column details */}
                  <line x1="400" y1="250" x2="400" y2="600" stroke="#B87333" strokeWidth="0.5" opacity="0.1" />
                  <line x1="800" y1="250" x2="800" y2="600" stroke="#B87333" strokeWidth="0.5" opacity="0.1" />

                  {/* Floor reflection */}
                  <rect x="0" y="520" width="1200" height="80" fill="url(#archGlow)" opacity="0.3" />
                </svg>

                {/* Text overlay */}
                <div className="absolute inset-0 flex items-end justify-start p-8 md:p-12">
                  <div>
                    <p className="text-brass/40 text-[11px] font-sans tracking-[0.3em] uppercase">
                      Artist&apos;s Impression
                    </p>
                    <p className="text-ivory/30 text-sm font-sans font-light mt-1">
                      Interior renders coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Space features */}
          <div className="grid md:grid-cols-2 gap-px bg-brass/10">
            {spaces.map((space, idx) => (
              <motion.div
                key={space.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
                className="bg-charcoal-800 p-8 md:p-10 lg:p-12 group hover:bg-charcoal-700 transition-colors duration-500"
              >
                <h3 className="text-xl font-serif text-ivory mb-3">
                  {space.title}
                </h3>
                <p className="text-ivory/50 font-sans font-light text-sm leading-relaxed mb-4">
                  {space.description}
                </p>
                <span className="text-brass/50 text-[11px] font-sans tracking-wider uppercase">
                  {space.accent}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
