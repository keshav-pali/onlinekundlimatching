import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-amber-400 mb-3">
            <Sparkles className="w-5 h-5" />
            <span>OnlineKundliMatching</span>
          </Link>
          <p className="text-slate-400 text-xs leading-relaxed">
            Accurate Vedic Astrology, Janam Kundli, Ashtakoota 36 Guna Milan, Daily Panchang, and AI-powered predictions.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">Core Calculators</h3>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link href="/kundli" className="hover:text-amber-400">Free Janam Kundli</Link></li>
            <li><Link href="/kundli-matching" className="hover:text-amber-400">Kundli Matching (36 Guna)</Link></li>
            <li><Link href="/panchang" className="hover:text-amber-400">Daily Panchang & Muhurat</Link></li>
            <li><Link href="/horoscope" className="hover:text-amber-400">Daily Rashifal</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">AI & Guidance</h3>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link href="/ai-astrologer" className="hover:text-amber-400">Chat with AI Astrologer</Link></li>
            <li><Link href="/kundli" className="hover:text-amber-400">Manglik Dosha Check</Link></li>
            <li><Link href="/kundli" className="hover:text-amber-400">Vimshottari Mahadasha</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-3">Platform</h3>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link href="/admin/seo-manager" className="hover:text-amber-400">SEO & Content CMS</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-amber-400">XML Sitemap</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2026 OnlineKundliMatching.com — All Rights Reserved.
      </div>
    </footer>
  );
}
