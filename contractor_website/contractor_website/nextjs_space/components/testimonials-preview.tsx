'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'
import Link from 'next/link'

const testimonials = [
  {
    name: 'Kailee',
    location: 'London, ON',
    rating: 5,
    text: "Ryan and team were great. We tasked them with making a stair landing a sensory room for our son, and the end result was awesome. They worked hard and fast and got everything accomplished in a weekend while our son was at respite so we didn't disrupt his routine too much.",
    project: 'Sensory Room',
  },
  {
    name: 'Lynda',
    location: 'London, ON',
    rating: 5,
    text: "Our basement family room is gorgeous. The bathroom/laundry room is also outstanding! Our renovation was completed in a timely manner. Ryan has great vision when it comes to design and materials. Ryan was excellent to work with!",
    project: 'Basement Renovation',
  },
  {
    name: 'Teri',
    location: 'Brampton, ON',
    rating: 5,
    text: "Ryan responded quickly to my e-mail and came to give me a detailed estimate. He provided excellent suggestions incorporating all MY wants. The renovation began in a timely fashion. I would highly recommend Ryan and Organic Handyman for any household requirements.",
    project: 'Bathroom Renovation',
  },
]

export default function TestimonialsPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-primary">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our <span className="text-accent">Clients</span> Say
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what homeowners across Ontario have to say about working with Ryan and The Organic Handyman.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials?.map?.((testimonial, index) => (
            <motion.div
              key={testimonial?.name ?? index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-lg p-6 card-shadow relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-accent/20" />
              
              <div className="flex items-center gap-1 mb-4">
                {Array?.from?.({ length: testimonial?.rating ?? 5 })?.map?.((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                )) ?? []}
              </div>

              <p className="text-neutral-gray mb-6 leading-relaxed">
                "{testimonial?.text ?? ''}"
              </p>

              <div className="border-t pt-4">
                <p className="font-semibold text-neutral-dark">{testimonial?.name ?? ''}</p>
                <p className="text-sm text-neutral-gray">{testimonial?.location ?? ''}</p>
                <p className="text-sm text-accent font-medium mt-1">{testimonial?.project ?? ''}</p>
              </div>
            </motion.div>
          )) ?? []}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link href="/testimonials" className="btn-primary inline-flex items-center gap-2">
            Read More Reviews
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
