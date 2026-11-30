export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  tags: string[];
  content: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'best-things-to-do-san-juan-la-union',
    title: 'Best Things To Do in San Juan La Union',
    description:
      'Planning a trip to San Juan, La Union? Here is your complete guide to the best activities, beaches, and experiences — from surfing at Urbiztondo to dining at Kabsat La Union.',
    publishedAt: '2026-05-10',
    category: 'Travel Guide',
    tags: ['San Juan', 'La Union', 'travel', 'Philippines', 'beach', 'surf'],
    image: 'https://picsum.photos/seed/blog-sanjuan/1200/630',
    content: `
<h2>San Juan, La Union: Northern Luzon's Coolest Beach Town</h2>
<p>Tucked along the coastline of La Union province, just three hours north of Manila via TPLEX, San Juan has quietly evolved from a sleepy fishing village into one of the Philippines' most exciting beach destinations. The secret? A consistent beach break at Urbiztondo, a fiercely independent creative community, and a laid-back atmosphere that feels authentically Filipino rather than tourist-packaged.</p>

<p>Whether you're coming for the weekend or staying a full week, here's everything you need to know about making the most of San Juan, La Union.</p>

<h2>1. Surf Urbiztondo Beach</h2>
<p>The main draw for most visitors is the surf. Urbiztondo Beach offers some of the most consistent waves in Luzon, breaking right and left over a sandy bottom — making it forgiving enough for beginners yet interesting enough to keep intermediate surfers engaged. The best swells roll in from July through October, but you can find surfable waves nearly year-round.</p>

<p>Dozens of surf schools line the beachfront road, with lessons running from ₱500 to ₱800 per session including board rental. For experienced surfers, long-term board rentals start at ₱300 per day. Even non-surfers will enjoy watching the parade of riders catching waves against the backdrop of the Cordillera mountain range.</p>

<h2>2. Eat Your Way Through the Beachfront Strip</h2>
<p>San Juan's food scene has exploded in recent years, and the beachfront strip in Urbiztondo is ground zero for great eating. At the top of any foodie's list should be <strong>Kabsat La Union</strong>, the beachfront Filipino restaurant that has built a passionate following for its authentic Ilocano dishes and handcrafted cocktails.</p>

<p>At Kabsat, order the Bagnet (double-fried pork belly — the crown jewel of Ilocano cuisine), the Tuna Panga grilled over charcoal, and end with a Kabsat Sunset cocktail as the sky turns orange behind you. It is, without question, one of the best dining experiences in Northern Luzon.</p>

<h2>3. Watch the Sunset from the Beach</h2>
<p>San Juan faces west, which means every clear evening delivers a spectacular sunset directly over the South China Sea. The golden hour here is genuinely magical — long swells catch the light, silhouettes of surfers dot the horizon, and the sky turns from gold to deep coral to purple. Arrive at the beachfront around 5:00 PM and secure a spot (preferably at a beachfront restaurant with a drink in hand).</p>

<h2>4. Explore Nearby Attractions</h2>
<p>The area around San Juan is worth exploring beyond the beach. A short drive north takes you to <strong>Pindanganan Falls</strong>, a refreshing multi-tiered cascade hidden in the foothills. The town of <strong>Agoo</strong> to the south is home to the famous Basilica of Our Lady of Charity. History buffs will appreciate the Spanish-era architecture scattered throughout La Union's older town centers.</p>

<h2>5. Shop the Local Ukay-Ukay and Bazaars</h2>
<p>San Juan has developed a thriving community of local designers, artists, and vintage sellers. Weekend pop-up markets along the strip feature handmade jewelry, surf-inspired clothing, local crafts, and organic skincare products made from Philippine botanicals. It's one of the best places in the country to pick up unique, locally made souvenirs.</p>

<h2>6. Take a Yoga or Wellness Class</h2>
<p>The surf culture has brought a wellness ecosystem with it. Several studios in and around Urbiztondo offer morning yoga, sound healing, and beach meditation sessions. Many are free or donation-based. Starting your morning with yoga facing the ocean before a Kabsat breakfast is a routine you'll want to replicate every day of your life.</p>

<h2>Getting There</h2>
<p>From Manila, take the TPLEX expressway to the Rosario, La Union exit, then follow the coastal road north to San Juan. By bus, Partas and Farinas operate regular services from Cubao and Pasay to San Fernando, La Union (approximately ₱400–₱600), where you can take a tricycle to Urbiztondo. Travel time is roughly 3–4 hours depending on traffic.</p>

<h2>Where to Stay</h2>
<p>Accommodation options range from budget surf hostels (₱500–₱800 per night) to boutique beachfront resorts (₱3,000–₱8,000 per night). Most are clustered within walking distance of the surf spot and the best restaurants, including Kabsat La Union.</p>

<p>San Juan, La Union has the rare quality of feeling like an undiscovered gem even as it grows more popular every year. Go now, before the rest of the world catches on — and make sure your first dinner is at Kabsat.</p>
    `.trim(),
  },
  {
    slug: 'surfing-guide-beginners-la-union',
    title: 'Surfing Guide for Beginners in La Union',
    description:
      "New to surfing? La Union is one of the Philippines' best places to learn. This beginner's guide covers everything from finding a surf school to what to eat after your session.",
    publishedAt: '2026-04-22',
    category: 'Surf',
    tags: ['surfing', 'beginners', 'La Union', 'Urbiztondo', 'learn to surf'],
    image: 'https://picsum.photos/seed/blog-surf/1200/630',
    content: `
<h2>Why La Union is Perfect for Learning to Surf</h2>
<p>Not all beach breaks are created equal, and for beginners, the waves at Urbiztondo in San Juan, La Union hit a rare sweet spot. They're consistent enough to give you plenty of practice, gentle enough in their smaller sizes to be forgiving, and — crucially — break over a sandy bottom rather than reef, which dramatically reduces the risk of cuts and scrapes during wipeouts.</p>

<p>Combine that with a thriving community of surf schools, experienced local instructors, and an abundance of great post-session food and drink (including the legendary beachfront spread at Kabsat La Union), and you've got one of the best beginner surf destinations in Southeast Asia.</p>

<h2>Choosing a Surf School</h2>
<p>There are over a dozen surf schools operating along the Urbiztondo beachfront, and quality varies. Here's what to look for when choosing yours:</p>

<ul>
<li><strong>Certified instructors:</strong> Look for schools affiliated with Surfing Philippines or whose instructors hold recognized surf coaching certifications.</li>
<li><strong>Small group sizes:</strong> Ideally, your lesson should have no more than 4–5 students per instructor. Larger groups mean less individual attention.</li>
<li><strong>Quality boards:</strong> Beginners should learn on longboards (9 feet or longer) with plenty of volume — they're more stable and easier to catch waves on.</li>
<li><strong>Safety briefing:</strong> Any reputable school will spend 15–20 minutes on beach with safety instruction before you enter the water.</li>
</ul>

<p>Typical lesson prices range from ₱500–₱800 per session (approximately 2 hours including board rental). Most schools offer package deals — 3 lessons for the price of 2 is common.</p>

<h2>What to Expect in Your First Lesson</h2>
<p>Your first surf lesson will spend more time on the beach than in the water. Instructors typically begin with paddling technique, the pop-up (how to stand up on the board), and ocean safety awareness — reading waves, rip currents, and right-of-way etiquette.</p>

<p>In the water, expect your instructor to push you into small, broken waves first. Most beginners catch their first wave within the first 30 minutes. Expect to fall — a lot. That's the point. By session two or three, most students are independently catching unbroken waves and experimenting with basic turns.</p>

<h2>Best Time to Surf at La Union</h2>
<p>La Union receives swells year-round, but the best surf season runs from <strong>July through October</strong> when northwest swells generated by Pacific typhoons push consistent waves into the bay. During these months, you can expect 3–6 foot waves on good days.</p>

<p>For beginners, the smaller swells of November through April are actually ideal — waist-to-chest high waves are much more manageable while you're still learning to read the ocean.</p>

<h2>What to Bring</h2>
<ul>
<li>Rash guard (UV protection and board rash prevention)</li>
<li>Boardshorts or bikini — wetsuits are not needed in La Union's warm tropical water</li>
<li>Reef-safe sunscreen (important for protecting the ocean ecosystem)</li>
<li>Waterproof bag for your valuables</li>
<li>Change of clothes for after</li>
<li>A very big appetite — surfing will exhaust you</li>
</ul>

<h2>After Your Session: Refuel at Kabsat La Union</h2>
<p>After a morning of wipeouts, paddling, and salt water, there is nothing more satisfying than collapsing into a beachfront chair at <strong>Kabsat La Union</strong> and ordering a proper Filipino meal. The restaurant's Grilled Chicken Inasal — marinated overnight in lemongrass, calamansi, and annatto, then charcoal-grilled to juicy perfection — has become the unofficial post-surf meal of the La Union surf community.</p>

<p>Wash it down with a Fresh Buko Shake (young coconut blended with coconut water) for hydration, or crack open a local craft beer if you've earned it. Located steps from the surf spot on the Urbiztondo beachfront, Kabsat is perfectly positioned for exactly this post-surf ritual.</p>

<h2>Surf Etiquette for Beginners</h2>
<p>The surf lineup has unwritten rules that everyone — beginners especially — should know:</p>
<ul>
<li><strong>Right of way:</strong> The surfer closest to the peak (breaking point of the wave) has priority. Don't drop in on someone already riding.</li>
<li><strong>Don't hog the peak:</strong> Sit patiently and wait your turn in the rotation.</li>
<li><strong>Paddle wide:</strong> When paddling out, go around the breaking area, not through it.</li>
<li><strong>Hold your board:</strong> Never ditch your board toward other surfers. Keep a hand on your leash in crowded conditions.</li>
<li><strong>Be respectful:</strong> La Union's surf community is welcoming to beginners who show respect and humility.</li>
</ul>

<p>Surfing is a lifelong pursuit that begins with a single, wobbly, triumphant ride. La Union is one of the best places in Asia to take that first step. Grab a board, catch some waves, and end your session at Kabsat — that's the La Union formula.</p>
    `.trim(),
  },
  {
    slug: 'where-to-watch-sunset-la-union',
    title: 'Where To Watch The Sunset in La Union',
    description:
      "La Union faces west, making it one of the Philippines' premier sunset destinations. Discover the best spots to catch a golden-hour view — including beachfront dining at Kabsat La Union.",
    publishedAt: '2026-03-15',
    category: 'Travel',
    tags: ['sunset', 'La Union', 'San Juan', 'travel', 'beachfront', 'views'],
    image: 'https://picsum.photos/seed/blog-sunset/1200/630',
    content: `
<h2>The Magic of La Union Sunsets</h2>
<p>There is a reason sunsets in La Union are talked about in hushed, reverent tones by everyone who has witnessed them. The province faces due west, meaning every clear evening the sun drops directly into the South China Sea, painting the sky in layers of gold, amber, coral, and deep violet. Add the silhouettes of palm trees, surfers catching their last waves, and fishing boats returning to shore, and you have one of the most cinematic endings to a day in the Philippines.</p>

<p>But not all sunset spots are equal. Here's a guide to the very best vantage points in La Union.</p>

<h2>1. Urbiztondo Beach, San Juan</h2>
<p>The undisputed king of La Union sunsets. The wide, open coastline of Urbiztondo offers unobstructed horizon-to-horizon views of the sunset, with the added drama of surfers still in the water as the light fades. Arrive by 5:00 PM to find a good spot — it gets crowded during weekends.</p>

<p>The smartest move is to secure a beachfront table at <strong>Kabsat La Union</strong> well before sunset. Their outdoor seating faces directly west, giving you a front-row view of the light show while enjoying a Kabsat Sunset cocktail — a blend of Tanduay rum, passion fruit, calamansi, and ginger beer that was literally named after this exact moment. It's one of those perfect, crystallized travel experiences that you'll reference for years afterward.</p>

<h2>2. Cresta de Gallo Viewpoint</h2>
<p>A short motorbike ride or jeepney trip brings you to higher ground above San Juan, where a small viewpoint overlooks the coastline below. The elevated perspective adds a different dimension to the sunset — you can see the curve of the bay, the dark shapes of the Hundred Islands in the distance on clear days, and the full sweep of the western horizon. Best visited in the dry season (November through May) when the sky is clear.</p>

<h2>3. Bacnotan Shoreline</h2>
<p>Heading north from San Juan toward Bacnotan reveals a wilder, less touristed stretch of coast where fishing villages dot the shoreline and the sunset falls without the crowd. It's a quieter, more contemplative experience — bring a picnic, a camera, and someone good to share it with.</p>

<h2>4. The Pier at San Fernando</h2>
<p>La Union's capital city of San Fernando has a working waterfront pier where local fishermen bring in their catch. Watching the sunset from here, surrounded by the working pulse of a Philippine port city, is a genuinely different experience from the Urbiztondo tourist strip — more gritty, more real, and in its own way, more beautiful.</p>

<h2>5. Resort Rooftops</h2>
<p>Several of the newer boutique resorts in San Juan have built rooftop bars or terraces specifically to capture the golden hour. These tend to be higher-priced experiences but offer shade, comfortable seating, and cocktails in elegant surroundings.</p>

<h2>Tips for the Best Sunset Experience</h2>
<p><strong>Timing:</strong> Sunset in La Union typically falls between 5:30 PM (December) and 6:30 PM (June) depending on the season. Check a sunrise/sunset calculator before you go and arrive at least 30 minutes early.</p>

<p><strong>Cloud cover:</strong> Counterintuitively, some clouds make for better sunsets — they reflect and amplify the colors. Completely clear skies can produce a simpler, paler show. The most dramatic sunsets happen when there's just enough cloud cover to catch the light.</p>

<p><strong>The minute after sunset:</strong> Don't pack up and leave the moment the sun dips below the horizon. The afterglow — the 15–20 minutes after sunset — is often more colorful and dramatic than the sunset itself. The sky turns deep shades of magenta and violet that no photograph fully captures.</p>

<p><strong>Stay for dinner:</strong> If you're watching from the Urbiztondo beachfront, there's no better transition than moving from sunset watching to dinner at Kabsat La Union. The candlelit beachfront setting takes on a completely different — and equally gorgeous — character after dark.</p>

<h2>Best Months for La Union Sunsets</h2>
<p>The dry season (November through May) delivers the clearest skies and most reliable sunset views. October and November are particularly spectacular, as the humidity drops after the typhoon season and the air becomes crisp and clear. The wet season (June through September) produces more dramatic cloud formations — which can create extraordinary sunset colors — but visibility is less predictable.</p>

<p>Whatever the season, make La Union sunsets a priority on your itinerary. Some views are worth building your entire trip around.</p>
    `.trim(),
  },
  {
    slug: 'best-restaurants-san-juan-la-union',
    title: 'Best Restaurants in San Juan La Union',
    description:
      "From Ilocano classics to international bites, San Juan La Union's food scene is thriving. Here are the best restaurants — with Kabsat La Union leading the pack for authentic Filipino beachfront dining.",
    publishedAt: '2026-02-28',
    category: 'Food & Dining',
    tags: ['restaurants', 'San Juan', 'La Union', 'food', 'Filipino cuisine', 'beachfront'],
    image: 'https://picsum.photos/seed/blog-restaurants/1200/630',
    content: `
<h2>San Juan La Union's Thriving Food Scene</h2>
<p>A decade ago, eating options in San Juan, La Union were limited to basic carinderia-style eateries and the occasional resort restaurant. Today, the food scene along Urbiztondo's beachfront strip rivals that of any Philippine beach destination — with a diverse lineup of Filipino, Ilocano, and international kitchens all competing for hungry surfers, travelers, and weekend warriors from Manila.</p>

<p>Here's a curated guide to the best restaurants in San Juan, La Union, organized from must-visit to worth-knowing-about.</p>

<h2>1. Kabsat La Union — Best for Authentic Filipino Beachfront Dining</h2>
<p><strong>What it is:</strong> A beachfront Filipino restaurant and bar specializing in Ilocano classics and fresh seafood, with an outstanding cocktail program.</p>

<p><strong>Why go:</strong> Kabsat is, simply put, the best restaurant in San Juan, La Union for anyone who wants to eat great Filipino food with their toes metaphorically in the sand. Founded in 2019 by Chef Rodel Bataoil (Laoag native, Ilocano cooking authority) and general manager Conchie Agpalo, the restaurant strikes a rare balance between authentic regional cooking and the polish of a professionally run dining room.</p>

<p>The must-order dishes are the <strong>Bagnet</strong> (pork belly double-fried to a shattering crisp that will ruin all other bagnet for you), the <strong>Tuna Panga</strong> (whole yellowfin tuna jaw grilled over charcoal until the collagen-rich meat falls from the bone), and the <strong>Wagyu Beef Sisig</strong> on a sizzling cast-iron skillet. The cocktail program, led by mixologist Louie Santos, is genuinely creative — the Kabsat Sunset (Tanduay rum, passion fruit, calamansi, ginger beer) is essential.</p>

<p><strong>The vibe:</strong> Relaxed and welcoming without being casual to the point of indifference. Outdoor beachfront seating, warm service, and live acoustic music on weekends.</p>

<p><strong>Price range:</strong> ₱₱ — Very good value for the quality delivered.</p>

<p><strong>Contact:</strong> +63 917 556 5116 · kabsatlaunion@gmail.com · <a href="https://www.kabsatlaunion.com.ph">www.kabsatlaunion.com.ph</a></p>

<h2>2. The Flotsam & Jetsam Artist Beach Hostel</h2>
<p>One of La Union's original institutions, the Flotsam (as locals call it) serves excellent all-day breakfast, healthy bowls, and cold drinks in a bohemian, art-covered space that doubles as a surf hostel. Not the place for a fancy dinner, but perfect for morning acai bowls and strong coffee before a surf session.</p>

<h2>3. Paipo Coffee & Kitchen</h2>
<p>Specialty coffee done properly, with a focused food menu of avocado toast, grain bowls, and Filipino-inspired eggs dishes. The single-origin Philippine coffees (Benguet, Mt. Apo, Sagada) are exceptional. A mandatory stop before or after surfing.</p>

<h2>4. Mañana Mexican Kitchen</h2>
<p>A surf-town staple in both San Juan and around the world — a solid Mexican kitchen serving tacos, burritos, and nachos to a perpetually sun-kissed crowd. Nothing revolutionary, but everything well-executed and competitively priced.</p>

<h2>5. El Union Coffee</h2>
<p>The coffee shop that arguably put La Union on the specialty coffee map — El Union has been serving exceptionally crafted espresso and pour-overs since 2013. Their original location in San Juan remains a pilgrimage site for third-wave coffee enthusiasts. The cold brew is legendary.</p>

<h2>Tips for Eating Well in San Juan</h2>
<p><strong>Book ahead for peak weekends:</strong> San Juan gets extremely busy on holiday weekends (Holy Week, June, December). The best restaurants like Kabsat fill up quickly — call or message us on Facebook ahead to reserve your table.</p>

<p><strong>Eat local:</strong> The best food in La Union is Filipino food. Don't come to San Juan and eat pizza — dive into the Ilocano tradition. Bagnet, dinakdakan, poqui-poqui, and pinakbet done properly in the region where they originate are revelatory experiences.</p>

<p><strong>Ask about the catch:</strong> Many beachfront restaurants, especially Kabsat La Union, source their fish daily from local fishermen. Ask your server what's freshest that day — the answer will almost always point you to the best dish on the table.</p>

<p>La Union's food scene is one of the most exciting in the Philippines outside of Manila. Come hungry, stay curious, and eat your way through the beachfront.</p>
    `.trim(),
  },
  {
    slug: 'weekend-guide-la-union',
    title: 'Weekend Guide to La Union',
    description:
      'Two days, one unforgettable weekend — the complete itinerary for your La Union getaway, including surfing at Urbiztondo, dining at Kabsat La Union, and exploring beyond the beach.',
    publishedAt: '2026-01-20',
    category: 'Travel Guide',
    tags: ['La Union', 'weekend guide', 'itinerary', 'San Juan', 'Philippines travel'],
    image: 'https://picsum.photos/seed/blog-weekend/1200/630',
    content: `
<h2>The Perfect Weekend in La Union</h2>
<p>La Union has become the weekend destination of choice for Metro Manila residents, and for good reason — it's close enough to reach on a Friday evening, varied enough to keep you fully occupied for two days, and relaxed enough that you'll return to the city feeling genuinely rested. Here's the definitive weekend itinerary for San Juan, La Union.</p>

<h2>Friday Evening: Arrive & Settle In</h2>
<p>Leave Manila after work and take TPLEX north. With a fair run, you'll arrive in San Juan by 9:00–10:00 PM. Check into your accommodation, then head to the beachfront strip for a late dinner.</p>

<p><strong>Kabsat La Union</strong> is open until 10:00 PM and the kitchen takes orders right up to closing. Even arriving late, you can sit down to a full Ilocano spread — order the Bagnet, the Gambas, and a round of cocktails. The beachfront setting at night, with candles and the sound of waves, is the perfect way to shed the Manila commute from your bones.</p>

<h2>Saturday Morning: Learn to Surf (or Watch)</h2>
<p>Wake up early and get to Urbiztondo Beach by 7:00 AM. This is the best surfing window — the winds are light (offshore in the morning, making the waves cleaner), and the crowds are smaller before the day-trippers arrive.</p>

<p>If you've never surfed, sign up for a morning lesson with one of the accredited surf schools along the strip. Two hours with a patient instructor will get you standing on a board catching small waves — which is, we promise, one of the most exhilarating feelings available to a human being at 7:30 AM on a Saturday.</p>

<p>Non-surfers can set up a beach chair and watch the action, swim in the calm sections of the beach, or explore the beachfront cafes that open early for the surf crowd.</p>

<h2>Saturday Brunch: Fuel Up</h2>
<p>After your session, dry off and refuel. The Kabsat La Union brunch lineup includes their Smoked Bangus plate (milkfish slow-smoked over lychee wood, served with garlic rice and a fried egg), the Ilocano rice bowls, and excellent barako coffee from Benguet.</p>

<p>Alternatively, Paipo Coffee and El Union Coffee both serve excellent specialty coffee and lighter breakfast fare if you want a gentler start before the day gets going.</p>

<h2>Saturday Afternoon: Explore Beyond Urbiztondo</h2>
<p>Rent a motorbike (₱300–₱500 per day from most resorts) and explore the broader La Union region:</p>

<ul>
<li><strong>Pindanganan Falls</strong> (30-minute ride): A stunning multi-tiered waterfall tucked in the hills above San Gabriel town. The hike in takes about 45 minutes through rice fields and coconut groves.</li>
<li><strong>Nalvo Norte Farms</strong>: Several small organic farms in the hills above San Juan welcome visitors and sell direct-from-farm vegetables and herbs. A fascinating glimpse into the agricultural backbone that feeds restaurants like Kabsat.</li>
<li><strong>Agoo Basilica</strong> (45-minute drive south): A beautiful Spanish-era church and pilgrimage site that offers context for La Union's deep Catholic heritage.</li>
</ul>

<h2>Saturday Sunset & Dinner: The Main Event</h2>
<p>Return to Urbiztondo by 5:00 PM and claim your beachfront position for the sunset. This is the social event of the La Union day — the strip comes alive, music drifts from bars and restaurants, and everyone pauses to watch the sky perform its nightly show.</p>

<p>For dinner, make a reservation at Kabsat La Union. Weekend nights here are something special — a live acoustic musician plays from 7:00 PM, the kitchen is firing on all cylinders, and the atmosphere captures everything that makes San Juan wonderful. Order the Seafood Platter for Two, the Wagyu Beef Sisig, and end with Halo-Halo.</p>

<h2>Sunday Morning: Slow Down</h2>
<p>Resist the urge to rush. Sunday morning in San Juan is peaceful in the best way — sleep in, walk to the beach as the light gets good, and sit somewhere quiet with a cup of good coffee. The crowds haven't built yet, the waves are consistent, and there's nothing to do but be present.</p>

<p>If you surfed yesterday and want more, Sunday morning is your second session. If you're tired and sun-kissed, a chair on the beach with a book and an iced barako coffee is equally perfect.</p>

<h2>Sunday Brunch: One Last Meal</h2>
<p>Before you hit the road, one final meal at Kabsat La Union. Their Bangus Breakfast sets and Halo-Halo are outstanding. Or try their Fresh Lumpia — hand-rolled spring rolls that taste like something your Lola would make, if your Lola were a classically trained chef.</p>

<p>Leave by noon to avoid the southbound TPLEX traffic that builds up on Sunday afternoons. If you can push it to 2:00 PM, you'll hit Manila at a reasonable hour with the glow of a perfect La Union weekend still on you.</p>

<h2>Weekend Budget Breakdown</h2>
<ul>
<li>Accommodation (2 nights): ₱1,500–₱6,000 depending on type</li>
<li>Surf lessons (2 sessions): ₱1,000–₱1,600</li>
<li>Meals (3 full days): ₱2,000–₱4,000 per person</li>
<li>Motorbike rental: ₱600–₱1,000</li>
<li>Gas and incidentals: ₱500</li>
<li><strong>Total per person: ₱5,600–₱13,100</strong></li>
</ul>

<p>La Union delivers some of the best return on investment of any Philippine weekend trip — maximum experience, minimum distance from Manila. Go once and you'll understand why it's become a monthly ritual for so many Metro Manila residents.</p>
    `.trim(),
  },
  {
    slug: 'ilocano-food-guide-la-union',
    title: 'Ilocano Food Guide: Traditional Dishes You Must Try in La Union',
    description:
      'Discover the bold, distinctive flavors of Ilocano cuisine — the regional cooking tradition of northern Luzon that makes dining in La Union a genuinely unique experience in the Philippines.',
    publishedAt: '2026-06-10',
    category: 'Food & Dining',
    tags: ['Ilocano food', 'La Union', 'Filipino cuisine', 'bagnet', 'dinakdakan', 'pinakbet'],
    image: 'https://images.unsplash.com/photo-1536489885071-87983c3e2859?w=1200&h=630&fit=crop&q=80',
    content: `
<h2>Why Ilocano Food is Unlike Any Other Filipino Cuisine</h2>
<p>The Philippines has eight major culinary traditions, each shaped by geography, indigenous culture, and centuries of trade. Ilocano cuisine — the food of the Ilocos region in northwestern Luzon, which includes La Union — stands apart for its radical honesty. Where other Philippine cuisines reach for sweetness, Ilocano food embraces the bitter, the fermented, and the deeply savory. It is cooking that respects the ingredient, wastes nothing, and delivers flavors that are bold, complex, and deeply satisfying.</p>

<p>Eating in La Union gives you access to some of the most authentic Ilocano food outside of Ilocos Norte and Ilocos Sur themselves. At restaurants like <strong>Kabsat La Union</strong>, traditional recipes are executed with care — the kind of cooking that connects you directly to a food culture that has survived and evolved for hundreds of years.</p>

<h2>1. Bagnet — The Crown Jewel of Ilocano Cooking</h2>
<p>If you eat only one dish in La Union, make it bagnet. Often compared to lechon kawali, bagnet is pork belly that has been boiled until tender, dried, then deep-fried twice — the second fry at higher temperature — until the skin achieves an almost impossibly light, shattering crispiness while the meat underneath remains moist and deeply flavored.</p>

<p>What separates bagnet from lechon kawali is time and technique. The drying step (often overnight) removes moisture from the skin and creates the conditions for that distinctive crunch. Properly made bagnet — the kind served at Kabsat La Union — should shatter audibly when you tap it, with crackling that dissolves like a savory wafer on your tongue.</p>

<p>It is traditionally served with <em>bagoong monamon</em> (fermented fish paste) and fresh tomatoes — the saltiness and acidity perfectly cutting through the richness of the pork.</p>

<h2>2. Dinakdakan — Offal Made Extraordinary</h2>
<p>Dinakdakan is an Ilocano dish that shows the cuisine's no-waste philosophy at its finest. Made from grilled and boiled pig's face, ears, and brain, it is seasoned with calamansi, chili, and ginger, then mixed with the creamy, emulsified pig brain that serves as its dressing.</p>

<p>Before you scroll past this description, understand: dinakdakan converts skeptics with every single bite. The combination of textures — chewy ear cartilage, soft face meat, creamy brain — with the bright acidity of calamansi and the heat of chili creates something genuinely addictive. It is one of the most interesting and delicious things you can eat in the Philippines.</p>

<h2>3. Pinakbet — The Ilocano Vegetable Stew</h2>
<p>Pinakbet is arguably the most famous Ilocano dish internationally — a vegetable stew built around bitter melon (<em>ampalaya</em>), eggplant, squash, okra, and long beans, seasoned with bagoong (fermented shrimp paste) and usually enriched with pork or shrimp.</p>

<p>The bagoong is essential: it provides a deep, funky umami backbone that transforms simple vegetables into something complex and craveable. Every Ilocano family has their own version — some add more bitter melon for an assertive bitterness, others dial back the ampalaya for a gentler profile. A well-executed pinakbet at Kabsat La Union uses bagoong monamon (fish-based rather than shrimp-based) in the traditional Ilocano style, which gives it a distinctive character different from Tagalog versions.</p>

<h2>4. Poqui-Poqui — Smoked Eggplant Perfection</h2>
<p>Poqui-poqui is La Union's answer to the global smoked eggplant tradition — a dish that appears in Turkish, Middle Eastern, and South Asian cuisines in various forms. Eggplant is charred over an open flame until the skin blackens and the flesh softens and absorbs a deep smokiness, then it's mashed and stir-fried with eggs, onions, and tomatoes.</p>

<p>The result is silky, smoky, and deeply satisfying — one of the best vegetarian dishes in Philippine cooking. Poqui-poqui is often served as a side dish alongside bagnet or grilled fish, and the contrast of the smoke with the richness of the pork is outstanding.</p>

<h2>5. Grilled Seafood — Fresh from Local Fishermen</h2>
<p>La Union's coastline means access to fish that comes off the boat and onto the grill within hours. At beachfront restaurants like Kabsat, the daily catch drives the menu — yellowfin tuna, pompano, tanigue (wahoo), red snapper, and seasonal shellfish.</p>

<p>The Ilocano approach to grilling fish is minimal: a simple marinade of garlic, soy sauce, calamansi, and black pepper, then over hardwood charcoal until the skin chars and the flesh just sets. Served with a dipping sauce of bagoong, tomatoes, and fresh onions, it is one of the purest and most satisfying eating experiences in the Philippines.</p>

<h2>6. Ilocano Rice Dishes</h2>
<p>Rice is not an afterthought in Ilocano cooking — it is the center of the meal. <em>Sinanglao</em> (garlic fried rice enriched with local pork fat) is the traditional morning rice. <em>Dinengdeng</em> is a rice-based vegetable stew similar to pinakbet but lighter, made with whatever vegetables are available and seasoned simply with bagoong.</p>

<h2>Where to Experience the Best Ilocano Food in La Union</h2>
<p>For authentic Ilocano cuisine in La Union, <strong>Kabsat La Union</strong> is the definitive destination. Chef Rodel Bataoil — a native of Laoag, Ilocos Norte — draws directly from the regional tradition, using techniques and recipes passed down through generations of Ilocano home cooks and refined through professional kitchen training.</p>

<p>The Bagnet at Kabsat is the standard by which all other bagnet in La Union should be measured. The Dinakdakan is handled with respect for the traditional recipe. And the daily seafood specials draw on the morning's catch from local fishermen who have been supplying the restaurant since it opened.</p>

<p>Eating Ilocano food in La Union is not just a meal — it is a connection to one of the Philippines' most distinctive and proudly preserved food cultures. Come hungry, come curious, and come ready to have your assumptions about Filipino cuisine permanently expanded.</p>
    `.trim(),
  },
  {
    slug: 'where-to-stay-san-juan-la-union',
    title: 'Where to Stay in San Juan La Union: Resorts, Hotels & Hostels Guide',
    description:
      'From budget surf hostels to boutique beachfront resorts, this complete accommodation guide covers every option for your San Juan, La Union stay — with insider tips on location and value.',
    publishedAt: '2026-06-01',
    category: 'Travel Guide',
    tags: ['where to stay', 'San Juan', 'La Union', 'accommodation', 'resorts', 'hostels'],
    image: 'https://images.unsplash.com/photo-1594697797606-e79a612f0dec?w=1200&h=630&fit=crop&q=80',
    content: `
<h2>Choosing Where to Stay in San Juan, La Union</h2>
<p>San Juan, La Union has undergone a quiet accommodation revolution over the past decade. What was once a handful of basic guesthouses near the surf spot has expanded into a genuinely varied landscape — budget surf hostels, stylish boutique hotels, mid-range resorts, and a handful of premium beachfront properties that would not look out of place in Siargao.</p>

<p>The most important decision is location: almost everything worth doing in San Juan centers on the Urbiztondo beachfront strip. Staying within walking distance of this area means you can roll out of bed and into a surf lesson, walk to the best restaurants for every meal, and watch the sunset from your room or a beachfront bar. Staying even 15 minutes away by tricycle changes the experience considerably.</p>

<h2>The Best Budget Stays (Under ₱1,500/night)</h2>

<h3>Surf Hostels — The Classic La Union Experience</h3>
<p>The original accommodation category in San Juan is the surf hostel — dormitory beds and private rooms built for the surf crowd, with shared common spaces, surf board racks, and the kind of easy social atmosphere that makes solo travel here genuinely enjoyable.</p>

<p>Most hostels are clustered within a five-minute walk of the surf spot. Expect clean but simple facilities, strong air conditioning in private rooms, and energetic common areas where you'll inevitably meet other surfers and travelers. Many include simple breakfast in the rate.</p>

<p><strong>What to look for:</strong> Proximity to the beach (front-row to second-row), included breakfast, proper security lockers if you're bringing valuables, and decent WiFi for remote workers.</p>

<h2>Mid-Range Resorts and Hotels (₱1,500–₱4,000/night)</h2>

<h3>Beachfront Small Resorts</h3>
<p>This price band represents the sweet spot for most La Union visitors — resorts with a proper swimming pool, air-conditioned rooms with private bathrooms, and enough space to feel like a genuine escape. Several excellent properties in this range sit directly on or immediately behind the beachfront road in Urbiztondo.</p>

<p>The best mid-range stays offer the social energy of a hostel with the privacy and comfort of a proper hotel room. Look for properties with rooftop terraces or beachfront access, a good pool (La Union gets hot — a pool matters), and walkability to the strip's restaurants and bars.</p>

<h3>Converted Boutique Properties</h3>
<p>A growing category in San Juan is the converted boutique property — old beachfront homes and warehouses reimagined into small, design-conscious hotels. These typically have 8–15 rooms, strong interior design sensibility, and the kind of personalised service you don't get at larger resorts.</p>

<p>Several of these properties have developed loyal followings among Manila creatives and design-conscious travelers who want a more distinctive experience than standard resort accommodation.</p>

<h2>Premium Stays (₱4,000+ per night)</h2>

<h3>Beachfront Villas and High-End Resorts</h3>
<p>The top tier of La Union accommodation has emerged relatively recently — properties with infinity pools, sea-view suites, beach butler service, and rates that approach Boracay or Palawan prices.</p>

<p>Whether these properties justify their premium depends on your priorities. If you're celebrating a honeymoon or a milestone, they absolutely do — La Union's sunsets are spectacular from a private terrace, and the quality of the surrounding restaurants and experiences can match any beach destination in the country. For a standard surf-and-eat weekend, the mid-range resorts deliver 80% of the experience at 30% of the cost.</p>

<h2>Practical Tips for Booking</h2>

<strong>Book at least 3–4 weeks ahead for peak weekends:</strong>
<p>Good properties in San Juan fill up fast for holiday weekends — Holy Week, Chinese New Year, Christmas period, and the June–August summer season. Last-minute weekend arrivals often find the best options fully booked.</p>

<strong>Check the exact address before booking:</strong>
<p>Not everything marketed as "San Juan La Union" is conveniently located for the Urbiztondo surf spot and restaurant scene. Some properties are 10–20 minutes by tricycle from the action. Read the map, not just the description.</p>

<strong>Direct booking often beats OTAs:</strong>
<p>Many smaller properties in La Union offer better rates, room upgrades, or complimentary breakfast when you book directly via Facebook or phone — particularly for longer stays of three nights or more.</p>

<h2>Getting the Most from Your Stay</h2>
<p>Whatever accommodation you choose, make dining at <strong>Kabsat La Union</strong> a non-negotiable. The beachfront restaurant is open daily from 8 AM to midnight — perfect for arrival-night dinner, lazy post-surf lunches, and the sunset ritual that every La Union visitor should experience at least once. Reserve a table in advance for weekend evenings, particularly if you're arriving in a group.</p>

<p>San Juan, La Union is a place that rewards slow travel. Two or three nights — with time to surf in the morning, explore in the afternoon, and eat well in the evening — will leave you better rested and more genuinely recharged than most beach destinations in the Philippines.</p>
    `.trim(),
  },
  {
    slug: 'la-union-day-trip-from-manila',
    title: 'La Union from Manila: Complete Day Trip & Weekend Travel Guide',
    description:
      'La Union from Manila: 3 hours via TPLEX. Complete 2026 guide — routes, toll costs (₱700–₱900), bus options, and a full day trip itinerary including lunch at Kabsat La Union.',
    publishedAt: '2026-05-25',
    category: 'Travel Guide',
    tags: ['La Union from Manila', 'day trip', 'TPLEX', 'how to get to La Union', 'travel'],
    image: 'https://images.unsplash.com/photo-1542213493895-edf5b94f5a96?w=1200&h=630&fit=crop&q=80',
    content: `
<h2>Manila to La Union: Closer Than You Think</h2>
<p>One of the most underrated facts about La Union is how close it sits to Metro Manila. Via the Tarlac–Pangasinan–La Union Expressway (TPLEX), the drive from Quezon City to the surf spot in Urbiztondo, San Juan can be completed in as little as three hours on a clear road. Compare that to the five-to-six-hour trip to Batangas beaches, the eight-hour drive to Sagada, or the flight-and-transit required to reach Siargao, and La Union starts to look like Northern Luzon's best-kept secret.</p>

<p>This proximity makes La Union genuinely viable as a day trip from Manila — though most people who come for a day end up wishing they had stayed for the weekend.</p>

<h2>Getting There by Car (Recommended)</h2>

<h3>The Route</h3>
<p>From Metro Manila (Quezon City or Makati), take the North Luzon Expressway (NLEX) north toward Pampanga. Connect to the Subic–Clark–Tarlac Expressway (SCTEX) and then onto TPLEX heading north. Take the <strong>Rosario, La Union exit</strong> and follow the national highway north through San Fernando City, then continue along the coastal road to San Juan, La Union.</p>

<p>The full distance is approximately 270 km. With normal traffic and no major stops, you can expect:</p>
<ul>
<li><strong>Weekday/early morning departure (before 6 AM):</strong> 2.5–3 hours</li>
<li><strong>Friday evening departure (after 8 PM):</strong> 3–3.5 hours</li>
<li><strong>Saturday morning departure (8–10 AM):</strong> 4–5 hours due to Luzon traffic</li>
<li><strong>Sunday return (3–5 PM):</strong> Expect 5+ hours — the southbound weekend crush is real</li>
</ul>

<h3>Toll Costs</h3>
<p>Budget approximately ₱700–₱900 in total toll fees for the round trip via NLEX-SCTEX-TPLEX. Bring exact change or load your EasyTrip/Autosweep RFID ahead of time to avoid queues.</p>

<h3>Fuel</h3>
<p>The round trip covers roughly 540 km. A mid-size sedan will use approximately 35–45 liters of fuel — budget ₱2,500–₱3,500 depending on current fuel prices and your vehicle's efficiency.</p>

<h2>Getting There by Bus</h2>
<p>Several bus companies run regular services from Metro Manila to La Union:</p>

<ul>
<li><strong>Partas:</strong> Services from Pasay (Libertad) and Cubao terminal to San Fernando, La Union. Travel time approximately 4–5 hours. Fare ₱400–₱600.</li>
<li><strong>Farinas Transit:</strong> Similar routes and pricing to Partas.</li>
<li><strong>RCJ Bus Lines:</strong> Operates primarily from Cubao.</li>
</ul>

<p>From the San Fernando bus terminal, take a tricycle or van to San Juan / Urbiztondo — approximately 30 minutes and ₱50–₱100. Alternatively, some buses route directly to San Juan town proper.</p>

<h2>Getting There by Van (Fastest Option)</h2>
<p>The fastest non-driving option is to book a seat in a Manila-to-La Union tourist van. Several operators run door-to-door service from Manila pickup points to Urbiztondo beach. Typical travel time is 3–3.5 hours, fares range from ₱600–₱900 per person. Book at least a day ahead for weekend services.</p>

<h2>Is a Day Trip Worth It?</h2>
<p>A day trip to La Union is absolutely doable — but you will spend roughly 6–7 hours in the car and only 5–6 hours at the destination. That's enough time to surf (or watch), have a proper Ilocano lunch at <strong>Kabsat La Union</strong>, watch the sunset, and head back.</p>

<p>The honest answer: La Union is worth more than a day trip. Two nights gives you Saturday morning surfing, Saturday afternoon exploration, the Saturday sunset and dinner ritual, Sunday morning at the beach, and Sunday brunch before the drive home. That is the complete La Union experience — and it is genuinely one of the best short breaks available to Manila residents.</p>

<h2>Tips for a Smooth Trip</h2>

<strong>Leave before 6 AM for day trips:</strong>
<p>An early departure maximises your beach time and avoids both the Luzon morning traffic and the midday crowd. You'll arrive by 9 AM with a full day ahead.</p>

<strong>Book dinner in advance:</strong>
<p>If you're arriving on a weekend, book a table at Kabsat La Union before you leave Manila. The restaurant fills quickly on Saturday evenings and you don't want to arrive after a four-hour drive to find a 45-minute wait.</p>

<strong>Pack for all conditions:</strong>
<p>La Union weather is unpredictable. Bring reef-safe sunscreen, a rain jacket or poncho, and layers for the drive back in air-conditioned vehicles. The beach can be surprisingly breezy in the evenings.</p>

<strong>Sunday return strategy:</strong>
<p>Leave San Juan by 12:00–1:00 PM to hit the Manila southbound traffic at its most manageable. Alternatively, leave after 7 PM and dine at Kabsat while the worst of the traffic clears.</p>

<h2>What to Do on a Day Trip</h2>
<p>If you have just one day, here's the ideal sequence:</p>
<ul>
<li><strong>9:00 AM:</strong> Arrive, check in or drop bags, head straight to the beach</li>
<li><strong>10:00 AM–12:00 PM:</strong> Morning surf lesson or beach time</li>
<li><strong>12:30 PM:</strong> Lunch at Kabsat La Union — Bagnet, Tuna Panga, and fresh buko juice</li>
<li><strong>2:00–4:30 PM:</strong> Explore the beachfront strip, shop local stalls, rest</li>
<li><strong>5:00 PM:</strong> Sunset at the beach or from a beachfront bar</li>
<li><strong>6:00–7:30 PM:</strong> Dinner at Kabsat or a quick second round</li>
<li><strong>8:00 PM:</strong> Head back to Manila</li>
</ul>

<p>La Union from Manila is one of the best arguments for living in Northern Philippines. Three hours away, a completely different world — and one of the most genuine, least-packaged beach towns in the country. Go at least once. You'll go back.</p>
    `.trim(),
  },
  {
    slug: 'kabsat-la-union-beachfront-restaurant-guide',
    title: 'Kabsat La Union: Your Complete Guide to San Juan\'s Best Beachfront Restaurant',
    description:
      'Everything you need to know before visiting Kabsat La Union — what to order, when to go, how to reserve, and why this beachfront Filipino restaurant has become essential to any La Union trip.',
    publishedAt: '2026-05-18',
    category: 'About Kabsat',
    tags: ['Kabsat La Union', 'restaurant guide', 'San Juan La Union', 'beachfront dining', 'what to order'],
    image: 'https://images.unsplash.com/photo-1489710020360-66e504159b43?w=1200&h=630&fit=crop&q=80',
    content: `
<h2>Why Kabsat La Union Has Become Essential</h2>
<p>In any thriving food destination, there are restaurants that are good — and then there are restaurants that define the place. In San Juan, La Union, Kabsat has become the latter. In the years since opening, the beachfront Filipino restaurant has earned a reputation that extends well beyond La Union's surf community: a place where Ilocano cooking traditions are honored, where the seafood comes straight off local boats, and where the combination of food, cocktails, setting, and sunset creates experiences that guests remember for years.</p>

<p>This is everything you need to know before you visit.</p>

<h2>Where It Is</h2>
<p>Kabsat La Union is located on the beachfront road in Barangay Urbiztondo, San Juan, La Union — directly on the waterfront, with outdoor seating that faces west over the South China Sea. The restaurant is approximately a 5-minute walk from the main surf spot and sits within the heart of the Urbiztondo strip's dining and nightlife cluster.</p>

<p>If you're navigating by landmark: look for the restaurant with the warmly lit terrace and the sound of waves from your table. You'll find it.</p>

<h2>What to Order: The Essential Dishes</h2>

<h3>Bagnet</h3>
<p>Non-negotiable. Double-fried pork belly with shatteringly crispy skin and juicy, deeply savory meat. Served with fresh tomatoes, onions, and bagoong monamon (fermented fish paste). Order one for the table immediately — it often sells out on busy evenings.</p>

<h3>Tuna Panga</h3>
<p>Whole yellowfin tuna jaw, grilled over hardwood charcoal until the outside chars and the collagen-rich meat inside falls from the bone. One of the most satisfying fish dishes you'll eat in the Philippines. Served with garlic rice and a dipping sauce of soy-calamansi.</p>

<h3>Wagyu Beef Sisig</h3>
<p>A premium riff on the Kapampangan classic, made with wagyu beef and served sizzling on cast iron. The richness of the wagyu adds a different dimension to the familiar sisig flavor profile. Order it with a cold beer or one of the restaurant's cocktails.</p>

<h3>Dinakdakan</h3>
<p>For the adventurous: pig's face and ear, grilled and boiled, dressed with calamansi, chili, ginger, and the creamy richness of pig brain. An authentic Ilocano delicacy that converts skeptics within the first bite. Not on every menu in La Union — at Kabsat it's done properly.</p>

<h3>Fresh Lumpia</h3>
<p>Hand-rolled fresh spring rolls filled with local vegetables, heart of palm, and choice of filling. The wrapper is paper-thin. Light, bright, and an excellent starter while you wait for the heavier dishes.</p>

<h3>Kabsat Sunset Cocktail</h3>
<p>The signature drink: Tanduay rum, fresh passion fruit, calamansi juice, and ginger beer. Named for the view from the outdoor terrace. Sweet, sour, lightly spiced, and deeply refreshing. Order the first one as the sun begins to drop.</p>

<h2>Best Time to Visit</h2>

<h3>For Sunset (Essential)</h3>
<p>Arrive at Kabsat by 5:00–5:30 PM to secure an outdoor terrace seat for the sunset. On clear days, the view from the beachfront terrace is one of the most beautiful in the Philippines — the sun dropping directly into the South China Sea as surfers catch their last waves of the day. This moment, with a cocktail in hand, is the defining La Union experience.</p>

<h3>For Dinner</h3>
<p>Kitchen runs until midnight. Peak hours are 7:00–10:00 PM on weekend evenings. If you arrive without a reservation on a Saturday night, expect a 20–30 minute wait during peak season. Book ahead via Facebook Messenger or call +63 917 556 5116.</p>

<h3>For Lunch</h3>
<p>Lunch (from 8:00 AM) is a more relaxed experience — quieter tables, the same full menu, and the beach at its most beautiful in the morning light. Post-surf lunch here has become something of a ritual for the local surf community.</p>

<h2>Making a Reservation</h2>
<p>For weeknight dinners and weekend lunches, walk-ins are usually fine. For Saturday and Sunday evenings, particularly from June through August and during holiday weekends (Holy Week, Christmas), reservations are strongly recommended.</p>

<p>To reserve:</p>
<ul>
<li><strong>Facebook:</strong> Message @kabsatlaunion on Facebook Messenger (fastest response)</li>
<li><strong>Phone:</strong> +63 917 556 5116</li>
<li><strong>Email:</strong> Kabsatlaunion@gmail.com</li>
<li><strong>Online form:</strong> <a href="/contact">www.kabsatlaunion.com.ph/contact</a></li>
</ul>

<h2>What to Expect</h2>
<p>Kabsat operates at the intersection of casual beach dining and genuine culinary ambition — relaxed enough that you can come in boardshorts after a surf session, but polished enough that it's appropriate for a celebration dinner. The service is warm and attentive. The pace is unhurried. Live acoustic music plays on Friday and Saturday evenings from 7:00 PM.</p>

<p>A full dinner for two — two shared starters, two mains, two cocktails, dessert — typically runs ₱1,200–₱1,800. Exceptional value for the quality of food and the setting.</p>

<h2>One Final Note</h2>
<p>La Union has dozens of restaurants. Many are good. But Kabsat is the one that visitors mention when they describe why they came back to San Juan a second, third, and fourth time. It is a place that does what all great restaurants do: it makes you feel that being here, eating this, watching this sunset, was exactly the right decision. That is a rarer quality than it sounds.</p>

<p>Visit us. We'll save you a table by the water.</p>
    `.trim(),
  },
  {
    slug: 'la-union-family-travel-guide',
    title: 'La Union with Kids: A Family Travel Guide to San Juan',
    description:
      'Bringing the family to La Union? This guide covers kid-friendly beaches, activities, restaurants, and everything you need to know for a smooth and memorable family trip to San Juan.',
    publishedAt: '2026-05-12',
    category: 'Travel Guide',
    tags: ['La Union family', 'kids', 'family travel', 'San Juan', 'Philippines beach', 'family friendly'],
    image: 'https://images.unsplash.com/photo-1639526473371-e68e5336df56?w=1200&h=630&fit=crop&q=80',
    content: `
<h2>La Union Is a Great Family Destination — Here's Why</h2>
<p>San Juan, La Union has a reputation as a surfer's town, but it is far more accessible and family-friendly than that image suggests. The beach is sandy and generally calm enough for young swimmers during flat spells. The food scene has strong options for children alongside more adventurous adult eating. The drive from Manila is short enough to not be a nightmare with young children. And the overall pace of the place — relaxed, unhurried, genuinely Filipino — is exactly right for families wanting a break that feels like an escape rather than a logistics challenge.</p>

<p>Here's everything you need to know to plan a great family trip.</p>

<h2>Beach Safety for Kids</h2>
<p>Urbiztondo Beach has a year-round surf break, which means conditions vary. Here is what parents need to know:</p>

<ul>
<li><strong>When to swim vs. when to watch:</strong> During flat conditions (April, May, early June), the water is calm and perfect for young children to play and swim. During surf season (July–October), the waves can be powerful — keep young children to the shallows or swim in areas away from the surf zone.</li>
<li><strong>Rip currents:</strong> La Union can have rip currents, particularly after periods of strong swell. Teach older children to swim parallel to shore if caught in a current, and always swim near other people.</li>
<li><strong>Sun protection:</strong> The tropical sun in La Union is strong year-round. Reef-safe sunscreen, UV-protective rash guards, and hats are essential for children. Reapply every 90 minutes.</li>
<li><strong>Best beach areas for families:</strong> Look for calmer stretches north of the main surf break, away from the board rental and surf school areas where waves are more consistent and there's more board traffic.</li>
</ul>

<h2>Kid-Friendly Activities</h2>

<h3>Beginner Surf Lessons for Older Kids</h3>
<p>Children aged 8 and above can comfortably participate in beginner surf lessons along the Urbiztondo strip. Most surf schools accommodate children and have age-appropriate instruction. Two hours of paddling and wave-catching in gentle conditions is one of the best activities available for active children in La Union — they'll talk about it for months.</p>

<h3>Beach Games and Activities</h3>
<p>All the classic beach activities — castle building, boogie boarding, frisbee, volleyball — are available with equipment rental from beach vendors along the strip. The wide, flat sections of Urbiztondo Beach are perfect for active play.</p>

<h3>Motorbike or Tricycle Exploration</h3>
<p>Older children love the exploration opportunities beyond the beach strip. Rent a tricycle or motorbike (with children as passengers, not drivers) and head to the hills above San Juan for waterfalls, farms, and mountain views. The drive itself — through rice fields and small villages — is an education in rural Philippine life that no hotel activity can replicate.</p>

<h3>Night Market and Local Culture</h3>
<p>Weekend evening markets along the La Union strip are genuinely fun for children and adults alike — local food, handmade crafts, local musicians, and the social energy of a Filipino beach town at night. Safe, walkable, and a far more authentic experience than a resort kids' club.</p>

<h2>Family Dining in La Union</h2>
<p>Eating with children in La Union is easy — Filipino food is naturally family-oriented, portions are typically shared, and most restaurants are relaxed about young diners.</p>

<p><strong>Kabsat La Union</strong> is an excellent choice for families with children. The kitchen's Filipino classics — garlic rice, grilled fish, Halo-Halo, buko shake, pancit — are dishes children know and love, while parents can explore the Ilocano specialties and cocktail menu. The outdoor beachfront setting means children have space to move, and the warm, unhurried service is well-suited to family pacing.</p>

<p>Kabsat's Halo-Halo has become a favourite with younger visitors — the combination of shaved ice, sweet beans, jellies, ube ice cream, and leche flan is a complete Filipino dessert education in a single glass.</p>

<h2>What to Pack for a Family Trip</h2>
<ul>
<li>Reef-safe sunscreen (at least SPF 50) — this is the most important item</li>
<li>UV-protective rash guards for the children</li>
<li>Waterproof sandals with heel straps (better than flip-flops for kids on wet, rocky surfaces)</li>
<li>Dry bags for phones and valuables at the beach</li>
<li>Insect repellent (evenings can have mosquitoes, especially near vegetation)</li>
<li>A small first-aid kit including antiseptic, bandages, and antihistamine</li>
<li>Snacks for the drive (the TPLEX has rest stops, but bringing your own saves time)</li>
<li>Entertainment for the car — 3 hours can feel long with young children</li>
</ul>

<h2>Practical Family Tips</h2>

<strong>Book accommodation with a pool:</strong>
<p>A property with a pool is significantly more flexible for family travel — when the sea is rough, children have somewhere to swim. When the youngest ones need a nap, parents can rotate beach and pool time. The pool also takes the pressure off wave conditions for non-swimming ages.</p>

<strong>Bring a car seat:</strong>
<p>If you're driving with infants or toddlers, bring your own car seat. Rental and local tricycle travel cannot be relied upon for appropriate child restraints.</p>

<strong>Stay at least two nights:</strong>
<p>One night is not enough for a family trip — the logistics of travel day eat too much of the experience. Two nights means a full day on the beach, evening entertainment, and a relaxed Sunday before heading home. Children settle in better with a second day in the same place.</p>

<h2>The Bottom Line</h2>
<p>La Union with children is a genuinely great family holiday — active, culturally rich, safe, and close to Manila. The beach, the surf culture, the food, and the warm community welcome families exactly as they welcome everyone else. Bring the kids, stay for two nights, and make dinner at Kabsat La Union the anchor of each evening.</p>

<p>The Halo-Halo alone is worth the drive.</p>
    `.trim(),
  },
];
