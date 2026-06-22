import Link from 'next/link';

const dishes = [
  {
    name: 'Bagnet',
    description: 'Ilocano pork belly double-fried to a shatteringly crisp golden crust. The undisputed king of Ilocano cuisine.',
    price: '₱380',
    image: '/images/menu/bagnet-dinakdakan.png',
    badge: 'Ilocano Classic',
  },
  {
    name: 'Dinakdakan',
    description: 'Grilled pork face seasoned with calamansi, vinegar, and creamy mayonnaise. Bold, tangy, and deeply Ilocano.',
    price: '₱320',
    image: '/images/menu/bagnet-dinakdakan.png',
    badge: 'Must Try',
  },
  {
    name: 'Wagyu Beef Sisig',
    description: 'Premium wagyu flank sizzled on cast iron with caramelized onions, chili, and calamansi. Finished tableside with egg.',
    price: '₱480',
    image: 'https://loremflickr.com/600/400/wagyu?lock=32',
    badge: 'Premium',
  },
  {
    name: 'Tuna Panga',
    description: 'Yellowfin tuna jaw charcoal-grilled until fall-off-the-bone tender. Served with sinamak vinegar dipping sauce.',
    price: '₱450',
    image: 'https://loremflickr.com/600/400/tuna?lock=33',
    badge: 'Best Seller',
  },
  {
    name: 'Gambas al Ajillo',
    description: 'Tiger prawns sautéed in garlic-infused olive oil with dried chili. Sizzling, aromatic, and impossible to stop eating.',
    price: '₱280',
    image: 'https://loremflickr.com/600/400/shrimp?lock=34',
    badge: 'Crowd Favorite',
  },
  {
    name: 'Stuffed Squid',
    description: 'Fresh squid tubes filled with a savory mix of tentacles, tomato, and egg, then grilled with calamansi butter glaze.',
    price: '₱380',
    image: 'https://loremflickr.com/600/400/squid?lock=35',
    badge: 'From the Sea',
  },
];

export default function FeaturedDishes() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-coral font-inter text-sm uppercase tracking-widest mb-3">
            From Our Kitchen
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Dishes
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From Ilocano heritage dishes to the freshest catch from the South China Sea —
            every plate tells the story of La Union.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-56 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span className="absolute top-4 left-4 bg-coral text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {dish.badge}
                </span>
                <span className="absolute bottom-4 right-4 bg-black/70 text-white font-bold text-lg px-3 py-1 rounded-xl">
                  {dish.price}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-2">
                  {dish.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-block bg-ocean hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-full transition-colors duration-200"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
