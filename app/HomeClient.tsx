'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import Vision from '@/components/sections/Vision'
import TheSpace from '@/components/sections/TheSpace'
import Experiences from '@/components/sections/Experiences'
import Services from '@/components/sections/Services'
import Membership from '@/components/sections/Membership'
import Location from '@/components/sections/Location'
import Footer from '@/components/Footer'

export default function HomeClient() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    let scrolled = false
    const handleScroll = () => {
      const nowScrolled = window.scrollY > 50
      if (nowScrolled !== scrolled) {
        scrolled = nowScrolled
        setIsScrolled(nowScrolled)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-charcoal-900">
      <Navigation isScrolled={isScrolled} />
      <Hero />
      <Vision />
      <TheSpace />
      <Experiences />
      <Services />
      <Membership />
      <Location />
      <Footer />
    </main>
  )
}
