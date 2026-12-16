"use client";

import React, { useState } from "react";
import { Moon, Sparkles, Loader2 } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function DreamInterpreterPage() {
  const { kundli } = useKundli();
  const [dream, setDream] = useState("");
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInterpret = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = dream.trim();
    if (!text || loading) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Interpret this dream according to Vedic Swapna Shastra, planetary symbolism, and a practical remedy: "${text}"`,
          kundli,
        }),
      });
      if (!res.ok) throw new Error("Failed dream reading");
      const data = await res.json();
      setAnalysis(data.reply || "No dream interpretation returned.");
    } catch {
      setAnalysis(
        `Swapna Shastra Note (${kundli.basicDetails.rashi} Moon, ${kundli.basicDetails.nakshatra}): "${text}" reflects active subconscious & 12th-house lunar processing. Keep a calm evening routine and chant a peaceful mantra before sleep.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <Moon className="w-3.5 h-3.5" /> Vedic Swapna Shastra & AI (:5001)
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          AI Dream Interpreter (Swapna Shastra)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Analyzing subconscious symbols alongside <strong>{kundli.profile.name}&apos;s</strong> natal Moon in{" "}
          <strong>{kundli.basicDetails.rashi}</strong> ({kundli.basicDetails.nakshatra}).
        </p>

        <form onSubmit={handleInterpret} className="space-y-4">
          <textarea
            rows={4}
            value={dream}
            onChange={(e) => setDream(e.target.value)}
            placeholder="Describe your dream in detail (e.g. flying over a river, temple bells, climbing a mountain)..."
            className="w-full p-4 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Decoding Dream...</> : "Decode Dream Meaning"}
          </button>
        </form>
      </div>

      {analysis && (
        <div className="bg-white p-6 rounded-3xl border border-amber-300 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 font-extrabold text-amber-800 text-sm">
            <Sparkles className="w-4 h-4" /> Swapna Shastra Interpretation
          </div>
          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">{analysis}</p>
        </div>
      )}
    </main>
  );
}
