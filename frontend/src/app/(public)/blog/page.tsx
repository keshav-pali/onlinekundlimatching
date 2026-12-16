"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Search } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface BlogCardItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
}

export default function BlogListPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [cmsPosts, setCmsPosts] = useState<BlogCardItem[]>([]);

  useEffect(() => {
    let active = true;
    async function loadCmsBlogs() {
      try {
        const res = await fetch(`${API_URL}/api/cms/seo`);
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !Array.isArray(data.pages)) return;
        const mapped: BlogCardItem[] = data.pages
          .filter((p: { slug?: string }) => typeof p.slug === "string" && p.slug.startsWith("/blog/"))
          .map((p: { slug: string; h1?: string; metaTitle?: string; metaDescription?: string }) => ({
            slug: p.slug.replace(/^\/blog\//, ""),
            title: p.h1 || p.metaTitle || "Vedic Guide",
            excerpt: p.metaDescription || "Read full Vedic astrology article.",
            category: "Transits",
            readTime: "4 min read",
          }));
        setCmsPosts(mapped);
      } catch {}
    }
    loadCmsBlogs();
    return () => {
      active = false;
    };
  }, []);

  const allPosts: BlogCardItem[] = [
    ...cmsPosts,
    ...BLOG_POSTS.filter((bp) => !cmsPosts.some((cp) => cp.slug === bp.slug)),
  ];

  const categories = ["All", "Matchmaking", "Dosha & Remedies", "Divisional Charts", "Transits"];
  const filtered = allPosts.filter((post) => {
    const matchCat = cat === "All" || post.category === cat;
    const matchQuery =
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-2xs space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase">
          <BookOpen className="w-4 h-4" /> Vedic Jyotish Knowledge Library
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Vedic Astrology Guides, Matchmaking & Remedies
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-amber-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles on Guna Milan, Manglik, Navamsa, Sade Sati..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  cat === c
                    ? "bg-amber-600 text-white"
                    : "bg-[#FDFBF7] border border-amber-200 text-slate-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-white p-6 rounded-3xl border border-amber-200/80 hover:border-amber-500 shadow-2xs hover:shadow-md transition flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  {post.category}
                </span>
                <span className="text-slate-400">{post.readTime}</span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-700 transition">
                {post.title}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">{post.excerpt}</p>
            </div>
            <div className="pt-3 border-t border-slate-100 text-xs font-bold text-amber-700 inline-flex items-center gap-1">
              Read Full Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
