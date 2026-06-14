const SEED_PLACES = [
  {
    id: "p1",
    name: "Koramangala Heights",
    locality: "Koramangala 6th Block",
    city: "Bengaluru",
    type: "society",
    budget: "mid",
    vibes: ["party","nightlife","social"],
    rules: {
      bachelor: "yes",
      nonveg: "yes",
      pets: "partial",
      smoking: "no",
      guests: "yes",
      parties: "yes"
    },
    ruleConfidence: {
      bachelor: 34, nonveg: 28, pets: 12, smoking: 19, guests: 22, parties: 15
    },
    rating: 4.6,
    snippet: "Go-to for startup crowd. Rooftop parties on weekends, great connectivity, management is chill about guests. Noise can get heavy post 11pm.",
    reviews: [
      { author: "Rohan M.", date: "May 2025", rating: 5, vibes: ["party","social"], text: "Lived here for 2 years. Best community I've experienced. Weekend rooftop sessions are legendary. Zero judgement from management on lifestyle choices." },
      { author: "Priya S.", date: "Mar 2025", rating: 4, vibes: ["social","nightlife"], text: "Bachelors fully allowed, non-veg no issue at all. Only downside is noise from the 4th floor crowd sometimes bleeds in late nights." },
      { author: "Anonymous", date: "Jan 2025", rating: 4, vibes: ["party"], text: "Parties allowed till midnight. Management sends notice after but nothing serious. Good crowd overall." }
    ],
    addedAt: 1715000000
  },
  {
    id: "p2",
    name: "Serenity Enclave",
    locality: "Whitefield",
    city: "Bengaluru",
    type: "society",
    budget: "premium",
    vibes: ["silent","family","workfromhome"],
    rules: {
      bachelor: "partial",
      nonveg: "yes",
      pets: "yes",
      smoking: "no",
      guests: "partial",
      parties: "no"
    },
    ruleConfidence: {
      bachelor: 18, nonveg: 31, pets: 24, smoking: 26, guests: 14, parties: 22
    },
    rating: 4.8,
    snippet: "Pin-drop quiet after 9pm. Brilliant for WFH — fast fiber, no generator cuts. Strict about noise but genuinely peaceful. Best for couples and families.",
    reviews: [
      { author: "Deepa R.", date: "Apr 2025", rating: 5, vibes: ["silent","workfromhome","family"], text: "Dream society for remote workers. No honking, no construction noise, 24/7 security. Non-veg totally fine, pets very welcome." },
      { author: "Karthik V.", date: "Feb 2025", rating: 5, vibes: ["silent","family"], text: "Moved here from Indiranagar chaos. Best decision ever. Jogging track, library, no loud music. Bachelors allowed but they screen you a bit." },
      { author: "Neha T.", date: "Dec 2024", rating: 4, vibes: ["workfromhome"], text: "Super peaceful. The only tradeoff is it's 25 mins from MG Road. Worth it if you WFH most days." }
    ],
    addedAt: 1714000000
  },
  {
    id: "p3",
    name: "The Nest PG",
    locality: "T Nagar",
    city: "Chennai",
    type: "pg",
    budget: "budget",
    vibes: ["student","social","chill"],
    rules: {
      bachelor: "yes",
      nonveg: "yes",
      pets: "no",
      smoking: "no",
      guests: "no",
      parties: "no"
    },
    ruleConfidence: {
      bachelor: 52, nonveg: 48, pets: 30, smoking: 35, guests: 28, parties: 31
    },
    rating: 4.1,
    snippet: "Best value PG in T Nagar. Meals included, fast WiFi, AC rooms. Strict no-guests and no-parties but a great student community inside.",
    reviews: [
      { author: "Arun K.", date: "Jun 2025", rating: 4, vibes: ["student","social"], text: "₹7k all-inclusive. Food is actually good. Non-veg on weekends. Bachelors obviously fine, it's a PG. Guest policy is strict — they check ID at gate." },
      { author: "Meera L.", date: "May 2025", rating: 4, vibes: ["chill","student"], text: "Quiet enough to study, social enough to not feel lonely. Common room has nice people. No parties but impromptu hangouts in rooms are fine." },
      { author: "Anonymous", date: "Mar 2025", rating: 4, vibes: ["student"], text: "Cheapest clean PG in the area. Some rooms are small. Management is decent." }
    ],
    addedAt: 1713000000
  },
  {
    id: "p4",
    name: "Casa Vibe Residency",
    locality: "Bandra West",
    city: "Mumbai",
    type: "flat",
    budget: "premium",
    vibes: ["party","social","nightlife"],
    rules: {
      bachelor: "yes",
      nonveg: "yes",
      pets: "partial",
      smoking: "yes",
      guests: "yes",
      parties: "yes"
    },
    ruleConfidence: {
      bachelor: 29, nonveg: 32, pets: 11, smoking: 24, guests: 25, parties: 20
    },
    rating: 4.3,
    snippet: "Young, loud, alive. Sea-facing rooftop, 5 mins from Linking Road. Parties allowed till 12am. Noise cutoff is technically enforced but loosely. Perfect if you're 22–30.",
    reviews: [
      { author: "Sahil B.", date: "Apr 2025", rating: 5, vibes: ["party","nightlife","social"], text: "Best building in Bandra for young professionals. Management is chill, everyone's between 22-30. Smoking allowed on balcony. Guests totally fine." },
      { author: "Tanvi A.", date: "Feb 2025", rating: 4, vibes: ["social","party"], text: "Worth the premium for the rooftop alone. Parties till midnight, security intervenes after. Non-veg no issue whatsoever." },
      { author: "Anonymous", date: "Jan 2025", rating: 4, vibes: ["nightlife"], text: "Great location, great crowd. Pets allowed but you need to register them. Noise is part of the deal here." }
    ],
    addedAt: 1712000000
  },
  {
    id: "p5",
    name: "Greenleaf Apartments",
    locality: "Banjara Hills",
    city: "Hyderabad",
    type: "flat",
    budget: "mid",
    vibes: ["chill","family","social"],
    rules: {
      bachelor: "yes",
      nonveg: "yes",
      pets: "yes",
      smoking: "no",
      guests: "yes",
      parties: "partial"
    },
    ruleConfidence: {
      bachelor: 22, nonveg: 26, pets: 18, smoking: 20, guests: 16, parties: 14
    },
    rating: 4.4,
    snippet: "Relaxed mixed society. Good balance of families and working professionals. Non-veg and pets no issue. Decent parking, generator backup, solid maintenance.",
    reviews: [
      { author: "Sravani P.", date: "May 2025", rating: 5, vibes: ["chill","family"], text: "Lived here 3 years. Super chill management. Non-veg cooking no issue. Pets allowed with just a deposit. Overnight guests totally fine." },
      { author: "Vikram N.", date: "Mar 2025", rating: 4, vibes: ["social","chill"], text: "Good community. Monthly get-togethers organised by the residents association. Parties ok if you inform security in advance." }
    ],
    addedAt: 1711000000
  },
  {
    id: "p6",
    name: "Sunrise Co-living",
    locality: "Hinjewadi Phase 2",
    city: "Pune",
    type: "pg",
    budget: "budget",
    vibes: ["student","workfromhome","social"],
    rules: {
      bachelor: "yes",
      nonveg: "yes",
      pets: "no",
      smoking: "no",
      guests: "partial",
      parties: "no"
    },
    ruleConfidence: {
      bachelor: 40, nonveg: 37, pets: 22, smoking: 28, guests: 19, parties: 25
    },
    rating: 4.0,
    snippet: "IT park crowd. Dedicated co-working zone inside the building, super-fast WiFi, weekly events. No pets, strict no-parties but very welcoming to IT professionals.",
    reviews: [
      { author: "Aditya C.", date: "Jun 2025", rating: 4, vibes: ["workfromhome","student"], text: "Co-working space on ground floor is a huge plus. 300 Mbps internet. Non-veg ordered in no issue. Guests allowed for day visits only." },
      { author: "Riddhi M.", date: "Apr 2025", rating: 4, vibes: ["social","workfromhome"], text: "Weekly movie nights and game evenings make it feel less like a PG. Strict about parties but informal gatherings in common area are fine." }
    ],
    addedAt: 1710000000
  },
  {
    id: "p7",
    name: "Al Barsha Residences",
    locality: "Al Barsha 1",
    city: "Dubai",
    type: "flat",
    budget: "premium",
    vibes: ["social","chill","workfromhome"],
    rules: {
      bachelor: "yes",
      nonveg: "yes",
      pets: "partial",
      smoking: "partial",
      guests: "yes",
      parties: "partial"
    },
    ruleConfidence: {
      bachelor: 31, nonveg: 28, pets: 16, smoking: 20, guests: 24, parties: 17
    },
    rating: 4.5,
    snippet: "Dubai standard — clean, managed, quiet. Non-veg no issue (halal takeout culture). Bachelors fully welcome. Close to Mall of Emirates metro. Expat-heavy floor.",
    reviews: [
      { author: "Faisal A.", date: "May 2025", rating: 5, vibes: ["social","chill"], text: "Great for expats. Landlord is reasonable, maintenance is quick. Non-veg and alcohol fine inside apartment. Guests allowed, no questions asked." },
      { author: "Lavanya R.", date: "Mar 2025", rating: 4, vibes: ["workfromhome","chill"], text: "Lived here as a single woman — felt completely safe. Quiet floors, reliable AC. Smoking allowed on balcony. Small parties fine with heads-up." }
    ],
    addedAt: 1709000000
  }
];

function loadPlaces() {
  const stored = localStorage.getItem('av_places');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed && parsed.length >= SEED_PLACES.length) return parsed;
    } catch(e) {}
  }
  savePlaces(SEED_PLACES);
  return JSON.parse(JSON.stringify(SEED_PLACES));
}

function savePlaces(places) {
  localStorage.setItem('av_places', JSON.stringify(places));
}
