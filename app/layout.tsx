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
  title: 'LX Club — Private Members Club in Lisbon',
  description: 'An exclusive private members club in the heart of Lisbon. A sanctuary of refined living, curated experiences, and meaningful connections. Opening Autumn 2026.',
  keywords: ['members club', 'Lisbon', 'private club', 'expat', 'networking', 'Portugal'],
  openGraph: {
    title: 'LX Club — Private Members Club in Lisbon',
    description: 'A sanctuary of refined living in the heart of Lisbon. Opening Autumn 2026.',
    url: 'https://lx-club.com',
    siteName: 'LX Club',
    type: 'website',
  },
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
