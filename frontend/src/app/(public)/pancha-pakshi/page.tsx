"use client";

import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const BIRDS = [
  { bird: "Vulture (Valluru)", nakshatras: "Ashwini to Pushya", powerWindow: "06:00 AM – 08:24 AM", activity: "Ruling (Peak Victory)" },
  { bird: "Owl (Aanthai)", nakshatras: "Ashlesha to Swati", powerWindow: "08:24 AM – 10:48 AM", activity: "Eating (Financial Gain)" },
  { bird: "Crow (Kaakam)", nakshatras: "Vishakha to Shravana", powerWindow: "10:48 AM – 01:12 PM", activity: "Walking (Steady Progress)" },
  { bird: "Cock (Kozhi)", nakshatras: "Dhanishta to Revati", powerWindow: "01:12 PM – 03:36 PM", activity: "Ruling (Negotiation Win)" },
  { bird: "Peacock (Mayil)", nakshatras: "Special Siddha Alignment", powerWindow: "03:36 PM – 06:00 PM", activity: "Ruling (Creative Success)" },
];

export default function PanchaPakshiPage() {
  const { profile, kundli } = useKundli();
  const [sunInfo, setSunInfo] = useState<{ sunrise?: string; sunset?: string; rahuKaal?: string }>({});

  useEffect(() => {
    let active = true;
    async function loadSun() {
      try {
        const today = new Date().toISOString().slice(0, 10);
        const res = await fetch(`${API_URL}/api/panchang`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            date: today,
            place: profile.place,
            latitude: profile.latitude,
            longitude: profile.longitude,
            timezone: profile.timezone,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (active) setSunInfo(data);
        }
      } catch {}
    }
    loadSun();
    return () => {
      active = false;
    };
  }, [profile]);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <Star className="w-3.5 h-3.5" /> Ancient Tamil Siddha Timing System (:5001)
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Pancha Pakshi Shastra</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Based on <strong>{kundli.profile.name}&apos;s</strong> Birth Nakshatra (<strong>{kundli.basicDetails.nakshatra}</strong>), track your ruling bird&apos;s high-energy windows.
        </p>
        {(sunInfo.sunrise || sunInfo.sunset) && (
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold text-slate-700">
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200">
              Sunrise: <strong>{sunInfo.sunrise}</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200">
              Sunset: <strong>{sunInfo.sunset}</strong>
            </span>
            {sunInfo.rahuKaal && (
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800">
                Rahu Kaal: <strong>{sunInfo.rahuKaal}</strong>
              </span>
            )}
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BIRDS.map((b) => (
          <div key={b.bird} className="bg-white p-5 rounded-3xl border border-amber-200/80 space-y-2">
            <h2 className="font-extrabold text-base text-slate-900">{b.bird}</h2>
            <p className="text-xs text-slate-500">Nakshatra Group: {b.nakshatras}</p>
            <div className="p-3 rounded-2xl bg-[#FDFBF7] border border-amber-100 text-xs space-y-1">
              <div className="font-bold text-emerald-700">{b.activity}</div>
              <div className="font-mono text-slate-700">{b.powerWindow}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
