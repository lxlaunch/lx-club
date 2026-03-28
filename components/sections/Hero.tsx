'use client'

import { motion } from 'framer-motion'
import { LXLogoMark } from '../LXLogo'

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-charcoal-900">
      {/* Atmospheric background */}
      <div className="absolute inset-0">
        {/* Warm gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brass/[0.03] rounded-full blur-[120px] animate-subtle-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brass/[0.02] rounded-full blur-[100px] animate-subtle-pulse" style={{ animationDelay: '2s' }} />

        {/* Vertical line accents */}
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-brass/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-brass/10 to-transparent" />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(184,151,106,0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(184,151,106,0.3) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-24 lg:pt-28">
        {/* Opening tag */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-brass/60 text-[11px] font-sans font-medium tracking-[0.4em] uppercase mb-12"
        >
          Private Members Club &middot; Lisbon
        </motion.p>

        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-8"
        >
          <LXLogoMark size={80} color="#B87333" />
        </motion.div>

        {/* Club text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-[13px] font-sans font-light tracking-[0.6em] text-ivory/50 uppercase mb-16"
        >
          Club
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-normal text-center text-ivory leading-[1.1] max-w-5xl"
        >
          A Sanctuary in the
          <br />
          <span className="italic text-copper">Heart of Lisbon</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-base md:text-lg text-ivory/50 text-center max-w-xl mt-8 font-sans font-light leading-relaxed"
        >
          An intimate private members club in central Lisbon.
          Where the globally-minded come to work, connect, and belong.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 mt-12"
        >
          <a
            href="#membership"
            className="px-10 py-3.5 text-[13px] font-sans font-medium tracking-wider uppercase bg-copper text-charcoal-900 hover:bg-copper-light transition-all duration-500"
          >
            Become a Founding Member
          </a>
          <a
            href="#vision"
            className="px-10 py-3.5 text-[13px] font-sans font-medium tracking-wider uppercase border border-copper/40 text-copper hover:border-copper hover:bg-copper/10 transition-all duration-500"
          >
            Discover More
          </a>
        </motion.div>

        {/* Opening timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="flex flex-col items-center gap-4 mt-16"
        >
          <span className="text-[11px] font-sans font-light tracking-[0.3em] text-ivory/30 uppercase">
            Opening Autumn 2026
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-8 bg-gradient-to-b from-brass/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
