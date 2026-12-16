"use client";

import React, { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

function BlogArticleContent() {
  const params = useParams<{ slug: string }>();
  const slugParam = params?.slug || "";
  const staticPost = BLOG_POSTS.find((p) => p.slug === slugParam);

  const [cmsArticle, setCmsArticle] = useState<{
    title: string;
    category: string;
    readTime: string;
    content: string[];
  } | null>(null);

  useEffect(() => {
    if (staticPost || !slugParam) return;
    let active = true;
    async function loadSingleCms() {
      try {
        const res = await fetch(`${API_URL}/api/cms/seo/blog%2F${encodeURIComponent(slugParam)}`);
        if (!res.ok) return;
        const data = await res.json();
        const p = data.page;
        if (active && p) {
          const paragraphs = String(p.content || p.metaDescription || "")
            .split(/\n+/)
            .map((s) => s.trim())
            .filter(Boolean);
          setCmsArticle({
            title: p.h1 || p.metaTitle || slugParam,
            category: "Transits",
            readTime: "4 min read",
            content: paragraphs.length > 0 ? paragraphs : ["Vedic astrology article."],
          });
        }
      } catch {}
    }
    loadSingleCms();
    return () => {
      active = false;
    };
  }, [slugParam, staticPost]);

  const post = staticPost || cmsArticle || BLOG_POSTS[0];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Vedic Library
      </Link>

      <article className="bg-white p-6 sm:p-10 rounded-3xl border border-amber-200/80 shadow-2xs space-y-5">
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900">{post.category}</span>
          <span className="text-slate-400">{post.readTime}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          {post.title}
        </h1>

        <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed pt-2">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-2xl bg-[#FDFBF7] border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" /> Want to check this in your own Kundli?
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              Generate your free Swiss Ephemeris chart or ask our AI Vedic Astrologer.
            </p>
          </div>
          <Link
            href="/kundli"
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0"
          >
            Check My Kundli →
          </Link>
        </div>
      </article>
    </main>
  );
}

export default function SingleBlogPage() {
  return (
    <Suspense
      fallback={
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="bg-white p-8 rounded-3xl border border-amber-200/80 text-xs font-bold text-slate-500">
            Loading Vedic article...
          </div>
        </main>
      }
    >
      <BlogArticleContent />
    </Suspense>
  );
}
