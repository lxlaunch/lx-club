'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <footer className="relative bg-black border-t border-gold/10 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold/3 rounded-full blur-3xl -mt-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main footer content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-16 grid md:grid-cols-4 gap-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants} className="md:col-span-1 space-y-4">
            <div className="w-12 h-12 border border-gold flex items-center justify-center">
              <span className="text-2xl font-serif font-bold text-gold">LX</span>
            </div>
            <p className="text-cream/60 text-sm font-light">
              Premium members club in the heart of Lisbon.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-serif font-bold text-cream text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { id: 'vision', label: 'The Vision', href: '#vision' },
                { id: 'space', label: 'The Space', href: '#space' },
                { id: 'services', label: 'Services', href: '#services' },
                { id: 'membership', label: 'Membership', href: '#membership' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-serif font-bold text-cream text-sm">Services</h4>
            <ul className="space-y-2">
              {[
                { id: 'accounting', label: 'Accounting & Tax', href: '/accounting' },
                { id: 'medical', label: 'Medical Concierge', href: '/medical' },
                { id: 'concierge', label: 'Concierge', href: '#' },
                { id: 'events', label: 'Events', href: '#' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-serif font-bold text-cream text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-cream/70 font-light">
              <li>
                <a href="mailto:hello@lx-club.com" className="hover:text-gold transition-colors">
                  hello@lx-club.com
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  +351 (Coming Soon)
                </a>
              </li>
              <li className="text-gold font-sans font-600 text-xs pt-4">
                OPENING SUMMER 2026
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="border-t border-gold/10"
        />

        {/* Bottom footer */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <motion.p variants={itemVariants} className="text-cream/60 text-sm font-light text-center md:text-left">
            © 2026 LX Club. All rights reserved. A project of LX Launch.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-8"
          >
            <a href="#" className="text-cream/60 hover:text-gold transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-cream/60 hover:text-gold transition-colors text-sm">
              Terms of Service
            </a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
