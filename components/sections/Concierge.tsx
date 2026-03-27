'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Heart, MapPin, CreditCard, Users, Zap } from 'lucide-react'

export default function Concierge() {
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

  const services = [
    {
      icon: Briefcase,
      title: 'Accounting & Tax',
      description: 'Specialized support for high-net-worth expats. International tax planning, compliance, and wealth management.',
      link: '/accounting',
    },
    {
      icon: Heart,
      title: 'Medical Concierge',
      description: 'Priority access to premium healthcare providers. Wellness programs and personalized medical coordination.',
      link: '/medical',
    },
    {
      icon: MapPin,
      title: 'Lifestyle Coordination',
      description: 'Residential placement, school selection, relocation support, and cultural orientation for expatriates.',
      link: '#',
    },
    {
      icon: CreditCard,
      title: 'Wealth Advisory',
      description: 'Connections to trusted investment advisors and financial planners for portfolio management.',
      link: '#',
    },
    {
      icon: Users,
      title: 'Business Development',
      description: 'Strategic introductions, partnership facilitation, and investment opportunity curation.',
      link: '#',
    },
    {
      icon: Zap,
      title: 'Personal Concierge',
      description: 'Restaurant reservations, private travel planning, bespoke experiences, and lifestyle management.',
      link: '#',
    },
  ]

  return (
    <section className="relative py-32 bg-gradient-to-b from-black to-black/95 border-t border-gold/10 overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/4 rounded-full blur-3xl" />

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
              Premium Services
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream mt-4 max-w-4xl leading-tight">
              Bespoke Concierge Services
            </h2>
            <p className="text-xl text-cream/70 mt-6 max-w-3xl font-light">
              For the globally-minded professional, we've curated partnerships with the finest service providers. From accounting to wellness, we handle the complexities so you can focus on what matters.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, idx) => {
              const IconComponent = service.icon
              return (
                <motion.a
                  key={idx}
                  href={service.link}
                  variants={itemVariants}
                  className="group relative bg-black border border-gold/20 p-8 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10 cursor-pointer overflow-hidden"
                >
                  {/* Hover background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <div className="mb-6">
                      <IconComponent className="w-10 h-10 text-gold group-hover:text-gold transition-colors" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-cream mb-3">
                      {service.title}
                    </h3>
                    <p className="text-cream/70 font-light leading-relaxed mb-4">
                      {service.description}
                    </p>
                    {service.link !== '#' && (
                      <span className="text-gold text-sm font-sans font-600 group-hover:text-gold/80 transition-colors">
                        Learn More →
                      </span>
                    )}
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          {/* Additional note */}
          <motion.div
            variants={itemVariants}
            className="border-t border-gold/10 pt-12 mt-12"
          >
            <p className="text-cream/70 font-light leading-relaxed max-w-3xl">
              Each service is carefully selected based on member feedback and international best practices. We're continuously expanding our network of trusted partners to ensure LX Club members have access to the world's finest expertise and experiences.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
