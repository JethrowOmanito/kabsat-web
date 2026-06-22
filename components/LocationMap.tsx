export default function LocationMap() {
  return (
    <section className="py-28 px-6 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <p className="text-gold font-inter text-xs uppercase tracking-[0.3em] mb-5">
              Find Us
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl text-stone mb-6">
              We Are on the Beach
            </h2>
            <p className="text-stone/55 leading-relaxed mb-10 font-light text-sm">
              Kabsat La Union is located on the North Shore of Barangay Urbiztondo in San Juan, La Union — right on the beachfront strip, steps from the main surf break and a short walk from most hotels and hostels in the area.
            </p>

            <div className="space-y-7">
              {[
                {
                  icon: (
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: 'Address',
                  lines: ['North Shore, Barangay Urbiztondo', 'San Juan, La Union, Philippines'],
                },
                {
                  icon: (
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  ),
                  label: 'From Manila',
                  lines: ['~3 hours via TPLEX (Rosario, La Union exit)', 'Follow coastal road north to Urbiztondo'],
                },
                {
                  icon: (
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  ),
                  label: 'By Bus',
                  lines: ['Partas / Farinas from Cubao or Pasay to San Fernando', 'Tricycle to Urbiztondo (~₱150)'],
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 text-gold/70 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-stone text-sm font-medium mb-1">{item.label}</p>
                    {item.lines.map((line, i) => (
                      <p key={i} className="text-stone/50 text-sm font-light">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-3 flex-wrap">
              <a
                href="https://maps.google.com/?q=Urbiztondo+Beach+San+Juan+La+Union"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-stone/25 text-stone/60 text-xs tracking-widest uppercase px-6 py-3 hover:border-stone hover:text-stone transition-all duration-200"
              >
                Open in Google Maps
              </a>
              <a
                href="https://www.facebook.com/kabsatlaunion"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-stone/25 text-stone/60 text-xs tracking-widest uppercase px-6 py-3 hover:border-stone hover:text-stone transition-all duration-200"
              >
                Message on Facebook
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden h-80 lg:h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7658.8!2d120.3244!3d16.6754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33918a0b5ce1cd2b%3A0x72e7bd7c4b6d6b1c!2sUrbiztondo%2C+San+Juan%2C+La+Union!5e0!3m2!1sen!2sph!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kabsat La Union map — Urbiztondo, San Juan, La Union"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
