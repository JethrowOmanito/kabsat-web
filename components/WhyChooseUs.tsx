const reasons = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Beachfront Location',
    description:
      'Our tables sit steps from the sand of Urbiztondo Beach, the surf capital of Northern Luzon. Watch waves roll in as you dine — there is no better seat in San Juan.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Ilocano Heritage',
    description:
      'Every dish honors the rich culinary traditions of Ilocos. From Bagnet to Poqui-Poqui, we cook the food that has sustained and celebrated Ilocano communities for generations.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Fresh From the Sea',
    description:
      'We source 90% of our seafood directly from local fishermen in San Juan and Bauang. Freshness is not a marketing claim here — it is a daily commitment.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Sunset Views',
    description:
      'La Union faces west, and our beachfront setting gives you a front-row seat to one of the Philippines\' most spectacular sunsets. It never gets old.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 px-6 bg-linen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-gold font-inter text-xs uppercase tracking-[0.3em] mb-5">
            Why Kabsat
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-stone mb-5">
            More Than a Meal
          </h2>
          <p className="text-stone/55 text-base max-w-xl mx-auto leading-relaxed font-light">
            Dining at Kabsat La Union is an experience rooted in place, heritage, and genuine Filipino hospitality.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone/10">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-linen p-10 group hover:bg-ivory transition-colors duration-300"
            >
              <div className="w-12 h-12 mb-8 flex items-center justify-center text-gold/70 group-hover:text-gold transition-colors duration-300">
                {reason.icon}
              </div>
              <h3 className="font-playfair text-lg text-stone mb-3">
                {reason.title}
              </h3>
              <p className="text-stone/55 text-sm leading-relaxed font-light">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-px bg-stone/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px">
            {[
              { value: '2019', label: 'Founded' },
              { value: '50+', label: 'Local Suppliers' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '10K+', label: 'Guests Per Year' },
            ].map((stat) => (
              <div key={stat.label} className="bg-linen group hover:bg-ivory transition-colors duration-300 py-10 text-center">
                <p className="font-playfair text-3xl text-gold mb-1">
                  {stat.value}
                </p>
                <p className="text-stone/50 text-xs uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
