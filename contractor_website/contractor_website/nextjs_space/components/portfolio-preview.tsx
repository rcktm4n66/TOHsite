'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Eye } from 'lucide-react'

const projects = [
  {
    title: 'Modern Kitchen Transformation',
    category: 'Kitchen Remodeling',
    description: 'Complete kitchen overhaul with custom cabinetry and quartz countertops',
    image: 'https://cdn.abacus.ai/images/1cec97b1-ed13-4f7b-92b1-28082b5714d1.png',
  },
  {
    title: 'Spa-Inspired Bathroom',
    category: 'Bathroom Renovation',
    description: 'Luxurious master bath with walk-in shower and custom tile work',
    image: 'https://cdn.abacus.ai/images/73e819e7-356d-4924-b28d-4a524f9cf7dc.png',
  },
  {
    title: 'Outdoor Living Deck',
    category: 'Carpentry',
    description: 'Beautiful composite deck with built-in seating and pergola',
    image: 'https://cdn.abacus.ai/images/c250c098-db0a-43ff-be2f-ae25ce0a5626.png',
  },
  {
    title: 'Living Room Renovation',
    category: 'Interior Renovation',
    description: 'Open concept living space with modern finishes throughout',
    image: 'https://cdn.abacus.ai/images/a3649d70-c700-4514-a137-2bca5be96e87.png',
  },
]

export default function PortfolioPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-neutral-gray text-lg max-w-2xl mx-auto">
            Take a look at some of our recent work. Every project showcases our commitment to quality and attention to detail.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects?.map?.((project, index) => (
            <motion.div
              key={project?.title ?? index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-lg card-shadow"
            >
              <div className="relative aspect-video">
                <Image
                  src={project?.image ?? ''}
                  alt={project?.title ?? 'Project'}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-accent text-sm font-medium mb-2">
                    {project?.category ?? ''}
                  </span>
                  <h3 className="text-white text-xl font-semibold mb-2">
                    {project?.title ?? ''}
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    {project?.description ?? ''}
                  </p>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 text-white font-medium text-sm group-hover:text-accent transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    View Project
                  </Link>
                </div>
              </div>
            </motion.div>
          )) ?? []}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <Link href="/portfolio" className="btn-primary inline-flex items-center gap-2">
            View Full Portfolio
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
