import type { Metadata } from 'next'
import PortfolioContent from '@/components/portfolio-content'

export const metadata: Metadata = {
  title: 'Our Work | Kitchen, Bathroom & Deck Renovation Portfolio',
  description: 'Browse completed renovation projects by The Organic Handyman — kitchens, bathrooms, basements, decks & outdoor builds across Orangeville, Caledon, Brampton & Mississauga. See the quality for yourself.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Portfolio | The Organic Handyman',
    description: 'Browse our completed kitchen, bathroom, basement, and deck renovation projects across Orangeville & the West GTA.',
    url: '/portfolio',
    type: 'website',
  },
}

export default function PortfolioPage() {
  return <PortfolioContent />
}
