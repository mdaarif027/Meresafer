export interface Destination {
  slug: string;
  name: string;
  region: string;
  country: string;
  tagline: string;
  description: string;
  editorialIntro: string;
  image: string;
  heroImage: string;
  gallery: string[];
  bestTimeToVisit: string;
  idealDuration: string;
  startingPrice: number;
  climate: string;
  topAttractions: { name: string; description: string }[];
  travelTips: string[];
  featured: boolean;
  tripCount: number;
}

export const destinations: Destination[] = [
  {
    slug: "kashmir",
    name: "Kashmir",
    region: "Jammu & Kashmir",
    country: "India",
    tagline: "Mirror lakes, saffron meadows & snow-draped valleys",
    description:
      "Drift past floating gardens on Dal Lake at dawn, ride above timberline in Gulmarg, and unwind inside cedar-lined river lodges in Pahalgam.",
    editorialIntro:
      "Known for centuries as paradise on earth, Kashmir rewards travellers who move slowly. From the soft splash of a shikara oar against morning mist in Srinagar to the pine-scented pastures of Betaab Valley, every hour reveals a quieter shade of light. MereSafar curates boutique heritage houseboats, private orchard walks, and seasoned local hosts so you experience the valley with warmth and authenticity.",
    image: "/images/kashmir-dal-real.jpg",
    heroImage: "/images/kashmir-dal-real.jpg",
    gallery: [
      "/images/kashmir-dal-real.jpg",
      "/images/kashmir-sonamarg-lake.jpg",
      "/images/kashmir-sonamarg-meadow.jpg",
    ],
    bestTimeToVisit: "March to October (Spring blooms & autumn chinars); Dec–Feb for snow",
    idealDuration: "6 – 8 Days",
    startingPrice: 24990,
    climate: "4°C – 26°C",
    topAttractions: [
      {
        name: "Dal Lake & Nigeen Lake",
        description:
          "Stay in restored cedarwood houseboats and glide across lotus-lined canals at sunrise.",
      },
      {
        name: "Gulmarg Meadow & Apharwat Peak",
        description:
          "Ride one of the world’s highest gondolas into crisp alpine powder and sweeping Himalayan panoramas.",
      },
      {
        name: "Pahalgam & Betaab Valley",
        description:
          "Follow the glacial Lidder River through deodar groves, wooden bridges, and quiet meadow trails.",
      },
      {
        name: "Sonamarg Glacier Valley",
        description:
          "Discover golden meadows opening toward the dramatic Thajiwas Glacier and Zoji La pass.",
      },
    ],
    travelTips: [
      "Carry a postpaid SIM card (Jio or Airtel) as prepaid connections do not function in Kashmir.",
      "Layer warmly even in summer — evenings by Dal Lake and Gulmarg drop sharply after sunset.",
      "Book gondola phase tickets well ahead of peak spring and winter travel windows.",
    ],
    featured: true,
    tripCount: 4,
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    region: "Trans-Himalaya",
    country: "India",
    tagline: "Cobalt lakes, ancient gompas & sky-high mountain passes",
    description:
      "Cross dramatic passes where prayer flags snap in thin air, wake beside iridescent Pangong Tso, and share butter tea with monks overlooking Indus valleys.",
    editorialIntro:
      "Ladakh strips travel down to wind, stone, and extraordinary stillness. It is a landscape shaped by altitude and devotion — whitewashed monasteries clinging to desert cliffs, silver sand dunes beneath glacier peaks in Nubra, and highways that climb past 17,000 feet. Whether on a Royal Enfield expedition or a slow-paced luxury SUV circuit, our acclimatisation-first itineraries keep every day exhilarating and safe.",
    image: "/images/ladakh-thiksey-front.jpg",
    heroImage: "/images/ladakh-thiksey-front.jpg",
    gallery: [
      "/images/ladakh-thiksey-front.jpg",
      "/images/ladakh-pangong.jpg",
      "/images/ladakh-monastery.jpg",
      "/images/ladakh-nubra.jpg",
    ],
    bestTimeToVisit: "May to September",
    idealDuration: "7 – 11 Days",
    startingPrice: 28990,
    climate: "2°C – 22°C",
    topAttractions: [
      {
        name: "Pangong Tso",
        description:
          "Watch the high-altitude saltwater lake shift from turquoise to sapphire across the afternoon sky.",
      },
      {
        name: "Thiksey & Hemis Monasteries",
        description:
          "Witness morning chanting ceremonies amid gilded shrines and sweeping Indus Valley views.",
      },
      {
        name: "Nubra Valley & Hunder Dunes",
        description:
          "Descend from Khardung La into apricot orchards, double-humped Bactrian camels, and silver dunes.",
      },
      {
        name: "Khardung La & Umling La",
        description:
          "Ride iconic high-altitude passes accompanied by our backup mechanics and oxygen-equipped support vehicle.",
      },
    ],
    travelTips: [
      "Dedicate your first 36–48 hours in Leh to gentle acclimatisation, hydration, and light meals.",
      "Carry high-SPF sunscreen, UV-400 sunglasses, and windproof layers for rapid temperature shifts.",
      "Inner Line Permits for Nubra, Pangong, and Hanle are seamlessly arranged by the MereSafar team.",
    ],
    featured: true,
    tripCount: 5,
  },
  {
    slug: "manali",
    name: "Manali",
    region: "Kullu Valley, Himachal",
    country: "India",
    tagline: "Deodar forests, riverside cafés & snow-dusted Himalayan gates",
    description:
      "Wake to emerald rivers rushing past orchard cottages in Old Manali, chase crisp snowfields in Solang Valley, and venture beyond Atal Tunnel into Lahaul.",
    editorialIntro:
      "Tucked at the northern lip of the Kullu Valley, Manali blends effortless mountain comfort with raw alpine adventure. Beyond its iconic pine-lined boulevards lie quieter villages like Sethan, Naggar, and Jibhi — places where woodsmoke curls against glowing peaks and mornings begin with freshly brewed Himachali chai on timber balconies.",
    image: "/images/manali-mountain-road.jpg",
    heroImage: "/images/manali-mountain-road.jpg",
    gallery: [
      "/images/manali-mountain-road.jpg",
      "/images/manali-snow-ridge.jpg",
      "/images/manali-snow-peaks.jpg",
      "/images/trek-roopkund.jpg",
    ],
    bestTimeToVisit: "March to June (Pleasant valleys); October to February (Autumn & snow)",
    idealDuration: "4 – 6 Days",
    startingPrice: 9990,
    climate: "-2°C – 24°C",
    topAttractions: [
      {
        name: "Solang Valley & Atal Tunnel",
        description:
          "Snow sports, sweeping meadow cable cars, and instant access into the dramatic valleys of Lahaul.",
      },
      {
        name: "Old Manali & Hadimba Forest",
        description:
          "Cedarwood pagodas, artisanal bakeries, and quiet riverbank trails beneath ancient deodar trees.",
      },
      {
        name: "Sethan & Hampta Pass Trailhead",
        description:
          "Offbeat Buddhist hamlet perched above the valley with unmatched sunset panoramas.",
      },
      {
        name: "Sissu Waterfall & Lahaul Valley",
        description:
          "Cross the Pir Panjal range to encounter glacial waterfalls and windswept mountain lakes.",
      },
    ],
    travelTips: [
      "Overnight luxury Volvo departures from Delhi make Manali ideal for effortless long weekends.",
      "Choose stays in Old Manali or Naggar for quieter forest views and boutique mountain hospitality.",
      "Keep flexible hours in winter months when heavy snow briefly pauses Rohtang or Atal Tunnel crossings.",
    ],
    featured: true,
    tripCount: 4,
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "Western Himalayas",
    country: "India",
    tagline: "High-altitude monasteries, emerald lakes & timeless mountain hamlets",
    description:
      "Journey from Spiti’s cliffside Key Monastery and crescent Chandratal Lake to the pine-shaded sanctuaries of Parvati Valley and Bir Billing.",
    editorialIntro:
      "Himachal Pradesh is a tapestry of distinct mountain worlds. Follow the winding Spiti River through fossil-rich cold deserts where thousand-year-old monasteries watch over barley fields, or drift slower through cedar-clad valleys famous for paragliding, hot springs, and warm village hospitality. Every circuit we design balances scenic pacing with boutique homestays and mountain-tested leaders.",
    image: "/images/spiti-kaza-valley.jpg",
    heroImage: "/images/spiti-kaza-valley.jpg",
    gallery: [
      "/images/himachal-spiti.jpg",
      "/images/himachal-chandratal.jpg",
      "/images/manali-solang.jpg",
      "/images/trek-roopkund.jpg",
    ],
    bestTimeToVisit: "May to October for Spiti circuits; Year-round for valleys",
    idealDuration: "6 – 9 Days",
    startingPrice: 11490,
    climate: "0°C – 25°C",
    topAttractions: [
      {
        name: "Key Monastery (Ki Gompa)",
        description:
          "The spiritual heartbeat of Spiti Valley, rising organically from a windswept ridge above 13,600 ft.",
      },
      {
        name: "Chandratal (Moon Lake)",
        description:
          "A glacial crescent lake tucked below Kunzum Pass, famous for mirror reflections and stargazing camps.",
      },
      {
        name: "Hikkim, Komic & Langza",
        description:
          "Mail a postcard from the world’s highest post office amid ancient marine fossil meadows.",
      },
      {
        name: "Parvati Valley & Tirthan",
        description:
          "Crystal trout rivers, alpine village walks, and serene wooden retreats surrounded by cedars.",
      },
    ],
    travelTips: [
      "Spiti’s high-altitude circuit rewards steady hydration and gradual elevation gain via Kinnaur.",
      "Carry reusable water bottles and cash, as ATMs are scarce beyond Rampur and Kaza.",
      "June through September offers full Manali–Kaza loop access via Kunzum Pass.",
    ],
    featured: true,
    tripCount: 4,
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "Western India",
    country: "India",
    tagline: "Sandstone palaces, golden dunes & timeless royal hospitality",
    description:
      "Walk sunlit ramparts of Amber Fort, watch Udaipur’s marble palaces glow across Lake Pichola, and dine under desert stars beyond Jaisalmer.",
    editorialIntro:
      "Rajasthan is theatre carved in sandstone and mirrored in water. Beyond the postcard facades lie intimate courtyards steeped in rosewater, master miniature painters, evening folk ragas echoing off desert dunes, and heritage havelis that still welcome guests with royal poise. Our Rajasthan journeys weave iconic monuments together with private culinary walks and tranquil boutique retreats.",
    image: "/images/rajasthan-jaipur.jpg",
    heroImage: "/images/rajasthan-jaipur.jpg",
    gallery: [
      "/images/rajasthan-jaipur.jpg",
      "/images/rajasthan-hawa.jpg",
      "/images/jaisalmer-gadisar.jpg",
    ],
    bestTimeToVisit: "October to March",
    idealDuration: "5 – 8 Days",
    startingPrice: 17990,
    climate: "10°C – 29°C (Winter)",
    topAttractions: [
      {
        name: "Amber Fort & Hawa Mahal, Jaipur",
        description:
          "Explore frescoed halls, mirrored chambers, and the iconic pink honeycomb facade of the old walled city.",
      },
      {
        name: "Jaisalmer & Sam Sand Dunes",
        description:
          "Golden sandstone living fort paired with luxury desert camp evenings beneath a canopy of stars.",
      },
      {
        name: "Jodhpur Blue City & Mehrangarh",
        description:
          "Towering hilltop citadel overlooking indigo-painted lanes and vibrant spice bazaars.",
      },
      {
        name: "Heritage Havelis & Royal Markets",
        description:
          "Walk centuries-old sandstone courtyards, textile ateliers, and spice bazaars across Rajasthan.",
      },
    ],
    travelTips: [
      "October to March brings crisp sunlit days and cool desert evenings ideal for sightseeing.",
      "Pack light breathable linen for afternoons and a warm shawl for winter desert nights.",
      "Explore Old Jaipur and Jaisalmer bazaars at early morning hours for golden light and serene lanes.",
    ],
    featured: true,
    tripCount: 3,
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    region: "Mewar, Rajasthan",
    country: "India",
    tagline: "Mirror lakes, marble palaces & twilight ghats of Mewar",
    description:
      "Glide across Lake Pichola at golden hour, explore the towering City Palace courtyards, and watch the Aravalli hills fade into warm twilight from Sajjangarh.",
    editorialIntro:
      "Known as the City of Lakes, Udaipur blends tranquil water vistas with centuries of Mewar royal architecture. From morning boat rides past shimmering marble ghats to quiet old-city rooftop cafés and handcrafted miniature art studios, Udaipur invites travellers to experience Rajasthan at a softer, deeply romantic pace.",
    image: "/images/udaipur-city-palace.jpg",
    heroImage: "/images/udaipur-city-palace.jpg",
    gallery: [
      "/images/udaipur-city-palace.jpg",
      "/images/udaipur-palace-boat.jpg",
      "/images/udaipur-lake-pichola.jpg",
    ],
    bestTimeToVisit: "September to March",
    idealDuration: "3 – 4 Days",
    startingPrice: 6999,
    climate: "11°C – 28°C (Winter)",
    topAttractions: [
      {
        name: "Lake Pichola & Jag Mandir",
        description:
          "Sunset boat rides framing City Palace, island pavilions, and golden Aravalli reflections.",
      },
      {
        name: "City Palace Complex",
        description:
          "Walk through ornate Mewar balconies, mirrored halls, and museum galleries rising above the lake.",
      },
      {
        name: "Fateh Sagar Lake & Gangaur Ghat",
        description:
          "Stroll tranquil lakeside promenades and historic marble ghats glowing softly after dusk.",
      },
      {
        name: "Sajjangarh (Monsoon Palace)",
        description:
          "Hilltop royal lookout offering sweeping panoramic views over Udaipur’s interconnected lakes.",
      },
    ],
    travelTips: [
      "Morning and sunset boat slots on Lake Pichola offer the softest light and calmest water.",
      "Wear comfortable walking shoes for City Palace’s stepped courtyards and old-city lanes.",
      "Stay near Lal Ghat or Lake Pichola for walkable access to ghats, cafés, and evening views.",
    ],
    featured: true,
    tripCount: 2,
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "Malabar Coast",
    country: "India",
    tagline: "Emerald backwaters, misty tea estates & spice-scented serenity",
    description:
      "Glide silently through Alleppey’s palm-fringed canals on a teakwood houseboat, wake above cloud-wrapped tea hills in Munnar, and savor coastal spice kitchens.",
    editorialIntro:
      "Slow, fragrant, and deeply restorative, Kerala invites travellers to exhale. Wake to the rhythmic call of kingfishers over mirrored backwaters, trace winding ridges of manicured tea gardens in the Western Ghats, and conclude your evening with Ayurvedic rituals and fresh cardamom-infused cuisine. Every MereSafar Kerala itinerary pairs heritage plantations with private ketuvallam cruises.",
    image: "/images/kerala-houseboat-real.jpg",
    heroImage: "/images/kerala-houseboat-real.jpg",
    gallery: [
      "/images/kerala-houseboat-real.jpg",
      "/images/kerala-backwaters.jpg",
      "/images/kerala-munnar.jpg",
    ],
    bestTimeToVisit: "September to March (Ideal dry & breezy season); June–Aug for lush monsoon",
    idealDuration: "5 – 7 Days",
    startingPrice: 18490,
    climate: "21°C – 31°C",
    topAttractions: [
      {
        name: "Alleppey & Kumarakom Backwaters",
        description:
          "Overnight private wooden houseboat drift past paddy dykes, village churches, and swaying palms.",
      },
      {
        name: "Munnar Tea Gardens & Kolukkumalai",
        description:
          "Misty sunrise treks across emerald plantations and heritage tea tasting sessions.",
      },
      {
        name: "Fort Kochi Heritage Quarter",
        description:
          "Dutch bungalows, Chinese fishing nets at sunset, contemporary art cafés, and spice warehouses.",
      },
      {
        name: "Periyar & Wayanad Rainforests",
        description:
          "Quiet bamboo rafting, cardamom estate walks, and misty mountain viewpoints.",
      },
    ],
    travelTips: [
      "Light cotton clothing, insect repellent, and comfortable walking sandals keep tropical explorations effortless.",
      "Pre-book private upper-deck houseboats for uninterrupted sunrise views across Vembanad Lake.",
      "Ask our concierge to include an authentic Sadya lunch or private spice-cooking afternoon.",
    ],
    featured: true,
    tripCount: 3,
  },
  {
    slug: "goa",
    name: "Goa",
    region: "Konkan Coast",
    country: "India",
    tagline: "Golden crescent bays, Indo-Portuguese villas & slow coastal living",
    description:
      "Escape the obvious and discover South Goa’s serene palm-fringed coves, pastel heritage lanes in Fontainhas, and candlelit seafood dinners by the tide.",
    editorialIntro:
      "Beyond the party reputation lies an extraordinarily graceful Goa — one of century-old laterite mansions shaded by bougainvillea, sunrise dolphin glides off Palolem’s quiet crescent beach, feni craft tastings in sleepy orchards, and unhurried coastal sundowners. Our curated Goa escapes celebrate the sunlit soul, heritage architecture, and culinary depth of India’s favourite coast.",
    image: "/images/goa-palolem-aerial.jpg",
    heroImage: "/images/goa-palolem-aerial.jpg",
    gallery: [
      "/images/goa-sunset-beach.jpg",
      "/images/goa-palolem-aerial.jpg",
      "/images/goa-bom-jesus.jpg",
    ],
    bestTimeToVisit: "November to March (Golden beach weather); July–Sept for lush monsoon retreats",
    idealDuration: "4 – 5 Days",
    startingPrice: 12990,
    climate: "22°C – 32°C",
    topAttractions: [
      {
        name: "Palolem & Agonda Coves",
        description:
          "Calm, curving South Goa beaches ideal for kayaking, swimming, and barefoot golden-hour walks.",
      },
      {
        name: "Fontainhas Latin Quarter",
        description:
          "Guided architectural strolls through ochre and indigo Indo-Portuguese homes in Panjim.",
      },
      {
        name: "Divar Island & Backwaters",
        description:
          "Ferry across to sleepy island villages framed by mangroves, whitewashed chapels, and paddy fields.",
      },
      {
        name: "Cabo de Rama & Coastal Cliffs",
        description:
          "Dramatic Arabian Sea viewpoints perfect for sunset picnics away from crowds.",
      },
    ],
    travelTips: [
      "Split your stay between heritage North Goa and tranquil beachside South Goa for the richest contrast.",
      "Pre-book sunset yacht sails and private heritage walks during December and January peaks.",
      "Carry reef-safe sunscreen and a light linen cover-up for breezy coastal evenings.",
    ],
    featured: true,
    tripCount: 1,
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
    region: "Northeast India",
    country: "India",
    tagline: "Plunging cloud waterfalls, glass rivers & living root bridges",
    description:
      "Walk through emerald rainforest canyons in Cherrapunji, float across Dawki’s crystal-clear Umngot River, and marvel at centuries-old Khasi root bridges.",
    editorialIntro:
      "Meghalaya — literally the ‘abode of clouds’ — feels like stepping into another epoch. Towering limestone cliffs pour silver ribbons of waterfalls into jade pools, mist drifts across rolling Khasi hills, and indigenous communities nurture living root bridges that strengthen with every passing decade. Our small-group Northeast expeditions are crafted for curious travellers who prize nature untouched.",
    image: "/images/meghalaya-root-bridge.jpg",
    heroImage: "/images/meghalaya-root-bridge.jpg",
    gallery: [
      "/images/meghalaya-dawki-boat.jpg",
      "/images/meghalaya-waterfall-weir.jpg",
      "/images/meghalaya-root-bridge.jpg",
    ],
    bestTimeToVisit: "October to April (Clear rivers & crisp skies); June–Sept for thunderous waterfalls",
    idealDuration: "6 – 7 Days",
    startingPrice: 21490,
    climate: "10°C – 24°C",
    topAttractions: [
      {
        name: "Nohkalikai & Seven Sisters Falls",
        description:
          "India’s tallest plunge waterfall tumbling into a startling turquoise basin framed by cloud forests.",
      },
      {
        name: "Dawki & Umngot River",
        description:
          "Glide in wooden canoes over water so transparent the boats appear suspended in mid-air.",
      },
      {
        name: "Double-Decker Living Root Bridge",
        description:
          "Hike down 3,000 moss-covered stone steps to witness hand-woven living Ficus bridges in Nongriat.",
      },
      {
        name: "Mawlynnong & Shillong",
        description:
          "Visit Asia’s cleanest village alongside the warm café culture and pine-rimmed hills of Shillong.",
      },
    ],
    travelTips: [
      "Good grip hiking shoes and a breathable rain shell are essential year-round in Sohra.",
      "October to January offers Dawki’s clearest glass-water visibility.",
      "Fly into Guwahati (GAU); our private vehicles greet you for the scenic 3-hour ascent to Shillong.",
    ],
    featured: true,
    tripCount: 2,
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getRelatedDestinations(
  currentSlug: string,
  count = 3
): Destination[] {
  return destinations.filter((d) => d.slug !== currentSlug).slice(0, count);
}
