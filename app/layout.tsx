import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const serif = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const sans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://lx-club.com'),
  title: {
    default: 'LX Club — Premium Private Members Club in Lisbon, Portugal',
    template: '%s | LX Club',
  },
  description:
    'LX Club is an exclusive private members club in the heart of Lisbon for expats and globally-minded professionals. Premium coworking, curated events, concierge services, and a founding membership starting at €2,000/year. Opening Autumn 2026.',
  keywords: [
    'private members club lisbon',
    'expat club portugal',
    'premium members club lisbon',
    'coworking lisbon expats',
    'founding membership lisbon',
    'private club lisbon',
    'expat networking lisbon',
    'lisbon coworking space',
    'members club portugal',
    'lisbon expat community',
    'exclusive club lisbon',
    'private workspace lisbon',
  ],
  authors: [{ name: 'LX Club', url: 'https://lx-club.com' }],
  creator: 'LX Club',
  publisher: 'LX Launch',
  alternates: {
    canonical: 'https://lx-club.com',
  },
  openGraph: {
    title: 'LX Club — Premium Private Members Club in Lisbon',
    description:
      'An intimate private members club in central Lisbon for expats and globally-minded professionals. Premium coworking, curated events, and bespoke concierge services. Founding memberships now open — €2,000/year locked for life. Opening Autumn 2026.',
    url: 'https://lx-club.com',
    siteName: 'LX Club',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LX Club — Premium Private Members Club in Lisbon, Portugal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LX Club — Premium Private Members Club in Lisbon',
    description:
      'An intimate private members club in central Lisbon. Premium coworking, curated events, and bespoke concierge services for expats. Founding memberships now open.',
    images: ['/og-image.jpg'],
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
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
  },
  category: 'business',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-charcoal-900 text-ivory antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}
