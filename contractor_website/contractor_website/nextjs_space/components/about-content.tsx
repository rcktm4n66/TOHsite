'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { Shield, Award, Users, Heart, CheckCircle, ArrowRight, Target, Eye } from 'lucide-react'

const team = [
  {
    name: 'Ryan',
    role: 'Founder & Lead Contractor',
    bio: 'Ryan founded The Organic Handyman in 2012 with a vision to deliver quality workmanship with fair, transparent pricing. With great vision for design and materials, Ryan personally oversees projects to ensure customer satisfaction.',
    image: 'https://cdn.abacus.ai/images/e49595da-029b-4a3a-80be-401842f33781.png',
  },
  {
    name: 'Felipe',
    role: 'Senior Craftsman',
    bio: 'Felipe is a skilled craftsman who excels in bathroom and kitchen renovations. Known for being extremely personable and polite, Felipe ensures every detail is perfect.',
    image: 'https://cdn.abacus.ai/images/7b9bd46a-4365-4b69-95c9-174c790902ff.png',
  },
]

const values = [
  {
    icon: Shield,
    title: 'Quality Workmanship',
    description: 'Quality workmanship guaranteed on every project. We never cut corners and take pride in craftsmanship that lasts.',
  },
  {
    icon: Heart,
    title: 'Customer Satisfaction',
    description: 'We strive for customer satisfaction and commit to understanding your vision before we start any work.',
  },
  {
    icon: Award,
    title: 'Fair & Transparent Pricing',
    description: 'Fair pricing that is transparent. No hidden fees, no surprises. You\'ll know exactly what you\'re paying for.',
  },
  {
    icon: Users,
    title: 'Detailed Communication',
    description: 'We commit to detailed communication throughout your project. Stay informed every step of the way.',
  },
]

const credentials = [
  'TrustedPros Verified - 4.8/5 Rating',
  'Quality of Work: 4.9/5',
  'Communication: 4.8/5',
  'Timeliness: 4.8/5',
  'Budget: 4.8/5',
  '25 Verified Customer Reviews',
]

export default function AboutContent() {
  const { ref: storyRef, inView: storyInView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const { ref: teamRef, inView: teamInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: valuesRef, inView: valuesInView } = useInView({ triggerOnce: true, threshold: 0.1 })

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
            About <span className="text-accent">The Organic Handyman</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Fair Trade Quality. Built with Intention. Since 2012, we&apos;ve been delivering quality workmanship with detailed communication and transparent pricing.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section ref={storyRef} className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] rounded-lg overflow-hidden card-shadow"
            >
              <Image
                src="https://cdn.abacus.ai/images/ab33b98c-bd9d-432f-a5e1-ac9211872cc1.png"
                alt="BuildRight Pro team working together"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-6">
                Our <span className="text-accent">Story</span>
              </h2>
              <div className="space-y-4 text-neutral-gray">
                <p>
                  The Organic Handyman was founded in 2012 by Ryan with a simple mission: offer quality workmanship guaranteed with customer satisfaction at the heart of everything we do. Based in Orangeville, we&apos;ve grown to serve homeowners across Ontario.
                </p>
                <p>
                  Our favorite inside renovations are kitchens, bathrooms, and basements. When it warms up, we love doing decks and fencing too! But we&apos;re always happy to estimate on smaller projects as well—whether you need help with a drywall repair or taping newly installed drywall.
                </p>
                <p>
                  With a 4.8/5 rating from 25 verified reviews on TrustedPros, we&apos;ve built our reputation on detailed communication, fair transparent pricing, and craftsmanship that speaks for itself.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Target className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-neutral-dark">Our Mission</h3>
                    <p className="text-sm text-neutral-gray">Quality workmanship with customer satisfaction through detailed communication and fair pricing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Eye className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-neutral-dark">Our Vision</h3>
                    <p className="text-sm text-neutral-gray">Fair Trade Quality. Built with Intention.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="section-padding bg-neutral-light">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              Our <span className="text-accent">Values</span>
            </h2>
            <p className="text-neutral-gray text-lg max-w-2xl mx-auto">
              These core principles guide every decision we make and every project we undertake.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values?.map?.((value, index) => {
              const Icon = value?.icon ?? Shield
              return (
                <motion.div
                  key={value?.title ?? index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-lg p-6 card-shadow text-center"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-dark mb-2">{value?.title ?? ''}</h3>
                  <p className="text-neutral-gray text-sm">{value?.description ?? ''}</p>
                </motion.div>
              )
            }) ?? []}
          </div>
        </div>
      </section>

      {/* Team */}
      <section ref={teamRef} className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              Meet Our <span className="text-accent">Team</span>
            </h2>
            <p className="text-neutral-gray text-lg max-w-2xl mx-auto">
              The skilled professionals behind every successful BuildRight Pro project.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team?.map?.((member, index) => (
              <motion.div
                key={member?.name ?? index}
                initial={{ opacity: 0, y: 20 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden card-shadow">
                  <Image
                    src={member?.image ?? ''}
                    alt={member?.name ?? 'Team member'}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-neutral-dark">{member?.name ?? ''}</h3>
                <p className="text-accent font-medium text-sm mb-3">{member?.role ?? ''}</p>
                <p className="text-neutral-gray text-sm">{member?.bio ?? ''}</p>
              </motion.div>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-primary">
        <div className="container-max">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Licensed, Insured & <span className="text-accent">Certified</span>
            </h2>
            <p className="text-white/80 max-w-xl mx-auto">
              Our credentials demonstrate our commitment to professionalism and protecting our clients.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {credentials?.map?.((credential) => (
              <div
                key={credential ?? 'credential'}
                className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full"
              >
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-white text-sm">{credential}</span>
              </div>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-neutral-light">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-neutral-gray text-lg mb-8 max-w-xl mx-auto">
            Experience the BuildRight Pro difference. Contact us today for a free consultation and estimate.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
