'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { Star, Quote, ArrowRight, MapPin } from 'lucide-react'

const testimonials = [
  {
    name: 'Steve',
    location: 'London, ON',
    rating: 5,
    project: 'Home Renovations',
    text: "We have worked with Ryan for 10 years now. In that time, he has rebuilt our deck, renovated bathrooms and games rooms, as well as and painted the entire house. We have always been satisfied with the quality of his work, his professionalism and timeliness of his replies to our queries. You will not be sorry working with him. Thanks Ryan!",
  },
  {
    name: 'Kailee',
    location: 'London, ON',
    rating: 5,
    project: 'Sensory Room',
    text: "Ryan and team were great. We tasked them with making a stair landing a sensory room for our son, and the end result was awesome. They worked hard and fast and got everything accomplished in a weekend while our son was at respite so we didn't disrupt his routine too much. Their work was clean and well done. They communicated well and followed through.",
  },
  {
    name: 'Lynda',
    location: 'London, ON',
    rating: 5,
    project: 'Basement Renovation',
    text: "Our basement family room is gorgeous. The bathroom/laundry room is also outstanding! Our renovation was completed in a timely manner. Ryan has great vision when it comes to design and materials. Ryan was excellent to work with!",
  },
  {
    name: 'Teri',
    location: 'Brampton, ON',
    rating: 5,
    project: 'Bathroom Renovation',
    text: "Ryan responded quickly to my e-mail and came to give me a detailed estimate. He provided excellent suggestions incorporating all MY wants. He provided locations where I could purchase tubs, vanities, tiles, etc ensuring I got exactly what I wanted. The renovation began in a timely fashion and Felipe who did 90% of the work, was exceedingly competent in all aspects. He was extremely personable and polite, and ensured the kept other areas of the house clean. Ryan was also there every day to follow up on the progress and discuss any needed or wanted alterations. His communications were outstanding. The job was completed within the estimated time frame. I would highly recommend Ryan and Organic Handyman for any household requirements.",
  },
  {
    name: 'Vik',
    location: 'London, ON',
    rating: 5,
    project: 'Kitchen & Basement Renovation',
    text: "Ryan and his team were a pleasure to work with for a complex century heritage Wortley home renovation in late 2020. We had a kitchen renovation with a custom granite island, a complete basement renovation with a bathroom, and laundry relocation. Ryan was on site to supervise and follow the progress of work most days. The Organic Handyman team provided great value and fair pricing. I would highly recommend them for home renovation projects.",
  },
  {
    name: 'Faraz',
    location: 'London, ON',
    rating: 5,
    project: 'Flooring, Vanities, Pot Lights',
    text: "Ryan is very talented and his attention to detail really sets him apart from other contractors. We had new floors installed, 3 bathroom vanities replaced, pot lights replaced, and broken concrete on our patio repaired. All work was completed professionally and on time.",
  },
  {
    name: 'Simon',
    location: 'London, ON',
    rating: 5,
    project: 'Basement Pipe Replacement & Soundproofing',
    text: "Ryan and his team did an excellent job replacing old copper pipes with PEX in our basement and adding soundproofing. They were professional, efficient, and the work quality was outstanding. Would definitely use them again.",
  },
]

const stats = [
  { value: '25', label: 'Reviews' },
  { value: '4.8', label: 'Average Rating' },
  { value: '4.9', label: 'Quality of Work' },
  { value: '4.8', label: 'Communication' },
]

export default function TestimonialsContent() {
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
            Customer <span className="text-accent">Reviews</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Don&apos;t just take our word for it. Here&apos;s what homeowners across Ontario have to say about working with Ryan and The Organic Handyman. All reviews are verified on TrustedPros.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats?.map?.((stat, index) => (
              <motion.div
                key={stat?.label ?? index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-accent">{stat?.value ?? ''}</div>
                <div className="text-neutral-gray font-medium">{stat?.label ?? ''}</div>
              </motion.div>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section ref={ref} className="section-padding bg-neutral-light">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials?.map?.((testimonial, index) => (
              <motion.div
                key={testimonial?.name ?? index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 card-shadow relative"
              >
                <Quote className="absolute top-4 right-4 w-8 h-8 text-accent/20" />
                
                <div className="flex items-center gap-1 mb-3">
                  {Array?.from?.({ length: testimonial?.rating ?? 5 })?.map?.((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  )) ?? []}
                </div>

                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full mb-3">
                  {testimonial?.project ?? ''}
                </span>

                <p className="text-neutral-gray mb-4 leading-relaxed text-sm">
                  "{testimonial?.text ?? ''}"
                </p>

                <div className="border-t pt-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-neutral-dark">{testimonial?.name ?? ''}</p>
                    <p className="text-sm text-neutral-gray flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial?.location ?? ''}
                    </p>
                  </div>
                </div>
              </motion.div>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
            Join Our Satisfied Customers
          </h2>
          <p className="text-neutral-gray text-lg mb-8 max-w-xl mx-auto">
            Experience the quality and service that has earned us 500+ five-star reviews.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
            Get Your Free Quote
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
