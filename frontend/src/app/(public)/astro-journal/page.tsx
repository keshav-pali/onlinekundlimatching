"use client";

import React, { useState } from "react";
import { BookOpen, Plus } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

export default function AstroJournalPage() {
  const { kundli } = useKundli();
  const [entry, setEntry] = useState("");
  const [notes, setNotes] = useState<string[]>([
    "Felt super focused today during Moon transit in Taurus — completed project roadmap.",
  ]);

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entry.trim()) return;
    setNotes([entry.trim(), ...notes]);
    setEntry("");
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <BookOpen className="w-3.5 h-3.5" /> Personal Transit & Reflection Log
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
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Save
          </button>
        </form>
      </div>

      <div className="space-y-3">
        {notes.map((n, idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl border border-amber-200/70 text-sm text-slate-800">
            {n}
          </div>
        ))}
      </div>
    </main>
  );
}
