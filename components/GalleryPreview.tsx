import Link from 'next/link';

const previewImages = [
  {
    src: '/images/gallery/photo-02.png',
    alt: 'Kabsat La Union beachfront dining with ocean view',
    span: 'col-span-2 row-span-2',
  },
  {
    src: '/images/gallery/photo-14.jpg',
    alt: 'Kabsat La Union signature dish',
    span: 'col-span-1',
  },
  {
    src: '/images/gallery/photo-04.png',
    alt: 'Kabsat golden hour by the beach',
    span: 'col-span-1',
  },
  {
    src: '/images/gallery/photo-08.png',
    alt: 'Kabsat La Union at night from the beach',
    span: 'col-span-1',
  },
  {
    src: '/images/gallery/photo-11.png',
    alt: 'Kabsat La Union dining spread',
    span: 'col-span-1',
  },
  {
    src: '/images/gallery/photo-07.png',
    alt: 'Beachfront view at Kabsat La Union',
    span: 'col-span-1',
  },
];

export default function GalleryPreview() {
  return (
    <section className="py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-gold font-inter text-xs uppercase tracking-[0.3em] mb-5">
            Gallery
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-stone mb-5">
            Life at Kabsat
          </h2>
          <p className="text-stone/55 text-base max-w-xl mx-auto font-light leading-relaxed">
            Sunsets, the sea, and the waves that brought us all here.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 grid-rows-2 gap-2 h-[500px] sm:h-[600px]">
          {previewImages.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group ${img.span}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-3 border border-stone/25 text-stone/70 text-sm tracking-widest uppercase px-8 py-3.5 hover:border-stone hover:text-stone transition-all duration-300"
          >
            View Full Gallery
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
