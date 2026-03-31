'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ArrowRight, Star } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://cdn.abacus.ai/images/f2c8e0df-f61b-4fd0-b264-f4f9e2a4da90.png"
          alt="Professional contractor at work"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-accent mb-4"
          >
            <Star className="w-5 h-5 fill-current" />
            <span className="font-medium">Rated 4.8/5 from 25 reviews on TrustedPros</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Fair Trade Quality.{' '}
            <span className="text-accent">Built with Intention.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/90 mb-8 leading-relaxed"
          >
            Quality workmanship guaranteed. From kitchen and bathroom renovations to basements, decks, and fencing — we handle it all with expertise built over 13+ years. Serving Orangeville, Caledon, Brampton, Mississauga & West GTA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/contact" className="btn-primary inline-flex items-center justify-center gap-2 text-lg">
              Get Free Estimate
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+15195736000"
              className="btn-secondary inline-flex items-center justify-center gap-2 text-lg"
            >
              <Phone className="w-5 h-5" />
              519-573-6000
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-white/80 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              Quality Guaranteed
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              Fair & Transparent Pricing
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              Free Estimates
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
