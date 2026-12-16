"use client";

import React, { useState, useEffect } from "react";
import { Hash, Sparkles } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const NUMBER_TRAITS: Record<number, { planet: string; colors: string; days: string; desc: string }> = {
  1: { planet: "Sun (Surya)", colors: "Gold, Saffron, Ruby Red", days: "Sunday, Thursday", desc: "Natural leader, independent thinker, and strong executive authority." },
  2: { planet: "Moon (Chandra)", colors: "Pearl White, Cream, Silver", days: "Monday, Friday", desc: "Intuitive, diplomatic, emotionally intelligent, and creative." },
  3: { planet: "Jupiter (Guru)", colors: "Yellow, Turmeric, Amber", days: "Thursday, Tuesday", desc: "Wisdom, teaching, advisory success, and expansive optimism." },
  4: { planet: "Rahu", colors: "Electric Blue, Grey", days: "Saturday, Sunday", desc: "Unconventional innovator, tech-savvy builder, and sharp strategist." },
  5: { planet: "Mercury (Budh)", colors: "Emerald Green, Light Mint", days: "Wednesday, Friday", desc: "Versatile communicator, business acumen, and fast adaptability." },
  6: { planet: "Venus (Shukra)", colors: "White, Pastel Pink, Sky Blue", days: "Friday, Wednesday", desc: "Harmony, luxury, aesthetic taste, relationships, and warmth." },
  7: { planet: "Ketu", colors: "Smoky Quartz, Light Yellow", days: "Monday, Thursday", desc: "Deep researcher, spiritual seeker, analytical and philosophical." },
  8: { planet: "Saturn (Shani)", colors: "Navy Blue, Black, Dark Violet", days: "Saturday, Friday", desc: "Karmic resilience, wealth accumulation, justice, and endurance." },
  9: { planet: "Mars (Mangal)", colors: "Coral Red, Crimson, Orange", days: "Tuesday, Thursday", desc: "Courageous achiever, humanitarian drive, and decisive energy." },
};

function reduceRoot(num: number): number {
  let n = Math.abs(num);
  while (n > 9) {
    n = String(n)
      .split("")
      .reduce((acc, d) => acc + parseInt(d, 10), 0);
  }
  return n || 1;
}

export default function NumerologyPage() {
  const { profile, kundli } = useKundli();
  const [fullName, setFullName] = useState(profile.name || "Keshav Pal");
  const [dob, setDob] = useState(profile.dob || "2002-10-15");

  useEffect(() => {
    if (profile.name) setFullName(profile.name);
    if (profile.dob) setDob(profile.dob);
  }, [profile.name, profile.dob]);

  const dayPart = parseInt(dob.split("-")[2] || "15", 10) || 15;
  const mulank = reduceRoot(dayPart);
  const bhagyank = reduceRoot(
    dob
      .replace(/\D/g, "")
      .split("")
      .reduce((a, b) => a + parseInt(b, 10), 0)
  );
  const chaldeanTotal = fullName
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .split("")
    .reduce((sum, ch) => sum + (CHALDEAN_MAP[ch] || 0), 0);
  const nameNumber = reduceRoot(chaldeanTotal);

  const trait = NUMBER_TRAITS[mulank] || NUMBER_TRAITS[1];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
            <Hash className="w-3.5 h-3.5" /> Vedic Ank Jyotish & Chaldean System
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Vedic & Chaldean Numerology Calculator
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Synced with active chart: <strong>{kundli.basicDetails.rashi}</strong> Rashi & <strong>{kundli.basicDetails.nakshatra}</strong>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Date of Birth</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-amber-200/80 text-center space-y-1">
          <span className="text-xs font-bold uppercase text-amber-700">Mulank (Psychic Number)</span>
          <div className="text-4xl font-extrabold text-slate-900">{mulank}</div>
          <p className="text-xs text-slate-500">Ruled by {NUMBER_TRAITS[mulank]?.planet}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-amber-200/80 text-center space-y-1">
          <span className="text-xs font-bold uppercase text-emerald-700">Bhagyank (Destiny Number)</span>
          <div className="text-4xl font-extrabold text-slate-900">{bhagyank}</div>
          <p className="text-xs text-slate-500">Ruled by {NUMBER_TRAITS[bhagyank]?.planet}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-amber-200/80 text-center space-y-1">
          <span className="text-xs font-bold uppercase text-indigo-700">Chaldean Name Number</span>
          <div className="text-4xl font-extrabold text-slate-900">
            {nameNumber} <span className="text-sm font-normal text-slate-400">({chaldeanTotal})</span>
          </div>
          <p className="text-xs text-slate-500">Ruled by {NUMBER_TRAITS[nameNumber]?.planet}</p>
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
        <h2 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-600" /> Core Personality & Lucky Vibrations
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">{trait.desc}</p>
        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-amber-200/70">
            <span className="font-bold text-slate-500 uppercase block mb-1">Lucky Colors</span>
            <span className="font-extrabold text-slate-900 text-sm">{trait.colors}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-amber-200/70">
            <span className="font-bold text-slate-500 uppercase block mb-1">Auspicious Days</span>
            <span className="font-extrabold text-slate-900 text-sm">{trait.days}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
