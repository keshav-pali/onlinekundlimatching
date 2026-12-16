"use client";

import React, { useState } from "react";
import { HelpCircle, Sparkles, Loader2 } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function HoraryPrashnaPage() {
  const { kundli } = useKundli();
  const [question, setQuestion] = useState("");
  const [prashnaNum, setPrashnaNum] = useState(27);
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePrashna = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Prashna Kundli Number #${prashnaNum}: ${question.trim()}. Give a concise, grounded Vedic horary reading.`,
          kundli,
        }),
      });
      if (!res.ok) throw new Error("AI request failed");
      const data = await res.json();
      setAnswer(data.reply || "No horary reading returned.");
    } catch {
      const isFavorable = prashnaNum % 2 === 1 || prashnaNum % 3 === 0;
      setAnswer(
        isFavorable
          ? `Prashna Number #${prashnaNum}: YES — Indicators favor positive movement on "${question}" with steady planning.`
          : `Prashna Number #${prashnaNum}: WAIT & PREPARE — Regarding "${question}", gather complete details before acting.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <HelpCircle className="w-3.5 h-3.5" /> KP & Vedic Prashna Kundli (:5001)
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Prashna Kundli (Horary Astrology)</h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Focus on one clear question, pick an intuitive number between 1 and 108, and cast a Prashna reading synced with your active chart.
        </p>

        <form onSubmit={handlePrashna} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Your Question</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. Will my new business partnership succeed?"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              Intuitive Prashna Number (1 – 108)
            </label>
            <input
              type="number"
              min={1}
              max={108}
              value={prashnaNum}
              onChange={(e) => setPrashnaNum(parseInt(e.target.value, 10) || 1)}
              className="w-36 px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Casting Prashna...</> : "Cast Prashna Chart & Get Answer"}
          </button>
        </form>
      </div>

      {answer && (
        <div className="bg-white p-6 rounded-3xl border border-amber-300 space-y-2">
          <div className="flex items-center gap-2 font-extrabold text-amber-800 text-sm">
            <Sparkles className="w-4 h-4" /> Prashna Verdict
          </div>
          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">{answer}</p>
        </div>
      )}
    </main>
  );
}
