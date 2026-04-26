'use client'

import { HeroSection } from '@/components/home/hero'
import { AdvantagesSection } from '@/components/home/advantages'
import { PopularServicesSection } from '@/components/home/services'
import { QuickCalculatorSection } from '@/components/home/quick-calculator'
import { ReviewsSection } from '@/components/home/reviews'
import { CTASection } from '@/components/home/cta'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <PopularServicesSection />
      <QuickCalculatorSection />
      <ReviewsSection />
      <CTASection />
    </>
  )
}
