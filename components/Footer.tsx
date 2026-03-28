'use client'

import LXLogo from './LXLogo'

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-brass/10">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <LXLogo size={32} color="#B87333" />
              <span className="text-sm font-sans font-medium tracking-[0.3em] text-ivory/60 uppercase">
                Club
              </span>
            </div>
            <p className="text-ivory/30 font-sans font-light text-sm leading-relaxed max-w-xs">
              A private members club in the heart of Lisbon.
              Where meaningful connections flourish.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-sans font-medium tracking-[0.2em] text-ivory/40 uppercase mb-5">
              Explore
            </h4>
            <nav className="space-y-3">
              {[
                { label: 'The Vision', href: '#vision' },
                { label: 'The Space', href: '#space' },
                { label: 'Experiences', href: '#experiences' },
                { label: 'Services', href: '#services' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-ivory/30 font-sans font-light text-sm hover:text-brass transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Membership */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] font-sans font-medium tracking-[0.2em] text-ivory/40 uppercase mb-5">
              Membership
            </h4>
            <nav className="space-y-3">
              {[
                { label: 'Founding Members', href: '#membership' },
                { label: 'Location', href: '#location' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-ivory/30 font-sans font-light text-sm hover:text-brass transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-sans font-medium tracking-[0.2em] text-ivory/40 uppercase mb-5">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:hello@lx-club.com"
                className="block text-ivory/30 font-sans font-light text-sm hover:text-brass transition-colors"
              >
                hello@lx-club.com
              </a>
              <p className="text-ivory/20 font-sans font-light text-sm">
                Central Lisbon, Portugal
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <p className="text-ivory/30 font-sans font-light text-xs mb-3">
                Stay informed about our progress
              </p>
              <a
                href="#membership"
                className="inline-block text-brass text-xs font-sans font-medium tracking-wider hover:text-brass-light transition-colors"
              >
                Register your interest &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brass/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ivory/15 font-sans font-light text-xs">
            &copy; {new Date().getFullYear()} LX Club. All rights reserved. A project by LX Launch.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-ivory/15 font-sans font-light text-xs hover:text-ivory/30 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-ivory/15 font-sans font-light text-xs hover:text-ivory/30 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
