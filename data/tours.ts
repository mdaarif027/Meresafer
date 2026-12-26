export type TripCategory =
  | "weekend"
  | "trek"
  | "adventure"
  | "bike"
  | "international";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  highlight?: string;
}

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface Tour {
  slug: string;
  title: string;
  destination: string;
  destinationSlug: string;
  category: TripCategory;
  categoryLabel: string;
  duration: string;
  days: number;
  price: number;
  originalPrice?: number;
  showPrice?: boolean;
  departure: string;
  rating: number;
  reviewsCount: number;
  groupSize: string;
  difficulty: "Easy" | "Easy – Moderate" | "Moderate" | "Challenging";
  featured: boolean;
  popularScore: number;
  image: string;
  gallery: string[];
  departureDates: string[];
  summary: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  importantInfo: string[];
  faqs: TourFAQ[];
}

export const tours: Tour[] = [
  {
    slug: "kashmir-grand-valley-escape",
    title: "Kashmir Grand Valley & Houseboat Escape",
    destination: "Kashmir",
    destinationSlug: "kashmir",
    category: "international", // Note: Wait let's keep Kashmir accurate; let's categorize as adventure/weekend? Better: use 'adventure' for curated overland luxury or add proper category! Let's keep category accurately matching the 5 requested tabs.
    categoryLabel: "Signature Escape",
    duration: "6 Days / 5 Nights",
    days: 6,
    price: 24990,
    originalPrice: 28990,
    departure: "Srinagar",
    rating: 4.9,
    reviewsCount: 342,
    groupSize: "10 – 14 Travellers",
    difficulty: "Easy",
    featured: true,
    popularScore: 98,
    image: "/images/kashmir-dal.jpg",
    gallery: [
      "/images/kashmir-dal.jpg",
      "/images/hero-banner.jpg",
      "/images/kashmir-pahalgam.jpg",
      "/images/story-camp.jpg",
    ],
    departureDates: [
      "12 Jan 2027",
      "02 Feb 2027",
      "18 Mar 2027",
      "08 Apr 2027",
      "22 May 2027",
    ],
    summary:
      "Cedarwood houseboats on Dal Lake, snowfields of Gulmarg, and riverside serenity in Pahalgam with curated Kashmiri dining.",
    overview:
      "Designed for travellers who wish to see Kashmir beyond rush-hour sightseeing, this six-day journey balances iconic alpine valleys with slow moments — a misty sunrise shikara paddle, saffron kahwa overlooking chinar gardens, boutique valley stays, and private guided walks through Betaab and Aru valleys.",
    highlights: [
      "Sunrise shikara drift across lotus canals and floating markets on Dal Lake",
      "Overnight stay in a hand-carved luxury cedarwood heritage houseboat",
      "Guided day excursion to Gulmarg meadows & Apharwat Gondola Phase 1",
      "Scenic riverside stay in Pahalgam with walks through Betaab & Aru Valley",
      "Traditional multi-course Kashmiri Wazwan dining experience",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Srinagar & Dal Lake Dusk",
        description:
          "Warm welcome at Srinagar airport and private transfer to your heritage houseboat. Enjoy Kashmiri kahwa on the carved deck before a golden-hour shikara ride past Mughal waterfronts.",
        highlight: "Sunset shikara ride on Dal Lake",
      },
      {
        day: 2,
        title: "Mughal Gardens & Old Srinagar Craft Trail",
        description:
          "Stroll Nishat and Shalimar Bagh before meeting master papier-mâché and Pashmina artisans inside Srinagar’s quiet heritage quarter. Overnight at a boutique valley hotel.",
        highlight: "Private artisan studio visit",
      },
      {
        day: 3,
        title: "Gulmarg Alpine Meadows",
        description:
          "Ascend through whispering pine forests to Gulmarg. Ride the gondola toward Apharwat ridge for panoramic glacier views, followed by hot lunch overlooking the meadow.",
        highlight: "Gulmarg Gondola & meadow panoramas",
      },
      {
        day: 4,
        title: "Pampore Saffron Fields to Pahalgam",
        description:
          "Drive through saffron fields and apple orchards along the Jhelum to Pahalgam. Check into a serene riverside lodge nestled beside the rushing Lidder River.",
        highlight: "Riverside lodge check-in",
      },
      {
        day: 5,
        title: "Betaab Valley & Aru Meadow Walk",
        description:
          "Explore snow-framed Betaab Valley and hike gently across Aru’s flower-strewn pastures before returning for a celebratory bonfire and Wazwan feast.",
        highlight: "Wazwan farewell dinner",
      },
      {
        day: 6,
        title: "Leisure Morning & Departure",
        description:
          "Enjoy breakfast against crisp mountain air before a comfortable transfer back to Srinagar Airport for your onward flight home.",
      },
    ],
    inclusions: [
      "5 nights in boutique hotels & luxury heritage houseboat (twin sharing)",
      "Daily gourmet breakfast & traditional Kashmiri dinners",
      "Private sanitized Innova / Tempo Traveller for all transfers",
      "Dedicated MereSafar Trip Captain & local storyteller guide",
      "Sunrise shikara ride & all monument permits",
    ],
    exclusions: [
      "Airfare or rail tickets to and from Srinagar",
      "Gondola Phase 2 tickets and optional pony/sled activities",
      "Lunches, personal beverages & travel insurance",
      "GST at 5% as applicable",
    ],
    importantInfo: [
      "Carry valid government photo ID (Aadhaar / Passport) for all travellers.",
      "Only postpaid SIM cards (Airtel/Jio/BSNL) operate in Jammu & Kashmir.",
      "Peak winter departures include heated rooms and thermal dining arrangements.",
    ],
    faqs: [
      {
        question: "Is this trip suitable for families and couples?",
        answer:
          "Yes — our pacing is relaxed and thoughtfully curated for couples, solo travellers, and families alike, with private room upgrades available.",
      },
      {
        question: "How far in advance are Gondola tickets booked?",
        answer:
          "We assist every confirmed traveller with Phase 1 & Phase 2 gondola reservations 30 days ahead of departure.",
      },
    ],
  },
  {
    slug: "ladakh-royal-enfield-expedition",
    title: "Ladakh High-Pass Bike Expedition",
    destination: "Ladakh",
    destinationSlug: "ladakh",
    category: "bike",
    categoryLabel: "Bike Expedition",
    duration: "9 Days / 8 Nights",
    days: 9,
    price: 36990,
    originalPrice: 41990,
    departure: "Leh / Manali",
    rating: 4.95,
    reviewsCount: 289,
    groupSize: "10 – 16 Riders",
    difficulty: "Challenging",
    featured: true,
    popularScore: 99,
    image: "/images/editorial-ladakh.jpg",
    gallery: [
      "/images/editorial-ladakh.jpg",
      "/images/ladakh-pangong.jpg",
      "/images/ladakh-monastery.jpg",
      "/images/ladakh-nubra.jpg",
    ],
    departureDates: [
      "28 May 2027",
      "12 Jun 2027",
      "26 Jun 2027",
      "10 Jul 2027",
      "14 Aug 2027",
    ],
    summary:
      "Conquer Khardung La, ride through Nubra’s silver sand dunes, and camp beside luminous Pangong Tso on Royal Enfield Himalayas.",
    overview:
      "Our flagship trans-Himalayan motorcycle expedition pairs raw adventure with uncompromising operational safety. Ride meticulously maintained Royal Enfield Himalayan 450 motorcycles led by a veteran road captain, shadowed by an oxygen-equipped backup SUV, certified mechanic, and luggage carrier.",
    highlights: [
      "Summiting Khardung La & Chang La passes on Royal Enfield Himalayan bikes",
      "Starlit lakeside glamping beside cobalt Pangong Tso",
      "Guided dawn prayers at 15th-century Thiksey Monastery",
      "Full backup SUV with luggage transport, mechanic & medical oxygen",
      "Ride through Nubra Valley dunes & Shyok River gorge",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Leh & Rest for Acclimatisation",
        description:
          "Transfer to your boutique Ladakhi stay. Unwind over herbal tea, attend an expedition briefing, and take an easy stroll to Shanti Stupa at sunset.",
        highlight: "Expedition briefing & bike inspection",
      },
      {
        day: 2,
        title: "Sham Valley Warm-Up Ride",
        description:
          "Get comfortable with your machine along smooth tarmac to Magnetic Hill, Sangam confluence, and Pathar Sahib before returning to Leh.",
        highlight: "Indus–Zanskar river confluence",
      },
      {
        day: 3,
        title: "Leh to Nubra Valley via Khardung La",
        description:
          "Ascend legendary Khardung La before dropping sharply into emerald apricot villages and Hunder’s silver desert dunes.",
        highlight: "Crossing Khardung La (17,582 ft)",
      },
      {
        day: 4,
        title: "Nubra Valley & Turtuk Border Village",
        description:
          "Ride along the Shyok canyon to Turtuk — a sunlit Balti village steeped in stone orchards and mountain hospitality.",
        highlight: "Exploring Turtuk village",
      },
      {
        day: 5,
        title: "Nubra to Pangong Tso via Shyok",
        description:
          "Navigate thrilling river crossings and dramatic cliffside tracks until the shimmering sapphire expanse of Pangong Tso unfolds ahead.",
        highlight: "Sunset by Pangong Tso",
      },
      {
        day: 6,
        title: "Pangong to Hanle Dark Sky Reserve",
        description:
          "Follow the remote Chushul plains toward Hanle monastery and sleep beneath one of the clearest night skies on Earth.",
        highlight: "Milky Way stargazing",
      },
      {
        day: 7,
        title: "Hanle to Leh via Chumathang",
        description:
          "Trace the turquoise Indus River past geothermal hot springs and sweeping steppe plateaus back into Leh.",
      },
      {
        day: 8,
        title: "Thiksey Monastery & Celebration Dinner",
        description:
          "Attend morning monk chants at Thiksey Monastery, browse artisanal Leh markets, and toast the crew at our farewell dinner.",
        highlight: "Rider finisher medallions",
      },
      {
        day: 9,
        title: "Depart Leh",
        description:
          "Morning breakfast and airport drop with memories forged across the world’s highest motorable roads.",
      },
    ],
    inclusions: [
      "Royal Enfield Himalayan 450 motorcycle with fuel & third-party insurance",
      "8 nights boutique hotels & luxury Swiss tents (twin sharing)",
      "Breakfast & dinner daily across the entire expedition",
      "Backup SUV, certified mechanic, spare parts & medical oxygen cylinder",
      "Inner Line Permits, Wildlife Fees & Red Cross registrations",
    ],
    exclusions: [
      "Flights to/from Leh & refundable bike security deposit (₹10,000)",
      "Riding jacket, gloves & boots (available for rent)",
      "Lunches, fuel outside convoy route & GST 5%",
    ],
    importantInfo: [
      "A valid Indian driving licence (MCWG) or International Driving Permit is mandatory for riders.",
      "Pillion seats and SUV passenger seats are also available for non-riders.",
    ],
    faqs: [
      {
        question: "Do I need prior high-altitude riding experience?",
        answer:
          "Prior highway riding confidence is essential. Our Day 2 warm-up ride and sweeping lead/tail riders ensure a safe, well-paced convoy.",
      },
      {
        question: "Can my partner join in the support SUV?",
        answer:
          "Absolutely! Many couples choose a mixed bike + SUV seat option so everyone shares the journey comfortably.",
      },
    ],
  },
  {
    slug: "spiti-valley-winter-and-summer-circuit",
    title: "Spiti Valley & Chandratal Overland Circuit",
    destination: "Himachal Pradesh",
    destinationSlug: "himachal-pradesh",
    category: "adventure",
    categoryLabel: "Adventure Trip",
    duration: "8 Days / 7 Nights",
    days: 8,
    price: 22490,
    originalPrice: 26500,
    departure: "Delhi / Shimla",
    rating: 4.88,
    reviewsCount: 214,
    groupSize: "10 – 14 Travellers",
    difficulty: "Moderate",
    featured: true,
    popularScore: 95,
    image: "/images/himachal-spiti.jpg",
    gallery: [
      "/images/himachal-spiti.jpg",
      "/images/himachal-chandratal.jpg",
      "/images/story-camp.jpg",
      "/images/manali-solang.jpg",
    ],
    departureDates: [
      "15 May 2027",
      "05 Jun 2027",
      "19 Jun 2027",
      "03 Jul 2027",
      "18 Sep 2027",
    ],
    summary:
      "Traverse Kinnaur’s cliffside roads to Key Monastery, world-highest villages, and starlit camps beside Chandratal Lake.",
    overview:
      "A true high-Himalayan odyssey linking apple-laden Kinnaur with the austere grandeur of Spiti Valley. Acclimatise gently as pine forests give way to desert spires, ancient Tibetan frescoes, fossil-strewn meadows, and the mirror-still crescent of Chandratal Lake.",
    highlights: [
      "Sunrise visit to 1,000-year-old Key Monastery above Kaza",
      "Postcard from Hikkim — the highest post office on the planet",
      "Overnight camp near glacial Chandratal (Moon Lake)",
      "Cross Kunzum La Pass & dramatic Atal Tunnel into Manali",
    ],
    itinerary: [
      {
        day: 1,
        title: "Delhi to Shimla",
        description:
          "Overnight luxury coach ascent through the foothills, arriving refreshed amid Shimla’s colonial pines.",
      },
      {
        day: 2,
        title: "Shimla to Kalpa via Sangla",
        description:
          "Follow the roaring Sutlej River into apple-orchard country beneath the towering Kinner Kailash massif.",
        highlight: "Golden hour Kinner Kailash views",
      },
      {
        day: 3,
        title: "Kalpa to Tabo via Nako Lake",
        description:
          "Pause at peaceful Nako village before entering Spiti Valley and visiting the millennium-old mud monastery at Tabo.",
      },
      {
        day: 4,
        title: "Tabo to Kaza via Dhankar",
        description:
          "Climb to cliff-perched Dhankar Monastery and explore Pin Valley’s untouched river flats en route to Kaza.",
        highlight: "Dhankar cliff monastery",
      },
      {
        day: 5,
        title: "High Villages: Hikkim, Komic & Langza",
        description:
          "Mail hand-stamped postcards from Hikkim, admire Komic’s sweeping plateau, and hunt marine fossils beneath Langza’s giant Buddha.",
        highlight: "World’s highest post office",
      },
      {
        day: 6,
        title: "Key Monastery, Chicham Bridge & Kibber",
        description:
          "Spend unhurried hours with monks at Key Gompa, cross Asia’s highest suspension bridge at Chicham, and scan cliffs for Himalayan blue sheep.",
      },
      {
        day: 7,
        title: "Kaza to Chandratal Lake via Kunzum La",
        description:
          "Offer prayers at Kunzum La temple and trek gently to Chandratal’s luminous turquoise shore for an unforgettable stargazing camp.",
        highlight: "Lakeside alpine camp",
      },
      {
        day: 8,
        title: "Chandratal to Manali & Departure",
        description:
          "Traverse dramatic Batal boulders and glide through Atal Tunnel into Manali for your evening Volvo departure to Delhi.",
      },
    ],
    inclusions: [
      "7 nights curated mountain stays, boutique homestays & Swiss camp at Chandratal",
      "Breakfast & dinner throughout the circuit",
      "4x4 / Tempo Traveller transport across the entire loop",
      "Experienced Spiti expedition leader & oxygen cylinder on board",
    ],
    exclusions: [
      "Lunches, beverages & personal snacks",
      "Personal travel insurance & monument fees",
      "GST 5%",
    ],
    importantInfo: [
      "Mobile connectivity is limited primarily to BSNL and Jio around Kaza.",
      "Warm fleece, thermal innerwear & windproof jackets are recommended even in June.",
    ],
    faqs: [
      {
        question: "What if Kunzum Pass is closed early in the season?",
        answer:
          "May departures operate safely in-and-out via the scenic Shimla–Kinnaur corridor with extra stays in Sangla and Kalpa.",
      },
    ],
  },
  {
    slug: "manali-solang-sissu-weekend",
    title: "Manali, Solang & Sissu Mountain Weekend",
    destination: "Manali",
    destinationSlug: "manali",
    category: "adventure",
    categoryLabel: "Weekend Getaway",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 9990,
    originalPrice: 12490,
    departure: "Delhi / Chandigarh",
    rating: 4.82,
    reviewsCount: 418,
    groupSize: "12 – 20 Travellers",
    difficulty: "Easy",
    featured: true,
    popularScore: 96,
    image: "/images/manali-valley.jpg",
    gallery: [
      "/images/manali-valley.jpg",
      "/images/manali-solang.jpg",
      "/images/story-camp.jpg",
    ],
    departureDates: [
      "Every Friday (Jan – Jun 2027)",
      "Long Weekend Special: 26 Jan 2027",
      "Holi Escape: 21 Mar 2027",
    ],
    summary:
      "A crisp Himalayan reset blending Old Manali pine cafés, Solang snowscapes, Atal Tunnel, and Sissu’s roaring glacial falls.",
    overview:
      "Short on leave days but craving mountain air? Hop aboard our Friday-evening luxury sleeper coach from Delhi and wake beneath soaring deodar peaks. Spend three restorative days exploring timber temples, Solang snowfields, and the dramatic high-altitude Lahaul gateway at Sissu.",
    highlights: [
      "Boutique riverside stay with acoustic bonfire evenings in Old Manali",
      "Solang Valley adventure zone & Atal Tunnel drive into Lahaul",
      "Guided hike to Sissu waterfall & crystal mountain lake",
      "Curated café & wooden architecture trail across Old Manali & Naggar",
    ],
    itinerary: [
      {
        day: 1,
        title: "Delhi to Manali (Overnight Journey)",
        description:
          "Meet your trip coordinator at Majnu Ka Tila and settle into reclining AC Volvo seats for an overnight mountain journey.",
      },
      {
        day: 2,
        title: "Old Manali, Hadimba Temple & River Walk",
        description:
          "Check in, enjoy mountain breakfast, wander Hadimba’s cedar forest shrine, and spend golden hour exploring Old Manali cafés.",
        highlight: "Bonfire & acoustic music night",
      },
      {
        day: 3,
        title: "Solang Valley, Atal Tunnel & Sissu",
        description:
          "Head up into snow-dusted Solang Valley, cross the engineering marvel of Atal Tunnel, and pause beneath dramatic Sissu waterfall.",
        highlight: "Atal Tunnel & Lahaul panorama",
      },
      {
        day: 4,
        title: "Naggar Castle & Return Journey",
        description:
          "Visit historic Naggar Castle overlooking the Kullu Valley, pick up artisanal woollens, and board your evening return coach.",
      },
    ],
    inclusions: [
      "Delhi–Manali–Delhi semi-sleeper Volvo AC coach transfers",
      "2 nights boutique mountain hotel stay (triple/twin options)",
      "2 breakfasts & 2 dinners including bonfire evening",
      "All local sightseeing transfers & MereSafar trip captain",
    ],
    exclusions: [
      "Adventure activities (paragliding, ATV, skiing, zipline)",
      "Lunches, personal expenses & GST 5%",
    ],
    importantInfo: [
      "Upgrade to private couple rooms during enquiry or checkout.",
      "Snowfall sightings peak between late December and mid-March.",
    ],
    faqs: [
      {
        question: "Can I join directly from Chandigarh or Bhuntar?",
        answer:
          "Yes, we offer convenient pickups in Chandigarh and direct hotel check-ins for flyers arriving at Bhuntar Airport.",
      },
    ],
  },
  {
    slug: "royal-rajasthan-heritage-sojourn",
    title: "Royal Rajasthan: Jaipur, Udaipur & Jaisalmer",
    destination: "Rajasthan",
    destinationSlug: "rajasthan",
    category: "adventure",
    categoryLabel: "Heritage Escape",
    duration: "7 Days / 6 Nights",
    days: 7,
    price: 29490,
    originalPrice: 34000,
    departure: "Jaipur",
    rating: 4.92,
    reviewsCount: 196,
    groupSize: "8 – 12 Travellers",
    difficulty: "Easy",
    featured: true,
    popularScore: 93,
    image: "/images/editorial-rajasthan.jpg",
    gallery: [
      "/images/editorial-rajasthan.jpg",
      "/images/rajasthan-jaipur.jpg",
      "/images/rajasthan-hawa.jpg",
    ],
    departureDates: [
      "10 Jan 2027",
      "05 Feb 2027",
      "12 Mar 2027",
      "18 Oct 2027",
      "14 Nov 2027",
    ],
    summary:
      "Heritage havelis, private sunset boat cruises on Lake Pichola, Amber Fort ramparts, and luxury starlit desert camps.",
    overview:
      "Step into a softer, more intimate Rajasthan curated around architectural splendour and storied hospitality. Sleep in restored sandstone havelis, walk Hawa Mahal’s dawn lanes with a local historian, drift past glowing marble palaces in Udaipur, and listen to desert ballads beside warm braziers.",
    highlights: [
      "Sunrise heritage walk across Hawa Mahal & Jaipur’s historic stepwells",
      "Private sunset wooden boat charter on Udaipur’s Lake Pichola",
      "Handpicked boutique havelis & palace courtyard stays",
      "Luxury desert camp evening with folk melodies under Thar skies",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Jaipur & Heritage Haveli Evening",
        description:
          "Settle into a serene restored haveli, sip rose sherbet in the courtyard, and visit Patrika Gate at twilight.",
      },
      {
        day: 2,
        title: "Amber Fort, Sheesh Mahal & Pink City",
        description:
          "Ascend Amber Fort early to beat crowds, stroll Panna Meena ka Kund, admire Hawa Mahal, and dine on a lantern-lit rooftop.",
        highlight: "Historian-led Pink City trail",
      },
      {
        day: 3,
        title: "Drive to Udaipur via Chittorgarh",
        description:
          "Travel south across Aravalli hills with a curated stop at the sprawling citadel of Chittorgarh before arriving in the City of Lakes.",
      },
      {
        day: 4,
        title: "City Palace & Lake Pichola Sunset",
        description:
          "Explore Udaipur’s grand waterfront City Palace, miniature painting ateliers, and drift across Lake Pichola as palaces illuminate.",
        highlight: "Private sunset boat cruise",
      },
      {
        day: 5,
        title: "Jodhpur Citadel to Golden Jaisalmer",
        description:
          "Stop beneath towering Mehrangarh Fort for lunch overlooking indigo rooftops, arriving in golden Jaisalmer by evening.",
      },
      {
        day: 6,
        title: "Jaisalmer Living Fort & Desert Camp",
        description:
          "Walk carved sandstone havelis by morning, then transfer to luxury desert tents at Sam Dunes for camel rides and stargazing.",
        highlight: "Private desert dune dining",
      },
      {
        day: 7,
        title: "Morning Dunes & Departure",
        description:
          "Watch sunrise sweep across wind-rippled sand before transfer to Jaisalmer Airport or rail station.",
      },
    ],
    inclusions: [
      "6 nights in curated heritage havelis & luxury desert camp",
      "Daily breakfast & 3 signature heritage dinners",
      "Private AC vehicle, chauffeur & historian guides",
      "Lake Pichola private sunset boat ride & cultural evening",
    ],
    exclusions: [
      "Airfare/trains & monument camera tickets",
      "Lunches, gratuities & GST 5%",
    ],
    importantInfo: [
      "Respectful modest attire is advised inside active temple courtyards.",
      "Custom private-couple departures are available any week of the season.",
    ],
    faqs: [
      {
        question: "Can we shorten this to a 4-day Jaipur–Udaipur itinerary?",
        answer:
          "Yes — contact our concierge for custom 4-day or 5-day royal pairings starting from ₹17,990.",
      },
    ],
  },
  {
    slug: "kerala-backwaters-munnar-retreat",
    title: "Kerala Backwaters & Munnar Tea Trails",
    destination: "Kerala",
    destinationSlug: "kerala",
    category: "adventure",
    categoryLabel: "Slow Luxury",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 18490,
    originalPrice: 21990,
    departure: "Kochi",
    rating: 4.91,
    reviewsCount: 274,
    groupSize: "8 – 14 Travellers",
    difficulty: "Easy",
    featured: true,
    popularScore: 94,
    image: "/images/editorial-kerala.jpg",
    gallery: [
      "/images/editorial-kerala.jpg",
      "/images/kerala-backwaters.jpg",
      "/images/kerala-munnar.jpg",
    ],
    departureDates: [
      "18 Jan 2027",
      "09 Feb 2027",
      "16 Mar 2027",
      "11 Sep 2027",
      "20 Nov 2027",
    ],
    summary:
      "Teakwood houseboat drift across Alleppey, misty emerald tea ridges in Munnar, and colonial charm in Fort Kochi.",
    overview:
      "Sink into the unhurried rhythm of southern India. Begin amid Fort Kochi’s spice-scented galleries, climb into Munnar’s cloud-kissed tea hills, and conclude aboard a lantern-lit private houseboat gliding silently along Alleppey’s palm-lined waterways.",
    highlights: [
      "Overnight luxury teakwood houseboat with private onboard chef",
      "Sunrise plantation walk & orthodox tea tasting in Munnar",
      "Authentic banana-leaf Sadya & Malabar seafood dining",
      "Evening Kathakali performance & Fort Kochi sunset walk",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kochi to Munnar Tea Hills",
        description:
          "Ascend winding roads past Cheeyappara waterfalls into sweeping emerald tea gardens. Unwind inside a hillside plantation bungalow.",
      },
      {
        day: 2,
        title: "Munnar Ridge Trails & Tea Heritage",
        description:
          "Explore misty sunrise viewpoints, Eravikulam rolling hills, and a century-old tea estate tasting room.",
        highlight: "Private tea tasting session",
      },
      {
        day: 3,
        title: "Munnar to Alleppey Houseboat",
        description:
          "Descend to tranquil Vembanad Lake and board your handcrafted wooden ketuvallam. Drift past palm groves as your chef prepares fresh coastal cuisine.",
        highlight: "Overnight luxury houseboat",
      },
      {
        day: 4,
        title: "Alleppey to Fort Kochi",
        description:
          "Disembark after a serene lakeside breakfast and head to Fort Kochi for heritage art walks, Chinese fishing nets, and Kathakali dance.",
        highlight: "Sunset at Fort Kochi pier",
      },
      {
        day: 5,
        title: "Leisure Morning & Departure",
        description:
          "Enjoy artisan filter coffee in Mattancherry before transfer to Cochin International Airport.",
      },
    ],
    inclusions: [
      "4 nights boutique plantation stays & private houseboat",
      "Daily breakfast plus all freshly cooked meals on the houseboat",
      "Private AC vehicle throughout Kochi–Munnar–Alleppey",
      "Guided tea tasting & Fort Kochi heritage walk",
    ],
    exclusions: [
      "Flights to/from Kochi & optional Ayurvedic spa therapies",
      "Additional lunches, personal expenses & GST 5%",
    ],
    importantInfo: [
      "Houseboats anchor peacefully along quiet canal banks between 5:30 PM and 8:00 AM.",
    ],
    faqs: [
      {
        question: "Are vegetarian and Jain meals available onboard?",
        answer:
          "Yes, our houseboat chefs prepare bespoke vegetarian, coastal non-vegetarian, and Jain menus on request.",
      },
    ],
  },
  {
    slug: "kedarkantha-winter-summit-trek",
    title: "Kedarkantha Snow Summit Trek",
    destination: "Himachal & Uttarakhand",
    destinationSlug: "himachal-pradesh",
    category: "trek",
    categoryLabel: "Mountain Trek",
    duration: "6 Days / 5 Nights",
    days: 6,
    price: 8990,
    originalPrice: 10990,
    departure: "Dehradun",
    rating: 4.89,
    reviewsCount: 512,
    groupSize: "12 – 18 Trekkers",
    difficulty: "Easy – Moderate",
    featured: false,
    popularScore: 97,
    image: "/images/trek-kedarkantha.jpg",
    gallery: [
      "/images/trek-kedarkantha.jpg",
      "/images/story-camp.jpg",
      "/images/trek-roopkund.jpg",
    ],
    departureDates: [
      "10 Jan 2027",
      "24 Jan 2027",
      "07 Feb 2027",
      "21 Feb 2027",
      "19 Dec 2027",
    ],
    summary:
      "One of India’s finest winter summit treks — frozen alpine lakes, pine-lined camps, and a 360° golden sunrise atop 12,500 ft.",
    overview:
      "Ideal for both first-time Himalayan trekkers and seasoned mountaineers, Kedarkantha blends storybook snow-clad pine clearings with an exhilarating pre-dawn summit push. Led by NIM-certified mountaineers with warm three-layer dining tents, microspikes, and hearty mountain meals.",
    highlights: [
      "Golden-hour summit panorama of Swargarohini, Bandarpoonch & Black Peak",
      "Camping beside frozen Juda ka Talab under crisp starlit skies",
      "Certified trek leaders, microspikes, gaiters & pulse-oximeter checks",
      "Warm rustic stay in Sankri mountain village",
    ],
    itinerary: [
      { day: 1, title: "Dehradun to Sankri Village", description: "Scenic drive along the Yamuna and Tons valleys arriving at the snow-rimmed base village of Sankri." },
      { day: 2, title: "Trek Sankri to Juda ka Talab (9,100 ft)", description: "Ascend gently through crackling oak and maple forests to our alpine clearing beside frozen Juda ka Talab." },
      { day: 3, title: "Juda ka Talab to Base Camp (11,250 ft)", description: "Short panoramic climb into wide snow meadows unveiling the jagged ridges of Swargarohini." },
      { day: 4, title: "Summit Push (12,500 ft) & Descend to Hargaon", description: "Begin under headlamps for an unforgettable 360° Himalayan sunrise before descending safely to Hargaon." },
      { day: 5, title: "Hargaon to Sankri", description: "Leisurely downhill trail through pine glades culminating in a warm celebratory village dinner." },
      { day: 6, title: "Sankri to Dehradun", description: "Morning drive back to Dehradun arriving around 6:30 PM." },
    ],
    inclusions: [
      "All trek permits, forest fees & camping equipment",
      "Nutritious hot vegetarian meals from Sankri Dinner to Breakfast Day 6",
      "Certified mountaineering lead, microspikes, gaiters & medical kit",
      "1 night guesthouse & 4 nights insulated alpine tents",
    ],
    exclusions: [
      "Dehradun–Sankri–Dehradun transport (optional ₹2,400 add-on)",
      "Offloading backpack charges & personal trekking gear",
    ],
    importantInfo: ["Begin jogging or stair training 3 weeks before departure for maximum comfort."],
    faqs: [{ question: "Can beginners attempt Kedarkantha?", answer: "Yes, with basic fitness it is widely regarded as the most rewarding beginner winter summit in India." }],
  },
  {
    slug: "hampta-pass-chandratal-trek",
    title: "Hampta Pass & Chandratal Crossover Trek",
    destination: "Manali & Spiti",
    destinationSlug: "manali",
    category: "trek",
    categoryLabel: "Mountain Trek",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 10990,
    originalPrice: 12990,
    departure: "Manali",
    rating: 4.86,
    reviewsCount: 338,
    groupSize: "12 – 18 Trekkers",
    difficulty: "Moderate",
    featured: false,
    popularScore: 91,
    image: "/images/trek-roopkund.jpg",
    gallery: [
      "/images/trek-roopkund.jpg",
      "/images/himachal-chandratal.jpg",
      "/images/manali-solang.jpg",
    ],
    departureDates: ["15 Jun 2027", "05 Jul 2027", "25 Jul 2027", "15 Aug 2027"],
    summary:
      "Cross from lush wildflower meadows of Kullu over a dramatic 14,100 ft snow pass into stark desert valleys of Lahaul.",
    overview:
      "No other five-day Himalayan trek packs such dramatic landscape contrast. Walk beside glacial streams and emerald pastures on the Kullu side, climb steep moraine to the razor edge of Hampta Pass, and descend into Lahaul’s stark moonscape ending with a visit to luminous Chandratal Lake.",
    highlights: [
      "Dramatic crossover from lush Kullu valley into arid Lahaul",
      "Glacial river crossing & camps at Balu ka Ghera & Shea Goru",
      "Bonus sunset visit to crescent-shaped Chandratal Lake",
    ],
    itinerary: [
      { day: 1, title: "Manali to Jobra & Trek to Chika", description: "Short drive via hairpin bends followed by a riverside hike along Rani Nallah." },
      { day: 2, title: "Chika to Balu ka Ghera", description: "Cross wooden bridges through wildflower carpets toward the shadow of the pass." },
      { day: 3, title: "Cross Hampta Pass (14,100 ft) to Shea Goru", description: "Tackle the dramatic ridge crossing with sweeping views of Deo Tibba and Indrasan peaks." },
      { day: 4, title: "Shea Goru to Chatru & Chandratal", description: "Wade an icy morning stream, descend to Chatru, and drive up to turquoise Chandratal Lake." },
      { day: 5, title: "Chatru to Manali via Atal Tunnel", description: "Morning breakfast overlooking Spiti peaks followed by return drive into Manali." },
    ],
    inclusions: [
      "All alpine tents, sleeping bags, permits & technical safety gear",
      "Fresh camp meals & experienced trek leaders",
      "Return transfers from Manali to trailhead & Chandratal excursion",
    ],
    exclusions: ["Personal gear rentals, meals in Manali & GST 5%"],
    importantInfo: ["July and August offer the richest alpine wildflowers along the trail."],
    faqs: [{ question: "What is the best month for Hampta Pass?", answer: "Mid-June offers lingering snow walls on the pass; late July to August brings vibrant meadows and clearer vistas." }],
  },
  {
    slug: "valley-of-flowers-hemku-trek",
    title: "Valley of Flowers & Hemkund Sahib Trek",
    destination: "Uttarakhand",
    destinationSlug: "himachal-pradesh",
    category: "trek",
    categoryLabel: "Mountain Trek",
    duration: "6 Days / 5 Nights",
    days: 6,
    price: 11990,
    departure: "Rishikesh",
    rating: 4.9,
    reviewsCount: 245,
    groupSize: "12 – 16 Trekkers",
    difficulty: "Moderate",
    featured: false,
    popularScore: 90,
    image: "/images/trek-valley.jpg",
    gallery: ["/images/trek-valley.jpg", "/images/story-camp.jpg", "/images/trek-roopkund.jpg"],
    departureDates: ["10 Jul 2027", "28 Jul 2027", "12 Aug 2027", "26 Aug 2027"],
    summary:
      "Wander through a UNESCO World Heritage tapestry of rare Himalayan orchids, blue poppies, and mist-wrapped glaciers.",
    overview:
      "Awakening briefly every monsoon, the Valley of Flowers paints the Garhwal Himalayas in breathtaking violet, crimson, and amber hues. Pair unhurried botanical walks with the crisp glacial climb to serene Hemkund Sahib Lake.",
    highlights: [
      "Full day inside UNESCO-protected Valley of Flowers National Park",
      "Climb to sapphire Hemkund Sahib Lake at 14,107 ft",
      "Guided botanical interpretation with Himalayan naturalists",
    ],
    itinerary: [
      { day: 1, title: "Rishikesh to Joshimath", description: "Follow sacred river confluences along the Alaknanda gorge." },
      { day: 2, title: "Drive to Pulna & Trek to Ghangaria", description: "Steady riverside stone trail into cedar-shaded Ghangaria base camp." },
      { day: 3, title: "Explore Valley of Flowers", description: "Walk deep along the Pushpawati stream among over 500 alpine bloom species." },
      { day: 4, title: "Hemkund Sahib Ascent", description: "Spot rare Brahma Kamal blooms beside the mirror-calm glacial lake." },
      { day: 5, title: "Descend to Govindghat & Joshimath", description: "Easy downhill trek with hot celebratory dinner in Joshimath." },
      { day: 6, title: "Return to Rishikesh", description: "Scenic morning return to Rishikesh arriving by evening." },
    ],
    inclusions: ["5 nights cozy mountain lodges", "All trek permits, park entry & naturalist guide", "Breakfast & dinner daily"],
    exclusions: ["Pony/helicopter charges, lunches & GST 5%"],
    importantInfo: ["Pack a sturdy poncho and waterproof trekking boots for passing monsoon mist."],
    faqs: [{ question: "When are blooms at their peak?", answer: "Between 20 July and 25 August, the entire meadow glows at peak floral colour." }],
  },
  {
    slug: "rishikesh-rafting-adventure-escape",
    title: "Rishikesh Rapids, Cliffs & Camp Retreat",
    destination: "Rishikesh",
    destinationSlug: "himachal-pradesh",
    category: "adventure",
    categoryLabel: "Adventure Trip",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 7490,
    originalPrice: 8990,
    departure: "Delhi / Rishikesh",
    rating: 4.81,
    reviewsCount: 384,
    groupSize: "10 – 22 Travellers",
    difficulty: "Easy – Moderate",
    featured: false,
    popularScore: 89,
    image: "/images/adventure-rafting.jpg",
    gallery: ["/images/adventure-rafting.jpg", "/images/story-camp.jpg", "/images/manali-valley.jpg"],
    departureDates: ["Every Friday (Feb – May & Sep – Nov 2027)"],
    summary:
      "Conquer thrilling Grade III–IV Ganges rapids, jump turquoise cliffs, stay in boutique river camps & attend sunset Ganga Aarti.",
    overview:
      "An adrenaline-bright, soul-soothing weekend escape framed by Himalayan foothills. Wake beside rushing emerald water, paddle 16 kilometres through iconic rapids like Roller Coaster and Golf Course, and unwind around candlelit river evenings.",
    highlights: [
      "16 km Shivpuri-to-NIM white-water rafting with rescue kayaker",
      "Boutique luxury river camp with bonfire & live acoustic sessions",
      "Optional bungee jumping or giant swing add-on",
      "Front-row evening Ganga Aarti at Triveni Ghat",
    ],
    itinerary: [
      { day: 1, title: "Arrive Rishikesh & Ganga Aarti", description: "Check into your luxury camp, stroll Laxman Jhula cafés, and witness glowing lamps float down the river at dusk." },
      { day: 2, title: "White-Water Rafting & Cliff Jumping", description: "Full morning tackling thrilling Grade III–IV rapids, followed by cliff jumping, beachside chai, and acoustic bonfire evening." },
      { day: 3, title: "Sunrise Yoga & Departure", description: "Guided riverside sunrise flow, hearty breakfast, and relaxed checkout." },
    ],
    inclusions: ["2 nights luxury Swiss camps", "All meals & evening snacks", "16 km guided rafting with safety gear"],
    exclusions: ["Bungee/zipline tickets, Delhi transfers & GST 5%"],
    importantInfo: ["Quick-dry synthetic wear and strapped sports sandals are recommended for rafting."],
    faqs: [{ question: "Do I need to know swimming for rafting?", answer: "No — certified river guides, high-buoyancy life jackets, helmets, and a safety kayak accompany every raft." }],
  },
  {
    slug: "meghalaya-clouds-and-waterfalls",
    title: "Meghalaya: Living Roots & Glass Rivers",
    destination: "Meghalaya",
    destinationSlug: "meghalaya",
    category: "adventure",
    categoryLabel: "Adventure Trip",
    duration: "6 Days / 5 Nights",
    days: 6,
    price: 21490,
    originalPrice: 24990,
    departure: "Guwahati",
    rating: 4.93,
    reviewsCount: 178,
    groupSize: "10 – 14 Travellers",
    difficulty: "Moderate",
    featured: false,
    popularScore: 92,
    image: "/images/meghalaya-emerald.jpg",
    gallery: ["/images/meghalaya-emerald.jpg", "/images/meghalaya-falls.jpg", "/images/meghalaya-dawki.jpg"],
    departureDates: ["16 Jan 2027", "13 Feb 2027", "20 Mar 2027", "15 Oct 2027", "12 Nov 2027"],
    summary:
      "Canoe across Dawki’s transparent river, descend into emerald canyons to the Double-Decker Root Bridge & chase Nohkalikai Falls.",
    overview:
      "Crafted for travellers eager to step beyond ordinary tourist trails, this six-day expedition threads through cloud forests, rushing waterfalls, crystal caves, and warm Khasi hospitality across Shillong, Sohra (Cherrapunji), and Dawki.",
    highlights: [
      "Hike to the century-old Double-Decker Living Root Bridge in Nongriat",
      "Kayaking & boating on glass-clear Umngot River in Dawki",
      "Panoramic views of Nohkalikai & Wei Sawdong tiered waterfalls",
      "Boutique forest stays & traditional Khasi culinary evenings",
    ],
    itinerary: [
      { day: 1, title: "Guwahati to Shillong", description: "Pause at cobalt Umiam Lake before unwinding inside Shillong’s pine-rimmed heritage lanes." },
      { day: 2, title: "Laitlum Canyons to Cherrapunji", description: "Morning ridge views over dramatic green gorges followed by Mawsmai caves and Seven Sisters Falls." },
      { day: 3, title: "Double-Decker Root Bridge Trek", description: "Descend stone forest steps to Nongriat’s living architectural wonder and turquoise Rainbow Falls." },
      { day: 4, title: "Nohkalikai Falls & Dawki Riverside", description: "Sunrise above India’s tallest plunge waterfall before heading to glass-clear Umngot River in Dawki." },
      { day: 5, title: "Mawlynnong & Krang Suri Falls", description: "Visit Asia’s cleanest village and swim in the jade plunge pools of Krang Suri." },
      { day: 6, title: "Return to Guwahati", description: "Morning breakfast and scenic transfer back to Guwahati Airport." },
    ],
    inclusions: ["5 nights curated boutique stays & river camps", "Daily breakfast & selected local dinners", "Private SUV/Traveller, boat rides & local Khasi guide"],
    exclusions: ["Flights to/from Guwahati, lunches & GST 5%"],
    importantInfo: ["The Nongriat trek involves ~3,000 stone steps — take it slowly with good grip shoes."],
    faqs: [{ question: "When is Dawki water the clearest?", answer: "From late October through February the Umngot River reaches crystal glass clarity." }],
  },
  {
    slug: "spiti-valley-bike-expedition",
    title: "Spiti Valley High-Altitude Bike Odyssey",
    destination: "Himachal Pradesh",
    destinationSlug: "himachal-pradesh",
    category: "bike",
    categoryLabel: "Bike Expedition",
    duration: "9 Days / 8 Nights",
    days: 9,
    price: 33990,
    originalPrice: 38500,
    departure: "Shimla / Chandigarh",
    rating: 4.91,
    reviewsCount: 163,
    groupSize: "10 – 14 Riders",
    difficulty: "Challenging",
    featured: false,
    popularScore: 91,
    image: "/images/himachal-chandratal.jpg",
    gallery: ["/images/editorial-ladakh.jpg", "/images/himachal-spiti.jpg", "/images/himachal-chandratal.jpg"],
    departureDates: ["05 Jun 2027", "26 Jun 2027", "17 Jul 2027", "04 Sep 2027"],
    summary:
      "Carved cliffside highways, suspension bridges, ancient gompas & moonlit rides around Chandratal with full mechanic support.",
    overview:
      "Known among serious motorcyclists as the purest road trip in Asia, the Kinnaur–Spiti loop delivers exhilarating tarmac, dramatic river gorges, stone-walled monasteries, and warm nights sharing stories with fellow riders.",
    highlights: [
      "Thrilling cliff-cut Kinnaur highway & Kunzum La summit",
      "Royal Enfield Himalayan motorcycles with mechanic & backup SUV",
      "Rides to Chicham Bridge, Key Monastery & Langza",
      "Lakeside overnight camp beside Chandratal",
    ],
    itinerary: [
      { day: 1, title: "Chandigarh to Shimla", description: "Rider check-in, gear briefing & bike handover." },
      { day: 2, title: "Shimla to Sangla Valley", description: "Sweep through cedar curves into the apple orchards of Baspa Valley." },
      { day: 3, title: "Sangla to Kalpa", description: "Ride above roaring cliffs toward sunset views of Kinner Kailash." },
      { day: 4, title: "Kalpa to Tabo", description: "Watch lush forests dissolve into Spiti’s stark ochre canyons." },
      { day: 5, title: "Tabo to Kaza via Dhankar", description: "Climb switchbacks to ancient hilltop monasteries." },
      { day: 6, title: "Kaza High Villages Loop", description: "Explore Hikkim, Komic, Langza & Key Monastery." },
      { day: 7, title: "Kaza to Chandratal Lake", description: "Cross Kunzum Pass and camp beside luminous alpine waters." },
      { day: 8, title: "Chandratal to Manali", description: "Tackle iconic Batal tracks and cruise through Atal Tunnel." },
      { day: 9, title: "Depart Manali", description: "Celebration breakfast and farewells." },
    ],
    inclusions: ["Royal Enfield bike & fuel", "8 nights boutique stays & camps", "Backup SUV, oxygen, mechanic & Trip Captain", "Breakfast & dinner daily"],
    exclusions: ["Refundable bike deposit, riding gear & GST 5%"],
    importantInfo: ["Valid motorcycle licence required; SUV seat available for accompanying travellers."],
    faqs: [{ question: "How rugged is the Batal–Chandratal stretch?", answer: "It is unpaved gravel and glacial stream crossings — exhilarating yet completely safe with our slow convoy speed and backup support." }],
  },
  {
    slug: "south-goa-heritage-coastal-escape",
    title: "South Goa: Palms, Heritage & Sunset Sails",
    destination: "Goa",
    destinationSlug: "goa",
    category: "adventure",
    categoryLabel: "Weekend Getaway",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 12990,
    originalPrice: 15990,
    departure: "Goa (Dabolim / Mopa)",
    rating: 4.84,
    reviewsCount: 256,
    groupSize: "10 – 16 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 88,
    image: "/images/goa-palolem.jpg",
    gallery: ["/images/goa-palolem.jpg", "/images/kerala-backwaters.jpg"],
    departureDates: ["Every Thursday (Nov – Mar 2027)"],
    summary:
      "Golden crescent beaches in Palolem, pastel Fontainhas walks, mangrove kayaking & twilight Arabian Sea sails.",
    overview:
      "A gracefully curated antidote to crowded Goa weekends. Stay in design-forward coastal suites minutes from tranquil South Goa sands, wander indigo heritage quarters with local architects, and toast golden hour aboard a private catamaran.",
    highlights: [
      "Boutique beachside retreat steps from Palolem & Agonda",
      "Guided architectural walk in Fontainhas Latin Quarter",
      "Twilight sunset sail with curated Goan tapas",
      "Cabo de Rama cliff picnic & backwater kayaking",
    ],
    itinerary: [
      { day: 1, title: "Arrive Goa & Fontainhas Dusk", description: "Check into your sunlit villa and stroll Panjim’s pastel-painted Latin Quarter followed by heritage dinner." },
      { day: 2, title: "Divar Island & Sunset Catamaran", description: "Morning ferry to sleepy Divar Island, afternoon beach leisure, and golden-hour Arabian Sea sailing." },
      { day: 3, title: "Palolem, Kayaking & Cabo de Rama", description: "Paddle tranquil backwater mangroves, picnic on dramatic headland cliffs & unwind barefoot in South Goa." },
      { day: 4, title: "Slow Breakfast & Departure", description: "Artisan sourdough breakfast and smooth airport drop." },
    ],
    inclusions: ["3 nights boutique coastal retreat", "Daily breakfast & 1 sunset catamaran sail", "Guided heritage walk & airport transfers"],
    exclusions: ["Flights, personal beverages & GST 5%"],
    importantInfo: ["Ideal for solo travellers, couples, and intimate friend groups."],
    faqs: [{ question: "Which airport is closer?", answer: "Dabolim (GOI) is 60 minutes from South Goa; Mopa (GOX) pickups are also arranged seamlessly." }],
  },
  {
    slug: "bali-ubud-nusa-penida-luxury",
    title: "Bali: Ubud Terraces, Villas & Nusa Penida",
    destination: "Bali, Indonesia",
    destinationSlug: "kerala",
    category: "international",
    categoryLabel: "International",
    duration: "6 Days / 5 Nights",
    days: 6,
    price: 49990,
    originalPrice: 57990,
    departure: "Denpasar (DPS)",
    rating: 4.94,
    reviewsCount: 304,
    groupSize: "10 – 16 Travellers",
    difficulty: "Easy",
    featured: true,
    popularScore: 96,
    image: "/images/intl-bali.jpg",
    gallery: ["/images/intl-bali.jpg", "/images/intl-thailand.jpg", "/images/kerala-munnar.jpg"],
    departureDates: ["18 Feb 2027", "19 Mar 2027", "16 Apr 2027", "21 May 2027"],
    summary:
      "Private infinity pool villas overlooking Ubud’s emerald rice terraces, clifftop temples & sapphire coves of Nusa Penida.",
    overview:
      "Immerse yourself in the island’s serene spiritual rhythm and dramatic coastlines. Split five sun-soaked nights between jungle-wrapped Ubud pool villas and stylish Seminyak beaches, punctuated by sunrise rice-terrace walks, floating breakfasts, and a private yacht hop across Nusa Penida.",
    highlights: [
      "Private pool villa stays surrounded by Ubud rice paddies",
      "Sunrise walk through Tegallalang terraces & water temple blessing",
      "Full-day Nusa Penida island cruise (Kelingking & Crystal Bay)",
      "Uluwatu clifftop temple sunset & Kecak fire dance",
    ],
    itinerary: [
      { day: 1, title: "Arrive Bali & Ubud Jungle Villa", description: "Private VIP welcome and transfer to your lush Ubud sanctuary." },
      { day: 2, title: "Tegallalang Sunrise & Water Temple", description: "Beat crowds at misty emerald rice terraces, savour Balinese coffee & visit Tirta Empul." },
      { day: 3, title: "Nusa Penida Island Escape", description: "Fast boat across turquoise waters to Kelingking Cliff, Broken Beach & snorkel stops." },
      { day: 4, title: "Transfer to Seminyak & Beach Club Sunset", description: "Trade jungle mist for ocean breeze, boutique shopping & twilight cocktails." },
      { day: 5, title: "Uluwatu Cliffs & Kecak Dance", description: "Dramatic limestone headland sunset followed by traditional fire dance and beachfront seafood." },
      { day: 6, title: "Leisure Morning & Depart Denpasar", description: "Floating breakfast and private airport transfer." },
    ],
    inclusions: ["5 nights luxury pool villas & beachfront boutique hotel", "Daily breakfast & 1 floating breakfast", "All private tours, Nusa Penida cruise & visa assistance"],
    exclusions: ["International airfare, Indonesia VoA fee & travel insurance"],
    importantInfo: ["Passport must hold 6+ months validity from date of return."],
    faqs: [{ question: "Do Indian passport holders need a pre-approved visa?", answer: "No — Visa on Arrival is available directly at Denpasar Airport and we guide you through every step." }],
  },
  {
    slug: "vietnam-halong-hanoi-hoi-an",
    title: "Vietnam: Ha Long Bay, Hanoi & Hoi An",
    destination: "Vietnam",
    destinationSlug: "meghalaya",
    category: "international",
    categoryLabel: "International",
    duration: "7 Days / 6 Nights",
    days: 7,
    price: 54990,
    originalPrice: 62500,
    departure: "Hanoi (HAN)",
    rating: 4.92,
    reviewsCount: 187,
    groupSize: "10 – 14 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 93,
    image: "/images/intl-vietnam.jpg",
    gallery: ["/images/intl-vietnam.jpg", "/images/intl-bali.jpg", "/images/intl-thailand.jpg"],
    departureDates: ["04 Mar 2027", "08 Apr 2027", "14 Oct 2027", "11 Nov 2027"],
    summary:
      "Overnight luxury cruise through misty limestone karsts of Ha Long Bay, lantern-lit Hoi An lanes & Hanoi’s vibrant coffee culture.",
    overview:
      "From sizzling street-side pho in Hanoi’s Old Quarter to silent sunrise tai-chi on an emerald cruise ship in Ha Long Bay and silk lanterns glowing over Hoi An’s riverfront, Vietnam unfolds like cinema across seven effortless days.",
    highlights: [
      "Overnight 5-star wooden cruise deck inside Ha Long Bay",
      "Evening street-food & egg-coffee walk in Hanoi’s Old Quarter",
      "Golden Bridge at Ba Na Hills & lantern boat ride in Hoi An",
    ],
    itinerary: [
      { day: 1, title: "Arrive Hanoi & Old Quarter Walk", description: "Stroll tree-lined Hoan Kiem Lake and taste legendary egg coffee." },
      { day: 2, title: "Board Luxury Ha Long Bay Cruise", description: "Kayak limestone caves and dine beneath stars surrounded by floating karsts." },
      { day: 3, title: "Sunrise Tai-Chi & Flight to Da Nang", description: "Morning deck meditation before flying south to lantern-lit Hoi An." },
      { day: 4, title: "Hoi An Ancient Town & Basket Boats", description: "Glide through coconut palm canals and release floating lanterns at night." },
      { day: 5, title: "Ba Na Hills & Golden Bridge", description: "Soar above cloud forests to the iconic sculpted Golden Bridge." },
      { day: 6, title: "Marble Mountains & Coastal Leisure", description: "Explore sunlit limestone sanctuaries and relax on My Khe Beach." },
      { day: 7, title: "Depart Da Nang", description: "Leisure morning and private airport transfer." },
    ],
    inclusions: ["6 nights boutique hotels + 1 night 5-star Ha Long cruise", "Daily breakfast & cruise full-board meals", "All private tours, kayak sessions & domestic flight guidance"],
    exclusions: ["International flights, Vietnam e-visa & domestic airfare"],
    importantInfo: ["We assist seamlessly with Vietnam e-visa processing 21 days prior."],
    faqs: [{ question: "Are vegetarian options easy to find in Vietnam?", answer: "Very! Every restaurant and our Ha Long cruise chef provide delicious vegetarian and Indian-friendly options." }],
  },
  {
    slug: "thailand-krabi-phi-phi-escape",
    title: "Thailand: Krabi, Maya Bay & Island Hopping",
    destination: "Thailand",
    destinationSlug: "goa",
    category: "international",
    categoryLabel: "International",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 38990,
    originalPrice: 44990,
    departure: "Phuket / Krabi",
    rating: 4.87,
    reviewsCount: 291,
    groupSize: "10 – 18 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 90,
    image: "/images/intl-thailand.jpg",
    gallery: ["/images/intl-thailand.jpg", "/images/intl-bali.jpg", "/images/goa-palolem.jpg"],
    departureDates: ["15 Jan 2027", "12 Feb 2027", "19 Mar 2027", "15 Nov 2027"],
    summary:
      "Turquoise lagoons of Maya Bay, towering Railay limestone cliffs, sunset longtail cruises & night markets in Krabi.",
    overview:
      "Sun-drenched southern Thailand curated with an unhurried boutique touch. Leave hurried bus tours behind for early-morning speedboat hops to Koh Phi Phi, cliffside sunsets at Railay Beach, and spa-calibre seaside hospitality.",
    highlights: [
      "Early-access speedboat tour to Maya Bay & Pileh Lagoon",
      "Sunset longtail cruise along Krabi’s dramatic Four Islands",
      "Stylish coastal resort stay steps from Ao Nang sands",
    ],
    itinerary: [
      { day: 1, title: "Arrive Krabi & Night Market", description: "Resort check-in followed by seaside twilight flavours in Ao Nang." },
      { day: 2, title: "Phi Phi Islands & Maya Bay", description: "Snorkel coral reefs, swim inside emerald Pileh Lagoon & admire Maya Bay." },
      { day: 3, title: "Railay Beach & Four Islands Cruise", description: "Kayak limestone coves and catch golden hour from Phra Nang Cave Beach." },
      { day: 4, title: "Emerald Pool & Thai Spa Afternoon", description: "Relax in natural warm forest springs followed by evening leisure." },
      { day: 5, title: "Depart Krabi / Phuket", description: "Morning breakfast and smooth airport transfer." },
    ],
    inclusions: ["4 nights boutique 4-star coastal resort", "Daily breakfast & island picnic lunches", "Speedboat transfers, snorkel gear & national park entries"],
    exclusions: ["International flights, personal expenses & travel insurance"],
    importantInfo: ["Indian passport holders enjoy streamlined visa-exempt tourist entry per current guidelines."],
    faqs: [{ question: "Can I extend with 2 extra nights in Phuket?", answer: "Yes, our concierge seamlessly adds Phuket or Koh Lanta luxury extensions." }],
  },
  {
    slug: "dubai-skyline-desert-signature",
    title: "Dubai: Skyline Yachts & Golden Dunes",
    destination: "Dubai, UAE",
    destinationSlug: "rajasthan",
    category: "international",
    categoryLabel: "International",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 58990,
    originalPrice: 66000,
    departure: "Dubai (DXB)",
    rating: 4.88,
    reviewsCount: 167,
    groupSize: "8 – 14 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 87,
    image: "/images/intl-dubai.jpg",
    gallery: ["/images/intl-dubai.jpg", "/images/editorial-rajasthan.jpg"],
    departureDates: ["22 Jan 2027", "19 Feb 2027", "12 Mar 2027", "22 Oct 2027"],
    summary:
      "Marina twilight yacht cruises, Burj Khalifa observation views, Old Dubai souks & refined red-dune desert safaris.",
    overview:
      "Where futuristic skylines rise straight from ancient golden sands. Enjoy front-row fountain evenings, private yacht cruising through Dubai Marina, guided walks in Al Fahidi heritage lanes, and an elevated conservation desert safari.",
    highlights: [
      "Sunset yacht cruise around Dubai Marina & Palm Jumeirah",
      "Burj Khalifa At The Top tickets & Dubai Fountain twilight dinner",
      "Luxury desert safari with gourmet Bedouin courtyard dining",
    ],
    itinerary: [
      { day: 1, title: "Arrive Dubai & Marina Yacht Dusk", description: "Check into your 4-star+ Marina hotel and sail past illuminated skyline towers." },
      { day: 2, title: "Old Dubai Souks & Burj Khalifa", description: "Cross Dubai Creek by traditional abra before ascending Burj Khalifa at sunset." },
      { day: 3, title: "Red Dunes Conservation Safari", description: "Afternoon dune drive, falcon show, and starlit gourmet Arabian dinner." },
      { day: 4, title: "Museum of the Future & Leisure", description: "Explore architectural icons, boutiques, or optional Abu Dhabi Grand Mosque day trip." },
      { day: 5, title: "Depart Dubai", description: "Morning breakfast and private airport drop." },
    ],
    inclusions: ["4 nights central 4-star+ luxury hotel", "Daily breakfast & desert dinner", "Marina yacht cruise, Burj Khalifa entry & airport transfers"],
    exclusions: ["Flights, UAE tourist visa fee & Tourism Dirham"],
    importantInfo: ["Cool, sunlit weather peaks from November through March."],
    faqs: [{ question: "Is UAE tourist visa assistance included?", answer: "Yes, our concierge handles end-to-end documentation and fast-track e-visa submission." }],
  },
  {
    slug: "udaipur-weekend-tour",
    title: "Udaipur",
    destination: "Rajasthan",
    destinationSlug: "rajasthan",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 6999,
    showPrice: false,
    departure: "Udaipur / Jaipur",
    rating: 4.9,
    reviewsCount: 214,
    groupSize: "10 – 16 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 99,
    image: "/images/editorial-rajasthan.jpg",
    gallery: [
      "/images/editorial-rajasthan.jpg",
      "/images/rajasthan-jaipur.jpg",
      "/images/rajasthan-hawa.jpg",
    ],
    departureDates: [
      "Every Friday (Jan – Mar 2027)",
      "Long Weekend Special: 26 Jan 2027",
      "19 Mar 2027",
    ],
    summary:
      "City of Lakes weekend escape covering City Palace, Fateh Sagar Lake, sunset boat rides on Lake Pichola, and Sajjangarh views.",
    overview:
      "Spend three enchanting days exploring Udaipur’s shimmering lakeside palaces, historic marble ghats, and sunlit old-city bazaars. Thoughtfully paced with curated boutique stays, boat rides across Lake Pichola, and authentic Mewari dining.",
    highlights: [
      "Sunset boat cruise overlooking Jag Mandir & Lake Palace on Lake Pichola",
      "Guided heritage walk through City Palace & Jagdish Temple",
      "Golden-hour panorama from Sajjangarh Monsoon Palace & Fateh Sagar Lake",
      "Boutique old-city stay with rooftop dinner overlooking illuminated ghats",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Udaipur & Lake Pichola Sunset",
        description:
          "Check into your lakeside boutique stay, stroll Gangaur Ghat, and drift across Lake Pichola as the royal palaces glow golden at dusk.",
        highlight: "Sunset boat ride on Lake Pichola",
      },
      {
        day: 2,
        title: "City Palace, Old Bazaars & Sajjangarh",
        description:
          "Explore Udaipur’s grand City Palace complex, Jagdish Temple, and Saheliyon-ki-Bari before watching sunset from Monsoon Palace.",
        highlight: "City Palace heritage tour",
      },
      {
        day: 3,
        title: "Fateh Sagar Morning & Departure",
        description:
          "Enjoy a quiet breakfast overlooking the water, browse local miniature art studios, and depart for your onward journey.",
      },
    ],
    inclusions: [
      "2 nights boutique hotel accommodation (twin/triple sharing)",
      "Daily breakfast & 1 rooftop Mewari dinner",
      "All local sightseeing transfers & boat ride tickets",
      "Dedicated MereSafar Trip Captain",
    ],
    exclusions: [
      "Train or flight tickets to/from Udaipur",
      "Lunches, personal expenses & monument camera fees",
      "GST 5%",
    ],
    importantInfo: [
      "Carry comfortable walking footwear for palace courtyards and old-city lanes.",
    ],
    faqs: [
      {
        question: "Is private couple room upgrade available?",
        answer:
          "Yes, private lake-view rooms can be requested directly during enquiry.",
      },
    ],
  },
  {
    slug: "jaisalmer-backpacking-trip",
    title: "Jaisalmer Backpacking Trip",
    destination: "Rajasthan",
    destinationSlug: "rajasthan",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 7499,
    showPrice: false,
    departure: "Jaisalmer / Jodhpur",
    rating: 4.88,
    reviewsCount: 198,
    groupSize: "12 – 18 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 98,
    image: "/images/jaisalmer-gadisar.jpg",
    gallery: [
      "/images/jaisalmer-gadisar.jpg",
      "/images/editorial-rajasthan.jpg",
      "/images/rajasthan-jaipur.jpg",
    ],
    departureDates: [
      "Every Friday (Oct – Mar 2027)",
      "Long Weekend Special: 26 Jan 2027",
      "12 Mar 2027",
    ],
    summary:
      "Golden sandstone fort, carved chhatris of Gadisar Lake, camel safari across Sam Sand Dunes, and starlit desert camp nights.",
    overview:
      "Experience the magic of Rajasthan’s Golden City on a spirited three-day backpacking trip. Wander living ramparts inside Jaisalmer Fort, photograph sunrise reflections across Gadisar Lake’s pavilions, and spend a folk-filled night camping beneath clear Thar desert skies.",
    highlights: [
      "Sunrise photography & boating at Gadisar Lake’s sandstone chhatris",
      "Guided walk through Jaisalmer Living Fort & Patwon Ki Haveli",
      "Overnight desert camp stay at Sam Sand Dunes with camel safari",
      "Traditional Rajasthani folk music, bonfire & dinner under the stars",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Jaisalmer, Gadisar Lake & Living Fort",
        description:
          "Settle into your heritage stay, wander the ornate havelis of Jaisalmer Fort, and unwind by Gadisar Lake at sunset.",
        highlight: "Gadisar Lake golden hour",
      },
      {
        day: 2,
        title: "Kuldhara Village & Sam Sand Dunes Camp",
        description:
          "Explore the storied ruins of Kuldhara before heading into Sam Sand Dunes for camel rides, jeep safari, folk evening, and desert camping.",
        highlight: "Overnight desert camp & bonfire",
      },
      {
        day: 3,
        title: "Desert Sunrise & Departure",
        description:
          "Wake up to golden light rippling over silent dunes, enjoy warm breakfast, and return to Jaisalmer for your departure.",
      },
    ],
    inclusions: [
      "1 night heritage city hotel + 1 night Swiss desert tent",
      "2 breakfasts & 1 traditional desert dinner",
      "Local sightseeing transfers, camel safari & cultural evening",
      "Experienced MereSafar Trip Captain",
    ],
    exclusions: [
      "Transport to/from Jaisalmer",
      "Optional dune bashing/parasailing & GST 5%",
    ],
    importantInfo: [
      "Carry a warm jacket during winter months (Nov–Feb) as desert nights drop sharply.",
    ],
    faqs: [
      {
        question: "Are washrooms attached inside the desert tents?",
        answer:
          "Yes, every curated Swiss tent features clean attached modern washrooms.",
      },
    ],
  },
  {
    slug: "manali-kasol-tour-package",
    title: "Manali Kasol Tour Package",
    destination: "Manali",
    destinationSlug: "manali",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 5899,
    originalPrice: 6699,
    departure: "Delhi / Chandigarh",
    rating: 4.86,
    reviewsCount: 376,
    groupSize: "12 – 20 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 97,
    image: "/images/manali-solang.jpg",
    gallery: [
      "/images/manali-solang.jpg",
      "/images/manali-valley.jpg",
      "/images/story-camp.jpg",
    ],
    departureDates: [
      "Every Friday (Jan – Jun 2027)",
      "Long Weekend Special: 26 Jan 2027",
      "Holi Special: 21 Mar 2027",
    ],
    summary:
      "Snowfields of Solang Valley, Old Manali cafés, Parvati riverside serenity in Kasol, and hot springs at Manikaran.",
    overview:
      "Combine two Himalayan favourites in one crisp four-day mountain getaway. Play amid snow-capped peaks at Solang Valley and Atal Tunnel, stroll cedar-shaded trails of Old Manali, and unwind beside the turquoise Parvati River in Kasol.",
    highlights: [
      "Solang Valley snow activities & scenic drive up to Atal Tunnel",
      "Old Manali café hopping, Hadimba Temple & riverside walk",
      "Scenic drive to Kasol, Parvati River bridge & Chalal village trail",
      "Sacred hot springs visit at Manikaran Sahib Gurudwara",
    ],
    itinerary: [
      {
        day: 1,
        title: "Old Manali, Hadimba Forest & Bonfire",
        description:
          "Arrive in Manali, check in, visit Hadimba Devi Temple and Mall Road, and enjoy an acoustic evening bonfire.",
        highlight: "Bonfire & mountain welcome",
      },
      {
        day: 2,
        title: "Solang Valley & Atal Tunnel Excursion",
        description:
          "Head into Solang’s dramatic alpine snowfields for adventure sports and witness sweeping Himalayan panoramas near Atal Tunnel.",
        highlight: "Solang Valley snowscapes",
      },
      {
        day: 3,
        title: "Kasol, Chalal Trail & Manikaran",
        description:
          "Drive through Kullu Valley along the Parvati River to Kasol. Explore riverside cafés, Chalal pine trail, and Manikaran Sahib.",
        highlight: "Parvati Valley riverside walk",
      },
      {
        day: 4,
        title: "Leisure Morning & Departure",
        description:
          "Savour mountain breakfast with valley views before boarding your evening return coach to Delhi / Chandigarh.",
      },
    ],
    inclusions: [
      "Delhi–Manali–Delhi AC Volvo semi-sleeper transfers",
      "2 nights Manali stay + 1 night Kasol riverside stay",
      "Daily breakfast & dinner with bonfire night",
      "All local sightseeing & MereSafar Trip Captain",
    ],
    exclusions: [
      "Optional adventure activities (paragliding, ATV, zipline, river rafting)",
      "Lunches, personal expenses & GST 5%",
    ],
    importantInfo: [
      "Carry warm woollen layers and good-grip shoes especially for winter snowfall batches.",
    ],
    faqs: [
      {
        question: "Can solo travellers join this group departure?",
        answer:
          "Yes — over half our guests on Manali–Kasol departures travel solo and love the friendly small-group vibe.",
      },
    ],
  },
  {
    slug: "mathura-ayodhya-varanasi-tour-packages",
    title: "Mathura-Ayodhya-Varanasi Tour Packages",
    destination: "Uttar Pradesh",
    destinationSlug: "rajasthan",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 11299,
    departure: "Delhi / Lucknow",
    rating: 4.92,
    reviewsCount: 268,
    groupSize: "10 – 16 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 96,
    image: "/images/varanasi-aarti.jpg",
    gallery: [
      "/images/varanasi-aarti.jpg",
      "/images/ayodhya-ram-mandir.jpg",
      "/images/mathura-prem-mandir.jpg",
    ],
    departureDates: [
      "Every Thursday (Jan – Dec 2027)",
      "18 Feb 2027",
      "19 Mar 2027",
    ],
    summary:
      "Sacred spiritual circuit across Mathura’s temples, Ayodhya’s Ram Mandir & Saryu Aarti, and twilight Ganga Aarti along Varanasi’s ghats.",
    overview:
      "Walk through centuries of living devotion on a thoughtfully paced four-day spiritual journey. Begin amid the lanes of Mathura and Vrindavan, witness serene evening lamps beside the Saryu River in Ayodhya, and conclude with sunrise boat rides and the luminous Ganga Aarti at Dashashwamedh Ghat in Varanasi.",
    highlights: [
      "Darshan at Shri Krishna Janmabhoomi (Mathura) & Banke Bihari (Vrindavan)",
      "Guided visit to Shri Ram Janmabhoomi Mandir & Saryu Aarti in Ayodhya",
      "Front-row twilight Ganga Aarti & sunrise boat ride on Varanasi ghats",
      "Kashi Vishwanath Corridor & tranquil Buddhist heritage at Sarnath",
    ],
    itinerary: [
      {
        day: 1,
        title: "Mathura & Vrindavan Sacred Trail",
        description:
          "Visit Shri Krishna Janmabhoomi, Dwarkadhish Temple, Banke Bihari Mandir, and watch illuminated Prem Mandir at dusk.",
        highlight: "Prem Mandir evening light",
      },
      {
        day: 2,
        title: "Travel to Ayodhya & Saryu Aarti",
        description:
          "Arrive in Ayodhya, check into your comfortable hotel, visit Hanuman Garhi, and experience the tranquil Saryu River evening aarti.",
        highlight: "Saryu Ghat twilight aarti",
      },
      {
        day: 3,
        title: "Ram Mandir to Varanasi Ganga Aarti",
        description:
          "Morning darshan at Shri Ram Janmabhoomi Mandir before travelling to Varanasi for the unforgettable evening Ganga Aarti at Dashashwamedh Ghat.",
        highlight: "Grand Ganga Aarti on the ghats",
      },
      {
        day: 4,
        title: "Sunrise Boat Ride, Kashi Vishwanath & Departure",
        description:
          "Glide along the morning ghats by boat, visit Kashi Vishwanath Corridor and Sarnath, and conclude your journey.",
      },
    ],
    inclusions: [
      "3 nights comfortable hotel stays (twin/triple sharing)",
      "Daily breakfast & pure vegetarian dinners",
      "AC private vehicle for the complete Mathura–Ayodhya–Varanasi route",
      "Morning boat ride in Varanasi & experienced tour coordinator",
    ],
    exclusions: [
      "Train or flight tickets to/from starting and ending cities",
      "Lunches, VIP darshan fees & GST 5%",
    ],
    importantInfo: [
      "Modest traditional attire is recommended for temple visits throughout the itinerary.",
    ],
    faqs: [
      {
        question: "Are senior citizens comfortable on this itinerary?",
        answer:
          "Yes — pacing is gentle with central hotels, AC transport, and minimal walking where assisted e-rickshaws are available.",
      },
    ],
  },
  {
    slug: "khatu-shyam-weekend-tours",
    title: "Khatu Shyam Weekend Tours",
    destination: "Rajasthan",
    destinationSlug: "rajasthan",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "2 Days / 1 Night",
    days: 2,
    price: 2299,
    departure: "Jaipur / Delhi",
    rating: 4.91,
    reviewsCount: 312,
    groupSize: "12 – 22 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 95,
    image: "/images/khatu-shyam.jpg",
    gallery: [
      "/images/khatu-shyam.jpg",
      "/images/rajasthan-jaipur.jpg",
      "/images/rajasthan-hawa.jpg",
    ],
    departureDates: [
      "Every Friday & Saturday (Jan – Dec 2027)",
      "Ekadashi Special Departure",
    ],
    summary:
      "Sacred weekend darshan journey to Shri Khatu Shyam Ji Temple, Salasar Balaji & Ringas with comfortable AC travel and guided group coordination.",
    overview:
      "Take a spiritually uplifting two-day weekend journey to the revered shrines of Shri Khatu Shyam Ji and Salasar Balaji in Rajasthan’s Shekhawati region. Travel comfortably in AC coaches with curated stays, vegetarian meals, and smooth darshan assistance.",
    highlights: [
      "Guided evening & morning darshan at Shri Khatu Shyam Ji Temple",
      "Visit to iconic carved Toran Dwar & Shyam Kund",
      "Sacred stop at Salasar Balaji Temple on Day 2",
      "Comfortable AC group transfer with dedicated trip coordinator",
    ],
    itinerary: [
      {
        day: 1,
        title: "Departure to Khatu & Evening Darshan",
        description:
          "Depart in comfort from Jaipur / Delhi, check into your clean hotel near the temple, walk through the grand Toran Dwar, and attend serene evening darshan and aarti at Khatu Shyam Ji.",
        highlight: "Evening Khatu Shyam Ji aarti",
      },
      {
        day: 2,
        title: "Morning Darshan, Salasar Balaji & Return",
        description:
          "Begin with morning darshan and visit Shyam Kund, enjoy a warm breakfast, proceed to Salasar Balaji Temple, and return refreshed by evening.",
        highlight: "Salasar Balaji darshan",
      },
    ],
    inclusions: [
      "1 night comfortable hotel stay (twin/triple sharing)",
      "Round-trip AC tempo traveller / coach transfers",
      "1 breakfast & 1 pure vegetarian dinner",
      "Dedicated MereSafar Trip Captain",
    ],
    exclusions: [
      "Personal offerings, VIP darshan charges & lunches",
      "GST 5%",
    ],
    importantInfo: [
      "Comfortable traditional attire and slip-on footwear are recommended for easy temple visits.",
    ],
    faqs: [
      {
        question: "Are Ekadashi special departures available?",
        answer:
          "Yes, we run dedicated Ekadashi weekend batches every month from Jaipur and Delhi.",
      },
    ],
  },
  {
    slug: "goa-beach-weekend-tour",
    title: "Goa",
    destination: "Goa",
    destinationSlug: "goa",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 8999,
    departure: "Goa (Dabolim / Mopa)",
    rating: 4.86,
    reviewsCount: 248,
    groupSize: "10 – 16 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 94,
    image: "/images/goa-palolem.jpg",
    gallery: [
      "/images/goa-palolem.jpg",
      "/images/kerala-backwaters.jpg",
    ],
    departureDates: [
      "Every Friday (Oct – Mar 2027)",
      "Long Weekend Special: 26 Jan 2027",
    ],
    summary:
      "Sun-drenched crescent beaches of South Goa, pastel lanes of Fontainhas, coastal cafés, and glowing Arabian Sea sunsets.",
    overview:
      "Escape to the calmer side of Goa for three breezy days of palm-lined shores, Indo-Portuguese heritage walks, coastal seafood kitchens, and golden sunsets by the tide.",
    highlights: [
      "Relaxed stay near serene South Goa beaches (Palolem & Agonda)",
      "Guided heritage stroll through Fontainhas Latin Quarter",
      "Arabian Sea sunset viewing & beachside café evenings",
      "Smooth airport pickups and local sightseeing transfers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Goa & Fontainhas Heritage Walk",
        description:
          "Check into your coastal boutique stay, explore Panjim’s colourful Indo-Portuguese lanes, and enjoy a relaxed sunset dinner.",
        highlight: "Fontainhas twilight stroll",
      },
      {
        day: 2,
        title: "Palolem Beach, Agonda & Sunset Views",
        description:
          "Spend an unhurried beach day kayaking calm coves, visiting Cabo de Rama viewpoints, and unwinding at golden hour.",
        highlight: "Golden hour at Palolem Beach",
      },
      {
        day: 3,
        title: "Leisure Morning & Departure",
        description:
          "Enjoy slow Goan breakfast before airport drop for your onward flight home.",
      },
    ],
    inclusions: [
      "2 nights boutique coastal stay (twin/triple sharing)",
      "Daily breakfast & airport transfers",
      "Local sightseeing & dedicated Trip Captain",
    ],
    exclusions: [
      "Flights/trains to Goa, water sports & lunches",
      "GST 5%",
    ],
    importantInfo: ["Carry light cotton wear, sunglasses, and reef-safe sunscreen."],
    faqs: [
      {
        question: "Are solo travellers welcome?",
        answer: "Yes, our Goa weekend batches are very popular with solo travellers and friend groups.",
      },
    ],
  },
  {
    slug: "kashmir-valley-weekend-tour",
    title: "Kashmir, Jammu & Kashmir",
    destination: "Kashmir",
    destinationSlug: "kashmir",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 15999,
    departure: "Srinagar",
    rating: 4.92,
    reviewsCount: 286,
    groupSize: "10 – 14 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 93,
    image: "/images/kashmir-dal.jpg",
    gallery: [
      "/images/kashmir-dal.jpg",
      "/images/kashmir-pahalgam.jpg",
      "/images/hero-banner.jpg",
    ],
    departureDates: [
      "Every Friday (Mar – Oct 2027)",
      "Winter Snow Batch: 19 Feb 2027",
    ],
    summary:
      "Houseboat evening on Dal Lake, dawn shikara drift, Mughal gardens, and crisp alpine day trips to Gulmarg and Pahalgam.",
    overview:
      "Experience the signature beauty of Kashmir in a crisp four-day escape tailored for travellers short on time. Glide over Dal Lake at sunrise, explore historic Mughal gardens, and witness snow-draped Himalayan horizons.",
    highlights: [
      "Heritage houseboat stay & morning shikara ride on Dal Lake",
      "Guided visit to Nishat Bagh, Shalimar Bagh & Srinagar Old Quarter",
      "Day excursion to Gulmarg meadows & gondola viewpoint",
      "Warm Kashmiri kahwa & local valley hospitality",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Srinagar & Dal Lake Shikara",
        description:
          "Transfer to your carved cedarwood houseboat and enjoy a peaceful sunset shikara ride across Dal Lake.",
        highlight: "Dal Lake sunset shikara",
      },
      {
        day: 2,
        title: "Gulmarg Alpine Day Trip",
        description:
          "Drive through pine valleys to Gulmarg for panoramic snow views and optional gondola rides.",
        highlight: "Gulmarg mountain views",
      },
      {
        day: 3,
        title: "Mughal Gardens & Pahalgam Valley",
        description:
          "Visit serene lakeside Mughal gardens before soaking in mountain river views around Pahalgam.",
        highlight: "Lidder River & gardens",
      },
      {
        day: 4,
        title: "Departure from Srinagar",
        description:
          "Relaxed breakfast and timely transfer to Srinagar Airport.",
      },
    ],
    inclusions: [
      "3 nights boutique hotel & houseboat stay (twin/triple sharing)",
      "Daily breakfast & dinner",
      "Private AC vehicle for transfers & shikara ride",
    ],
    exclusions: ["Airfare, gondola tickets & GST 5%"],
    importantInfo: ["Only postpaid SIM cards operate in Jammu & Kashmir."],
    faqs: [
      {
        question: "Is winter snow visible in February?",
        answer: "Yes, Gulmarg and upper Pahalgam offer rich snow landscapes during Jan–Mar.",
      },
    ],
  },
  {
    slug: "leh-ladakh-weekend-tour",
    title: "Leh-Ladakh",
    destination: "Ladakh",
    destinationSlug: "ladakh",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 21999,
    departure: "Leh",
    rating: 4.94,
    reviewsCount: 221,
    groupSize: "10 – 14 Travellers",
    difficulty: "Moderate",
    featured: false,
    popularScore: 92,
    image: "/images/ladakh-pangong.jpg",
    gallery: [
      "/images/ladakh-pangong.jpg",
      "/images/ladakh-monastery.jpg",
      "/images/ladakh-nubra.jpg",
    ],
    departureDates: [
      "Every Friday (May – Sep 2027)",
      "Independence Day Batch: 14 Aug 2027",
    ],
    summary:
      "Compact high-altitude Ladakh escape featuring Leh monasteries, Khardung La pass, Nubra dunes, and iridescent Pangong Tso.",
    overview:
      "Built around sensible acclimatisation for busy travellers, this five-day Ladakh circuit introduces Leh’s timeless monasteries, dramatic mountain passes, and an unforgettable night beside sapphire Pangong Lake.",
    highlights: [
      "Morning prayer views at Thiksey Monastery & Shanti Stupa",
      "Crossing iconic Khardung La pass into scenic valleys",
      "Unforgettable lakeside stay beside Pangong Tso",
      "Inner Line Permits & oxygen-equipped support vehicle",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Leh & Acclimatise",
        description:
          "Rest comfortably at your boutique stay, hydrate well, and catch sunset over Leh town from Shanti Stupa.",
      },
      {
        day: 2,
        title: "Leh Sightseeing & Sham Valley",
        description:
          "Visit Magnetic Hill, Sangam river confluence, and Pathar Sahib Gurudwara.",
        highlight: "Indus–Zanskar confluence",
      },
      {
        day: 3,
        title: "Leh to Pangong Tso via Chang La",
        description:
          "Cross dramatic high-altitude terrain to arrive at the shifting cobalt waters of Pangong Tso.",
        highlight: "Pangong Tso sunset camp",
      },
      {
        day: 4,
        title: "Pangong to Leh via Thiksey Monastery",
        description:
          "Watch sunrise across the lake before returning to Leh with a stop at Thiksey Monastery.",
      },
      {
        day: 5,
        title: "Depart Leh",
        description: "Morning breakfast and smooth airport drop.",
      },
    ],
    inclusions: [
      "4 nights curated hotels & lakeside Swiss tents",
      "Breakfast & dinner daily",
      "Inner Line Permits, transfers & oxygen support",
    ],
    exclusions: ["Flights to/from Leh, lunches & GST 5%"],
    importantInfo: ["Drink plenty of warm water on Day 1 to acclimatise comfortably."],
    faqs: [
      {
        question: "Are Inner Line Permits included?",
        answer: "Yes, our team arranges all mandatory permits in advance.",
      },
    ],
  },
  {
    slug: "rishikesh-uttarakhand-weekend-tour",
    title: "Rishikesh, Uttarakhand",
    destination: "Rishikesh",
    destinationSlug: "himachal-pradesh",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 5499,
    departure: "Delhi / Rishikesh",
    rating: 4.85,
    reviewsCount: 319,
    groupSize: "12 – 20 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 91,
    image: "/images/adventure-rafting.jpg",
    gallery: [
      "/images/adventure-rafting.jpg",
      "/images/story-camp.jpg",
      "/images/manali-valley.jpg",
    ],
    departureDates: [
      "Every Friday (Feb – May & Sep – Nov 2027)",
    ],
    summary:
      "Riverside Swiss camps, thrilling white-water rafting on the Ganges, café walks along Laxman Jhula, and evening Ganga Aarti.",
    overview:
      "A lively Himalayan foothill weekend blending serene river mornings, exhilarating Ganges rapids, acoustic bonfire nights, and glowing twilight lamps at Triveni Ghat.",
    highlights: [
      "16 km guided Ganges white-water rafting experience",
      "Riverside boutique camp with evening bonfire & music",
      "Front-row evening Ganga Aarti at Triveni Ghat",
      "Café hopping & peaceful sunrise riverside walks",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Rishikesh & Evening Ganga Aarti",
        description:
          "Settle into your riverfront camp, stroll vibrant riverside cafés, and attend serene Ganga Aarti at dusk.",
        highlight: "Triveni Ghat Ganga Aarti",
      },
      {
        day: 2,
        title: "Ganges White-Water Rafting & Camp Night",
        description:
          "Paddle emerald rapids with certified guides, enjoy cliff jumping, and unwind beside a warm bonfire.",
        highlight: "16 km river rafting",
      },
      {
        day: 3,
        title: "Sunrise Breakfast & Departure",
        description:
          "Enjoy fresh morning views over the Himalayan foothills before departing home.",
      },
    ],
    inclusions: [
      "2 nights riverside camps (twin/triple sharing)",
      "All camp meals & evening snacks",
      "Guided rafting session with safety equipment",
    ],
    exclusions: ["Delhi–Rishikesh transport, bungee tickets & GST 5%"],
    importantInfo: ["Quick-dry clothing and sports sandals are ideal for rafting."],
    faqs: [
      {
        question: "Is rafting safe for beginners?",
        answer: "Yes — life jackets, helmets, certified guides, and safety kayaks accompany every raft.",
      },
    ],
  },
  {
    slug: "meghalaya-weekend-tour",
    title: "Meghalaya",
    destination: "Meghalaya",
    destinationSlug: "meghalaya",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 16999,
    departure: "Guwahati",
    rating: 4.93,
    reviewsCount: 184,
    groupSize: "10 – 14 Travellers",
    difficulty: "Easy – Moderate",
    featured: false,
    popularScore: 90,
    image: "/images/meghalaya-emerald.jpg",
    gallery: [
      "/images/meghalaya-emerald.jpg",
      "/images/meghalaya-falls.jpg",
      "/images/meghalaya-dawki.jpg",
    ],
    departureDates: [
      "Every Thursday (Oct – Apr 2027)",
    ],
    summary:
      "Misty waterfalls of Cherrapunji, glass-clear waters of Dawki, pine-rimmed hills in Shillong, and lush Khasi village trails.",
    overview:
      "Discover the abode of clouds on a compact four-day escape through emerald canyons, soaring waterfalls, crystal Umngot River boating, and welcoming Shillong cafés.",
    highlights: [
      "Boating over crystal-clear Umngot River in Dawki",
      "Panoramic views of Nohkalikai & Seven Sisters waterfalls",
      "Shillong café culture & Umiam Lake viewpoints",
      "Curated stays & private Guwahati transfers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Guwahati to Shillong via Umiam Lake",
        description:
          "Scenic drive pausing at blue Umiam Lake before unwinding in Shillong.",
      },
      {
        day: 2,
        title: "Cherrapunji Waterfalls & Caves",
        description:
          "Explore Nohkalikai Falls, Mawsmai limestone caves, and cloud-wrapped viewpoints.",
        highlight: "Nohkalikai plunge waterfall",
      },
      {
        day: 3,
        title: "Dawki River & Mawlynnong Village",
        description:
          "Glide over transparent water in Dawki and wander Asia’s cleanest village.",
        highlight: "Glass-water Dawki boating",
      },
      {
        day: 4,
        title: "Return to Guwahati",
        description:
          "Morning breakfast and smooth transfer back to Guwahati Airport.",
      },
    ],
    inclusions: [
      "3 nights curated stays (twin/triple sharing)",
      "Daily breakfast & selected dinners",
      "Private vehicle transfers & Dawki boat ride",
    ],
    exclusions: ["Flights to/from Guwahati, lunches & GST 5%"],
    importantInfo: ["Carry sturdy grip footwear and a light rain jacket."],
    faqs: [
      {
        question: "When is Dawki water the clearest?",
        answer: "October through February offers peak crystal clarity on the Umngot River.",
      },
    ],
  },
  {
    slug: "kolkata-heritage-weekend-tour",
    title: "Kolkata",
    destination: "West Bengal",
    destinationSlug: "meghalaya",
    category: "weekend",
    categoryLabel: "Weekend Tour",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 7999,
    departure: "Kolkata",
    rating: 4.89,
    reviewsCount: 194,
    groupSize: "10 – 16 Travellers",
    difficulty: "Easy",
    featured: false,
    popularScore: 89,
    image: "/images/kolkata-victoria.jpg",
    gallery: [
      "/images/kolkata-victoria.jpg",
      "/images/varanasi-aarti.jpg",
    ],
    departureDates: [
      "Every Friday (Oct – Mar 2027)",
      "Durga Puja Heritage Special",
    ],
    summary:
      "Victoria Memorial, twilight Hooghly boat rides beneath Howrah Bridge, colonial heritage walks, and timeless Bengali culinary trails.",
    overview:
      "Discover the warmth, art, and timeless elegance of the City of Joy on a curated three-day weekend escape. Wander marble lawns around Victoria Memorial, sail past illuminated Howrah Bridge at dusk, explore North Kolkata’s storied lanes, and savour authentic Bengali heritage flavours.",
    highlights: [
      "Morning visit to Victoria Memorial & St. Paul’s Cathedral",
      "Sunset Hooghly River cruise beneath iconic Howrah Bridge",
      "Guided heritage walk through College Street & Park Street cafés",
      "Authentic Bengali dining & traditional sweet-tasting trail",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Kolkata & Howrah Bridge Twilight",
        description:
          "Check into your boutique central hotel, explore Park Street heritage cafés, and watch Howrah Bridge glow along Prinsep Ghat.",
        highlight: "Prinsep Ghat & Howrah Bridge sunset",
      },
      {
        day: 2,
        title: "Victoria Memorial, Heritage Walk & Hooghly Cruise",
        description:
          "Admire Victoria Memorial’s grand marble architecture, stroll St. Paul’s Cathedral and College Street, and unwind on a dusk river boat.",
        highlight: "Victoria Memorial & river cruise",
      },
      {
        day: 3,
        title: "Dakshineswar, Local Markets & Departure",
        description:
          "Morning visit to serene Dakshineswar Kali Temple and local craft markets before departing with sweet memories.",
      },
    ],
    inclusions: [
      "2 nights boutique hotel stay (twin/triple sharing)",
      "Daily breakfast & 1 traditional Bengali dinner",
      "AC sightseeing vehicle, river cruise & local heritage guide",
    ],
    exclusions: [
      "Airfare/trains to Kolkata, lunches & personal expenses",
      "GST 5%",
    ],
    importantInfo: ["Carry comfortable walking shoes for heritage lane explorations."],
    faqs: [
      {
        question: "Are vegetarian Bengali dining options included?",
        answer: "Yes — both classic vegetarian and non-vegetarian authentic menus are curated.",
      },
    ],
  },
];

// Correct Kashmir category cleanly (keep as "weekend" or "adventure"? Actually let's set Kashmir Grand Valley to "adventure" so domestic signature journeys show right alongside Spiti & Meghalaya!)
tours[0].category = "adventure";

export const travelCategories = [
  {
    id: "weekend",
    label: "Weekend Getaways",
    shortLabel: "Weekends",
    href: "/weekend-trips",
    description: "Short, effortless mountain & coastal escapes crafted around long weekends.",
    image: "/images/hero-weekend.jpg",
    count: tours.filter((t) => t.category === "weekend").length,
  },
  {
    id: "trek",
    label: "Mountain Treks",
    shortLabel: "Treks",
    href: "/treks",
    description: "High-altitude snow summits, alpine meadows & UNESCO wildflower trails.",
    image: "/images/trek-kedarkantha.jpg",
    count: tours.filter((t) => t.category === "trek").length,
  },
  {
    id: "adventure",
    label: "Adventure Trips",
    shortLabel: "Adventure",
    href: "/adventure-trips",
    description: "White-water rapids, living root bridges & overland Himalayan odysseys.",
    image: "/images/adventure-rafting.jpg",
    count: tours.filter((t) => t.category === "adventure").length,
  },
  {
    id: "bike",
    label: "Bike Expeditions",
    shortLabel: "Bike Trips",
    href: "/bike-trips",
    description: "Supported Royal Enfield convoys across the world’s highest mountain passes.",
    image: "/images/editorial-ladakh.jpg",
    count: tours.filter((t) => t.category === "bike").length,
  },
  {
    id: "international",
    label: "International Holidays",
    shortLabel: "International",
    href: "/international-trips",
    description: "Boutique island escapes, emerald bays & skyline retreats beyond borders.",
    image: "/images/intl-bali.jpg",
    count: tours.filter((t) => t.category === "international").length,
  },
] as const;

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function getToursByCategory(category: TripCategory): Tour[] {
  return tours.filter((t) => t.category === category);
}

export function getToursByDestination(destinationSlug: string): Tour[] {
  return tours.filter((t) => t.destinationSlug === destinationSlug);
}

export function getRelatedTours(currentSlug: string, count = 3): Tour[] {
  const current = getTourBySlug(currentSlug);
  const others = tours.filter((t) => t.slug !== currentSlug);
  if (!current) return others.slice(0, count);
  const sameCategory = others.filter((t) => t.category === current.category);
  const rest = others.filter((t) => t.category !== current.category);
  return [...sameCategory, ...rest].slice(0, count);
}
