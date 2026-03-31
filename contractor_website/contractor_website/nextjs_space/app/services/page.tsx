import type { Metadata } from 'next'
import ServicesContent from '@/components/services-content'

export const metadata: Metadata = {
  title: 'Renovation & Handyman Services in Orangeville, Caledon & Brampton',
  description: 'Professional kitchen, bathroom & basement renovations, deck building, fencing, flooring & general handyman services. Serving Orangeville, Caledon, Brampton, Mississauga & West GTA. 13+ years experience. Free estimates — call 519-573-6000.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Our Services | The Organic Handyman',
    description: 'Kitchen, bathroom & basement renovations, decks, fencing, flooring and general handyman services across Orangeville, Caledon, Brampton & Mississauga.',
    url: '/services',
    type: 'website',
  },
}

export default function ServicesPage() {
  return <ServicesContent />
}
