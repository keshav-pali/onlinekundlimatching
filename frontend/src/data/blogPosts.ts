export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "36-guna-milan-explained-ashtakoota",
    title: "36 Guna Milan Explained: What Really Matters Beyond the Score?",
    category: "Matchmaking",
    readTime: "6 min read",
    date: "Dec 2026",
    excerpt: "Understand Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi Koota in Vedic marriage compatibility.",
    content: [
      "In Vedic Jyotish, Ashtakoota Milan evaluates compatibility across 8 psychological, biological, and spiritual dimensions totaling 36 Gunas. While a minimum of 18 points is traditionally sought, experienced astrologers always examine the D9 Navamsa chart and 7th House strength alongside the raw score.",
      "Nadi Koota (8 points) represents genetic and pranic compatibility, while Bhakoot (7 points) reflects emotional and financial flow between partners. Even when Nadi or Bhakoot Dosha appears, classical texts list specific cancellations such as mutual friendship between Rashi lords.",
    ],
  },
  {
    slug: "manglik-dosha-myths-and-cancellations",
    title: "Manglik Dosha (Kuja Dosha): Complete Guide to Cancellations & Remedies",
    category: "Dosha & Remedies",
    readTime: "5 min read",
    date: "Dec 2026",
    excerpt: "Why 70% of Manglik charts have natural cancellation (Mangal Dosha Bhanga) in Brihat Parashara Hora Shastra.",
    content: [
      "Mars placed in the 1st, 2nd, 4th, 7th, 8th, or 12th house from Lagna, Moon, or Venus forms Manglik Dosha. However, Mars in its own sign (Aries, Scorpio) or exaltation (Capricorn) automatically neutralizes harsh effects.",
      "Additionally, Jupiter's aspect on Mars or the 7th house brings wisdom and balance, turning high Martian drive into protective family leadership.",
    ],
  },
  {
    slug: "navamsa-d9-chart-secret-of-marriage-luck",
    title: "Why Navamsa (D9) Is Called the Fruit of Your Janam Kundli",
    category: "Divisional Charts",
    readTime: "7 min read",
    date: "Dec 2026",
    excerpt: "How the 9th harmonic division reveals spouse nature, post-marriage fortune, and true planetary strength.",
    content: [
      "If the D1 Lagna chart is the tree, the D9 Navamsa chart is its fruit. A planet that looks weak in D1 but becomes Vargottama or exalted in D9 delivers remarkable success in the second half of life.",
      "When evaluating marriage timing, astrologers check the 7th lord of D9, Venus placement, and ongoing Vimshottari Mahadasha-Antardasha periods.",
    ],
  },
  {
    slug: "shani-sade-sati-three-phases-guide",
    title: "Shani Sade Sati: How to Turn Saturn's 7.5 Years Into Career Mastery",
    category: "Transits",
    readTime: "5 min read",
    date: "Dec 2026",
    excerpt: "Saturn does not punish—it structures. Learn practical habits and Vedic remedies for Rising, Peak, and Setting phases.",
    content: [
      "Sade Sati occurs when transiting Saturn moves through the 12th, 1st, and 2nd houses from your natal Moon sign. Rather than fearing Saturn, aligning with discipline, ethical work, and service unlocks lasting authority.",
      "Chanting Hanuman Chalisa on Saturdays and helping elderly or underprivileged workers harmonizes Saturnian karma naturally.",
    ],
  },
];
