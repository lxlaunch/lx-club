import HomeClient from './HomeClient'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://lx-club.com/#organization',
      name: 'LX Club',
      url: 'https://lx-club.com',
      email: 'hello@lx-club.com',
      description:
        'LX Club is a premium private members club in Lisbon, Portugal, offering coworking, curated events, and concierge services for expats and globally-minded professionals.',
      foundingDate: '2025',
      founder: {
        '@type': 'Organization',
        name: 'LX Launch',
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://lx-club.com/#localbusiness',
      name: 'LX Club',
      description:
        'Premium private members club in central Lisbon offering coworking spaces, a members lounge, bar, curated events, and bespoke concierge services for expats and globally-minded professionals.',
      url: 'https://lx-club.com',
      email: 'hello@lx-club.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lisbon',
        postalCode: '1050-053',
        addressCountry: 'PT',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 38.7353,
        longitude: -9.1427,
      },
      openingHours: 'Mo-Su',
      priceRange: '€€€',
      image: 'https://lx-club.com/og-image.jpg',
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://lx-club.com/#website',
      url: 'https://lx-club.com',
      name: 'LX Club',
      publisher: {
        '@id': 'https://lx-club.com/#organization',
      },
    },
    {
      '@type': 'WebPage',
      '@id': 'https://lx-club.com/#webpage',
      url: 'https://lx-club.com',
      name: 'LX Club — Premium Private Members Club in Lisbon, Portugal',
      description:
        'Join LX Club, an exclusive private members club in central Lisbon. Premium coworking, curated events, and concierge services for expats. Founding memberships by application.',
      isPartOf: {
        '@id': 'https://lx-club.com/#website',
      },
      about: {
        '@id': 'https://lx-club.com/#organization',
      },
    },
    {
      '@type': 'Offer',
      name: 'LX Club Founding Membership',
      description:
        'Founding membership at LX Club. Includes unlimited club access, concierge services, guest privileges, and priority event booking.',
      availability: 'https://schema.org/PreOrder',
      url: 'https://lx-club.com/#membership',
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  )
}
