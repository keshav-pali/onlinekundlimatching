"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, Plus, Sparkles, Loader2 } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
const STORAGE_KEY = "okm_astro_journal_notes_v1";

interface JournalItem {
  id: string;
  text: string;
  reflection?: string;
}

export default function AstroJournalPage() {
  const { kundli } = useKundli();
  const [entry, setEntry] = useState("");
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState<JournalItem[]>([
    {
      id: "init-1",
      text: "Felt super focused today during Moon transit in Taurus — completed project roadmap.",
    },
  ]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setNotes(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {}
  }, [notes]);

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = entry.trim();
    if (!text || loading) return;

    setLoading(true);
    let reflection = "";
    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Give a short 2-line Vedic transit reflection on this journal note: "${text}"`,
          kundli,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        reflection = data.reply || "";
      }
    } catch {}

    const newItem: JournalItem = {
      id: Date.now().toString(),
      text,
      reflection: reflection || undefined,
    };
    setNotes((prev) => [newItem, ...prev]);
    setEntry("");
    setLoading(false);
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <BookOpen className="w-3.5 h-3.5" /> Personal Transit & Reflection Log (:5001)
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Cosmic Astro Journal</h1>
        <p className="text-xs text-slate-500">
          Active Natal Moon: <strong>{kundli.basicDetails.rashi}</strong> ({kundli.basicDetails.nakshatra})
        </p>

        <form onSubmit={addNote} className="flex gap-2">
          <input
            type="text"
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            placeholder="Write today's reflection, mood, or milestone..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Save
          </button>
        </form>
      </div>

      <div className="space-y-3">
        {notes.map((n) => (
          <div key={n.id} className="bg-white p-4 rounded-2xl border border-amber-200/70 space-y-2">
            <p className="text-sm text-slate-800">{n.text}</p>
            {n.reflection && (
              <p className="text-xs text-amber-900 bg-amber-50/80 p-3 rounded-xl border border-amber-200/60 flex items-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span className="whitespace-pre-line">{n.reflection}</span>
              </p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
