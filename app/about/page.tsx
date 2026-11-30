import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn the story of Kabsat La Union — a beachfront Filipino restaurant in San Juan, La Union built on Ilocano heritage, community, and a deep love for the sea and surf culture.',
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph/about',
  },
  openGraph: {
    title: 'About Kabsat La Union',
    description:
      'Kabsat means "sibling" in Ilocano. We are a community table by the beach — celebrating Filipino flavors, supporting local fishermen and farmers.',
    url: 'https://www.kabsatlaunion.com.ph/about',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-about/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union restaurant team',
      },
    ],
  },
};

const team = [
  {
    name: 'Chef Rodel Bataoil',
    role: 'Head Chef & Co-Founder',
    bio: 'Born and raised in Laoag City, Rodel brings three generations of Ilocano cooking wisdom to the Kabsat kitchen. After training at a boutique hotel in Vigan and a decade in Manila\'s fine-dining scene, he returned north to put Ilocano cuisine on the national map. His signature Bagnet Kare-Kare has been featured in multiple food publications.',
    image: 'https://picsum.photos/seed/chef-rodel/400/400',
  },
  {
    name: 'Maria Concepcion "Conchie" Agpalo',
    role: 'General Manager & Co-Founder',
    bio: 'Conchie grew up watching the surf community transform San Juan into one of the Philippines\' most vibrant beach destinations. A hospitality graduate from the University of the Philippines, she manages daily operations with an obsessive focus on guest experience and sustainability. She personally sources produce from Benguet farmers every week.',
    image: 'https://picsum.photos/seed/chef-conchie/400/400',
  },
  {
    name: 'Louie Santos',
    role: 'Bar Manager & Lead Mixologist',
    bio: 'Louie discovered cocktail-craft while working at a beach bar in Siargao and never looked back. He designs Kabsat\'s ever-evolving cocktail menu around local ingredients — calamansi, kamias, ube, barako coffee, and fresh tropical fruits. His Kabsat Sunset cocktail has become the unofficial drink of La Union\'s surf community.',
    image: 'https://picsum.photos/seed/chef-louie/400/400',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src="https://picsum.photos/seed/kabsat-about-hero/1600/900"
          alt="Kabsat La Union beachfront"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center text-white text-center px-4">
          <div>
            <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
              Our Story
            </p>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold">
              About Kabsat
            </h1>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-coral font-inter text-sm uppercase tracking-widest mb-3">
                The Name
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Kabsat means <em>sibling</em> in Ilocano
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                In Ilocos, &ldquo;kabsat&rdquo; is more than a word for brother or sister — it is an expression of belonging. When you call someone your kabsat, you are saying they are family. That is exactly what we want every guest who walks through our doors by the sea to feel.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Kabsat La Union opened in 2019 on the golden shores of Barangay Urbiztondo, San Juan — the heart of La Union&apos;s thriving surf and beach culture. Two childhood friends, Chef Rodel Bataoil and Conchie Agpalo, dreamed of a place where authentic Ilocano flavors met the vibrant, laid-back energy of the coast.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                What began as a modest beachfront eatery with plastic chairs and a single charcoal grill has grown into one of Northern Luzon&apos;s most beloved dining destinations — without ever losing the warmth and community spirit that defines it.
              </p>
            </div>
            <div className="relative h-80 lg:h-full min-h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://picsum.photos/seed/kabsat-story/800/600"
                alt="Kabsat La Union founding story"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-ocean text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
            Our Mission
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold mb-8">
            Celebrate Filipino Flavors. Support Local Communities.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-12">
            <div className="bg-white/10 rounded-2xl p-6">
              <div className="text-4xl mb-4">🐟</div>
              <h3 className="font-playfair text-xl font-semibold mb-3">
                Supporting Local Fishermen
              </h3>
              <p className="text-blue-100 leading-relaxed">
                We source 90% of our seafood directly from the fishing communities of San Juan and nearby Bauang. Every tuna jaw on your plate was caught by fishermen we know by name.
              </p>
            </div>
            <div className="bg-white/10 rounded-2xl p-6">
              <div className="text-4xl mb-4">🌾</div>
              <h3 className="font-playfair text-xl font-semibold mb-3">
                Farm-to-Table Partners
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Our vegetables, herbs, and root crops come from small-scale organic farms in Benguet and Ilocos Norte. We visit our suppliers personally and rotate menus around what&apos;s in season.
              </p>
            </div>
            <div className="bg-white/10 rounded-2xl p-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-playfair text-xl font-semibold mb-3">
                Community First
              </h3>
              <p className="text-blue-100 leading-relaxed">
                Over 80% of our team are local residents from San Juan and surrounding barangays. We invest in their training and growth because a thriving Kabsat means a thriving community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-20 px-4 bg-tide">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 lg:h-full min-h-[400px] rounded-2xl overflow-hidden order-2 lg:order-1">
              <Image
                src="https://picsum.photos/seed/kabsat-sustainability/800/600"
                alt="Kabsat La Union sustainability efforts"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-coral font-inter text-sm uppercase tracking-widest mb-3">
                Sustainability
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Taking Care of the Beach We Call Home
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  The ocean gives us everything — fresh catches, cool breezes, and the stunning sunsets that draw travelers from across the Philippines and beyond to San Juan, La Union. We take our responsibility to protect it seriously.
                </p>
                <ul className="space-y-3">
                  {[
                    'Single-use plastics eliminated from all service areas since 2021',
                    'All straws are bamboo or sugarcane-based',
                    'Compostable packaging for all takeout orders',
                    'Monthly beach cleanup drives with the local Kabsat community',
                    'Solar panels installed on the kitchen roof in 2023',
                    'Kitchen oil recycled into biodiesel by a local social enterprise',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-coral font-bold mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surf Culture */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-coral font-inter text-sm uppercase tracking-widest mb-3">
            Surf Culture
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Where the Waves Meet the Table
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6 max-w-3xl mx-auto">
            San Juan, La Union has long been the surf capital of Northern Luzon. Every weekend, wave-riders from Manila, Baguio, and beyond make the pilgrimage to Urbiztondo&apos;s consistent beach breaks. Kabsat was born out of this culture — a place where surfers could peel off their wetsuits and sit down to a proper Filipino meal before heading back to the water.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
            We sponsor local surf competitions, host post-event feasts, and collaborate with surf schools on package deals that combine lessons with a Kabsat dining experience. Whether you&apos;re a seasoned longboarder or trying to stand up for the first time, you&apos;ll find your people — and your plate — at Kabsat La Union.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              { num: '2019', label: 'Year Founded' },
              { num: '50+', label: 'Local Suppliers' },
              { num: '10,000+', label: 'Happy Guests Annually' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-tide rounded-2xl p-6 text-center"
              >
                <p className="font-playfair text-3xl font-bold text-coral mb-1">
                  {stat.num}
                </p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-tide">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-coral font-inter text-sm uppercase tracking-widest mb-3">
              The Kabsat Team
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900">
              The Faces Behind Your Meal
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-coral text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-coral to-sunset text-white py-16 px-4 text-center">
        <h2 className="font-playfair text-3xl sm:text-4xl font-bold mb-4">
          Come Share a Table with Us
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
          We&apos;d love to welcome you as our kabsat. Make a reservation and let us show you what Ilocano hospitality really means.
        </p>
        <a
          href="/contact#reservation"
          className="inline-block bg-white text-coral font-bold px-10 py-4 rounded-full hover:bg-tide transition-colors duration-200"
        >
          Reserve a Table
        </a>
      </section>
    </div>
  );
}
