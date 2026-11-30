"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, HeartHandshake, Calendar, Bot, ShieldCheck } from "lucide-react";
import NorthIndianChart from "@/components/charts/NorthIndianChart";
import mockKundli from "@/data/mockKundli.json";
import { KundliResponse } from "@/types/astrology";

export default function HomePage() {
  const [kundliData, setKundliData] = useState<KundliResponse>(mockKundli as KundliResponse);
  const [form, setForm] = useState({
    name: "Rahul Sharma",
    dob: "1998-08-15",
    time: "10:30:00",
    place: "New Delhi, India",
  });

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setKundliData({
      ...kundliData,
      profile: {
        ...kundliData.profile,
        name: form.name,
        dob: form.dob,
        time: form.time,
        place: form.place,
      },
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Vedic Precision + AI Astrologer
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
          Instant Free Janam Kundli, Matchmaking & AI Predictions
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          Powered by Swiss Ephemeris Lahiri Ayanamsa calculations. Generate your birth chart, check 36 Guna Milan, and chat with your personal AI Vedic Astrologer.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <Link href="/kundli" className="p-4 bg-white rounded-2xl border border-amber-100 shadow-sm hover:shadow-md transition">
          <Sparkles className="w-6 h-6 text-amber-600 mb-2" />
          <h2 className="font-bold text-sm sm:text-base">Janam Kundli</h2>
          <p className="text-xs text-slate-500">Lagna, Planets & Dosha</p>
        </Link>
        <Link href="/kundli-matching" className="p-4 bg-white rounded-2xl border border-rose-100 shadow-sm hover:shadow-md transition">
          <HeartHandshake className="w-6 h-6 text-rose-600 mb-2" />
          <h2 className="font-bold text-sm sm:text-base">Kundli Matching</h2>
          <p className="text-xs text-slate-500">Ashtakoota 36 Guna Milan</p>
        </Link>
        <Link href="/ai-astrologer" className="p-4 bg-white rounded-2xl border border-indigo-100 shadow-sm hover:shadow-md transition">
          <Bot className="w-6 h-6 text-indigo-600 mb-2" />
          <h2 className="font-bold text-sm sm:text-base">AI Astrologer</h2>
          <p className="text-xs text-slate-500">24/7 Personalized Q&A</p>
        </Link>
        <Link href="/panchang" className="p-4 bg-white rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition">
          <Calendar className="w-6 h-6 text-emerald-600 mb-2" />
          <h2 className="font-bold text-sm sm:text-base">Daily Panchang</h2>
          <p className="text-xs text-slate-500">Tithi, Nakshatra & Muhurat</p>
        </Link>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <form onSubmit={handleGenerate} className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Generate Your Free Kundli</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Date of Birth</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Birth Time</label>
              <input
                type="time"
                step="1"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Birth Place</label>
            <input
              type="text"
              value={form.place}
              onChange={(e) => setForm({ ...form, place: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm shadow-sm transition cursor-pointer"
          >
            Generate Kundli Chart
          </button>
        </form>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 items-center">
          <NorthIndianChart
            lagna={kundliData.basicDetails.lagna}
            planets={kundliData.planets}
            title={`${kundliData.profile.name} — Lagna Chart`}
          />

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Lagna (Ascendant):</span>
                <span className="font-bold text-slate-900">{kundliData.basicDetails.lagna}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Moon Sign (Rashi):</span>
                <span className="font-bold text-slate-900">{kundliData.basicDetails.rashi}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Nakshatra:</span>
                <span className="font-bold text-slate-900">
                  {kundliData.basicDetails.nakshatra} (Pada {kundliData.basicDetails.nakshatraPada})
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Manglik Status:
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  kundliData.dosha.manglik.isPresent
                    ? "bg-rose-100 text-rose-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}>
                  {kundliData.dosha.manglik.isPresent ? "Manglik" : "Non-Manglik"}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 font-semibold">
                  <tr>
                    <th className="px-3 py-2">Planet</th>
                    <th className="px-3 py-2">Sign</th>
                    <th className="px-3 py-2">House</th>
                    <th className="px-3 py-2">Nakshatra</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {kundliData.planets.slice(0, 6).map((p) => (
                    <tr key={p.name}>
                      <td className="px-3 py-1.5 font-medium">{p.name}{p.isRetrograde ? " (R)" : ""}</td>
                      <td className="px-3 py-1.5">{p.sign}</td>
                      <td className="px-3 py-1.5">{p.house}</td>
                      <td className="px-3 py-1.5">{p.nakshatra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
