import type { Metadata } from 'next'
import AboutContent from '@/components/about-content'

export const metadata: Metadata = {
  title: 'About Us | Meet Ryan & The Organic Handyman Team',
  description: 'Since 2012, The Organic Handyman has delivered quality renovations across Orangeville, Caledon, Brampton & the West GTA. 4.8★ rating on TrustedPros from 25 verified reviews. Fair trade quality, built with intention.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About The Organic Handyman',
    description: 'Meet the team behind The Organic Handyman. 13+ years of quality renovations in Orangeville & West GTA. 4.8★ on TrustedPros.',
    url: '/about',
    type: 'website',
  },
}

export default function AboutPage() {
  return <AboutContent />
}
