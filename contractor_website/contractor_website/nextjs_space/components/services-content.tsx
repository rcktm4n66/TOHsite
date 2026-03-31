'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { ChefHat, Bath, Home, Fence, Layers, Wrench, CheckCircle, ArrowRight, Phone } from 'lucide-react'

const services = [
  {
    id: 'kitchen',
    icon: ChefHat,
    title: 'Kitchen Renovations',
    description: 'Transform your kitchen into the heart of your home. From complete remodels to partial upgrades tailored to your dream and budget.',
    image: 'https://cdn.abacus.ai/images/41d98d01-3237-4743-bff5-21711496f16a.png',
    features: [
      'Complete kitchen remodels',
      'Custom cabinet design and installation',
      'Countertop installation (granite, quartz)',
      'Custom kitchen islands',
      'Backsplash and tile work',
      'Lighting and electrical upgrades',
    ],
  },
  {
    id: 'bathroom',
    icon: Bath,
    title: 'Bathroom Renovations',
    description: 'Complete bathroom renovations to partial upgrades. We help you create a beautiful, functional bathroom whatever your budget.',
    image: 'https://cdn.abacus.ai/images/9ee824c7-e6f5-4568-bc51-dcaec43406ff.png',
    features: [
      'Complete bathroom remodels',
      'Tub and shower installation',
      'Vanity replacement and upgrades',
      'Tile work (floor, walls, shower)',
      'En-suite and main bath renovations',
      'Accessibility modifications',
    ],
  },
  {
    id: 'basement',
    icon: Home,
    title: 'Basement Renovations',
    description: 'Complete basement renovations from design build to smaller projects. Transform your basement into beautiful livable space.',
    image: 'https://cdn.abacus.ai/images/f8ec0de4-6c0c-4298-963a-811959e75938.png',
    features: [
      'Complete basement finishing',
      'Basement bathroom installation',
      'Family room and recreation areas',
      'Laundry room design and relocation',
      'Soundproofing and insulation',
      'Basement lowering',
    ],
  },
  {
    id: 'decks',
    icon: Fence,
    title: 'Decks & Fencing',
    description: 'When it warms up, we love building decks and fencing! Quality outdoor spaces that extend your living area.',
    image: 'https://cdn.abacus.ai/images/7e91ee0a-84d6-4b3f-9618-b7cc5440e33c.png',
    features: [
      'Custom deck building',
      'Fence installation and repair',
      'Pergolas and gazebos',
      'Patio and concrete work',
      'Deck staining and refinishing',
      'Outdoor living spaces',
    ],
  },
  {
    id: 'flooring',
    icon: Layers,
    title: 'Flooring',
    description: 'Expert flooring installation and refinishing. From hardwood to tile, we deliver beautiful results that last.',
    image: 'https://cdn.abacus.ai/images/074880ac-db18-4e9e-876e-05cf374640c6.png',
    features: [
      'Hardwood floor installation',
      'Floor refinishing',
      'Tile installation',
      'Laminate and vinyl flooring',
      'Floor heating installation',
      'Subfloor repair and preparation',
    ],
  },
  {
    id: 'handyman',
    icon: Wrench,
    title: 'General Handyman Services',
    description: 'Need help with smaller projects? We\'re happy to estimate on everything from drywall repair to tub surrounds.',
    image: 'https://cdn.abacus.ai/images/95a0c1ca-f12c-4ac4-ac71-80db83ba27b0.png',
    features: [
      'Drywall repair and installation',
      'Taping newly installed drywall',
      'Tub surround installation',
      'Painting and touch-ups',
      'Carpentry and trim work',
      'General repairs and maintenance',
    ],
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const Icon = service?.icon ?? Wrench
  const isEven = index % 2 === 0

  return (
    <motion.section
      ref={ref}
      id={service?.id ?? ''}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`py-16 ${isEven ? 'bg-white' : 'bg-neutral-light'}`}
    >
      <div className="container-max">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
          <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden card-shadow">
              <Image
                src={service?.image ?? ''}
                alt={service?.title ?? 'Service'}
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-dark">
                {service?.title ?? ''}
              </h2>
            </div>
            <p className="text-neutral-gray text-lg mb-6">
              {service?.description ?? ''}
            </p>
            <ul className="space-y-3 mb-8">
              {service?.features?.map?.((feature) => (
                <li key={feature ?? 'feature'} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-dark">{feature}</span>
                </li>
              )) ?? []}
            </ul>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              Get a Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default function ServicesContent() {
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
            Our <span className="text-accent">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-lg max-w-2xl mx-auto mb-8"
          >
            Comprehensive contractor services for all your home improvement needs. Quality workmanship backed by our 1-year guarantee.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {services?.map?.((service) => {
              const Icon = service?.icon ?? Wrench
              return (
                <a
                  key={service?.id ?? 'service'}
                  href={`#${service?.id ?? ''}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  {service?.title ?? ''}
                </a>
              )
            }) ?? []}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      {services?.map?.((service, index) => (
        <ServiceCard key={service?.id ?? index} service={service} index={index} />
      )) ?? []}

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Need a Service Not Listed?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
            We handle all types of home repairs and improvements. Contact us to discuss your specific project needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
            <a href="tel:+15195736000" className="bg-white text-accent hover:bg-neutral-light font-semibold py-3 px-6 rounded-md transition-all flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              519-573-6000
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
