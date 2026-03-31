import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { LocalBusinessSchema } from '@/components/structured-data'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: {
    default: 'The Organic Handyman | Handyman & Renovations in Orangeville, Caledon, Brampton',
    template: '%s | The Organic Handyman'
  },
  description: 'The Organic Handyman - Fair Trade Quality. Built with Intention. Professional kitchen, bathroom & basement renovations, decks, fencing & handyman services. Serving Orangeville, Caledon, Brampton, Mississauga & West GTA. 4.8★ on TrustedPros. Call 519-573-6000.',
  keywords: 'handyman Orangeville, contractor Caledon, renovation Brampton, kitchen renovation Mississauga, bathroom renovation, basement finishing, deck builder, fence installation, West GTA contractor, Dufferin County handyman, Peel Region renovations',
  authors: [{ name: 'The Organic Handyman' }],
  creator: 'The Organic Handyman',
  publisher: 'The Organic Handyman',
  formatDetection: {
    telephone: true,
    email: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'The Organic Handyman | Fair Trade Quality. Built with Intention.',
    description: 'Professional renovations & handyman services in Orangeville, Caledon, Brampton, Mississauga & West GTA. Kitchen, bathroom, basement renovations, decks & fencing. 13+ years experience. 4.8★ rating. Free estimates!',
    images: ['/og-image.png'],
    type: 'website',
    locale: 'en_CA',
    siteName: 'The Organic Handyman',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Organic Handyman | Renovations in Orangeville & West GTA',
    description: 'Quality renovations & handyman services. Kitchen, bathroom, basement, decks & fencing. Serving Orangeville, Caledon, Brampton & Mississauga.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  verification: {
    // Add your verification codes here when ready
    // google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
        <LocalBusinessSchema />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
