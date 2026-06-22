import Link from 'next/link';

export default function ReservationCTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://loremflickr.com/1600/800/beach?lock=47"
        alt="Kabsat La Union beachfront at golden hour"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-stone/80 via-stone/60 to-stone/30" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
        <p className="text-gold/80 font-inter text-xs uppercase tracking-[0.35em] mb-6">
          Reserve Your Table
        </p>
        <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
          Your Beachfront Table
          <br />
          <span className="text-gold">Awaits</span>
        </h2>
        <p className="text-white/65 text-base sm:text-lg max-w-xl mx-auto mb-12 leading-relaxed font-light">
          Whether it is a romantic sunset dinner, a family celebration, or a well-earned
          post-surf feast — we have a table by the water with your name on it.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact#reservation"
            className="inline-block border border-white/70 text-white text-sm tracking-widest uppercase px-10 py-4 hover:bg-white/10 transition-all duration-300"
          >
            Reserve a Table
          </Link>
          <a
            href="tel:+639175565116"
            className="inline-block border border-white/30 text-white/70 text-sm tracking-widest uppercase px-10 py-4 hover:border-white/60 hover:text-white transition-all duration-300"
          >
            +63 917 556 5116
          </a>
        </div>

        <p className="mt-10 text-white/35 text-xs tracking-widest uppercase">
          Walk-ins welcome &nbsp;·&nbsp; Open daily 10 AM – 10 PM &nbsp;·&nbsp; Free parking on-site
        </p>
      </div>
    </section>
  );
}
