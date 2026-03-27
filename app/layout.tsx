import type { Metadata } from 'next'
import { Crimson_Text, Poppins } from 'next/font/google'
import './globals.css'

const serif = Crimson_Text({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif'
})

const sans = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'LX Club - Premium Members Club in Lisbon',
  description: 'An exclusive members club in the heart of Lisbon. Discover a haven of sophistication, networking, and bespoke services for discerning minds.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-black text-cream antialiased">
        {children}
      </body>
    </html>
  )
}
