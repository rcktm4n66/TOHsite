'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChefHat, Bath, Home, Fence, Layers, Wrench } from 'lucide-react'

const services = [
  {
    icon: ChefHat,
    title: 'Kitchen Renovations',
    description: 'Transform your kitchen into a stunning, functional space. From complete remodels to partial upgrades tailored to your dream and budget.',
    image: 'https://cdn.abacus.ai/images/41d98d01-3237-4743-bff5-21711496f16a.png',
    href: '/services#kitchen',
  },
  {
    icon: Bath,
    title: 'Bathroom Renovations',
    description: 'Complete bathroom renovations to partial upgrades. We help you create a beautiful, functional bathroom whatever your budget.',
    image: 'https://cdn.abacus.ai/images/9ee824c7-e6f5-4568-bc51-dcaec43406ff.png',
    href: '/services#bathroom',
  },
  {
    icon: Home,
    title: 'Basement Renovations',
    description: 'Complete basement renovations from design build to smaller projects. Transform your basement into livable space.',
    image: 'https://cdn.abacus.ai/images/f8ec0de4-6c0c-4298-963a-811959e75938.png',
    href: '/services#basement',
  },
  {
    icon: Fence,
    title: 'Decks & Fencing',
    description: 'When it warms up, we love building decks and fencing. Quality outdoor spaces that extend your living area.',
    image: 'https://cdn.abacus.ai/images/7e91ee0a-84d6-4b3f-9618-b7cc5440e33c.png',
    href: '/services#decks',
  },
  {
    icon: Layers,
    title: 'Flooring',
    description: 'Expert flooring installation and refinishing. From hardwood to tile, we deliver beautiful results that last.',
    image: 'https://cdn.abacus.ai/images/074880ac-db18-4e9e-876e-05cf374640c6.png',
    href: '/services#flooring',
  },
  {
    icon: Wrench,
    title: 'General Handyman',
    description: 'Need help with a drywall repair, tub surround, or taping newly installed drywall? We\'re happy to estimate on smaller projects too.',
    image: 'https://cdn.abacus.ai/images/95a0c1ca-f12c-4ac4-ac71-80db83ba27b0.png',
    href: '/services#handyman',
  },
]

export default function ServicesPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-neutral-light">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="text-neutral-gray text-lg max-w-2xl mx-auto">
            From small repairs to major renovations, we offer comprehensive contractor services to keep your home in perfect condition.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map?.((service, index) => {
            const Icon = service?.icon ?? Wrench
            return (
              <motion.div
                key={service?.title ?? index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={service?.href ?? '/services'}>
                  <div className="bg-white rounded-lg overflow-hidden card-shadow group hover:bg-primary transition-all duration-300 h-full">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={service?.image ?? ''}
                        alt={service?.title ?? 'Service'}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-neutral-dark group-hover:text-white mb-2 transition-colors">
                        {service?.title ?? ''}
                      </h3>
                      <p className="text-neutral-gray group-hover:text-white/80 text-sm mb-4 transition-colors">
                        {service?.description ?? ''}
                      </p>
                      <div className="flex items-center text-accent group-hover:text-accent-light font-medium text-sm transition-colors">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          }) ?? []}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <Link href="/services" className="btn-secondary inline-flex items-center gap-2">
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
