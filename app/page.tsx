import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import GalleryPreview from '@/components/GalleryPreview';
import LocationMap from '@/components/LocationMap';
import ReservationCTA from '@/components/ReservationCTA';
import FAQSection from '@/components/FAQSection';

export interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url?: string;
}

const FALLBACK_REVIEWS: GoogleReview[] = [
  {
    author_name: 'Mico Reyes',
    rating: 5,
    text: 'I have eaten at every major restaurant in La Union over the past five years and Kabsat is in another league. The Bagnet is the best I have ever had — absolutely shatteringly crispy with meat that stays juicy inside. Combined with the beachfront setting and the sunset cocktails, this was one of the best dinners of my life.',
    relative_time_description: '2 months ago',
  },
  {
    author_name: 'Angela Soriano',
    rating: 5,
    text: 'We came for our anniversary and Kabsat made it unforgettable. The live acoustic guitarist was playing as the sun went down, and the Seafood Platter for Two was absolutely stunning. The Kabsat Sunset cocktail should be mandatory for every visitor to La Union.',
    relative_time_description: '3 months ago',
  },
  {
    author_name: 'Paolo Manalo',
    rating: 5,
    text: 'We bring our family to La Union every Holy Week and Kabsat has become our non-negotiable dinner spot. The kids love the Halo-Halo and the buko shake. The adults cannot get enough of the Tuna Panga and the Wagyu Sisig.',
    relative_time_description: '4 months ago',
  },
  {
    author_name: 'Kai Ybañez',
    rating: 5,
    text: 'As someone from the north who takes Ilocano food seriously, Kabsat La Union is doing something genuinely special. The Dinakdakan and Bagnet Kare-Kare rival anything I have had in Laoag. Kabsat is the real thing.',
    relative_time_description: '1 month ago',
  },
];

async function getGoogleReviews(): Promise<{
  reviews: GoogleReview[];
  rating: number;
  total: number;
  source: 'google' | 'static';
}> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return { reviews: FALLBACK_REVIEWS, rating: 4.9, total: 0, source: 'static' };

  try {
    const searchRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/textsearch/json?query=Kabsat+La+Union+San+Juan&key=${apiKey}`,
      { next: { revalidate: 86400 } },
    );
    const searchData = await searchRes.json();
    const placeId: string | undefined = searchData.results?.[0]?.place_id;
    if (!placeId) throw new Error('Place not found');

    const detailsRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total,reviews&key=${apiKey}`,
      { next: { revalidate: 86400 } },
    );
    const detailsData = await detailsRes.json();
    const place = detailsData.result;

    return {
      reviews: place.reviews?.slice(0, 6) ?? FALLBACK_REVIEWS,
      rating: place.rating ?? 4.9,
      total: place.user_ratings_total ?? 0,
      source: 'google',
    };
  } catch {
    return { reviews: FALLBACK_REVIEWS, rating: 4.9, total: 0, source: 'static' };
  }
}

export const metadata: Metadata = {
  title: { absolute: 'Kabsat La Union | Beachfront Filipino Restaurant in San Juan' },
  description:
    'Kabsat La Union is a beachfront Filipino restaurant in Urbiztondo, San Juan, La Union. Enjoy fresh seafood, Ilocano classics, handcrafted cocktails, and unforgettable sunset views.',
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph',
  },
  openGraph: {
    title: 'Kabsat La Union — Filipino Kitchen & Bar by the Beach',
    description:
      'Beachfront dining in San Juan, La Union. Fresh seafood, Ilocano classics, handcrafted cocktails, and sunset views.',
    url: 'https://www.kabsatlaunion.com.ph',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-home/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union beachfront restaurant at sunset',
      },
    ],
  },
};

export default async function HomePage() {
  const { reviews, rating, total, source } = await getGoogleReviews();

  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Testimonials reviews={reviews} rating={rating} total={total} source={source} />
      <GalleryPreview />
      <LocationMap />
      <ReservationCTA />
      <FAQSection />
      <section className="bg-stone text-ivory/60 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <a href="tel:+639175565116" className="flex items-center gap-2.5 text-sm hover:text-gold transition-colors">
              <svg className="w-4 h-4 text-gold/60 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +63 917 556 5116
            </a>
            <a href="mailto:kabsatlaunion@gmail.com" className="flex items-center gap-2.5 text-sm hover:text-gold transition-colors">
              <svg className="w-4 h-4 text-gold/60 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              kabsatlaunion@gmail.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
