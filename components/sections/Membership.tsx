'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export default function Membership() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedinCompany: '',
    hearAboutUs: '',
    aboutYourself: '',
    referredBy: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const GOOGLE_FORM_URL =
    'https://docs.google.com/forms/d/e/1FAIpQLSdsaDtDTk1hCvKM1zFId9DQFzz7CWBi7qKHum3Km-uGjd46ew/formResponse'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const body = new URLSearchParams({
        'entry.2057666064': formData.fullName,
        'entry.1068883445': formData.email,
        'entry.1049713514': formData.phone,
        'entry.1879591933': formData.linkedinCompany,
        'entry.1804246755': formData.hearAboutUs,
        'entry.1663857945': formData.aboutYourself,
        'entry.1429724216': formData.referredBy,
      })

      // Google Forms doesn't support CORS, so we use no-cors mode.
      // The request succeeds but we can't read the response — that's expected.
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })

      setSubmitted(true)
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        linkedinCompany: '',
        hearAboutUs: '',
        aboutYourself: '',
        referredBy: '',
      })
    } catch {
      setError('Something went wrong. Please try again or email us at hello@lx-club.com')
    } finally {
      setIsLoading(false)
    }
  }

  const benefits = [
    'Lifetime founding rate — locked at €2,000/year',
    'Bespoke founding member card',
    'Unlimited club access from day one',
    'Priority booking for meeting rooms & events',
    'Exclusive founding member events',
    'Guest privileges — 4 guests per month',
    'Full access to concierge services',
    'Early access to new features & spaces',
  ]

  const inputClasses = 'w-full bg-transparent border-b border-ivory/15 text-ivory px-0 py-3 font-sans font-light text-sm focus:border-brass transition-colors duration-300 placeholder:text-ivory/20'

  return (
    <section id="membership" className="relative py-24 md:py-32 lg:py-40 bg-charcoal-800 overflow-hidden">
      {/* Atmospheric background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-copper/[0.025] rounded-full blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="max-w-3xl mb-16 md:mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="label-sm text-copper"
            >
              Founding Membership
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="display-md font-serif text-ivory mt-5"
            >
              Apply to Join
              <br />
              <em className="italic text-copper">The Founding Few.</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-ivory/45 font-sans font-light leading-relaxed mt-6"
            >
              LX Club is an application-only membership. Founding members who are
              accepted before our Autumn 2026 opening receive an exclusive lifetime
              rate — locked for life and never to increase.
            </motion.p>
          </div>

          {/* Two column: Benefits + Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid lg:grid-cols-5 gap-12 lg:gap-16"
          >
            {/* Left: Benefits */}
            <div className="lg:col-span-2 space-y-10">
              {/* Pricing */}
              <div className="border border-brass/15 p-8 md:p-10">
                <p className="text-[11px] font-sans font-medium tracking-[0.3em] text-brass/50 uppercase mb-4">
                  Founding Member Rate
                </p>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl md:text-5xl font-serif text-brass">
                    &euro;2,000
                  </span>
                  <span className="text-ivory/30 font-sans font-light line-through">
                    &euro;4,000
                  </span>
                </div>
                <p className="text-ivory/30 text-sm font-sans font-light mt-2">
                  Per year, locked for life
                </p>
              </div>

              {/* Benefits list */}
              <div>
                <h3 className="text-sm font-sans font-medium tracking-wider text-ivory/50 uppercase mb-6">
                  What You Receive
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-brass/40 mt-1.5 flex-shrink-0">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6h8M6 2v8" stroke="currentColor" strokeWidth="1" />
                        </svg>
                      </span>
                      <span className="text-ivory/40 font-sans font-light text-sm">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Standard membership note */}
              <div className="border-t border-brass/10 pt-6">
                <p className="text-ivory/25 font-sans font-light text-xs leading-relaxed">
                  Standard membership from Autumn 2026 will be &euro;4,000 per year.
                  Founding member pricing is available for a limited time only.
                </p>
              </div>
            </div>

            {/* Right: Registration Form */}
            <div className="lg:col-span-3">
              <div className="border border-brass/15 p-8 md:p-10 lg:p-12">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 border border-brass/30 flex items-center justify-center mx-auto mb-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B87333" strokeWidth="1.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h4 className="text-2xl font-serif text-ivory mb-3">
                      Application Received
                    </h4>
                    <p className="text-ivory/40 font-sans font-light text-sm mb-2">
                      Thank you for applying to LX Club.
                    </p>
                    <p className="text-ivory/40 font-sans font-light text-sm mb-8">
                      Erika will be in touch personally to discuss your application.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-brass text-sm font-sans font-medium tracking-wider hover:text-brass-light transition-colors"
                    >
                      Submit another registration
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div>
                      <h3 className="text-xl font-serif text-ivory mb-2">
                        Apply for Founding Membership
                      </h3>
                      <p className="text-ivory/30 font-sans font-light text-sm">
                        Submit your application and Erika, our founding member lead, will be in touch personally to discuss your membership.
                      </p>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        Full Name <span className="text-brass/50">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Your full name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        Email Address <span className="text-brass/50">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="your@email.com"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        Phone Number <span className="text-ivory/20">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClasses}
                        placeholder="+351 ..."
                      />
                    </div>

                    {/* LinkedIn / Company */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        LinkedIn or Company <span className="text-ivory/20">(optional)</span>
                      </label>
                      <input
                        type="text"
                        name="linkedinCompany"
                        value={formData.linkedinCompany}
                        onChange={handleChange}
                        className={inputClasses}
                        placeholder="LinkedIn URL or company name"
                      />
                    </div>

                    {/* How did you hear about us */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        How Did You Hear About Us? <span className="text-ivory/20">(optional)</span>
                      </label>
                      <select
                        name="hearAboutUs"
                        value={formData.hearAboutUs}
                        onChange={handleChange}
                        className={`${inputClasses}`}
                        style={{ backgroundColor: '#141210', color: '#f5f0e8' }}
                      >
                        <option value="" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Select an option</option>
                        <option value="word-of-mouth" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Word of mouth</option>
                        <option value="social-media" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Social media</option>
                        <option value="search" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Search engine</option>
                        <option value="lx-launch" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>LX Launch</option>
                        <option value="event" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Event or networking</option>
                        <option value="press" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Press or media</option>
                        <option value="other" style={{ backgroundColor: '#141210', color: '#f5f0e8' }}>Other</option>
                      </select>
                    </div>

                    {/* Tell us about yourself */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        Tell Us About Yourself <span className="text-ivory/20">(optional)</span>
                      </label>
                      <textarea
                        name="aboutYourself"
                        value={formData.aboutYourself}
                        onChange={handleChange}
                        rows={3}
                        className={`${inputClasses} resize-none`}
                        placeholder="What brings you to LX Club?"
                      />
                    </div>

                    {/* Referred By */}
                    <div>
                      <label className="block text-[11px] font-sans font-medium tracking-wider text-ivory/40 uppercase mb-1">
                        Referred By <span className="text-ivory/20">(optional)</span>
                      </label>
                      <input
                        type="text"
                        name="referredBy"
                        value={formData.referredBy}
                        onChange={handleChange}
                        className={inputClasses}
                        placeholder="Name of the member who referred you"
                      />
                    </div>

                    {/* Error */}
                    {error && (
                      <p className="text-red-400/80 text-sm font-sans font-light">
                        {error}
                      </p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 text-[13px] font-sans font-medium tracking-wider uppercase bg-copper text-charcoal-900 hover:bg-copper-light transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? 'Submitting...' : 'Submit Application'}
                    </button>

                    <p className="text-ivory/20 font-sans font-light text-xs text-center">
                      No payment required. Applications are reviewed personally by our team.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
