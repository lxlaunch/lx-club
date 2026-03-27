'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Wifi, Wine, Users, Book, Clock, FileText } from 'lucide-react'

export default function Services() {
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
      icon: Wine,
      title: 'Curated Bar & Lounge',
      description: 'Craft cocktails, rare spirits, and an expertly curated selection of wines. Daily programming with sommelier events.',
      color: 'from-gold/20 to-gold/5',
    },
    {
      icon: Users,
      title: 'Networking Events',
      description: 'Exclusive member gatherings, thought leadership forums, and curated social experiences throughout the year.',
      color: 'from-copper/20 to-copper/5',
    },
    {
      icon: Wifi,
      title: 'Bookable Workspaces',
      description: 'Private conference rooms, phone booths, and collaboration spaces. Reserve instantly via the LX Club app.',
      color: 'from-gold/20 to-gold/5',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Your sanctuary awaits whenever inspiration strikes. Member access available round the clock.',
      color: 'from-copper/20 to-copper/5',
    },
    {
      icon: Book,
      title: 'Library & Learning',
      description: 'Curated collection of rare books, journals, and digital resources. Regular workshops and guest speaker series.',
      color: 'from-gold/20 to-gold/5',
    },
    {
      icon: FileText,
      title: 'Administrative Support',
      description: 'Concierge-level support for correspondence, document management, and member services.',
      color: 'from-copper/20 to-copper/5',
    },
  ]

  return (
    <section id="services" className="relative py-32 bg-black border-t border-gold/10 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -ml-40 -mt-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-copper/3 rounded-full blur-3xl -mr-40 -mb-40" />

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
              Member Experiences
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream mt-4 max-w-4xl leading-tight">
              Services & Amenities
            </h2>
            <p className="text-xl text-cream/70 mt-6 max-w-2xl font-light">
              From intellectual stimulation to sensory delight, every corner of LX Club is designed to elevate your lifestyle.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, idx) => {
              const IconComponent = service.icon
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`group bg-gradient-to-br ${service.color} border border-gold/20 p-8 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10`}
                >
                  <div className="mb-6">
                    <IconComponent className="w-10 h-10 text-gold group-hover:text-gold transition-colors" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-cream mb-4">
                    {service.title}
                  </h3>
                  <p className="text-cream/70 font-light leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
