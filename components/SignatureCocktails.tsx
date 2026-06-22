const cocktails = [
  {
    name: 'Kabsat Sunset',
    price: '₱220',
    description:
      'Our house signature — Tanduay rum shaken with fresh passion fruit purée, calamansi juice, and ginger beer, served over crushed ice with a dehydrated citrus wheel. Named after the view from our beachfront terrace.',
    ingredients: ['Tanduay Rum', 'Passion Fruit', 'Calamansi', 'Ginger Beer', 'Crushed Ice'],
    image: 'https://loremflickr.com/600/800/cocktail?lock=36',
    color: 'from-coral to-sunset',
    badge: 'Signature',
  },
  {
    name: 'La Union Breeze',
    price: '₱200',
    description:
      'Light and herbal — gin blended with elderflower liqueur, fresh cucumber water, muddled mint, and a squeeze of calamansi. Refreshing and elegant, like the morning offshore wind before a surf session.',
    ingredients: ['Local Gin', 'Elderflower', 'Cucumber', 'Fresh Mint', 'Calamansi'],
    image: 'https://loremflickr.com/600/800/cocktail?lock=37',
    color: 'from-ocean to-blue-400',
    badge: 'Most Refreshing',
  },
  {
    name: 'Mango Royale',
    price: '₱180',
    description:
      'Prosecco poured tableside over a scoop of house-made frozen mango sorbet with a float of Malibu coconut rum. Effervescent, tropical, and absolutely made for sipping at dusk.',
    ingredients: ['Prosecco', 'Mango Sorbet', 'Malibu Coconut Rum', 'Fresh Mint'],
    image: 'https://loremflickr.com/600/800/tropical?lock=38',
    color: 'from-yellow-400 to-orange-400',
    badge: 'Tropical',
  },
];

export default function SignatureCocktails() {
  return (
    <section className="py-20 px-4 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sand font-inter text-sm uppercase tracking-widest mb-3">
            Handcrafted Cocktails
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Signature Cocktails
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Created by our resident mixologist Louie Santos using local spirits, fresh tropical fruits,
            and the flavors of the La Union coastline.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cocktails.map((cocktail) => (
            <div
              key={cocktail.name}
              className="group relative bg-white/5 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cocktail.image}
                  alt={cocktail.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                <span className="absolute top-4 left-4 bg-coral text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {cocktail.badge}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-playfair text-2xl font-bold text-white">
                    {cocktail.name}
                  </h3>
                  <span className="text-sand font-bold text-xl ml-2 flex-shrink-0">
                    {cocktail.price}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {cocktail.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {cocktail.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="bg-white/10 text-gray-300 text-xs px-2 py-1 rounded-full"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            Full cocktail menu available — including mocktails, local craft beer, and Barako coffee.
          </p>
          <a
            href="/menu#cocktails-drinks"
            className="inline-block border-2 border-sand text-sand hover:bg-sand hover:text-gray-900 font-semibold px-8 py-3 rounded-full transition-all duration-200"
          >
            See Full Drinks Menu
          </a>
        </div>
      </div>
    </section>
  );
}
