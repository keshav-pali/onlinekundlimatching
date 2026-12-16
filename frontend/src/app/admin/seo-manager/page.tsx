"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Settings, CheckCircle2, ArrowLeft, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
const ROUTES = [
  "/",
  "/kundli",
  "/kundli-matching",
  "/life-predictor",
  "/muhurat",
  "/panchang",
  "/numerology",
  "/ai-astrologer",
];

export default function AdminSeoManagerPage() {
  const [selectedRoute, setSelectedRoute] = useState("/kundli");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [h1, setH1] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const loadSeoForRoute = useCallback(async (route: string) => {
    setLoading(true);
    setErrorMsg("");
    setSavedMsg("");
    try {
      const slugPath = route === "/" ? "" : route.replace(/^\/+/, "");
      const url = slugPath
        ? `${API_URL}/api/cms/seo/${encodeURIComponent(slugPath)}`
        : `${API_URL}/api/cms/seo`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const page = data.page || (Array.isArray(data.pages) ? data.pages.find((p: { slug?: string }) => p.slug === route) : null);
        if (page) {
          setMetaTitle(page.metaTitle || "");
          setMetaDesc(page.metaDescription || "");
          setH1(page.h1 || "");
          return;
        }
      }
      setMetaTitle("");
      setMetaDesc("");
      setH1("");
    } catch {
      setErrorMsg("Backend (:5001) se SEO data load nahi ho paya.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSeoForRoute(selectedRoute);
  }, [selectedRoute, loadSeoForRoute]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/api/cms/seo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: selectedRoute,
          metaTitle,
          metaDescription: metaDesc,
          h1,
        }),
      });
      if (!res.ok) throw new Error(`Save failed (${res.status})`);
      setSavedMsg(`MongoDB mein save ho gaya: ${selectedRoute}`);
    } catch {
      setErrorMsg("SEO metadata save karne mein error aaya.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-900 p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
            CMS & SEO Control Panel (:5001)
          </span>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-amber-600" />
              <h1 className="text-2xl font-extrabold text-slate-900">Dynamic SEO Meta & Schema Manager</h1>
            </div>
            {loading && <Loader2 className="w-4 h-4 animate-spin text-amber-600" />}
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
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Page H1 Heading</label>
              <input
                type="text"
                value={h1}
                onChange={(e) => setH1(e.target.value)}
                placeholder="e.g., Free Online Janam Kundli"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">SEO Meta Title</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="e.g., Free Janam Kundli Online - OnlineKundliMatching"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">SEO Meta Description</label>
              <textarea
                rows={3}
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                placeholder="Enter meta description..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : "Save SEO Metadata"}
            </button>
          </form>

          {savedMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> {savedMsg}
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800">
              {errorMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
