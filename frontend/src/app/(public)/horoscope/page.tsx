"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const ZODIACS = [
  { name: "Aries (Mesh)", key: "Aries", dates: "Mar 21 - Apr 19", luckyColor: "Crimson Red", luckyNum: 9, prediction: "Strong momentum in workplace projects. Avoid impulsive financial commitments today." },
  { name: "Taurus (Vrishabha)", key: "Taurus", dates: "Apr 20 - May 20", luckyColor: "Emerald Green", luckyNum: 6, prediction: "Harmonious family interactions and steady progress in long-term savings." },
  { name: "Gemini (Mithun)", key: "Gemini", dates: "May 21 - Jun 20", luckyColor: "Saffron Yellow", luckyNum: 5, prediction: "Clear communication opens new collaboration opportunities. Focus on prioritizing tasks." },
  { name: "Cancer (Karka)", key: "Cancer", dates: "Jun 21 - Jul 22", luckyColor: "Pearl White", luckyNum: 2, prediction: "Emotional clarity improves domestic decisions. Evening brings positive news from relatives." },
  { name: "Leo (Simha)", key: "Leo", dates: "Jul 23 - Aug 22", luckyColor: "Royal Gold", luckyNum: 1, prediction: "Leadership efforts receive recognition. Maintain balance between work and rest." },
  { name: "Virgo (Kanya)", key: "Virgo", dates: "Aug 23 - Sep 22", luckyColor: "Olive Green", luckyNum: 5, prediction: "Analytical planning yields breakthroughs in pending administrative or legal matters." },
  { name: "Libra (Tula)", key: "Libra", dates: "Sep 23 - Oct 22", luckyColor: "Sky Blue", luckyNum: 6, prediction: "Partnerships thrive with mutual patience. Favorable day for creative pursuits." },
  { name: "Scorpio (Vrishchik)", key: "Scorpio", dates: "Oct 23 - Nov 21", luckyColor: "Maroon", luckyNum: 9, prediction: "Deep focus helps resolve complex bottlenecks. Trust verified facts over rumors." },
  { name: "Sagittarius (Dhanu)", key: "Sagittarius", dates: "Nov 22 - Dec 21", luckyColor: "Turmeric Yellow", luckyNum: 3, prediction: "Learning, travel planning, and spiritual reflection bring mental peace." },
  { name: "Capricorn (Makar)", key: "Capricorn", dates: "Dec 22 - Jan 19", luckyColor: "Navy Blue", luckyNum: 8, prediction: "Disciplined execution strengthens career stability and senior support." },
  { name: "Aquarius (Kumbh)", key: "Aquarius", dates: "Jan 20 - Feb 18", luckyColor: "Electric Blue", luckyNum: 4, prediction: "Innovative ideas gain traction among peers. Stay mindful of evening expenses." },
  { name: "Pisces (Meen)", key: "Pisces", dates: "Feb 19 - Mar 20", luckyColor: "Sea Green", luckyNum: 7, prediction: "Intuition and empathy guide fruitful personal conversations." },
];

export default function HoroscopePage() {
  const { kundli } = useKundli();
  const [selected, setSelected] = useState(ZODIACS[0]);
  const [liveGuidance, setLiveGuidance] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const rashiName = (kundli.basicDetails?.rashi || "").toLowerCase();
    if (!rashiName) return;
    const match = ZODIACS.find(
      (z) => z.key.toLowerCase() === rashiName || z.name.toLowerCase().includes(rashiName)
    );
    if (match) setSelected(match);
  }, [kundli.basicDetails?.rashi]);

  useEffect(() => {
    let active = true;
    async function fetchLiveHoroscope() {
      setLoadingAi(true);
      try {
        const res = await fetch(`${API_URL}/api/ai/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Give a concise, grounded daily Vedic horoscope for ${selected.name} today (${new Date().toISOString().slice(0, 10)}) covering career, relationships, and one practical tip.`,
            kundli,
          }),
        });
        if (!res.ok) throw new Error("AI horoscope failed");
        const data = await res.json();
        if (active && data.reply) setLiveGuidance(data.reply);
      } catch {
        if (active) setLiveGuidance("");
      } finally {
        if (active) setLoadingAi(false);
      }
    }
    fetchLiveHoroscope();
    return () => {
      active = false;
    };
  }, [selected, kundli]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-3">
          <Sparkles className="w-3.5 h-3.5" /> Daily Vedic Rashifal (:5001)
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Today&apos;s Horoscope by Zodiac Sign
        </h1>
        <p className="text-slate-600 text-sm">
          Active Kundli Moon Sign: <strong>{kundli.basicDetails?.rashi}</strong> • Select any Rashi below.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
        {ZODIACS.map((z) => (
          <button
            key={z.name}
            type="button"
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

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-slate-100 pb-4">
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

        {loadingAi ? (
          <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
            <Loader2 className="w-4 h-4 animate-spin text-amber-600" /> Fetching live Vedic transit reading...
          </div>
        ) : (
          liveGuidance && (
            <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-amber-200/80 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {liveGuidance}
            </div>
          )
        )}
      </div>
    </main>
  );
}
