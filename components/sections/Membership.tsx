'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { CheckCircle, Star } from 'lucide-react'

export default function Membership() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    profession: '',
    city: '',
    membershipType: 'founding',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true)
      setIsLoading(false)
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        profession: '',
        city: '',
        membershipType: 'founding',
        message: '',
      })
    }, 1500)
  }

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

  const benefits = [
    'Unlimited club access',
    'Lifetime founding rate',
    'Priority event access',
    'Exclusive concierge services',
    'Bespoke founding member card',
    'Guest privileges (4 per month)',
  ]

  return (
    <section id="membership" className="relative py-32 bg-black border-t border-gold/10 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold/5 rounded-full blur-3xl -mt-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-copper/3 rounded-full blur-3xl -mb-40 -mr-40" />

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
              Exclusive Opportunity
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream mt-4 max-w-4xl leading-tight">
              Founding Membership
            </h2>
            <p className="text-xl text-cream/70 mt-6 max-w-3xl font-light">
              Be among the first to join an elite circle. Founding members lock in a lifetime rate of €2,000/year—a 50% discount from our standard membership of €4,000/year. This exclusive rate is available only to early believers who commit before our summer 2026 launch.
            </p>
          </motion.div>

          {/* Two column: Benefits + Form */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-5 gap-12"
          >
            {/* Benefits */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-2 space-y-8"
            >
              <div>
                <h3 className="text-2xl font-serif font-bold text-cream mb-8 flex items-center gap-3">
                  <Star className="w-6 h-6 text-gold" />
                  Founding Member Benefits
                </h3>
              </div>

              <div className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-start gap-4"
                  >
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                    <span className="text-cream/80 font-light">
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Pricing highlight */}
              <motion.div
                variants={itemVariants}
                className="border-t border-gold/20 pt-8 mt-8"
              >
                <p className="text-sm text-cream/70 font-light mb-4">
                  FOUNDING MEMBER RATE
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-serif font-bold text-gold">
                    €2,000
                  </span>
                  <span className="text-cream/70 line-through">€4,000</span>
                </div>
                <p className="text-cream/60 text-sm mt-4 font-light">
                  Per year, locked for life
                </p>
              </motion.div>
            </motion.div>

            {/* Registration Form */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-3 bg-gradient-to-br from-gold/5 to-transparent border border-gold/20 p-8 lg:p-10"
            >
              {submitted && !isLoading ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-cream mb-3">
                    Application Received
                  </h4>
                  <p className="text-cream/70 font-light mb-6">
                    Thank you for your interest in LX Club. We'll review your application and contact you shortly with next steps.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-gold font-sans font-600 text-sm hover:text-gold/80 transition-colors"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-serif font-bold text-cream mb-8">
                    Reserve Your Membership
                  </h3>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="+351 ..."
                    />
                  </div>

                  {/* Profession */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Profession / Industry
                    </label>
                    <input
                      type="text"
                      name="profession"
                      value={formData.profession}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="e.g., Entrepreneur, Executive"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Current City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors"
                      placeholder="Lisbon"
                    />
                  </div>

                  {/* Membership Type */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Interest
                    </label>
                    <select
                      name="membershipType"
                      value={formData.membershipType}
                      onChange={handleChange}
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors"
                    >
                      <option value="founding">Founding Member (€2,000/year)</option>
                      <option value="standard">Standard Member (€4,000/year)</option>
                      <option value="corporate">Corporate Membership</option>
                      <option value="inquire">Just Inquiring</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-sans font-600 text-cream/80 mb-2">
                      Tell Us About Yourself
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="w-full bg-black/50 border border-gold/30 text-cream px-4 py-3 font-light focus:outline-none focus:border-gold transition-colors resize-none"
                      placeholder="What brings you to LX Club?"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gold text-black font-serif font-bold py-3 hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Submitting...' : 'Reserve My Membership'}
                  </motion.button>

                  <p className="text-xs text-cream/60 font-light text-center">
                    We'll contact you within 24 hours to confirm your founding membership.
                  </p>
                </form>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
