"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const LINES = [
  { planet: "Jupiter (Guru) Line", theme: "Wealth, Wisdom & Family Growth", cities: "Bengaluru, Jaipur, Singapore, London, Toronto" },
  { planet: "Venus (Shukra) Line", theme: "Romance, Luxury & Creative Arts", cities: "Mumbai, Udaipur, Paris, Dubai, Melbourne" },
  { planet: "Sun (Surya) Line", theme: "Leadership, Fame & Career Authority", cities: "New Delhi, Hyderabad, New York, Tokyo" },
  { planet: "Mercury (Budh) Line", theme: "Tech, Startups & Business Networking", cities: "Pune, Gurugram, San Francisco, Berlin" },
];

export default function AstrocartographyPage() {
  const { kundli } = useKundli();
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <MapPin className="w-3.5 h-3.5" /> Relocation & Planetary Power Lines
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Astrocartography & Lucky Cities</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Geographic power lines aligned with <strong>{kundli.profile.name}&apos;s</strong> {kundli.basicDetails.lagna} Ascendant and {kundli.basicDetails.rashi} Moon Sign.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {LINES.map((l) => (
          <div key={l.planet} className="bg-white p-6 rounded-3xl border border-amber-200/80 space-y-2">
            <h2 className="font-extrabold text-base text-amber-800">{l.planet}</h2>
            <p className="text-xs font-semibold text-slate-700">{l.theme}</p>
            <div className="p-3 rounded-2xl bg-[#FDFBF7] border border-amber-100 text-xs font-bold text-slate-900">
              Recommended Cities: {l.cities}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
