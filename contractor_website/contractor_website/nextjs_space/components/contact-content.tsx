'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react'
import ContactForm from '@/components/contact-form'

const serviceAreas = [
  'Orangeville', 'Caledon', 'Brampton', 'Mississauga', 'Bolton',
  'Georgetown', 'Shelburne', 'Mono', 'Erin', 'Acton',
  'Grand Valley', 'Fergus', 'Alliston', 'Tottenham', 'Nobleton',
  'King City', 'Vaughan', 'Woodbridge', 'Etobicoke', 'Milton',
]

const reasons = [
  'Free, no-obligation estimates',
  'Quality workmanship guaranteed',
  'Fair & transparent pricing',
  'Detailed communication throughout',
  '4.8/5 rating on TrustedPros',
  'Clean, respectful work crews',
]

export default function ContactContent() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container-max text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Contact <span className="text-accent">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Ready to start your project? Get in touch with us today for a free estimate. We respond to all inquiries within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={ref} className="section-padding bg-neutral-light">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg p-8 card-shadow"
            >
              <h2 className="text-2xl font-bold text-neutral-dark mb-2">
                Request a Free Estimate
              </h2>
              <p className="text-neutral-gray mb-6">
                Fill out the form below and we\'ll get back to you within 24 hours with a detailed estimate.
              </p>
              <ContactForm />
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Direct Contact */}
              <div className="bg-white rounded-lg p-6 card-shadow">
                <h3 className="text-xl font-semibold text-neutral-dark mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+15195736000"
                    className="flex items-center gap-4 p-4 bg-neutral-light rounded-lg hover:bg-accent/10 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-gray">Call Us</p>
                      <p className="text-lg font-semibold text-neutral-dark group-hover:text-accent transition-colors">
                        519-573-6000
                      </p>
                    </div>
                  </a>
                  <a
                    href="mailto:info@theorganichandyman.ca"
                    className="flex items-center gap-4 p-4 bg-neutral-light rounded-lg hover:bg-accent/10 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-gray">Email Us</p>
                      <p className="text-lg font-semibold text-neutral-dark group-hover:text-accent transition-colors">
                        info@theorganichandyman.ca
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 p-4 bg-neutral-light rounded-lg">
                    <div className="w-12 h-12 bg-neutral-gray rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-gray">Business Hours</p>
                      <p className="font-semibold text-neutral-dark">Mon - Sat: 7:00 AM - 6:00 PM</p>
                      <p className="text-sm text-neutral-gray">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-white rounded-lg p-6 card-shadow">
                <h3 className="text-xl font-semibold text-neutral-dark mb-4">Why Choose Us</h3>
                <ul className="space-y-3">
                  {reasons?.map?.((reason) => (
                    <li key={reason ?? 'reason'} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-neutral-dark">{reason}</span>
                    </li>
                  )) ?? []}
                </ul>
              </div>

              {/* Service Areas */}
              <div className="bg-white rounded-lg p-6 card-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-accent" />
                  <h3 className="text-xl font-semibold text-neutral-dark">Service Areas</h3>
                </div>
                <p className="text-neutral-gray mb-4">
                  Proudly serving Orangeville, Caledon, Brampton, Mississauga and the West GTA:
                </p>
                <div className="flex flex-wrap gap-2">
                  {serviceAreas?.map?.((area) => (
                    <span
                      key={area ?? 'area'}
                      className="px-3 py-1.5 bg-neutral-light rounded-full text-sm text-neutral-dark"
                    >
                      {area}
                    </span>
                  )) ?? []}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
