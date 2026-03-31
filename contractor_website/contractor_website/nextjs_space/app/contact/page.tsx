import type { Metadata } from 'next'
import ContactContent from '@/components/contact-content'

export const metadata: Metadata = {
  title: 'Contact Us | Free Renovation Estimates in Orangeville & West GTA',
  description: 'Get a free estimate from The Organic Handyman. Call 519-573-6000 or fill out our contact form. Serving Orangeville, Caledon, Brampton, Mississauga & the West GTA. We respond within 24 hours.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact The Organic Handyman',
    description: 'Request a free renovation estimate. Call 519-573-6000 or use our online form. Serving Orangeville, Caledon, Brampton & Mississauga.',
    url: '/contact',
    type: 'website',
  },
}

export default function ContactPage() {
  return <ContactContent />
}
