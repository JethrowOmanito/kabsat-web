import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse photos of Kabsat La Union — beachfront dining, Ilocano dishes, signature cocktails, live music nights, and stunning La Union sunsets.',
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph/gallery',
  },
  openGraph: {
    title: 'Gallery — Kabsat La Union',
    description:
      'See Kabsat La Union through our lens — beachfront dining, sunset views, signature dishes, cocktails, and live music in San Juan, La Union.',
    url: 'https://www.kabsatlaunion.com.ph/gallery',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-gallery-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union gallery',
      },
    ],
  },
};

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  span?: 'wide' | 'tall' | 'normal';
}

const galleryImages: GalleryImage[] = [
  {
    src: '/images/gallery/photo-08.png',
    alt: 'Kabsat La Union lit up at night viewed from the beach',
    category: 'Exterior',
    span: 'wide',
  },
  {
    src: '/images/gallery/photo-09.png',
    alt: 'Kabsat La Union bar decorated for Christmas',
    category: 'Interior',
    span: 'tall',
  },
  {
    src: '/images/gallery/photo-10.png',
    alt: 'Kabsat La Union outdoor garden pathway with tropical plants',
    category: 'Interior',
  },
  {
    src: '/images/gallery/photo-11.png',
    alt: 'Kabsat La Union food spread — fish, seafood, and grilled dishes',
    category: 'Signature Dishes',
    span: 'wide',
  },
  {
    src: '/images/gallery/photo-12.png',
    alt: 'Kabsat La Union full building lit at night from the beach',
    category: 'Exterior',
  },
  {
    src: '/images/gallery/photo-13.png',
    alt: 'Sperry Summer Chase the Waves event at Kabsat La Union featuring The Ridleys',
    category: 'Events',
    span: 'tall',
  },
  {
    src: '/images/gallery/photo-14.jpg',
    alt: 'Crispy Bagnet — Kabsat La Union signature Ilocano dish',
    category: 'Signature Dishes',
  },
  {
    src: '/images/gallery/photo-01.png',
    alt: 'Kabsat La Union multi-level interior staircase with Christmas decor',
    category: 'Interior',
    span: 'wide',
  },
  {
    src: '/images/gallery/photo-02.png',
    alt: 'Kabsat La Union beachfront dining with panoramic ocean view',
    category: 'Beachfront Dining',
  },
  {
    src: '/images/gallery/photo-03.jpg',
    alt: 'Kabsat La Union table spread with rice, grilled meats, and sides',
    category: 'Signature Dishes',
    span: 'tall',
  },
  {
    src: '/images/gallery/photo-04.png',
    alt: 'Kabsat signature cocktails at golden hour by the ocean',
    category: 'Cocktails',
  },
  {
    src: '/images/gallery/photo-05.png',
    alt: 'Kabsat Villas stone wall logo sign',
    category: 'Exterior',
  },
  {
    src: '/images/gallery/photo-06.png',
    alt: 'Kabsat La Union team Halloween costume party',
    category: 'Events',
    span: 'wide',
  },
  {
    src: '/images/gallery/photo-07.png',
    alt: 'Wine toast on the beach at Kabsat La Union',
    category: 'Cocktails',
  },
];

const categories = [
  'All',
  'Beachfront Dining',
  'Signature Dishes',
  'Cocktails',
  'Interior',
  'Exterior',
  'Events',
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 to-ocean text-white py-20 px-4 text-center">
        <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
          Kabsat La Union
        </p>
        <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
          Gallery
        </h1>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto">
          A window into life at Kabsat — the food, the sunsets, the music, and the people
          who make our beachfront table feel like home.
        </p>
      </section>

      {/* Category Filter (visual only — shows all) */}
      <div className="sticky top-16 z-20 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-2 py-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  cat === 'All'
                    ? 'bg-coral text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-coral hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-gray-100"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  img.span === 'wide'
                    ? 'aspect-[4/3]'
                    : img.span === 'tall'
                    ? 'aspect-[3/4]'
                    : 'aspect-square'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block bg-coral text-white text-xs font-semibold px-2 py-1 rounded-full mb-1">
                    {img.category}
                  </span>
                  <p className="text-white text-sm font-medium leading-tight line-clamp-2">
                    {img.alt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram CTA */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-500 to-coral py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </div>
          <h2 className="font-playfair text-3xl font-bold mb-3">
            Follow Us on Instagram
          </h2>
          <p className="text-white/90 mb-6">
            Tag us in your Kabsat moments and we might feature you on our feed.
          </p>
          <a
            href="https://instagram.com/kabsatlaunion"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-pink-600 font-bold px-8 py-3 rounded-full hover:bg-tide transition-colors duration-200"
          >
            @kabsatlaunion
          </a>
        </div>
      </section>
    </div>
  );
}
