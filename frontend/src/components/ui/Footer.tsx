import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ASTRO_TOOLS } from "@/data/toolsCatalog";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#FFFBF2] to-amber-50/80 text-slate-700 mt-16 border-t border-amber-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-3">
          <Link href="/" className="flex items-center gap-2.5 text-slate-900 font-extrabold text-lg">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-2xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <span>
              OnlineKundli<span className="text-amber-600">Matching</span>
            </span>
          </Link>
          <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
            Complete Vedic Astrology & AI Prediction Suite powered by Swiss Ephemeris Lahiri Ayanamsa. Calculate Janam Kundli, 36 Guna Ashtakoota Milan, Life Predictor Timelines, Muhurat, and Numerology reports with astronomical precision.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-3">
            Kundli & Matchmaking
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            {ASTRO_TOOLS.slice(0, 5).map((t) => (
              <li key={t.slug}>
                <Link href={t.href} className="hover:text-amber-700 font-medium transition">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-3">
            Predictors & Muhurat
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            {ASTRO_TOOLS.slice(5, 10).map((t) => (
              <li key={t.slug}>
                <Link href={t.href} className="hover:text-amber-700 font-medium transition">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-3">
            AI & Spiritual Tools
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            {ASTRO_TOOLS.slice(10).map((t) => (
              <li key={t.slug}>
                <Link href={t.href} className="hover:text-amber-700 font-medium transition">
                  {t.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/horoscope" className="hover:text-amber-700 font-medium transition">
                Daily & Yearly Rashifal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-amber-200/70 bg-amber-100/40 py-5 px-4 text-center text-[11px] font-medium text-slate-600">
        © {new Date().getFullYear()} OnlineKundliMatching.com • Vedic Astrology Calculations via Swiss Ephemeris
      </div>
    </footer>
  );
}
