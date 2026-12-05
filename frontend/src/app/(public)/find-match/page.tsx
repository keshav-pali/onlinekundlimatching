"use client";

import React from "react";
import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const BEST_MATCHES = [
  { rashi: "Taurus (Vrishabha)", nakshatra: "Rohini / Mrigashira", gunaScore: "31 / 36", vibe: "Deep emotional & financial harmony" },
  { rashi: "Virgo (Kanya)", nakshatra: "Hasta / Chitra", gunaScore: "29.5 / 36", vibe: "Intellectual & practical partnership" },
  { rashi: "Pisces (Meena)", nakshatra: "Uttara Bhadrapada / Revati", gunaScore: "28 / 36", vibe: "Spiritual & empathetic bonding" },
  { rashi: "Scorpio (Vrishchika)", nakshatra: "Anuradha", gunaScore: "27 / 36", vibe: "Loyal, transformative & protective" },
];

export default function FindMatchPage() {
  const { kundli } = useKundli();
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase">
          <HeartHandshake className="w-3.5 h-3.5" /> Nakshatra & Rashi Compatibility Finder
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Ideal Partner Compatibility Finder</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Top compatible Moon Signs & Nakshatras for <strong>{kundli.profile.name}</strong> ({kundli.basicDetails.rashi} Rashi, {kundli.basicDetails.nakshatra}).
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {BEST_MATCHES.map((m) => (
          <div key={m.rashi} className="bg-white p-6 rounded-3xl border border-amber-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-base text-slate-900">{m.rashi}</h2>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                Est. {m.gunaScore}
              </span>
            </div>
            <p className="text-xs text-slate-500">Ideal Nakshatra: {m.nakshatra}</p>
            <p className="text-xs font-medium text-slate-700">{m.vibe}</p>
          </div>
        ))}
      </div>

      <Link
        href="/kundli-matching"
        className="inline-flex px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
      >
        Run Exact 36-Guna Match with Partner&apos;s Birth Details →
      </Link>
    </main>
  );
}
