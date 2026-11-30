import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import StickyBookingButton from '@/components/StickyBookingButton';
import ReservationMaintenanceOverlay from '@/components/ReservationMaintenanceOverlay';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kabsatlaunion.com.ph'),
  title: {
    template: '%s | Kabsat La Union',
    default: 'Kabsat La Union — Filipino Kitchen & Bar by the Beach',
  },
  description:
    'Kabsat La Union is a beachfront Filipino restaurant in Urbiztondo, San Juan, La Union. Fresh seafood, Ilocano classics, handcrafted cocktails, and unforgettable sunset views.',
  keywords: [
    'Kabsat La Union',
    'restaurant San Juan La Union',
    'beachfront dining La Union',
    'Filipino restaurant La Union',
    'Urbiztondo restaurant',
    'seafood La Union',
    'Ilocano cuisine',
  ],
  authors: [{ name: 'Kabsat La Union' }],
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: 'https://www.kabsatlaunion.com.ph',
    siteName: 'Kabsat La Union',
    title: 'Kabsat La Union — Filipino Kitchen & Bar by the Beach',
    description:
      'Beachfront Filipino dining in San Juan, La Union. Fresh seafood, Ilocano classics, handcrafted cocktails, and sunset views.',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union beachfront restaurant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kabsat La Union — Filipino Kitchen & Bar by the Beach',
    description:
      'Beachfront Filipino dining in San Juan, La Union. Fresh seafood, Ilocano classics, and unforgettable sunset views.',
    images: ['https://picsum.photos/seed/kabsat-og/1200/630'],
  },
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph',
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
};

const restaurantJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Kabsat La Union',
  description:
    'A beachfront Filipino restaurant and bar in Urbiztondo, San Juan, La Union, Philippines, serving Ilocano classics, fresh seafood, and handcrafted cocktails.',
  url: 'https://www.kabsatlaunion.com.ph',
  telephone: '+639175565116',
  email: 'kabsatlaunion@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'North Shore, Barangay Urbiztondo',
    addressLocality: 'San Juan',
    addressRegion: 'La Union',
    addressCountry: 'PH',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 16.6754,
    longitude: 120.3244,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '22:00',
    },
  ],
  servesCuisine: ['Filipino', 'Ilocano', 'Seafood'],
  priceRange: '₱₱',
  image: 'https://picsum.photos/seed/kabsat-og/1200/630',
  sameAs: [
    'https://www.facebook.com/kabsatlaunion',
    'https://instagram.com/kabsatlaunion',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className="font-inter antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatBot />
        <StickyBookingButton />
        <ReservationMaintenanceOverlay />
      </body>
    </html>
  );
}
