"use client";

import React, { useState } from "react";
import { HeartHandshake, CheckCircle2, AlertTriangle, Sparkles, Loader2 } from "lucide-react";
import mockMatching from "@/data/mockMatching.json";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface AshtakootRow {
  koot: string;
  area: string;
  obtained: number;
  max: number;
}

interface MatchingState {
  totalScore: number;
  maxScore: number;
  verdict: string;
  manglikComparison: {
    boyManglik: boolean;
    girlManglik: boolean;
    compatible: boolean;
  };
  ashtakoota: AshtakootRow[];
}

export default function KundliMatchingPage() {
  const [boy, setBoy] = useState({ name: "Rahul", dob: "1998-08-15", time: "10:30:00", place: "New Delhi, India" });
  const [girl, setGirl] = useState({ name: "Priya", dob: "2000-03-22", time: "14:15:00", place: "Mumbai, India" });
  const [result, setResult] = useState<MatchingState>(mockMatching as MatchingState);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/api/matching`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ boy, girl }),
      });
      if (!res.ok) throw new Error(`Matching API failed (${res.status})`);
      const liveData = await res.json();
      setResult({
        ...mockMatching,
        ...liveData,
        manglikComparison: {
          ...mockMatching.manglikComparison,
          ...(liveData.manglikComparison || {}),
        },
        ashtakoota: Array.isArray(liveData.ashtakoota) ? liveData.ashtakoota : mockMatching.ashtakoota,
      });
    } catch {
      setErrorMsg("Backend (:5001) se live matching nahi ho paayi — showing fallback comparison.");
      setResult((prev) => ({ ...prev }));
    } finally {
      setLoading(false);
    }
  };

  const scorePercent = Math.round((result.totalScore / (result.maxScore || 36)) * 100);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 mb-3">
          <HeartHandshake className="w-3.5 h-3.5" /> Ashtakoota 36 Guna Milan
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
          Online Kundli Matching for Marriage
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Compare Boy and Girl birth charts across all 8 Vedic Koots (Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi) along with Manglik Dosha check.
        </p>
        {errorMsg && <p className="text-xs font-semibold text-rose-600 mt-2">{errorMsg}</p>}
      </div>

      <form onSubmit={handleMatch} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm mb-10">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 p-5 rounded-2xl bg-sky-50/50 border border-sky-100">
            <h2 className="font-bold text-lg text-sky-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-600" /> Boy&apos;s Birth Details
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={boy.name}
                onChange={(e) => setBoy({ ...boy, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={boy.dob}
                  onChange={(e) => setBoy({ ...boy, dob: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Birth Time</label>
                <input
                  type="time"
                  step="1"
                  value={boy.time}
                  onChange={(e) => setBoy({ ...boy, time: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Birth Place</label>
              <input
                type="text"
                value={boy.place}
                onChange={(e) => setBoy({ ...boy, place: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                required
              />
            </div>
          </div>

          <div className="space-y-4 p-5 rounded-2xl bg-rose-50/50 border border-rose-100">
            <h2 className="font-bold text-lg text-rose-900 flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-rose-600" /> Girl&apos;s Birth Details
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={girl.name}
                onChange={(e) => setGirl({ ...girl, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={girl.dob}
                  onChange={(e) => setGirl({ ...girl, dob: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Birth Time</label>
                <input
                  type="time"
                  step="1"
                  value={girl.time}
                  onChange={(e) => setGirl({ ...girl, time: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Birth Place</label>
              <input
                type="text"
                value={girl.place}
                onChange={(e) => setGirl({ ...girl, place: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                required
              />
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-sm transition inline-flex items-center gap-2 cursor-pointer"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Calculating Milan...</> : "Match Kundli Now (36 Guna Report)"}
          </button>
        </div>
      </form>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Compatibility Score</span>
          <div className="text-5xl font-extrabold text-rose-600">
            {result.totalScore} <span className="text-xl text-slate-400 font-semibold">/ {result.maxScore}</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div className="bg-rose-600 h-full rounded-full" style={{ width: `${scorePercent}%` }} />
          </div>
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-sm font-bold">
            <CheckCircle2 className="w-4 h-4" /> {result.verdict}
          </div>

          <div className="pt-4 border-t border-slate-100 text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">{boy.name} Manglik:</span>
              <span className="font-semibold">{result.manglikComparison.boyManglik ? "Yes" : "No"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{girl.name} Manglik:</span>
              <span className="font-semibold">{result.manglikComparison.girlManglik ? "Yes" : "No"}</span>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 text-amber-900 flex items-start gap-2 mt-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                {result.manglikComparison.compatible
                  ? "Manglik status matches well between both charts."
                  : "Manglik mismatch detected — consult AI Astrologer for remedies."}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 font-bold text-slate-900">
            Ashtakoota Guna Breakdown ({boy.name} & {girl.name})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3">Koot</th>
                  <th className="px-6 py-3">Life Area</th>
                  <th className="px-6 py-3 text-right">Obtained</th>
                  <th className="px-6 py-3 text-right">Max</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {result.ashtakoota.map((row) => (
                  <tr key={row.koot} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-semibold text-slate-900">{row.koot}</td>
                    <td className="px-6 py-3.5 text-slate-600">{row.area}</td>
                    <td className="px-6 py-3.5 text-right font-bold text-rose-600">{row.obtained}</td>
                    <td className="px-6 py-3.5 text-right text-slate-500">{row.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
