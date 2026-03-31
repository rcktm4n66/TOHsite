'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { Phone, Calendar, MapPin } from 'lucide-react'

const serviceAreas = [
  'Orangeville', 'Caledon', 'Brampton', 'Mississauga', 'Bolton',
  'Georgetown', 'Shelburne', 'Mono', 'Erin', 'Acton',
  'Vaughan', 'Woodbridge', 'Etobicoke', 'Milton', 'King City',
]

export default function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="section-padding bg-neutral-light">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* CTA Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              Ready to Start Your <span className="text-accent">Project</span>?
            </h2>
            <p className="text-neutral-gray text-lg mb-8">
              Get a free, no-obligation estimate for your home improvement project. Our team is ready to help you achieve your vision.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-dark">Easy Scheduling</h3>
                  <p className="text-neutral-gray text-sm">Book a consultation at your convenience</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-dark">24-Hour Response</h3>
                  <p className="text-neutral-gray text-sm">We respond to all inquiries within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary text-center">
                Get Free Estimate
              </Link>
              <a
                href="tel:+15195736000"
                className="btn-secondary text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                519-573-6000
              </a>
            </div>
          </motion.div>

          {/* Service Areas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-lg p-8 card-shadow"
          >
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-semibold text-neutral-dark">Service Areas</h3>
            </div>
            <p className="text-neutral-gray mb-6">
              Proudly serving homeowners across Orangeville, Caledon, Brampton, Mississauga and the West GTA.
            </p>
            <div className="flex flex-wrap gap-2">
              {serviceAreas?.map?.((area) => (
                <span
                  key={area ?? 'area'}
                  className="px-3 py-1.5 bg-neutral-light rounded-full text-sm text-neutral-dark hover:bg-accent hover:text-white transition-colors cursor-default"
                >
                  {area}
                </span>
              )) ?? []}
            </div>
            <p className="text-sm text-accent font-medium mt-6">
              Don\'t see your area? Contact us - we may still be able to help!
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
