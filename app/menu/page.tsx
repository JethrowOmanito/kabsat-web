import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Explore the full menu at Kabsat La Union — Ilocano classics, fresh seafood, grilled specialties, cocktails, and desserts. Beachfront dining in San Juan, La Union.',
  alternates: {
    canonical: 'https://www.kabsatlaunion.com.ph/menu',
  },
  openGraph: {
    title: 'Menu — Kabsat La Union',
    description:
      'From Bagnet and Tuna Panga to handcrafted cocktails — discover the flavors of Ilocano heritage and the sea at Kabsat La Union.',
    url: 'https://www.kabsatlaunion.com.ph/menu',
    images: [
      {
        url: 'https://picsum.photos/seed/kabsat-menu/1200/630',
        width: 1200,
        height: 630,
        alt: 'Kabsat La Union menu dishes',
      },
    ],
  },
};

interface MenuItem {
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
}

interface MenuCategory {
  id: string;
  name: string;
  emoji: string;
  items: MenuItem[];
}

const menuCategories: MenuCategory[] = [
  {
    id: 'starters',
    name: 'Starters',
    emoji: '🌿',
    items: [
      {
        name: 'Gambas al Ajillo',
        description:
          'Plump tiger prawns sautéed in extra-virgin olive oil with garlic, dried chili flakes, and a splash of white wine. Served sizzling in a clay pot with toasted sourdough.',
        price: 280,
        image: 'https://loremflickr.com/400/300/shrimp?lock=1',
        badge: 'Best Seller',
      },
      {
        name: 'Dinakdakan',
        description:
          'Traditional Ilocano grilled pork face and ears seasoned with calamansi, vinegar, onions, and mayonnaise. A bold, creamy starter that honors Ilocano culinary heritage.',
        price: 320,
        image: '/images/menu/bagnet-dinakdakan.png',
        badge: 'Ilocano Classic',
      },
      {
        name: 'Poqui-Poqui',
        description:
          'Smoky fire-roasted eggplant scrambled with egg, tomatoes, and onions. This Ilocano staple is simple yet deeply flavorful — a must-try for vegetarians visiting La Union.',
        price: 180,
        image: 'https://loremflickr.com/400/300/vegetables?lock=3',
      },
      {
        name: 'Fresh Lumpia',
        description:
          'Hand-rolled fresh spring rolls filled with heart of palm, crunchy vegetables, shrimp, and ground pork. Wrapped in a delicate crepe and served with a sweet garlic peanut sauce.',
        price: 160,
        image: 'https://loremflickr.com/400/300/dumpling?lock=4',
      },
    ],
  },
  {
    id: 'ilocano-classics',
    name: 'Ilocano Classics',
    emoji: '🍲',
    items: [
      {
        name: 'Bagnet',
        description:
          'The crown jewel of Ilocano cuisine. Pork belly slow-simmered in seasoned broth, then double-fried until shatteringly crisp. Served with a trio of dipping sauces and steamed jasmine rice.',
        price: 380,
        image: '/images/menu/bagnet-dinakdakan.png',
        badge: 'Signature',
      },
      {
        name: 'Sinanglaw',
        description:
          'A hearty Ilocano beef soup made with ox tripe, beef innards, and vegetables, cooked in a tart and savory broth of bile, vinegar, and herbs. An authentic taste of Ilocos for the adventurous diner.',
        price: 320,
        image: 'https://loremflickr.com/400/300/bowl?lock=6',
      },
      {
        name: 'Bagnet Kare-Kare',
        description:
          'Our luxurious fusion twist on a Filipino favorite — crispy bagnet replaces the usual oxtail in a rich, nutty peanut-based stew with eggplant, banana heart, and string beans. Served with bagoong alamang.',
        price: 420,
        image: 'https://loremflickr.com/400/300/curry?lock=7',
        badge: 'Chef\'s Special',
      },
      {
        name: 'Smoked Bangus',
        description:
          'Freshwater milkfish from Dagupan, slow-smoked over lychee wood and served with garlic rice, pickled papaya, and a fried egg. A Filipino breakfast staple elevated to a satisfying main course.',
        price: 280,
        image: 'https://loremflickr.com/400/300/salmon?lock=8',
      },
    ],
  },
  {
    id: 'seafood',
    name: 'Seafood Specialties',
    emoji: '🐟',
    items: [
      {
        name: 'Tuna Panga',
        description:
          'Yellowfin tuna jaw grilled over charcoal until the collagen-rich meat is fall-off-the-bone tender. Served with a tangy sinamak (spiced cane vinegar) dipping sauce and sinangag garlic rice.',
        price: 450,
        image: 'https://loremflickr.com/400/300/tuna?lock=9',
        badge: 'Best Seller',
      },
      {
        name: 'Stuffed Squid',
        description:
          'Fresh squid tubes from the South China Sea stuffed with a savory mix of squid tentacles, tomatoes, garlic, and egg, then grilled over an open flame and finished with a calamansi butter glaze.',
        price: 380,
        image: 'https://loremflickr.com/400/300/squid?lock=10',
      },
      {
        name: 'Grilled Lapu-Lapu',
        description:
          'Whole red grouper marinated in a blend of ginger, lemongrass, and calamansi, then grilled to perfection. Presented on a banana leaf with coconut cream sauce and a medley of sautéed vegetables.',
        price: 520,
        image: 'https://loremflickr.com/400/300/salmon?lock=11',
        badge: 'Catch of the Day',
      },
      {
        name: 'Seafood Platter for 2',
        description:
          'A generous sharing board of grilled tiger prawns, stuffed squid, blue crab, clams in garlic butter, and grilled fish fillet. Perfect for couples celebrating a beachfront dinner at Kabsat La Union.',
        price: 880,
        image: 'https://loremflickr.com/400/300/seafood?lock=12',
        badge: 'For Sharing',
      },
    ],
  },
  {
    id: 'grill-bbq',
    name: 'Grill & BBQ',
    emoji: '🔥',
    items: [
      {
        name: 'Wagyu Beef Sisig',
        description:
          'Our premium take on the legendary Filipino sizzling dish — wagyu beef flank diced and sizzled on a cast-iron skillet with caramelized onions, chili, and calamansi. Finished tableside with a raw egg.',
        price: 480,
        image: 'https://loremflickr.com/400/300/wagyu?lock=13',
        badge: 'Premium',
      },
      {
        name: 'BBQ Pork Ribs',
        description:
          'Full rack of baby back ribs slow-smoked for six hours in our custom smoker, glazed with a sweet banana ketchup and chili barbecue sauce. Served with coleslaw and steamed rice.',
        price: 420,
        image: 'https://loremflickr.com/400/300/bbq?lock=14',
      },
      {
        name: 'Grilled Chicken Inasal',
        description:
          'Free-range chicken marinated overnight in lemongrass, calamansi, annatto, and vinegar, then charcoal-grilled to juicy perfection. Served with garlic rice, atchara, and chicken oil for drizzling.',
        price: 320,
        image: 'https://loremflickr.com/400/300/chicken?lock=15',
        badge: 'Local Favorite',
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    emoji: '🍨',
    items: [
      {
        name: 'Halo-Halo',
        description:
          'The ultimate Filipino shaved ice dessert layered with sweet beans, nata de coco, macapuno strings, and ube halaya, topped with leche flan, ube ice cream, and crispy pinipig. A tropical celebration in a glass.',
        price: 180,
        image: 'https://loremflickr.com/400/300/dessert?lock=16',
        badge: 'Crowd Favorite',
      },
      {
        name: 'Mango Float',
        description:
          'Layers of ripe Guimaras mangoes, light whipped cream, and Graham crackers refrigerated overnight until they meld into a silky, no-bake cake. Served chilled — perfect after a day by the beach.',
        price: 160,
        image: 'https://loremflickr.com/400/300/fruit?lock=17',
      },
      {
        name: 'Leche Flan',
        description:
          'Classic Filipino-style crème caramel made with egg yolks, condensed milk, and evaporated milk, steamed in a llanera until silky smooth. Drizzled with a deep amber caramel sauce.',
        price: 120,
        image: 'https://loremflickr.com/400/300/caramel?lock=18',
      },
    ],
  },
  {
    id: 'cocktails-drinks',
    name: 'Cocktails & Drinks',
    emoji: '🍹',
    items: [
      {
        name: 'Kabsat Sunset',
        description:
          'Our house signature cocktail — a vibrant blend of local Tanduay rum, passion fruit purée, calamansi juice, and ginger beer. Poured over crushed ice and garnished with a dehydrated citrus wheel.',
        price: 220,
        image: 'https://loremflickr.com/400/300/cocktail?lock=19',
        badge: 'Signature',
      },
      {
        name: 'La Union Breeze',
        description:
          'A refreshing blend of gin, elderflower liqueur, cucumber water, fresh mint, and a squeeze of calamansi. Light, herbal, and perfect for a breezy beachfront afternoon in San Juan.',
        price: 200,
        image: 'https://loremflickr.com/400/300/drink?lock=20',
      },
      {
        name: 'Mango Royale',
        description:
          'Prosecco poured over frozen mango sorbet with a float of Malibu coconut rum and a sprig of fresh mint. Effervescent, tropical, and absolutely suited to a sunset by the Pacific.',
        price: 180,
        image: 'https://loremflickr.com/400/300/tropical?lock=21',
      },
      {
        name: 'Fresh Buko Shake',
        description:
          'Young coconut meat and water blended until creamy and served in the shell with a bamboo straw. Pure, natural, and the best thirst-quencher after a surf session in Urbiztondo.',
        price: 120,
        image: 'https://loremflickr.com/400/300/plate?lock=22',
      },
      {
        name: 'Local Craft Beer',
        description:
          'Rotating selection of Philippine craft beers from Cebruery, Pedro Brewcrafters, and Nipa Brew. Ask your server for today\'s taps — we always have something cold and local on offer.',
        price: 100,
        image: 'https://loremflickr.com/400/300/beer?lock=23',
      },
      {
        name: 'Barako Coffee',
        description:
          'Brewed from single-origin Benguet Coffea liberica beans ground fresh to order. Bold, chocolatey, and low-acid — the perfect ending to an Ilocano feast. Served hot or over ice.',
        price: 80,
        image: 'https://loremflickr.com/400/300/coffee?lock=24',
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-tide">
      {/* Header */}
      <section className="bg-gradient-to-br from-ocean to-blue-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
            Kabsat La Union
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Our Menu
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            From the ocean to your table — fresh seafood, Ilocano classics, and
            handcrafted cocktails inspired by the flavors of La Union.
          </p>
          <p className="mt-4 text-sand text-sm">
            Prices in Philippine Peso (₱) · All dishes served with steamed jasmine rice
          </p>
        </div>
      </section>

      {/* Category Nav */}
      <nav className="sticky top-16 z-20 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1 py-3 scrollbar-hide">
            {menuCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-coral hover:text-white transition-colors duration-200"
              >
                {cat.emoji} {cat.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Menu Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {menuCategories.map((category) => (
          <section key={category.id} id={category.id}>
            <div className="flex items-center gap-3 mb-8">
              <span className="text-3xl">{category.emoji}</span>
              <h2 className="font-playfair text-3xl font-bold text-gray-900">
                {category.name}
              </h2>
              <div className="flex-1 h-px bg-sand/30 ml-4" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-coral text-white text-xs font-semibold px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-playfair text-lg font-semibold text-gray-900 leading-tight">
                        {item.name}
                      </h3>
                      <span className="text-coral font-bold text-lg flex-shrink-0">
                        ₱{item.price}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="bg-sand/20 py-12 text-center px-4">
        <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-3">
          Planning a special occasion?
        </h2>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          We offer custom set menus and private dining experiences for groups of 10 or more.
          Contact us to plan your event.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/contact#reservation"
            className="inline-block bg-coral hover:bg-sunset text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
          >
            Reserve a Table
          </a>
          <a
            href="https://www.facebook.com/kabsatlaunion"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white border-2 border-ocean text-ocean hover:bg-ocean hover:text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
          >
            Message on Facebook
          </a>
        </div>
      </section>
    </div>
  );
}
