'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  // Start with scrolled state (dark text) to ensure visibility during hydration
  const [isScrolled, setIsScrolled] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    // On client, determine actual scroll state
    const updateScrollState = () => {
      if (!isHomePage) {
        setIsScrolled(true)
      } else {
        setIsScrolled(window?.scrollY > 20)
      }
    }
    
    updateScrollState()
    window?.addEventListener?.('scroll', updateScrollState)
    return () => window?.removeEventListener?.('scroll', updateScrollState)
  }, [isHomePage])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image
                src="/images/organic-handyman-logo.png"
                alt="The Organic Handyman Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className={`font-bold text-lg leading-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>
              <span className="block">The Organic</span>
              <span className="text-accent">Handyman</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation?.map?.((item) => (
              <Link
                key={item?.name ?? 'nav'}
                href={item?.href ?? '/'}
                className={`font-medium transition-colors hover:text-accent ${
                  isScrolled ? 'text-neutral-dark' : 'text-white'
                }`}
              >
                {item?.name}
              </Link>
            )) ?? []}
          </nav>

          {/* Phone & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+15195736000"
              className={`flex items-center gap-2 font-semibold ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
            >
              <Phone className="w-5 h-5" />
              519-573-6000
            </a>
            <Link href="/contact" className="btn-primary">
              Get Free Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-neutral-dark' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-neutral-dark' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-white shadow-xl border-t"
          >
            <div className="container-max py-4">
              <nav className="flex flex-col gap-2">
                {navigation?.map?.((item) => (
                  <Link
                    key={item?.name ?? 'mobile-nav'}
                    href={item?.href ?? '/'}
                    className="py-3 px-4 text-neutral-dark font-medium hover:bg-neutral-light rounded-md transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item?.name}
                  </Link>
                )) ?? []}
              </nav>
              <div className="mt-4 pt-4 border-t space-y-3">
                <a
                  href="tel:+15195736000"
                  className="flex items-center justify-center gap-2 text-primary font-semibold py-3"
                >
                  <Phone className="w-5 h-5" />
                  519-573-6000
                </a>
                <Link
                  href="/contact"
                  className="btn-primary block text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
