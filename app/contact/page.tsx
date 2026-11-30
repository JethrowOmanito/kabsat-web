import type { Metadata } from 'next';
import ContactClientPage from './ContactClientPage';

export const metadata: Metadata = {
  title: 'Contact & Reservations',
  description:
    'Reserve a table at Kabsat La Union, San Juan La Union. Contact us for inquiries, private events, or group bookings. Beachfront Filipino restaurant, open daily 10 AM – 10 PM.',
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph/contact',
  },
  openGraph: {
    title: 'Contact & Reservations — Kabsat La Union',
    description:
      'Reserve your beachfront table at Kabsat La Union, San Juan, La Union. Contact us by phone, email, or Facebook.',
    url: 'https://www.kabsatlaunion.com.ph/contact',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-contact/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union contact and reservations',
      },
    ],
  },
};

export default function ContactPage() {
  return <ContactClientPage />;
}
