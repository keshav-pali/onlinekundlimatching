"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Calendar, Sun, AlertCircle, Sparkles, Loader2 } from "lucide-react";
import mockPanchang from "@/data/mockPanchang.json";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface PanchangState {
  date: string;
  place: string;
  vara: string;
  paksha: string;
  tithi: string;
  nakshatra: string;
  yoga: string;
  sunrise: string;
  sunset: string;
  rahuKaal: string;
  abhijitMuhurat: string;
}

export default function PanchangPage() {
  const { profile } = useKundli();
  const [date, setDate] = useState(mockPanchang.date);
  const [place, setPlace] = useState(profile.place || mockPanchang.place);
  const [panchang, setPanchang] = useState<PanchangState>(mockPanchang as PanchangState);
  const [loading, setLoading] = useState(false);
  const [statusNote, setStatusNote] = useState<string>("");

  const fetchPanchang = useCallback(async (targetDate: string, targetPlace: string) => {
    setLoading(true);
    setStatusNote("");
    try {
      const res = await fetch(`${API_URL}/api/panchang`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: targetDate,
          place: targetPlace,
          latitude: profile.latitude,
          longitude: profile.longitude,
          timezone: profile.timezone || "Asia/Kolkata",
        }),
      });
      if (!res.ok) throw new Error(`API failed (${res.status})`);
      const liveData = await res.json();
      setPanchang({
        ...mockPanchang,
        ...liveData,
        date: liveData.date || targetDate,
        place: liveData.place || targetPlace,
      });
      setStatusNote("Live Swiss Ephemeris Panchang (:5001)");
    } catch {
      setPanchang((prev) => ({ ...prev, date: targetDate, place: targetPlace }));
      setStatusNote("Backend (:5001) reachable nahi tha — showing cached/default Panchang.");
    } finally {
      setLoading(false);
    }
  }, [profile.latitude, profile.longitude, profile.timezone]);

  useEffect(() => {
    fetchPanchang(date, place);
  }, [fetchPanchang]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchPanchang(date, place);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-3">
          <Calendar className="w-3.5 h-3.5" /> Hindu Vedic Calendar
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Today&apos;s Daily Panchang & Shubh Muhurat
        </h1>
        <p className="text-slate-600 text-sm">
          Check daily Tithi, Nakshatra, Yoga, Sunrise/Sunset timings, Abhijit Muhurat, and Rahu Kaal.
        </p>
        {statusNote && (
          <p className="text-xs font-medium text-emerald-700 mt-2">{statusNote}</p>
        )}
      </div>

      <form onSubmit={handleUpdate} className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Select Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
        </div>
        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Location</label>
          <input type="text" value={place} onChange={(e) => setPlace(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
        </div>
        <button type="submit" disabled={loading} className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Loading...</> : "Get Panchang"}
        </button>
      </form>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{panchang.place}</h2>
              <p className="text-xs text-slate-500">{panchang.date} • {panchang.vara}</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">{panchang.paksha}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50">
              <span className="text-xs text-slate-500 block">Tithi</span>
              <span className="font-bold text-slate-900 text-base">{panchang.tithi}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50">
              <span className="text-xs text-slate-500 block">Nakshatra</span>
              <span className="font-bold text-slate-900 text-base">{panchang.nakshatra}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50">
              <span className="text-xs text-slate-500 block">Yoga</span>
              <span className="font-bold text-slate-900 text-base">{panchang.yoga}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50">
              <span className="text-xs text-slate-500 block">Vara (Day)</span>
              <span className="font-bold text-slate-900 text-base">{panchang.vara}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3 text-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-500" /> Sun & Moon Timings
            </h3>
            <div className="flex justify-between">
              <span className="text-slate-500">Sunrise</span>
              <span className="font-semibold">{panchang.sunrise}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Sunset</span>
              <span className="font-semibold">{panchang.sunset}</span>
            </div>
          </div>

          <div className="bg-emerald-50 p-5 rounded-3xl border border-emerald-200 space-y-1">
            <span className="text-xs font-bold uppercase text-emerald-800 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Shubh Muhurat (Abhijit)
            </span>
            <p className="text-lg font-extrabold text-emerald-950">{panchang.abhijitMuhurat}</p>
          </div>

          <div className="bg-rose-50 p-5 rounded-3xl border border-rose-200 space-y-1">
            <span className="text-xs font-bold uppercase text-rose-800 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> Inauspicious (Rahu Kaal)
            </span>
            <p className="text-lg font-extrabold text-rose-950">{panchang.rahuKaal}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
