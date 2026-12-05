"use client";

import React, { useState } from "react";
import { Moon, Sparkles } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const SYMBOL_INSIGHTS: { keyword: string; meaning: string; remedy: string }[] = [
  {
    keyword: "water",
    meaning: "Flowing water or rivers signify emotional renewal, Chandra (Moon) activation, and upcoming travel or financial liquidity.",
    remedy: "Offer water to the rising Sun or Moon on Monday for mental clarity.",
  },
  {
    keyword: "temple",
    meaning: "Seeing a temple, bells, or deity indicates strong Jupiter (9th House Dharma) blessings and resolution of past karmic blocks.",
    remedy: "Light a ghee lamp on Thursday morning.",
  },
  {
    keyword: "snake",
    meaning: "Serpents in Swapna Shastra reflect Rahu/Ketu kundalini energy—often pointing to sudden transformation, hidden intuition, or ancestral blessings.",
    remedy: "Chant 'Om Namah Shivaya' 11 times before sleep.",
  },
  {
    keyword: "fly",
    meaning: "Flying effortlessly symbolizes Vayu-tattva freedom, rising ambition, and breaking free from current limitations.",
    remedy: "Feed birds on Wednesday or Saturday morning.",
  },
];

export default function DreamInterpreterPage() {
  const { kundli } = useKundli();
  const [dream, setDream] = useState("");
  const [analysis, setAnalysis] = useState<{ meaning: string; remedy: string } | null>(null);

  const handleInterpret = (e: React.FormEvent) => {
    e.preventDefault();
    const text = dream.trim();
    if (!text) return;

    const lower = text.toLowerCase();
    const matched = SYMBOL_INSIGHTS.find((s) => lower.includes(s.keyword));

    if (matched) {
      setAnalysis({
        meaning: `${matched.meaning} With your natal Moon in ${kundli.basicDetails.rashi} (${kundli.basicDetails.nakshatra}), this dream carries heightened intuitive accuracy over the next 14 days.`,
        remedy: matched.remedy,
      });
    } else {
      setAnalysis({
        meaning: `Vedic Swapna Shastra Analysis for "${text}": Vivid symbolic dreams reflect heightened Moon & 12th-House subconscious processing. For your ${kundli.basicDetails.lagna} Ascendant and ${kundli.basicDetails.rashi} Moon Sign, this signals inner clarity, release of past stress, and a positive shift within 2 weeks.`,
        remedy: "Keep a glass of water near your bedside and chant 'Om Somaya Namah' before sleeping.",
      });
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <Moon className="w-3.5 h-3.5" /> Vedic Swapna Shastra & AI
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          AI Dream Interpreter (Swapna Shastra)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Analyzing subconscious symbols alongside <strong>{kundli.profile.name}&apos;s</strong> natal Moon in{" "}
          <strong>{kundli.basicDetails.rashi}</strong> ({kundli.basicDetails.nakshatra}).
        </p>

        <form onSubmit={handleInterpret} className="space-y-4">
          <textarea
            rows={4}
            value={dream}
            onChange={(e) => setDream(e.target.value)}
            placeholder="Describe your dream in detail (e.g. flying over a river, temple bells, climbing a mountain)..."
            className="w-full p-4 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer transition"
          >
            Decode Dream Meaning
          </button>
        </form>
      </div>

      {analysis && (
        <div className="bg-white p-6 rounded-3xl border border-amber-300 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 font-extrabold text-amber-800 text-sm">
            <Sparkles className="w-4 h-4" /> Swapna Shastra Interpretation
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">{analysis.meaning}</p>
          <div className="p-3.5 rounded-2xl bg-[#FDFBF7] border border-amber-200/70 text-xs text-slate-700">
            <strong className="text-amber-900">Recommended Vedic Remedy:</strong> {analysis.remedy}
          </div>
        </div>
      )}
    </main>
  );
}
