'use client'

import { motion } from 'framer-motion'
import { LXLogoMark } from '../LXLogo'

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-charcoal-900">
      {/* Subtle warm atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-copper/[0.025] rounded-full blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-copper/[0.015] rounded-full blur-[120px]" />
      </div>

      {/* Main content — left-anchored editorial layout */}
      <div className="relative z-10 min-h-screen flex flex-col max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-12 lg:pt-36 lg:pb-16">

        {/* Top eyebrow row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center justify-between mb-auto"
        >
          <span className="label-sm text-ivory/35 whitespace-nowrap">
            Private Members Club &nbsp;·&nbsp; Lisbon
          </span>
          <span className="label-sm text-ivory/25 hidden md:block">
            Est. 2026
          </span>
        </motion.div>

        {/* Central composition */}
        <div className="flex-1 flex flex-col justify-center py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-0 items-end">

            {/* Left: massive display heading — 7 cols */}
            <div className="lg:col-span-7">
              {/* Small logo mark */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-8 lg:mb-10"
              >
                <LXLogoMark size={48} color="#B87333" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="display-xl font-serif text-ivory leading-[1.02]"
              >
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.6 }}
                  className="block"
                >
                  A Sanctuary
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.75 }}
                  className="block"
                >
                  in the Heart
                </motion.span>
                <motion.em
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.9 }}
                  className="block not-italic italic text-copper"
                >
                  of Lisbon.
                </motion.em>
              </motion.h1>
            </div>

            {/* Right: subtext + CTAs — 5 cols, bottom-aligned */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1 }}
              className="lg:col-span-5 lg:pl-16 mt-12 lg:mt-0 lg:pb-2"
            >
              <div className="lg:max-w-sm">
                <p className="text-ivory/50 font-sans font-light text-base lg:text-lg leading-relaxed mb-10">
                  An intimate private members club in central Lisbon.
                  Where the globally-minded come to work, connect, and belong.
                </p>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href="#membership"
                    className="inline-block px-8 py-3.5 text-[12px] font-sans font-medium tracking-[0.15em] uppercase bg-copper text-charcoal-900 hover:bg-copper-light transition-colors duration-300"
                  >
                    Apply for Founding Membership
                  </a>
                  <a
                    href="#vision"
                    className="inline-block px-8 py-3.5 text-[12px] font-sans font-medium tracking-[0.15em] uppercase border border-ivory/20 text-ivory/60 hover:border-ivory/40 hover:text-ivory/90 transition-all duration-300"
                  >
                    Discover More
                  </a>
                </div>

                <p className="text-ivory/30 font-sans font-light text-xs leading-relaxed mt-4">
                  Membership by application. Founding members by invitation.
                </p>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Bottom status bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="border-t border-ivory/8 pt-5 flex items-center justify-between"
        >
          <span className="label-sm text-ivory/25">Opening Autumn 2026</span>

          <div className="flex items-center gap-3">
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-copper"
            />
            <span className="label-sm text-ivory/25">Founding Membership Open</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
