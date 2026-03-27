'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Location() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="location" className="relative py-32 bg-gradient-to-b from-black to-black/95 border-t border-gold/10 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/4 rounded-full blur-3xl -mt-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants}>
            <span className="text-gold text-sm font-sans font-600 tracking-widest uppercase">
              Visit Us
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream mt-4 max-w-4xl leading-tight">
              The Heart of Lisbon
            </h2>
            <p className="text-xl text-cream/70 mt-6 max-w-2xl font-light">
              Located in a beautifully restored historic church in central Lisbon, our sanctuary welcomes you to discover something extraordinary.
            </p>
          </motion.div>

          {/* Two column: Info + Map */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-12 items-start"
          >
            {/* Contact & Info */}
            <motion.div
              variants={itemVariants}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-gold/5 to-transparent border border-gold/20 p-8 space-y-8">
                {/* Address */}
                <div className="flex gap-6">
                  <MapPin className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-cream mb-2">Address</h4>
                    <p className="text-cream/70 font-light">
                      Historical Church Building<br />
                      Lisbon, Portugal
                    </p>
                    <a
                      href="https://maps.app.goo.gl/9ra31hhecNNfhK8d7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold text-sm font-sans font-600 mt-3 inline-block hover:text-gold/80 transition-colors"
                    >
                      View on Map →
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-6 border-t border-gold/10 pt-8">
                  <Phone className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-cream mb-2">Phone</h4>
                    <p className="text-cream/70 font-light">
                      <a href="tel:+351" className="hover:text-gold transition-colors">
                        +351 (Coming Soon)
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-6 border-t border-gold/10 pt-8">
                  <Mail className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-cream mb-2">Email</h4>
                    <p className="text-cream/70 font-light">
                      <a href="mailto:hello@lx-club.com" className="hover:text-gold transition-colors">
                        hello@lx-club.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-6 border-t border-gold/10 pt-8">
                  <Clock className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif font-bold text-cream mb-2">Hours</h4>
                    <p className="text-cream/70 font-light">
                      24/7 Access for Members<br />
                      <span className="text-gold text-sm mt-2 inline-block">
                        Coming Summer 2026
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional info */}
              <div className="text-cream/70 font-light space-y-4">
                <p>
                  Our historic location in the heart of Lisbon makes LX Club easily accessible from all major business and residential districts. The former church's commanding presence and soaring architecture create an unparalleled atmosphere for meaningful connection.
                </p>
              </div>
            </motion.div>

            {/* Map Section */}
            <motion.div
              variants={itemVariants}
              className="relative h-96 md:h-full min-h-96 rounded-none overflow-hidden border border-gold/20"
            >
              {/* Embedded Map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3109.0419524186436!2d-9.142865!3d38.713836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19349c3c3c3c3c3%3A0x1234567890abcdef!2sLisbon%2C%20Portugal!5e0!3m2!1sen!2spt!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center z-10">
                  <MapPin className="w-12 h-12 text-gold mx-auto mb-4" />
                  <p className="text-cream font-serif font-bold text-xl">
                    Historic Church, Central Lisbon
                  </p>
                  <p className="text-cream/70 text-sm font-light mt-2">
                    Beautifully restored sanctuary
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
