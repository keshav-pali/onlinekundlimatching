"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

const ZODIACS = [
  { name: "Aries (Mesh)", dates: "Mar 21 - Apr 19", luckyColor: "Crimson Red", luckyNum: 9, prediction: "Strong momentum in workplace projects. Avoid impulsive financial commitments today." },
  { name: "Taurus (Vrishabha)", dates: "Apr 20 - May 20", luckyColor: "Emerald Green", luckyNum: 6, prediction: "Harmonious family interactions and steady progress in long-term savings." },
  { name: "Gemini (Mithun)", dates: "May 21 - Jun 20", luckyColor: "Saffron Yellow", luckyNum: 5, prediction: "Clear communication opens new collaboration opportunities. Focus on prioritizing tasks." },
  { name: "Cancer (Karka)", dates: "Jun 21 - Jul 22", luckyColor: "Pearl White", luckyNum: 2, prediction: "Emotional clarity improves domestic decisions. Evening brings positive news from relatives." },
  { name: "Leo (Simha)", dates: "Jul 23 - Aug 22", luckyColor: "Royal Gold", luckyNum: 1, prediction: "Leadership efforts receive recognition. Maintain balance between work and rest." },
  { name: "Virgo (Kanya)", dates: "Aug 23 - Sep 22", luckyColor: "Olive Green", luckyNum: 5, prediction: "Analytical planning yields breakthroughs in pending administrative or legal matters." },
  { name: "Libra (Tula)", dates: "Sep 23 - Oct 22", luckyColor: "Sky Blue", luckyNum: 6, prediction: "Partnerships thrive with mutual patience. Favorable day for creative pursuits." },
  { name: "Scorpio (Vrishchik)", dates: "Oct 23 - Nov 21", luckyColor: "Maroon", luckyNum: 9, prediction: "Deep focus helps resolve complex bottlenecks. Trust verified facts over rumors." },
  { name: "Sagittarius (Dhanu)", dates: "Nov 22 - Dec 21", luckyColor: "Turmeric Yellow", luckyNum: 3, prediction: "Learning, travel planning, and spiritual reflection bring mental peace." },
  { name: "Capricorn (Makar)", dates: "Dec 22 - Jan 19", luckyColor: "Navy Blue", luckyNum: 8, prediction: "Disciplined execution strengthens career stability and senior support." },
  { name: "Aquarius (Kumbh)", dates: "Jan 20 - Feb 18", luckyColor: "Electric Blue", luckyNum: 4, prediction: "Innovative ideas gain traction among peers. Stay mindful of evening expenses." },
  { name: "Pisces (Meen)", dates: "Feb 19 - Mar 20", luckyColor: "Sea Green", luckyNum: 7, prediction: "Intuition and empathy guide fruitful personal conversations." },
];

export default function HoroscopePage() {
  const [selected, setSelected] = useState(ZODIACS[0]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-3">
          <Sparkles className="w-3.5 h-3.5" /> Daily Vedic Rashifal
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Today&apos;s Horoscope by Zodiac Sign
        </h1>
        <p className="text-slate-600 text-sm">Select your Moon Sign (Rashi) to read today&apos;s planetary guidance.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
        {ZODIACS.map((z) => (
          <button
            key={z.name}
            onClick={() => setSelected(z)}
            className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
              selected.name === z.name
                ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                : "bg-white text-slate-800 border-slate-200 hover:border-amber-400"
            }`}
          >
            <div className="font-bold text-sm">{z.name.split(" ")[0]}</div>
            <div className={`text-[11px] ${selected.name === z.name ? "text-amber-100" : "text-slate-400"}`}>
              {z.dates}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-100 pb-4 mb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">{selected.name}</h2>
            <p className="text-xs text-slate-500">{selected.dates}</p>
          </div>
          <div className="flex gap-3 text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-200">
              Lucky Color: {selected.luckyColor}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-900 border border-indigo-200">
              Lucky Number: {selected.luckyNum}
            </span>
          </div>
        </div>
        <p className="text-slate-700 leading-relaxed text-base">{selected.prediction}</p>
      </div>
    </main>
  );
}
