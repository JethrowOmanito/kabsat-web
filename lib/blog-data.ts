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

<p><strong>Contact:</strong> +63 917 556 5116 · hello@kabsatlaunion.ph · <a href="https://www.kabsatlaunion.com.ph">www.kabsatlaunion.com.ph</a></p>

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
];
