import Image from 'next/image'
import Link from 'next/link'
import { Shield, Award, Clock, CheckCircle, Star, ArrowRight, Phone, Users, Wrench } from 'lucide-react'
import HeroSection from '@/components/hero-section'
import TrustBadges from '@/components/trust-badges'
import ServicesPreview from '@/components/services-preview'
import PortfolioPreview from '@/components/portfolio-preview'
import TestimonialsPreview from '@/components/testimonials-preview'
import CTASection from '@/components/cta-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ServicesPreview />
      <PortfolioPreview />
      <TestimonialsPreview />
      <CTASection />
    </>
  )
}
