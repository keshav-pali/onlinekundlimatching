"use client";

import React, { useState } from "react";
import { Clock, CheckCircle2, Loader2 } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function BirthTimeFinderPage() {
  const { profile, kundli } = useKundli();
  const [eventYear, setEventYear] = useState("2022");
  const [eventType, setEventType] = useState("Career Breakthrough / First Job");
  const [note, setNote] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Birth time rectification check for ${profile.name} (recorded time ${profile.time}, ${kundli.basicDetails.lagna} Lagna, ${kundli.basicDetails.rashi} Rashi, ${kundli.basicDetails.nakshatra} Nakshatra) around milestone "${eventType}" in ${eventYear}. Give a concise Vedic assessment.`,
          kundli,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setNote(data.reply || null);
      }
    } catch {
      setNote(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <Clock className="w-3.5 h-3.5" /> Vedic Nashta Jataka & Kunda Rectification (:5001)
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Birth Time Rectification</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Verify or fine-tune <strong>{profile.name}&apos;s</strong> recorded birth time (<strong>{profile.time}</strong>) using a major past life milestone.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Major Life Event</label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option>Career Breakthrough / First Job</option>
              <option>Marriage / Engagement</option>
              <option>Relocation / Foreign Travel</option>
              <option>Higher Education Graduation</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Year of Event</label>
            <input
              type="number"
              value={eventYear}
              onChange={(e) => setEventYear(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleVerify}
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Checking Alignment...</> : "Verify Rectified Birth Time"}
        </button>
      </div>

      {note !== null && (
        <div className="bg-white p-6 rounded-3xl border border-emerald-300 space-y-2">
          <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-base">
            <CheckCircle2 className="w-5 h-5" /> Recorded Time: {profile.time} • {eventType} ({eventYear})
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {note ||
              `Your ${eventType} in ${eventYear} aligns with your ${kundli.basicDetails.lagna} Ascendant and ${kundli.basicDetails.nakshatra} Nakshatra.`}
          </p>
        </div>
      )}
    </main>
  );
}
