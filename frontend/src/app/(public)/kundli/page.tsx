"use client";

import React, { useState } from "react";
import { Compass, Printer, ShieldCheck, Sparkles } from "lucide-react";
import NorthIndianChart from "@/components/charts/NorthIndianChart";
import SouthIndianChart from "@/components/charts/SouthIndianChart";
import KundliBirthForm, { BirthFormPayload } from "@/components/forms/KundliBirthForm";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const ZODIAC_ORDER = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
];

export default function KundliPage() {
  const { profile, setProfile, kundli, setKundli } = useKundli();
  const [chartStyle, setChartStyle] = useState<"north" | "south">("north");
  const [activeTab, setActiveTab] = useState<"charts" | "planets" | "dasha" | "dosha">("charts");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (formData: BirthFormPayload) => {
    setLoading(true);
    setProfile(formData);
    try {
      const res = await fetch(`${API_URL}/api/kundli`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const data = await res.json();
        setKundli(data);
      }
    } catch {
      // Keep local profile synced
    } finally {
      setLoading(false);
    }
  };

  // Compute Divisional D9 (Navamsa) & D10 (Dashamsha) approximations for visual chart comparison
  const d9Planets = kundli.planets.map((p) => {
    const baseIdx = ZODIAC_ORDER.indexOf(p.sign);
    const navamsaPada = Math.floor(p.degree / 3.3333);
    const d9Sign = ZODIAC_ORDER[(baseIdx * 9 + navamsaPada) % 12] || p.sign;
    return { ...p, sign: d9Sign };
  });

  const d10Planets = kundli.planets.map((p) => {
    const baseIdx = ZODIAC_ORDER.indexOf(p.sign);
    const dashamshaPart = Math.floor(p.degree / 3);
    const d10Sign = ZODIAC_ORDER[(baseIdx * 10 + dashamshaPart) % 12] || p.sign;
    return { ...p, sign: d10Sign };
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Print Patrika Button */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
            <Compass className="w-4 h-4" /> Swiss Ephemeris Lahiri Ayanamsa Report
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            {kundli.profile.name} — Janam Kundli & Divisional Charts
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            DOB: {kundli.profile.dob} • Time: {kundli.profile.time} • Place: {kundli.profile.place}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          {/* North / South Indian Style Switcher */}
          <div className="flex bg-[#FDFBF7] p-1 rounded-xl border border-amber-200">
            <button
              type="button"
              onClick={() => setChartStyle("north")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                chartStyle === "north" ? "bg-amber-600 text-white" : "text-slate-600"
              }`}
            >
              North Indian
            </button>
            <button
              type="button"
              onClick={() => setChartStyle("south")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                chartStyle === "south" ? "bg-amber-600 text-white" : "text-slate-600"
              }`}
            >
              South Indian
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-amber-400" /> Print PDF Patrika
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 no-print">
        {[
          { key: "charts", label: "Divisional Charts (D1, D9, D10)" },
          { key: "planets", label: "Planetary Degrees & Nakshatras" },
          { key: "dasha", label: "Vimshottari Mahadasha" },
          { key: "dosha", label: "Dosha & Remedies Report" },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key as typeof activeTab)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === t.key
                ? "bg-amber-600 text-white shadow-2xs"
                : "bg-white border border-amber-200/80 text-slate-700 hover:bg-amber-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab 1: D1 Lagna, D9 Navamsa & D10 Career Charts */}
      {activeTab === "charts" && (
        <div className="grid md:grid-cols-3 gap-6">
          {chartStyle === "north" ? (
            <>
              <NorthIndianChart
                lagna={kundli.basicDetails.lagna}
                planets={kundli.planets}
                title="Lagna Chart (D1 — Body & Destiny)"
              />
              <NorthIndianChart
                lagna={kundli.basicDetails.rashi}
                planets={d9Planets}
                title="Navamsa Chart (D9 — Marriage & Dharma)"
              />
              <NorthIndianChart
                lagna={kundli.basicDetails.lagna}
                planets={d10Planets}
                title="Dashamsha Chart (D10 — Career & Fame)"
              />
            </>
          ) : (
            <>
              <SouthIndianChart
                lagna={kundli.basicDetails.lagna}
                planets={kundli.planets}
                title="Lagna Chart (D1 — Body & Destiny)"
              />
              <SouthIndianChart
                lagna={kundli.basicDetails.rashi}
                planets={d9Planets}
                title="Navamsa Chart (D9 — Marriage & Dharma)"
              />
              <SouthIndianChart
                lagna={kundli.basicDetails.lagna}
                planets={d10Planets}
                title="Dashamsha Chart (D10 — Career & Fame)"
              />
            </>
          )}
        </div>
      )}

      {/* Tab 2: Planetary Degrees */}
      {activeTab === "planets" && (
        <div className="bg-white rounded-3xl border border-amber-200/80 overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-amber-50 text-slate-900 font-extrabold text-xs uppercase">
                <tr>
                  <th className="px-5 py-3.5">Planet</th>
                  <th className="px-5 py-3.5">Rashi (Sign)</th>
                  <th className="px-5 py-3.5">Degree</th>
                  <th className="px-5 py-3.5">House</th>
                  <th className="px-5 py-3.5">Nakshatra</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {kundli.planets.map((p) => (
                  <tr key={p.name} className="hover:bg-amber-50/40">
                    <td className="px-5 py-3 font-bold text-slate-900">{p.name}</td>
                    <td className="px-5 py-3">{p.sign}</td>
                    <td className="px-5 py-3 font-mono text-amber-800">{p.degree}°</td>
                    <td className="px-5 py-3">House {p.house}</td>
                    <td className="px-5 py-3">{p.nakshatra}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          p.isRetrograde ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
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

      {/* Tab 3: Vimshottari Mahadasha */}
      {activeTab === "dasha" && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
          <h2 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" /> Vimshottari Mahadasha Periods
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {(kundli.dasha?.mahadashas || []).map((d, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#FDFBF7] border border-amber-200/80">
                <div className="font-extrabold text-base text-slate-900">{d.planet} Mahadasha</div>
                <div className="text-xs font-mono text-amber-800 mt-1">
                  {d.startDate} → {d.endDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Dosha & Remedies */}
      {activeTab === "dosha" && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-amber-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600" /> Manglik (Kuja) Dosha Analysis
              </h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  kundli.dosha.manglik.isPresent
                    ? "bg-rose-100 text-rose-800"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {kundli.dosha.manglik.isPresent ? "Present" : "No Manglik Dosha"}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {kundli.dosha.manglik.description ||
                "Mars placement from Lagna, Moon, and Venus is balanced for harmonious married life."}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-amber-200/80 space-y-2">
            <h3 className="font-extrabold text-base text-slate-900">Kaal Sarp & Sade Sati Check</h3>
            <p className="text-xs text-slate-600">
              Kaal Sarp Yoga:{" "}
              <strong>{kundli.dosha.kaalSarp?.isPresent ? kundli.dosha.kaalSarp.type : "Absent (Free from Dosha)"}</strong>
            </p>
            <p className="text-xs text-slate-600">
              Saturn Sade Sati:{" "}
              <strong>{kundli.dosha.sadeSati?.isPresent ? kundli.dosha.sadeSati.phase : "Not in Peak Phase"}</strong>
            </p>
          </div>
        </div>
      )}

      {/* Edit / Recalculate Chart Form */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 no-print">
        <KundliBirthForm
          title="Recalculate or Generate New Kundli"
          buttonLabel="Update Active Chart"
          initialValues={profile}
          loading={loading}
          onSubmit={handleGenerate}
        />
      </div>
    </main>
  );
}
