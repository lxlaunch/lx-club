'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import LXLogo from './LXLogo'

interface NavigationProps {
  isScrolled: boolean
}

export default function Navigation({ isScrolled }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'The Vision', href: '#vision' },
    { label: 'The Space', href: '#space' },
    { label: 'Experiences', href: '#experiences' },
    { label: 'Services', href: '#services' },
    { label: 'Membership', href: '#membership' },
    { label: 'Location', href: '#location' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-charcoal-900/90 backdrop-blur-xl py-4'
            : 'bg-transparent py-6 lg:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <LXLogo size={36} color="#B87333" />
            <div className="flex flex-col">
              <span className="text-sm font-sans font-medium tracking-[0.3em] text-ivory/90 uppercase">
                Club
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-sans font-light tracking-wider text-ivory/60 hover:text-brass transition-colors duration-300 uppercase"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#membership"
            className="hidden lg:block px-7 py-2.5 text-[13px] font-sans font-medium tracking-wider uppercase border border-brass/40 text-brass hover:bg-brass hover:text-charcoal-900 transition-all duration-500"
          >
            Register Interest
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden flex flex-col gap-1.5 focus:outline-none p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-[1px] bg-ivory transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`w-6 h-[1px] bg-ivory transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-6 h-[1px] bg-ivory transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal-900/98 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="text-2xl font-serif font-light text-ivory/80 hover:text-brass transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#membership"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.08, duration: 0.4 }}
                className="mt-4 px-10 py-3 text-sm font-sans font-medium tracking-wider uppercase border border-brass/40 text-brass hover:bg-brass hover:text-charcoal-900 transition-all duration-500"
                onClick={() => setIsMenuOpen(false)}
              >
                Register Interest
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
