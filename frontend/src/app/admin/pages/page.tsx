"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { FileText, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface CmsPageItem {
  _id?: string;
  slug: string;
  title?: string;
  h1?: string;
  metaTitle?: string;
  metaDescription?: string;
  content?: string;
}

export default function AdminPages() {
  const [pages, setPages] = useState<CmsPageItem[]>([]);
  const [slug, setSlug] = useState("/about-vedic-jyotish");
  const [h1, setH1] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const loadPages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/cms/seo`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.pages)) setPages(data.pages);
      }
    } catch {}
    finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPages();
  }, [loadPages]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slug.trim()) return;
    setSaving(true);
    setStatusMsg("");
    try {
      const normalizedSlug = slug.trim().startsWith("/") ? slug.trim() : `/${slug.trim()}`;
      const res = await fetch(`${API_URL}/api/cms/seo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: normalizedSlug,
          h1: h1.trim(),
          metaTitle: metaTitle.trim(),
          metaDescription: metaDescription.trim(),
          content: content.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed to save page");
      setStatusMsg(`Saved ${normalizedSlug} to MongoDB Atlas.`);
      await loadPages();
    } catch {
      setStatusMsg("Failed to save CMS page.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-900 p-6 sm:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/admin/seo-manager" className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> SEO Manager
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
            CMS Pages Manager (:5001)
          </span>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-5">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">CMS Pages Editor</h1>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Page Slug</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Heading (H1)</label>
                <input
                  type="text"
                  value={h1}
                  onChange={(e) => setH1(e.target.value)}
                  placeholder="Page heading"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Meta Title</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Meta Description</label>
              <input
                type="text"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Page Body Content</label>
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write page content..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : "Save CMS Page"}
            </button>
          </form>

          {statusMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> {statusMsg}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-3xl border border-amber-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-base text-slate-900">Saved CMS Entries ({pages.length})</h2>
            {loading && <Loader2 className="w-4 h-4 animate-spin text-amber-600" />}
          </div>
          <div className="space-y-2">
            {pages.map((p) => (
              <div
                key={p._id || p.slug}
                onClick={() => {
                  setSlug(p.slug);
                  setH1(p.h1 || "");
                  setMetaTitle(p.metaTitle || "");
                  setMetaDescription(p.metaDescription || "");
                  setContent(p.content || "");
                }}
                className="p-3.5 rounded-2xl bg-[#FDFBF7] border border-amber-200/70 hover:border-amber-400 cursor-pointer flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-bold text-xs text-amber-800">{p.slug}</div>
                  <div className="font-extrabold text-sm text-slate-900">{p.h1 || p.metaTitle || "Untitled Page"}</div>
                </div>
                <span className="text-[11px] font-bold text-slate-500">Click to Edit</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
