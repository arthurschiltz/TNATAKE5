'use client'

import { useRef } from 'react'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { ValueSection } from '@/components/value-section'
import { HowItWorks } from '@/components/how-it-works'
import { Benefits } from '@/components/benefits'
import { About } from '@/components/about'
import { Testimonials } from '@/components/testimonials'
import { Pricing } from '@/components/pricing'
import { FinalCTA } from '@/components/final-cta'
import { SignupForm } from '@/components/signup-form'

export default function Home() {
  const signupRef = useRef<HTMLDivElement>(null)

  const handleCTAClick = () => {
    signupRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="bg-background text-foreground">
      <Header onCTAClick={handleCTAClick} />
      <HeroSection onCTAClick={handleCTAClick} />
      <ValueSection />
      <Pricing onCTAClick={handleCTAClick} />
      <HowItWorks />
      <Benefits />
      <About />
      <Testimonials />
      <FinalCTA onCTAClick={handleCTAClick} />
      <div ref={signupRef}>
        <SignupForm />
      </div>
    </main>
  )
}
