"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowUp,
  Compass,
  ShieldCheck,
  ArrowRight,
  HeartHandshake,
  Calendar,
  Bot,
  Sun,
  Moon,
} from "lucide-react";
import NorthIndianChart from "@/components/charts/NorthIndianChart";
import KundliBirthForm, { BirthFormPayload } from "@/components/forms/KundliBirthForm";
import CosmicStoryArt from "@/components/ui/CosmicStoryArt";
import { useKundli } from "@/context/KundliContext";
import { ASTRO_TOOLS } from "@/data/toolsCatalog";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const STORY_CARDS: {
  question: string;
  subtitle: string;
  tag: string;
  gradient: string;
  artType: "love" | "career" | "travel" | "predictor";
}[] = [
  {
    question: "Tell me about my romantic life & marriage timing",
    subtitle: "7th House, Venus & Navamsa D9 check",
    tag: "Love & Marriage",
    gradient: "from-rose-700 via-purple-800 to-slate-900",
    artType: "love",
  },
  {
    question: "Which career path & business suits my Kundli best?",
    subtitle: "10th House, Sun, Saturn & Amatyakaraka",
    tag: "Career & Wealth",
    gradient: "from-amber-600 via-orange-700 to-slate-900",
    artType: "career",
  },
  {
    question: "Will I get foreign education or settle abroad?",
    subtitle: "9th & 12th House Rahu-Moon Yoga",
    tag: "Foreign & Travel",
    gradient: "from-sky-600 via-indigo-800 to-slate-900",
    artType: "travel",
  },
  {
    question: "What does my current Mahadasha say about 2026?",
    subtitle: "Vimshottari Dasha & Jupiter Transit",
    tag: "Life Predictor",
    gradient: "from-emerald-600 via-teal-800 to-slate-900",
    artType: "predictor",
  },
];

const ZODIAC_SIGNS = [
  { name: "Aries", hindi: "मेष", symbol: "♈" },
  { name: "Taurus", hindi: "वृषभ", symbol: "♉" },
  { name: "Gemini", hindi: "मिथुन", symbol: "♊" },
  { name: "Cancer", hindi: "कर्क", symbol: "♋" },
  { name: "Leo", hindi: "सिंह", symbol: "♌" },
  { name: "Virgo", hindi: "कन्या", symbol: "♍" },
  { name: "Libra", hindi: "तुला", symbol: "♎" },
  { name: "Scorpio", hindi: "वृश्चिक", symbol: "♏" },
  { name: "Sagittarius", hindi: "धनु", symbol: "♐" },
  { name: "Capricorn", hindi: "मकर", symbol: "♑" },
  { name: "Aquarius", hindi: "कुंभ", symbol: "♒" },
  { name: "Pisces", hindi: "मीन", symbol: "♓" },
];

export default function HomePage() {
  const router = useRouter();
  const { profile, setProfile, kundli, setKundli } = useKundli();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAskAI = (q: string) => {
    const query = q.trim();
    if (!query) return;
    router.push(`/ai-astrologer?q=${encodeURIComponent(query)}`);
  };

  const handleGenerate = async (formData: BirthFormPayload) => {
    setLoading(true);
    setProfile(formData);
    try {
      const res = await fetch(`${API_URL}/api/kundli`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("API failed");
      const liveData = await res.json();
      setKundli(liveData);
    } catch {
      alert("Backend API (port 5001) se connection nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-12">
      {/* 1. SACRED-VEDIC HERO SECTION (Warm Ivory + Golden Mandala + Animated Cards) */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-[#FFFBF2] to-amber-50/90 text-slate-900 p-6 sm:p-12 shadow-sm border border-amber-200/80">
        {/* Ambient Golden Glows */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-orange-200/25 blur-3xl" />

        {/* Rotating Sacred Zodiac Mandala SVG */}
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute right-[-60px] top-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] text-amber-500/15 animate-spin-slow"
          fill="none"
        >
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="155" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="1" />
          <polygon points="200,20 355,290 45,290" stroke="currentColor" strokeWidth="1" />
          <polygon points="200,380 355,110 45,110" stroke="currentColor" strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx * 30 * Math.PI) / 180;
            const x1 = 200 + 110 * Math.cos(angle);
            const y1 = 200 + 110 * Math.sin(angle);
            const x2 = 200 + 190 * Math.cos(angle);
            const y2 = 200 + 190 * Math.sin(angle);
            return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
          })}
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-amber-900 font-semibold">Active Chart:</span>
            <span className="font-extrabold text-slate-900">{kundli.profile.name}</span>
            <span className="text-amber-400">•</span>
            <span className="text-emerald-700 font-bold">
              {kundli.basicDetails.lagna} Lagna • {kundli.basicDetails.rashi} Rashi
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Instant Free Janam Kundli,{" "}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Matchmaking & AI Predictions
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Powered by Swiss Ephemeris Lahiri Ayanamsa calculations. Generate your birth chart, check 36 Guna Milan, and chat with your personal AI Vedic Astrologer.
          </p>

          {/* Clean Ask Anything AI Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAI(prompt);
            }}
            className="max-w-2xl mx-auto flex items-center gap-2 p-2 pl-5 rounded-full bg-white border border-amber-300/90 focus-within:border-amber-600 focus-within:ring-4 focus-within:ring-amber-500/10 shadow-md transition"
          >
            <Bot className="w-5 h-5 text-amber-600 shrink-0" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything: When will I get married? Best career for me?..."
              className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition"
            >
              <span>Ask AI</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#kundli-generator"
              className="px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm transition"
            >
              <Compass className="w-4 h-4" /> Free Janam Kundli
            </a>
            <Link
              href="/kundli-matching"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs inline-flex items-center gap-2 shadow-2xs transition"
            >
              <HeartHandshake className="w-4 h-4 text-rose-600" /> 36 Guna Kundli Milan
            </Link>
            <Link
              href="/panchang"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs inline-flex items-center gap-2 shadow-2xs transition"
            >
              <Calendar className="w-4 h-4 text-emerald-600" /> Today&apos;s Panchang
            </Link>
          </div>
        </div>

        {/* 4 Animated Cosmic Story Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {STORY_CARDS.map((card, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleAskAI(card.question)}
              className="group text-left rounded-2xl overflow-hidden bg-white border border-amber-200/80 text-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-amber-400 transition-all flex flex-col cursor-pointer"
            >
              <div className={`h-36 bg-gradient-to-b ${card.gradient} relative overflow-hidden`}>
                <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-0.5 rounded-full text-amber-200">
                    {card.tag}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-300/90" />
                </div>
                <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                  <CosmicStoryArt type={card.artType} />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-slate-900 leading-snug">{card.question}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{card.subtitle}</p>
                </div>
                <span className="text-[11px] font-bold text-amber-700 inline-flex items-center gap-1 pt-1">
                  Get Instant Answer <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. 12 RASHI (ZODIAC) QUICK HOROSCOPE STRIP */}
      <section className="bg-white rounded-3xl border border-amber-200/70 p-5 sm:p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-600" />
            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
              Today&apos;s Vedic Rashifal (12 Moon Signs)
            </h2>
          </div>
          <Link href="/horoscope" className="text-xs font-bold text-amber-700 hover:underline">
            View All Predictions →
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2.5">
          {ZODIAC_SIGNS.map((z) => (
            <Link
              key={z.name}
              href={`/horoscope?sign=${z.name.toLowerCase()}`}
              className="group p-2.5 rounded-2xl bg-[#FDFBF7] hover:bg-amber-50 border border-amber-200/70 hover:border-amber-400 text-center transition"
            >
              <span className="text-xl block group-hover:scale-110 transition-transform">{z.symbol}</span>
              <span className="text-xs font-bold text-slate-900 block mt-1">{z.name}</span>
              <span className="text-[10px] text-amber-800 block">{z.hindi}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. INSTANT KUNDLI GENERATOR & LIVE NORTH INDIAN CHART */}
      <section
        id="kundli-generator"
        className="grid lg:grid-cols-12 gap-8 items-start bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-sm"
      >
        <div className="lg:col-span-5">
          <KundliBirthForm
            title="Instant Free Janam Kundli"
            buttonLabel="Generate & Sync Kundli"
            initialValues={profile}
            loading={loading}
            onSubmit={handleGenerate}
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="grid sm:grid-cols-2 gap-6 items-start">
            <NorthIndianChart
              lagna={kundli.basicDetails.lagna}
              planets={kundli.planets}
              title={`${kundli.profile.name} — Lagna (D1)`}
            />

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-amber-200/80 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Ascendant (Lagna):</span>
                  <span className="font-extrabold text-slate-900">
                    {kundli.basicDetails.lagna} ({kundli.basicDetails.lagnaDegree}°)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Moon Sign (Rashi):</span>
                  <span className="font-extrabold text-slate-900">{kundli.basicDetails.rashi}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Nakshatra:</span>
                  <span className="font-extrabold text-slate-900">
                    {kundli.basicDetails.nakshatra} (Pada {kundli.basicDetails.nakshatraPada})
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-amber-200/60">
                  <span className="text-slate-600 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Manglik Status:
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      kundli.dosha.manglik.isPresent
                        ? "bg-rose-100 text-rose-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {kundli.dosha.manglik.isPresent ? "Manglik" : "Non-Manglik"}
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-xs text-left">
                  <thead className="bg-amber-50 text-slate-800 font-bold">
                    <tr>
                      <th className="px-2.5 py-2">Planet</th>
                      <th className="px-2.5 py-2">Sign</th>
                      <th className="px-2.5 py-2">Deg</th>
                      <th className="px-2.5 py-2">House</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {kundli.planets.map((p) => (
                      <tr key={p.name} className="hover:bg-amber-50/40">
                        <td className="px-2.5 py-1.5 font-semibold text-slate-900">
                          {p.name}
                          {p.isRetrograde ? " (R)" : ""}
                        </td>
                        <td className="px-2.5 py-1.5">{p.sign}</td>
                        <td className="px-2.5 py-1.5 font-mono text-amber-800">{p.degree}°</td>
                        <td className="px-2.5 py-1.5">{p.house}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/kundli"
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <Compass className="w-4 h-4" /> Open Full 5-Tab Kundli & Dasha Report
            </Link>
            <Link
              href="/kundli-matching"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <HeartHandshake className="w-4 h-4 text-amber-400" /> Check 36 Guna Marriage Match
            </Link>
          </div>
        </div>
      </section>

      {/* 4. ALL 15+ VEDIC & AI TOOLS SHOWCASE */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Complete Vedic Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Explore 15+ Vedic Calculators & AI Predictors
            </h2>
          </div>
          <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
            <Moon className="w-3.5 h-3.5 text-amber-600" /> Auto-synced with {kundli.profile.name}&apos;s profile
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ASTRO_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group p-5 bg-white rounded-2xl border border-amber-200/70 hover:border-amber-500 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/60">
                    {tool.category}
                  </span>
                  {tool.badge && (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-600 text-white">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-amber-700 transition">
                  {tool.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{tool.shortDesc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                <span>Launch Tool</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
