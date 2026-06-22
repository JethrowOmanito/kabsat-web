import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Kabsat La Union beachfront"
        fill
        className="object-cover object-top"
        priority
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/50 to-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
        <span className="inline-block text-gold/90 font-inter text-xs uppercase tracking-[0.35em] mb-8">
          Urbiztondo &nbsp;·&nbsp; San Juan &nbsp;·&nbsp; La Union
        </span>

        <h1 className="font-playfair text-5xl sm:text-6xl lg:text-8xl font-bold leading-none mb-8 tracking-tight">
          Kabsat
          <br />
          <span className="text-gold">La Union</span>
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-12 max-w-xl mx-auto leading-relaxed font-light tracking-wide">
          Where Ilocano heritage meets the Pacific breeze —
          a beachfront sanctuary in San Juan.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact#reservation"
            className="inline-block border border-white/70 text-white text-sm tracking-widest uppercase px-10 py-4 hover:bg-white/10 transition-all duration-300"
          >
            Reserve a Table
          </Link>
          <Link
            href="/about"
            className="inline-block border border-white/60 text-white/90 text-sm tracking-widest uppercase px-10 py-4 hover:border-white hover:text-white transition-all duration-300"
          >
            Our Story
          </Link>
        </div>

        {/* Minimal info strip */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-xs text-white/50 tracking-widest uppercase">
          <span>Open Daily &nbsp; 10 AM – 10 PM</span>
          <span className="hidden sm:block text-white/20">|</span>
          <span>Urbiztondo Beach, San Juan</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
