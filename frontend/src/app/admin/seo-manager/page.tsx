"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Save, Globe, FileText, ArrowLeft, CheckCircle2 } from "lucide-react";

interface SeoEntry {
  id: string;
  pageName: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1Heading: string;
  bodyContent: string;
}

const INITIAL_PAGES: SeoEntry[] = [
  {
    id: "1",
    pageName: "Home Page",
    slug: "/",
    metaTitle: "Online Kundli Matching | Free Janam Kundli & AI Astrologer",
    metaDescription: "Generate free Janam Kundli, check 36 Guna Kundli Matching for marriage, Daily Panchang, and consult our AI Vedic Astrologer.",
    h1Heading: "Instant Free Janam Kundli, Matchmaking & AI Predictions",
    bodyContent: "Accurate Vedic calculations powered by Swiss Ephemeris Lahiri Ayanamsa.",
  },
  {
    id: "2",
    pageName: "Kundli Matching",
    slug: "/kundli-matching",
    metaTitle: "Free Kundli Matching by Name & DOB | 36 Guna Milan Online",
    metaDescription: "Check marriage compatibility with Ashtakoota 36 Guna Milan and Manglik Dosha analysis online for free.",
    h1Heading: "Online Kundli Matching for Marriage",
    bodyContent: "Compare Boy and Girl horoscopes across Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi.",
  },
  {
    id: "3",
    pageName: "Daily Panchang",
    slug: "/panchang",
    metaTitle: "Today's Panchang, Tithi, Nakshatra & Shubh Muhurat",
    metaDescription: "Check accurate Hindu Daily Panchang, Abhijit Muhurat, Rahu Kaal, Sunrise and Sunset timings for your city.",
    h1Heading: "Today's Daily Panchang & Shubh Muhurat",
    bodyContent: "Daily Vedic calendar calculations for auspicious rituals and events.",
  },
];

export default function SeoCmsManagerPage() {
  const [pages, setPages] = useState<SeoEntry[]>(INITIAL_PAGES);
  const [selectedId, setSelectedId] = useState<string>("1");
  const [savedToast, setSavedToast] = useState(false);

  const currentPage = pages.find((p) => p.id === selectedId) || pages[0];

  const updateField = (field: keyof SeoEntry, value: string) => {
    setPages((prev) =>
      prev.map((p) => (p.id === currentPage.id ? { ...p, [field]: value } : p))
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-amber-400" />
          <span className="font-bold text-lg">OnlineKundliMatching — SEO & Content CMS</span>
        </div>
        <Link href="/" className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Live Site
        </Link>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid md:grid-cols-12 gap-6">
        {/* Page Selector */}
        <aside className="md:col-span-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2 h-fit">
          <h2 className="text-xs font-bold uppercase text-slate-400 px-2 pb-1">Website Pages</h2>
          {pages.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left px-3.5 py-3 rounded-xl text-sm flex items-center justify-between transition cursor-pointer ${
                p.id === currentPage.id
                  ? "bg-amber-50 text-amber-900 font-bold border border-amber-200"
                  : "hover:bg-slate-50 text-slate-700"
              }`}
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-600" /> {p.pageName}
              </span>
              <span className="text-xs text-slate-400">{p.slug}</span>
            </button>
          ))}
        </aside>

        {/* SEO & Content Editor */}
        <form onSubmit={handleSave} className="md:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">Edit SEO & Content: {currentPage.pageName}</h1>
              <p className="text-xs text-slate-500">URL Slug: {currentPage.slug}</p>
            </div>
            {savedToast && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" /> SEO Metadata Saved!
              </span>
            )}
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label className="font-semibold text-slate-700 uppercase">Meta Title (Google Search Title)</label>
              <span className={currentPage.metaTitle.length > 60 ? "text-rose-600" : "text-slate-400"}>
                {currentPage.metaTitle.length} / 60 chars
              </span>
            </div>
            <input
              type="text"
              value={currentPage.metaTitle}
              onChange={(e) => updateField("metaTitle", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label className="font-semibold text-slate-700 uppercase">Meta Description</label>
              <span className={currentPage.metaDescription.length > 160 ? "text-rose-600" : "text-slate-400"}>
                {currentPage.metaDescription.length} / 160 chars
              </span>
            </div>
            <textarea
              rows={3}
              value={currentPage.metaDescription}
              onChange={(e) => updateField("metaDescription", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Page H1 Heading</label>
            <input
              type="text"
              value={currentPage.h1Heading}
              onChange={(e) => updateField("h1Heading", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">SEO Page Content</label>
            <textarea
              rows={4}
              value={currentPage.bodyContent}
              onChange={(e) => updateField("bodyContent", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          {/* Google SERP Live Preview */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400">Live Google Search Preview</span>
            <p className="text-xs text-emerald-700">https://onlinekundlimatching.com{currentPage.slug}</p>
            <p className="text-base font-medium text-blue-700 hover:underline">{currentPage.metaTitle}</p>
            <p className="text-xs text-slate-600">{currentPage.metaDescription}</p>
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Save SEO & Page Content
          </button>
        </form>
      </main>
    </div>
  );
}
