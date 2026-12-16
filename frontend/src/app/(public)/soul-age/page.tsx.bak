"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

export default function SoulAgePage() {
  const { kundli } = useKundli();
  const eligible = kundli.planets.filter((p) => p.name !== "Rahu" && p.name !== "Ketu");
  const atmakaraka = [...eligible].sort((a, b) => b.degree - a.degree)[0] || kundli.planets[0];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <Sparkles className="w-3.5 h-3.5" /> Jaimini Sutras & Karmic Evolution
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Soul Age & Atmakaraka Analyzer</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          In Jaimini Vedic Astrology, the planet with the highest degree in your chart becomes your <strong>Atmakaraka (King of the Soul)</strong>.
        </p>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold uppercase text-amber-700">Your Jaimini Atmakaraka</span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              {atmakaraka?.name} ({atmakaraka?.degree}°)
            </h2>
          </div>
          <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">
            Mature Dharmic Soul Stage
          </span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          Placed in <strong>{atmakaraka?.sign}</strong> (House {atmakaraka?.house}, {atmakaraka?.nakshatra} Nakshatra), your soul&apos;s primary karmic lesson revolves around mastering the higher qualities of <strong>{atmakaraka?.name}</strong>—leading others with integrity, wisdom, and selfless service.
        </p>
      </div>
    </main>
  );
}
