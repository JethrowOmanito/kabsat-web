import Link from 'next/link';

const events = [
  {
    day: 'Every Friday',
    time: '7:00 PM – 10:00 PM',
    title: 'Acoustic Friday Sessions',
    description: 'Unwind after the work week with live acoustic sets from local La Union musicians. The perfect backdrop for dinner as the sun goes down over the South China Sea.',
  },
  {
    day: 'Every Saturday',
    time: '7:00 PM – 10:00 PM',
    title: 'Saturday Night Beachfront Live',
    description: 'Our biggest night of the week. A rotating lineup of acoustic acts, OPM covers, and original music. The beach terrace fills up — book your table early.',
  },
  {
    day: 'Special Events',
    time: 'Dates vary',
    title: 'Surf Competition After-Parties',
    description: 'We partner with the La Union surf community to host post-competition celebrations. Full band lineups, special menus, and the entire surf scene in one place.',
  },
];

export default function LiveMusic() {
  return (
    <section className="py-20 px-4 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative h-80 lg:h-[500px] rounded-2xl overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://loremflickr.com/800/600/music?lock=46"
              alt="Live acoustic music at Kabsat La Union"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  <p className="text-white font-medium text-sm">
                    Live every Friday & Saturday from 7 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
              Live Entertainment
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-4">
              Music, Waves & Good Food
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              Every weekend at Kabsat La Union, local musicians take the beachfront stage as the sun sets over the South China Sea. Whether you are celebrating a special occasion or just in La Union for the surf, there is no better way to end the day than with cold cocktails, fresh seafood, and live music by the water.
            </p>

            {/* Event list */}
            <div className="space-y-5">
              {events.map((event) => (
                <div
                  key={event.day}
                  className="flex gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-coral/20 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-coral"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-white text-sm">
                        {event.title}
                      </span>
                      <span className="text-coral text-xs bg-coral/10 px-2 py-0.5 rounded-full">
                        {event.day}
                      </span>
                    </div>
                    <p className="text-sand text-xs mb-1">{event.time}</p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/contact#reservation"
                className="inline-block bg-coral hover:bg-sunset text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
              >
                Reserve for a Music Night
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
