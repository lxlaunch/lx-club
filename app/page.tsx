'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import Vision from '@/components/sections/Vision'
import TheSpace from '@/components/sections/TheSpace'
import Services from '@/components/sections/Services'
import Concierge from '@/components/sections/Concierge'
import Membership from '@/components/sections/Membership'
import Location from '@/components/sections/Location'
import Footer from '@/components/Footer'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-black">
      <Navigation isScrolled={isScrolled} />
      <Hero />
      <Vision />
      <TheSpace />
      <Services />
      <Concierge />
      <Membership />
      <Location />
      <Footer />
    </main>
  )
}
