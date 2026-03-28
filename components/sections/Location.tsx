'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Location() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="location" className="relative py-24 md:py-32 lg:py-40 bg-atmosphere-warm overflow-hidden">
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
                Location
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-ivory mt-6 leading-[1.15]"
              >
                The Heart
                <br />
                <span className="italic text-brass/80">of Lisbon</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-ivory/50 font-sans font-light leading-relaxed lg:pt-16"
            >
              A landmark building in the heart of central Lisbon, currently undergoing
              significant renovation to become something truly distinctive. Easily
              accessible from all major business and residential districts — less than
              five minutes from Saldanha metro station.
            </motion.p>
          </div>

          {/* Map + Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid lg:grid-cols-3 gap-px bg-brass/10"
          >
            {/* Map */}
            <div className="lg:col-span-2 relative h-[400px] lg:h-[500px] bg-charcoal-800">
              <iframe
                title="LX Club location map — central Lisbon near Saldanha metro station"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1554.5!2d-9.1435!3d38.7168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19347d8a50f4f5%3A0x0!2sLisbon%2C+Portugal!5e0!3m2!1sen!2spt!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) contrast(1.1) brightness(0.7)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
              {/* Map overlay with pin */}
              <div className="absolute inset-0 bg-charcoal-900/30 pointer-events-none" />
              <a
                href="https://maps.app.goo.gl/9ra31hhecNNfhK8d7"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 left-6 z-10 px-5 py-2.5 bg-charcoal-900/80 backdrop-blur-sm border border-brass/20 text-brass text-[12px] font-sans tracking-wider uppercase hover:bg-charcoal-900 transition-colors"
              >
                Open in Google Maps &rarr;
              </a>
            </div>

            {/* Contact info */}
            <div className="bg-charcoal-800 p-8 md:p-10 lg:p-12 flex flex-col justify-between">
              <div className="space-y-8">
                {/* Address */}
                <div>
                  <p className="text-[11px] font-sans font-medium tracking-[0.2em] text-brass/50 uppercase mb-3">
                    Address
                  </p>
                  <p className="text-ivory/60 font-sans font-light text-sm leading-relaxed">
                    Lisbon 1050-053
                    <br />
                    Portugal
                    <br />
                    <span className="text-ivory/35">&lt;5 min walk to Saldanha</span>
                  </p>
                </div>

                {/* Email */}
                <div>
                  <p className="text-[11px] font-sans font-medium tracking-[0.2em] text-brass/50 uppercase mb-3">
                    Email
                  </p>
                  <a
                    href="mailto:hello@lx-club.com"
                    className="text-ivory/60 font-sans font-light text-sm hover:text-brass transition-colors"
                  >
                    hello@lx-club.com
                  </a>
                </div>

                {/* Hours */}
                <div>
                  <p className="text-[11px] font-sans font-medium tracking-[0.2em] text-brass/50 uppercase mb-3">
                    Member Access
                  </p>
                  <p className="text-ivory/60 font-sans font-light text-sm">
                    7 days a week
                  </p>
                </div>
              </div>

              {/* Opening */}
              <div className="mt-12 pt-8 border-t border-brass/10">
                <p className="text-[11px] font-sans font-medium tracking-[0.3em] text-brass/40 uppercase">
                  Opening
                </p>
                <p className="text-xl font-serif text-ivory/70 mt-2">
                  Autumn 2026
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
