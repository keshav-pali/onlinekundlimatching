export interface AstroTool {
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
  category: "Kundli & Charts" | "Matchmaking" | "Life & Muhurat" | "Numerology & Mystics" | "AI Astrologer";
  badge?: string;
}

export const ASTRO_TOOLS: AstroTool[] = [
  // 1. Kundli & Charts
  {
    slug: "kundli",
    href: "/kundli",
    title: "Janam Kundli (Birth Chart)",
    shortDesc: "D1 Lagna, D9 Navamsa, 9 Planets, Avakhada Chakra & Vimshottari Dasha",
    category: "Kundli & Charts",
    badge: "Popular",
  },
  {
    slug: "birth-time-finder",
    href: "/birth-time-finder",
    title: "Birth Time Rectification",
    shortDesc: "Find your exact birth minute & second using major past life events",
    category: "Kundli & Charts",
    badge: "Pro",
  },
  {
    slug: "horary-prashna",
    href: "/horary-prashna",
    title: "Prashna Kundli (Horary)",
    shortDesc: "Get instant Vedic answers for urgent Yes/No questions from current time",
    category: "Kundli & Charts",
  },

  // 2. Matchmaking
  {
    slug: "kundli-matching",
    href: "/kundli-matching",
    title: "Kundli Matching (36 Guna)",
    shortDesc: "Ashtakoota Milan, Nadi/Bhakoot Dosha & Manglik compatibility check",
    category: "Matchmaking",
    badge: "Most Used",
  },
  {
    slug: "find-match",
    href: "/find-match",
    title: "Ideal Partner Finder",
    shortDesc: "Discover best compatible Moon Signs & Nakshatras for marriage",
    category: "Matchmaking",
  },

  // 3. Life & Muhurat
  {
    slug: "life-predictor",
    href: "/life-predictor",
    title: "Life Predictor Timeline",
    shortDesc: "120-year & 5-year visual career, marriage & wealth favorability graph",
    category: "Life & Muhurat",
    badge: "New",
  },
  {
    slug: "muhurat",
    href: "/muhurat",
    title: "Shubh Muhurat Finder",
    shortDesc: "Auspicious dates & timings for Marriage, Griha Pravesh, Vehicle & Business",
    category: "Life & Muhurat",
  },
  {
    slug: "panchang",
    href: "/panchang",
    title: "Daily Hindu Panchang",
    shortDesc: "Live Tithi, Nakshatra, Yoga, Karana, Abhijit Muhurat & Rahu Kaal",
    category: "Life & Muhurat",
  },

  // 4. Numerology & Mystics
  {
    slug: "numerology",
    href: "/numerology",
    title: "Vedic & Chaldean Numerology",
    shortDesc: "Mulank, Bhagyank, Name Vibration Score & Lucky Colors/Numbers",
    category: "Numerology & Mystics",
  },
  {
    slug: "pancha-pakshi",
    href: "/pancha-pakshi",
    title: "Pancha Pakshi Shastra",
    shortDesc: "Ancient Tamil 5-Bird timing system for daily ruling & winning hours",
    category: "Numerology & Mystics",
  },
  {
    slug: "astrocartography",
    href: "/astrocartography",
    title: "Astrocartography & Lucky Cities",
    shortDesc: "Find cities & directions aligned with your Jupiter, Venus & Sun lines",
    category: "Numerology & Mystics",
  },
  {
    slug: "soul-age",
    href: "/soul-age",
    title: "Soul Age & Atmakaraka",
    shortDesc: "Jaimini Atmakaraka planet & karmic spiritual evolution stage",
    category: "Numerology & Mystics",
  },

  // 5. AI Astrologer
  {
    slug: "ai-astrologer",
    href: "/ai-astrologer",
    title: "AI Vedic Astrologer Chat",
    shortDesc: "24/7 personalized Q&A grounded in your live planetary degrees & Dasha",
    category: "AI Astrologer",
    badge: "AI",
  },
  {
    slug: "dream-interpreter",
    href: "/dream-interpreter",
    title: "AI Dream Interpreter (Swapna)",
    shortDesc: "Decode dream symbols through Vedic Swapna Shastra & planetary transits",
    category: "AI Astrologer",
  },
  {
    slug: "astro-journal",
    href: "/astro-journal",
    title: "Cosmic Astro Journal",
    shortDesc: "Track daily mood & events against Moon transits for self-discovery",
    category: "AI Astrologer",
  },
];
