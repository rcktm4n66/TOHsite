'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Award, Users, Clock, Wrench, CheckCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

const stats = [
  { icon: Clock, value: 13, suffix: '+', label: 'Years Experience' },
  { icon: Users, value: 25, suffix: '', label: 'Customer Reviews' },
  { icon: Wrench, value: 4.8, suffix: '/5', label: 'Average Rating' },
  { icon: Shield, value: 100, suffix: '%', label: 'Quality Guaranteed' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

  useEffect(() => {
    if (inView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [inView, value])

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-primary">
      {count?.toLocaleString?.() ?? '0'}{suffix}
    </span>
  )
}

export default function TrustBadges() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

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
            Trusted by Homeowners Across <span className="text-accent">Ontario</span>
          </h2>
          <p className="text-neutral-gray text-lg max-w-2xl mx-auto">
            Our commitment to quality workmanship, detailed communication, and fair transparent pricing has earned us a reputation as the trusted choice in Orangeville and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats?.map?.((stat, index) => {
            const Icon = stat?.icon ?? Shield
            return (
              <motion.div
                key={stat?.label ?? index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-neutral-light rounded-lg card-shadow"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <AnimatedCounter value={stat?.value ?? 0} suffix={stat?.suffix ?? ''} />
                <p className="text-neutral-gray font-medium mt-2">{stat?.label ?? ''}</p>
              </motion.div>
            )
          }) ?? []}
        </div>

        {/* Trust Signals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-wrap justify-center items-center gap-8 text-neutral-gray"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span>Quality Workmanship Guaranteed</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-accent" />
            <span>TrustedPros Verified</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span>Fair & Transparent Pricing</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span>Detailed Communication</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
