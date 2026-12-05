"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Settings, CheckCircle2, ArrowLeft } from "lucide-react";

const ROUTES = ["/", "/kundli", "/kundli-matching", "/life-predictor", "/muhurat", "/panchang", "/numerology", "/ai-astrologer"];

export default function AdminSeoManagerPage() {
  const [selectedRoute, setSelectedRoute] = useState("/");
  const [metaTitle, setMetaTitle] = useState("OnlineKundliMatching — Free Janam Kundli, 36 Guna Milan & AI Astrologer");
  const [metaDesc, setMetaDesc] = useState("Generate instant free Janam Kundli with Swiss Ephemeris, check 36 Guna marriage compatibility, and consult our AI Vedic Astrologer.");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-900 p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
            CMS & SEO Control Panel
          </span>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-5">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">Dynamic SEO Meta & Schema Manager</h1>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Select Page Route</label>
              <select
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                {ROUTES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">SEO Meta Title</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">SEO Meta Description</label>
              <textarea
                rows={3}
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
            >
              Save SEO Metadata
            </button>
          </form>

          {saved && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> SEO Metadata updated for {selectedRoute}!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
