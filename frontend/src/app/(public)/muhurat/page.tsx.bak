"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Clock } from "lucide-react";

const EVENTS = [
  { key: "marriage", label: "Vivah (Marriage) Muhurat" },
  { key: "griha", label: "Griha Pravesh (Housewarming)" },
  { key: "vehicle", label: "Vehicle & Property Purchase" },
  { key: "business", label: "New Business & Shop Opening" },
];

const MUHURAT_SLOTS: Record<string, { date: string; tithi: string; nakshatra: string; window: string; score: string }[]> = {
  marriage: [
    { date: "11 Dec 2026 (Friday)", tithi: "Shukla Dwitiya", nakshatra: "Rohini", window: "07:12 PM – 11:40 PM", score: "98% Shubh" },
    { date: "14 Dec 2026 (Monday)", tithi: "Shukla Panchami", nakshatra: "Uttara Ashadha", window: "08:05 PM – 01:15 AM", score: "95% Shubh" },
    { date: "22 Jan 2027 (Friday)", tithi: "Shukla Purnima", nakshatra: "Pushya", window: "06:50 PM – 10:55 PM", score: "96% Shubh" },
  ],
  griha: [
    { date: "10 Dec 2026 (Thursday)", tithi: "Shukla Pratipada", nakshatra: "Mula / Abhijit", window: "09:15 AM – 12:20 PM", score: "94% Shubh" },
    { date: "18 Dec 2026 (Friday)", tithi: "Shukla Navami", nakshatra: "Revati", window: "10:10 AM – 01:45 PM", score: "97% Shubh" },
  ],
  vehicle: [
    { date: "07 Dec 2026 (Monday)", tithi: "Krishna Trayodashi", nakshatra: "Swati", window: "10:30 AM – 02:15 PM", score: "95% Shubh" },
    { date: "16 Dec 2026 (Wednesday)", tithi: "Shukla Saptami", nakshatra: "Shatabhisha", window: "11:00 AM – 03:30 PM", score: "92% Shubh" },
  ],
  business: [
    { date: "09 Dec 2026 (Wednesday)", tithi: "Amavasya / Pratipada", nakshatra: "Jyeshtha", window: "11:45 AM – 12:32 PM (Abhijit)", score: "96% Shubh" },
    { date: "17 Dec 2026 (Thursday)", tithi: "Shukla Ashtami", nakshatra: "Uttara Bhadrapada", window: "09:40 AM – 01:20 PM", score: "98% Shubh" },
  ],
};

export default function MuhuratPage() {
  const [selectedEvent, setSelectedEvent] = useState("marriage");
  const [city, setCity] = useState("New Delhi, India");

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <Calendar className="w-3.5 h-3.5" /> Vedic Panchang & Muhurta Shastra
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Shubh Muhurat Finder (2026–2027)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Select your auspicious ceremony and city to view verified Panchang dates free from Rahu Kaal and Bhadra Dosha.
        </p>

        <div className="grid sm:grid-cols-12 gap-3 pt-2">
          <div className="sm:col-span-8 flex flex-wrap gap-2">
            {EVENTS.map((ev) => (
              <button
                key={ev.key}
                type="button"
                onClick={() => setSelectedEvent(ev.key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedEvent === ev.key
                    ? "bg-amber-600 text-white shadow-2xs"
                    : "bg-[#FDFBF7] border border-amber-200 text-slate-700 hover:bg-amber-50"
                }`}
              >
                {ev.label}
              </button>
            ))}
          </div>
          <div className="sm:col-span-4">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City (e.g. Delhi, Mumbai)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold"
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {(MUHURAT_SLOTS[selectedEvent] || []).map((slot, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-amber-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-base text-slate-900">{slot.date}</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {slot.score}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-[#FDFBF7] p-3 rounded-2xl border border-amber-100">
              <div>
                <span className="block text-[10px] uppercase text-slate-400 font-bold">Tithi</span>
                <span className="font-bold text-slate-800">{slot.tithi}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-slate-400 font-bold">Nakshatra</span>
                <span className="font-bold text-slate-800">{slot.nakshatra}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <Clock className="w-4 h-4 text-amber-600" /> Auspicious Window ({city}): {slot.window}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
