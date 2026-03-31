import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-max py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/images/organic-handyman-logo.png"
                  alt="The Organic Handyman Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="font-bold text-lg leading-tight">
                <span className="block">The Organic</span>
                <span className="text-accent">Handyman</span>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-2">
              Fair Trade Quality. Built with Intention.
            </p>
            <p className="text-white/80 text-sm leading-relaxed">
              Quality workmanship guaranteed since 2012. Customer satisfaction with detailed communication and fair, transparent pricing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <Link href="/services" className="block text-white/80 hover:text-accent transition-colors">
                Our Services
              </Link>
              <Link href="/portfolio" className="block text-white/80 hover:text-accent transition-colors">
                Portfolio
              </Link>
              <Link href="/about" className="block text-white/80 hover:text-accent transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="block text-white/80 hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <nav className="space-y-2">
              <Link href="/services#kitchen" className="block text-white/80 hover:text-accent transition-colors">
                Kitchen Renovations
              </Link>
              <Link href="/services#bathroom" className="block text-white/80 hover:text-accent transition-colors">
                Bathroom Renovations
              </Link>
              <Link href="/services#basement" className="block text-white/80 hover:text-accent transition-colors">
                Basement Renovations
              </Link>
              <Link href="/services#decks" className="block text-white/80 hover:text-accent transition-colors">
                Decks & Fencing
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a href="tel:+15195736000" className="flex items-center gap-3 text-white/80 hover:text-accent transition-colors">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>519-573-6000</span>
              </a>
              <a href="mailto:info@theorganichandyman.ca" className="flex items-center gap-3 text-white/80 hover:text-accent transition-colors">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@theorganichandyman.ca</span>
              </a>
              <div className="flex items-start gap-3 text-white/80">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Orangeville, Caledon, Brampton, Mississauga & West GTA</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span>Mon-Sat: 8am - 6pm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-white/60 text-sm">
          <p>© 2026 The Organic Handyman. All rights reserved. Quality Workmanship Guaranteed.</p>
        </div>
      </div>
    </footer>
  )
}
