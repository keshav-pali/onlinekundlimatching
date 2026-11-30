"use client";

import React, { useState } from "react";
import { Sparkles, ShieldCheck, Clock, Compass } from "lucide-react";
import NorthIndianChart from "@/components/charts/NorthIndianChart";
import mockKundli from "@/data/mockKundli.json";
import { KundliResponse } from "@/types/astrology";

const SAMPLE_DASHA = [
  { planet: "Sun", start: 1998, end: 2001, years: 2.8 },
  { planet: "Moon", start: 2001, end: 2011, years: 10 },
  { planet: "Mars", start: 2011, end: 2018, years: 7 },
  { planet: "Rahu", start: 2018, end: 2036, years: 18 },
  { planet: "Jupiter", start: 2036, end: 2052, years: 16 },
  { planet: "Saturn", start: 2052, end: 2071, years: 19 },
  { planet: "Mercury", start: 2071, end: 2088, years: 17 },
];

export default function KundliReportPage() {
  const [data] = useState<KundliResponse>(mockKundli as KundliResponse);
  const [activeTab, setActiveTab] = useState<"charts" | "planets" | "dasha">("charts");

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Complete Vedic Horoscope Report
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {data.profile.name}&apos;s Janam Kundli
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            DOB: {data.profile.dob} • Time: {data.profile.time} • Place: {data.profile.place}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
            Lagna: {data.basicDetails.lagna} ({data.basicDetails.lagnaDegree}°)
          </span>
          <span className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-900">
            Rashi: {data.basicDetails.rashi}
          </span>
          <span className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
            Nakshatra: {data.basicDetails.nakshatra}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-200 pb-3">
        {[
          { id: "charts", label: "Kundli Charts & Dosha" },
          { id: "planets", label: "All 9 Planetary Degrees" },
          { id: "dasha", label: "Vimshottari Mahadasha" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
              activeTab === tab.id
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-amber-50 border border-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Charts & Dosha */}
      {activeTab === "charts" && (
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <NorthIndianChart lagna={data.basicDetails.lagna} planets={data.planets} title="Lagna Kundli (D1 Chart)" />
          </div>
          <div className="md:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-amber-600" /> Avakahada & Astrological Summary
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 flex justify-between">
                  <span className="text-slate-500">Ascendant (Lagna)</span>
                  <span className="font-bold">{data.basicDetails.lagna}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 flex justify-between">
                  <span className="text-slate-500">Moon Sign (Rashi)</span>
                  <span className="font-bold">{data.basicDetails.rashi}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 flex justify-between">
                  <span className="text-slate-500">Birth Nakshatra</span>
                  <span className="font-bold">{data.basicDetails.nakshatra} (Pada {data.basicDetails.nakshatraPada})</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 flex justify-between">
                  <span className="text-slate-500">Ayanamsa</span>
                  <span className="font-bold">Lahiri (Chitra Paksha)</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" /> Manglik Dosha Analysis
              </h2>
              <p className="text-sm text-slate-600">{data.dosha.manglik.description}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                data.dosha.manglik.isPresent ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"
              }`}>
                {data.dosha.manglik.isPresent ? "Manglik Dosha Present" : "No Manglik Dosha (Compatible)"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Full Planets Table */}
      {activeTab === "planets" && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3.5">Planet</th>
                  <th className="px-6 py-3.5">Rashi (Sign)</th>
                  <th className="px-6 py-3.5">House</th>
                  <th className="px-6 py-3.5">Degree</th>
                  <th className="px-6 py-3.5">Nakshatra</th>
                  <th className="px-6 py-3.5">Motion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.planets.map((p) => (
                  <tr key={p.name} className="hover:bg-slate-50">
                    <td className="px-6 py-3.5 font-bold text-slate-900">{p.name}</td>
                    <td className="px-6 py-3.5">{p.sign}</td>
                    <td className="px-6 py-3.5">House {p.house}</td>
                    <td className="px-6 py-3.5">{p.degree}°</td>
                    <td className="px-6 py-3.5">{p.nakshatra}</td>
                    <td className="px-6 py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        p.isRetrograde ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                      }`}>
                        {p.isRetrograde ? "Retrograde (R)" : "Direct"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Mahadasha Timeline */}
      {activeTab === "dasha" && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" /> Vimshottari Mahadasha Periods
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SAMPLE_DASHA.map((d) => {
              const isCurrent = d.start <= 2026 && d.end >= 2026;
              return (
                <div
                  key={d.planet}
                  className={`p-4 rounded-2xl border ${
                    isCurrent ? "bg-indigo-50 border-indigo-300" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-900">{d.planet} Mahadasha</span>
                    {isCurrent && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                        Active Now
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600">
                    {d.start} — {d.end} ({d.years} Years)
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
