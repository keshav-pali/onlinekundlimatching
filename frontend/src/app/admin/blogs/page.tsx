"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { BookOpen, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface BlogCmsItem {
  _id?: string;
  slug: string;
  h1?: string;
  metaTitle?: string;
  metaDescription?: string;
  content?: string;
}

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<BlogCmsItem[]>([]);
  const [postSlug, setPostSlug] = useState("vedic-navamsa-guide");
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const loadBlogs = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/cms/seo`);
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data.pages)
          ? data.pages.filter((p: BlogCmsItem) => p.slug?.startsWith("/blog/"))
          : [];
        setBlogs(list);
      }
    } catch {}
  }, []);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = postSlug.trim().replace(/^\/?blog\//, "").replace(/^\/+/, "");
    if (!cleanSlug) return;
    setSaving(true);
    setSavedMsg("");
    try {
      const fullSlug = `/blog/${cleanSlug}`;
      const res = await fetch(`${API_URL}/api/cms/seo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: fullSlug,
          h1: title.trim(),
          metaTitle: title.trim(),
          metaDescription: excerpt.trim(),
          content: body.trim(),
        }),
      });
      if (!res.ok) throw new Error("Publish failed");
      setSavedMsg(`Published ${fullSlug} to MongoDB Atlas.`);
      await loadBlogs();
    } catch {
      setSavedMsg("Could not publish blog post.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-900 p-6 sm:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/blog" className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> View Public Blog
          </Link>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
            CMS Blog Editor (:5001)
          </span>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 space-y-5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">CMS Blog Post Publisher</h1>
          </div>

          <form onSubmit={handlePublish} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Article Slug</label>
                <input
                  type="text"
                  value={postSlug}
                  onChange={(e) => setPostSlug(e.target.value)}
                  placeholder="e.g. vedic-navamsa-guide"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Article Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Understanding Navamsa D9 Chart"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Short Excerpt</label>
              <input
                type="text"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Summary shown on blog cards..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Article Body</label>
              <textarea
                rows={5}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write full article content..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Publishing...</> : "Publish Blog Post"}
            </button>
          </form>

          {savedMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> {savedMsg}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-3xl border border-amber-200/80 space-y-3">
          <h2 className="font-extrabold text-base text-slate-900">CMS Blog Entries ({blogs.length})</h2>
          <div className="space-y-2">
            {blogs.map((b) => (
              <div
                key={b._id || b.slug}
                className="p-3.5 rounded-2xl bg-[#FDFBF7] border border-amber-200/70 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-bold text-xs text-amber-800">{b.slug}</div>
                  <div className="font-extrabold text-sm text-slate-900">{b.h1 || b.metaTitle || "Untitled Post"}</div>
                </div>
                <Link href={b.slug} className="text-xs font-bold text-amber-700 hover:underline">
                  Open →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
