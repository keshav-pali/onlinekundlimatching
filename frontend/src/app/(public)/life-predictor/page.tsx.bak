"use client";

import React, { useState, useEffect } from "react";
import { Clock, TrendingUp, Sparkles } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const DASHA_SCORES: Record<string, { career: number; love: number; wealth: number; summary: string }> = {
  Sun: { career: 88, love: 68, wealth: 82, summary: "Leadership, government/authority recognition, and high visibility." },
  Moon: { career: 74, love: 86, wealth: 76, summary: "Emotional fulfillment, travel, public connection, and family harmony." },
  Mars: { career: 84, love: 64, wealth: 80, summary: "Bold execution, property gains, technical breakthroughs, and high energy." },
  Rahu: { career: 90, love: 70, wealth: 92, summary: "Sudden rise, foreign opportunities, unconventional growth, and ambition." },
  Jupiter: { career: 92, love: 90, wealth: 94, summary: "Golden expansion period: marriage, wisdom, wealth, and dharmic success." },
  Saturn: { career: 85, love: 66, wealth: 84, summary: "Long-term stability, karmic rewards through discipline, and career authority." },
  Mercury: { career: 86, love: 78, wealth: 88, summary: "Business growth, communication mastery, analytics, and financial intelligence." },
  Ketu: { career: 68, love: 62, wealth: 70, summary: "Spiritual awakening, research depth, and detachment from material noise." },
  Venus: { career: 82, love: 95, wealth: 91, summary: "Romance, marriage, luxury, creative arts, and material comfort." },
};

const SEQUENCE = ["Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury", "Ketu", "Venus"];
const YEARS_MAP: Record<string, number> = {
  Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17, Ketu: 7, Venus: 20,
};

export default function LifePredictorPage() {
  const { kundli } = useKundli();
  const [focusArea, setFocusArea] = useState<"career" | "love" | "wealth">("career");
  const birthYear = parseInt((kundli.profile.dob || "2000-01-01").split("-")[0], 10) || 2000;
  const [currentYear, setCurrentYear] = useState<number>(2026);
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  let cursorYear = birthYear;
  const timeline = SEQUENCE.map((planet) => {
    const start = cursorYear;
    const end = start + YEARS_MAP[planet];
    cursorYear = end;
    return { planet, start, end, ...DASHA_SCORES[planet] };
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
            <Clock className="w-3.5 h-3.5" /> 120-Year Vimshottari & Transit Graph
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {kundli.profile.name}&apos;s Life Predictor Timeline
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Lagna: <strong>{kundli.basicDetails.lagna}</strong> • Moon Sign: <strong>{kundli.basicDetails.rashi}</strong> • Nakshatra: <strong>{kundli.basicDetails.nakshatra}</strong>
          </p>
        </div>

        <div className="flex gap-2 bg-amber-50 p-1.5 rounded-2xl border border-amber-200">
          {(["career", "love", "wealth"] as const).map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => setFocusArea(area)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                focusArea === area ? "bg-amber-600 text-white shadow-2xs" : "text-slate-700 hover:bg-amber-100"
              }`}
            >
              {area}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Timeline Bars */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-600" /> Mahadasha Favorability Score ({focusArea.toUpperCase()})
          </h2>
          <span className="text-xs text-slate-500">Current Year: {currentYear}</span>
        </div>

        <div className="space-y-4">
          {timeline.map((item) => {
            const score = item[focusArea];
            const isActive = currentYear >= item.start && currentYear <= item.end;
            return (
              <div
                key={item.planet}
                className={`p-4 rounded-2xl border transition ${
                  isActive ? "bg-amber-50/80 border-amber-400 shadow-2xs" : "bg-[#FDFBF7] border-slate-200/80"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900">{item.planet} Mahadasha</span>
                    <span className="text-xs font-mono text-slate-500">
                      ({item.start} – {item.end})
                    </span>
                    {isActive && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-600 text-white">
                        Active Phase
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700">{score}% Favorable</span>
                </div>

                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full ${
                      score >= 85 ? "bg-emerald-500" : score >= 72 ? "bg-amber-500" : "bg-rose-400"
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600">{item.summary}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
