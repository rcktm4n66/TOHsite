import type { Metadata } from 'next'
import TestimonialsContent from '@/components/testimonials-content'

export const metadata: Metadata = {
  title: 'Customer Reviews | 4.8★ Rating on TrustedPros (25 Reviews)',
  description: 'Read 25 verified customer reviews for The Organic Handyman on TrustedPros. 4.8/5 average rating for kitchen, bathroom & basement renovations in Orangeville, Caledon, Brampton & West GTA.',
  alternates: {
    canonical: '/testimonials',
  },
  openGraph: {
    title: 'Customer Reviews | The Organic Handyman',
    description: '25 verified reviews with a 4.8/5 rating on TrustedPros. See what homeowners say about our renovation work.',
    url: '/testimonials',
    type: 'website',
  },
}

export default function TestimonialsPage() {
  return <TestimonialsContent />
}
