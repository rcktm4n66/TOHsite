'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { Filter, X, ArrowRight, MapPin, Calendar, CheckCircle } from 'lucide-react'

const categories = ['All', 'Kitchen', 'Bathroom', 'Deck & Outdoor', 'Interior', 'Painting']

const projects = [
  {
    id: 1,
    title: 'Modern Kitchen Transformation',
    category: 'Kitchen',
    location: 'Toronto, ON',
    duration: '3 weeks',
    description: 'Complete kitchen overhaul featuring custom white shaker cabinets, quartz countertops, subway tile backsplash, and stainless steel appliances.',
    image: 'https://cdn.abacus.ai/images/1cec97b1-ed13-4f7b-92b1-28082b5714d1.png',
    highlights: ['Custom cabinetry', 'Quartz countertops', 'New appliances', 'Under-cabinet lighting'],
  },
  {
    id: 2,
    title: 'Spa-Inspired Master Bath',
    category: 'Bathroom',
    location: 'Mississauga, ON',
    duration: '2 weeks',
    description: 'Luxurious master bathroom renovation with walk-in rainfall shower, freestanding tub, heated floors, and custom tile work throughout.',
    image: 'https://cdn.abacus.ai/images/73e819e7-356d-4924-b28d-4a524f9cf7dc.png',
    highlights: ['Walk-in shower', 'Heated floors', 'Custom tile', 'New vanity'],
  },
  {
    id: 3,
    title: 'Outdoor Living Deck',
    category: 'Deck & Outdoor',
    location: 'Oakville, ON',
    duration: '2.5 weeks',
    description: 'Beautiful composite deck with built-in seating, pergola with retractable shade, and integrated LED lighting for evening entertainment.',
    image: 'https://cdn.abacus.ai/images/c250c098-db0a-43ff-be2f-ae25ce0a5626.png',
    highlights: ['Composite decking', 'Built-in seating', 'Pergola', 'LED lighting'],
  },
  {
    id: 4,
    title: 'Open Concept Living Room',
    category: 'Interior',
    location: 'Burlington, ON',
    duration: '4 weeks',
    description: 'Major interior renovation creating an open concept living space with new hardwood floors, recessed lighting, and custom built-in entertainment center.',
    image: 'https://cdn.abacus.ai/images/a3649d70-c700-4514-a137-2bca5be96e87.png',
    highlights: ['Open concept layout', 'Hardwood floors', 'Built-in shelving', 'Recessed lighting'],
  },
  {
    id: 5,
    title: 'Traditional Kitchen Update',
    category: 'Kitchen',
    location: 'Markham, ON',
    duration: '2.5 weeks',
    description: 'Classic kitchen renovation with wood cabinetry, granite countertops, and warm neutral color palette creating a timeless look.',
    image: 'https://cdn.abacus.ai/images/41d98d01-3237-4743-bff5-21711496f16a.png',
    highlights: ['Wood cabinets', 'Granite counters', 'Tile backsplash', 'New flooring'],
  },
  {
    id: 6,
    title: 'Contemporary Bathroom Suite',
    category: 'Bathroom',
    location: 'Vaughan, ON',
    duration: '10 days',
    description: 'Sleek modern bathroom with floating vanity, frameless glass shower enclosure, and geometric patterned floor tiles.',
    image: 'https://cdn.abacus.ai/images/9ee824c7-e6f5-4568-bc51-dcaec43406ff.png',
    highlights: ['Floating vanity', 'Glass shower', 'Pattern tiles', 'Modern fixtures'],
  },
]

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="group cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="bg-white rounded-lg overflow-hidden card-shadow">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={project?.image ?? ''}
              alt={project?.title ?? 'Project'}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-sm font-medium">Click to view details</span>
            </div>
          </div>
          <div className="p-5">
            <span className="text-accent text-sm font-medium">{project?.category ?? ''}</span>
            <h3 className="text-lg font-semibold text-neutral-dark mt-1 group-hover:text-accent transition-colors">
              {project?.title ?? ''}
            </h3>
            <div className="flex items-center gap-4 mt-2 text-sm text-neutral-gray">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {project?.location ?? ''}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e?.stopPropagation?.()}
            >
              <div className="relative aspect-video">
                <Image
                  src={project?.image ?? ''}
                  alt={project?.title ?? 'Project'}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-neutral-light transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <span className="text-accent font-medium">{project?.category ?? ''}</span>
                <h2 className="text-2xl font-bold text-neutral-dark mt-1 mb-4">
                  {project?.title ?? ''}
                </h2>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-neutral-gray">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {project?.location ?? ''}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Duration: {project?.duration ?? ''}
                  </span>
                </div>
                <p className="text-neutral-gray mb-6">{project?.description ?? ''}</p>
                <h3 className="font-semibold text-neutral-dark mb-3">Project Highlights</h3>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {project?.highlights?.map?.((highlight) => (
                    <div key={highlight ?? 'highlight'} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm text-neutral-dark">{highlight}</span>
                    </div>
                  )) ?? []}
                </div>
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Start Your Project
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function PortfolioContent() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects?.filter?.((p) => p?.category === activeCategory) ?? []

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
            Our <span className="text-accent">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Browse our collection of completed projects. Each one showcases our commitment to quality craftsmanship and attention to detail.
          </motion.p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section ref={ref} className="section-padding bg-neutral-light">
        <div className="container-max">
          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories?.map?.((category) => (
              <button
                key={category ?? 'category'}
                onClick={() => setActiveCategory(category ?? 'All')}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-accent text-white shadow-md'
                    : 'bg-white text-neutral-dark hover:bg-accent/10'
                }`}
              >
                {category}
              </button>
            )) ?? []}
          </motion.div>

          {/* Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects?.map?.((project) => (
                <ProjectCard key={project?.id ?? 'project'} project={project} />
              )) ?? []}
            </AnimatePresence>
          </motion.div>

          {filteredProjects?.length === 0 && (
            <p className="text-center text-neutral-gray py-12">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Ready to Create Your Dream Space?
          </h2>
          <p className="text-neutral-gray text-lg mb-8 max-w-xl mx-auto">
            Let us help bring your vision to life. Contact us for a free consultation and estimate.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
