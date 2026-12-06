"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  Search,
  Bot,
  Compass,
  HeartHandshake,
  Calendar,
  Hash,
  UserCheck,
  Home,
  Clock,
  Moon,
  Sun,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  MapPin,
  BookOpen,
  Star,
  HelpCircle,
  Users,
  Plus,
  Trash2,
  Check,
  FileText,
} from "lucide-react";
import { ASTRO_TOOLS } from "@/data/toolsCatalog";
import { useKundli } from "@/context/KundliContext";

const RAIL_ITEMS = [
  { href: "/", label: "Home & AI", icon: Home },
  { href: "/ai-astrologer", label: "AI Astrologer", icon: Bot },
  { href: "/kundli", label: "Janam Kundli", icon: Compass },
  { href: "/kundli-matching", label: "36 Guna Match", icon: HeartHandshake },
  { href: "/life-predictor", label: "Life Predictor", icon: Clock },
  { href: "/muhurat", label: "Shubh Muhurat", icon: Calendar },
  { href: "/panchang", label: "Daily Panchang", icon: Sun },
  { href: "/numerology", label: "Numerology", icon: Hash },
  { href: "/pancha-pakshi", label: "Pancha Pakshi", icon: Star },
  { href: "/astrocartography", label: "Lucky Cities", icon: MapPin },
  { href: "/horary-prashna", label: "Prashna Kundli", icon: HelpCircle },
  { href: "/dream-interpreter", label: "Dream AI", icon: Moon },
  { href: "/horoscope", label: "Daily Rashifal", icon: BookOpen },
  { href: "/blog", label: "Vedic Blog", icon: FileText },
];

function NavbarContent() {
  const pathname = usePathname();
  const { profile, kundli, savedPeople, savePerson, selectPerson, removePerson } = useKundli();
  const [expanded, setExpanded] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [lang, setLang] = useState<"EN" | "HI">("EN");
  const [darkMode, setDarkMode] = useState(false);

  const [newName, setNewName] = useState("");
  const [newDob, setNewDob] = useState("1999-08-15");
  const [newTime, setNewTime] = useState("09:30");
  const [newPlace, setNewPlace] = useState("New Delhi, India");
  const [newRelation, setNewRelation] = useState("Family");

  useEffect(() => {
    const savedTheme = localStorage.getItem("okm_theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("okm_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("okm_theme", "light");
    }
  };

  const filteredTools = ASTRO_TOOLS.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    savePerson(
      {
        name: newName.trim(),
        gender: newRelation === "Partner" ? "Female" : "Male",
        dob: newDob,
        time: newTime,
        place: newPlace,
        latitude: 28.6139,
        longitude: 77.209,
        timezone: "5.5",
      },
      newRelation
    );
    setNewName("");
    setPeopleOpen(false);
  };

  return (
    <>
      {/* Sleek Collapsible Left Tool Rail */}
      <aside
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className={`hidden md:flex fixed left-3 top-20 bottom-4 z-30 flex-col bg-white/95 dark:bg-[#0D1220]/95 backdrop-blur-md border border-amber-200/80 dark:border-amber-500/20 rounded-2xl shadow-sm transition-all duration-200 ${
          expanded ? "w-56" : "w-14"
        }`}
      >
        <div className="p-2 border-b border-amber-100 dark:border-amber-500/15 flex items-center justify-between">
          {expanded && (
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 pl-2 whitespace-nowrap">
              Vedic Tools
            </span>
          )}
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="p-2 rounded-xl hover:bg-amber-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 mx-auto cursor-pointer"
            title={expanded ? "Collapse Sidebar" : "Expand Tools"}
          >
            {expanded ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-1.5 space-y-1">
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  active
                    ? "bg-amber-600 text-white font-bold shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-slate-800 hover:text-amber-900 dark:hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {expanded && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Top Clean Sacred-Vedic Header */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 dark:bg-[#0B0F1A]/95 backdrop-blur-md border-b border-amber-200/70 dark:border-amber-500/20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white block leading-none">
                OnlineKundli<span className="text-amber-600">Matching</span>
              </span>
              <span className="text-[10px] font-medium text-slate-500 dark:text-amber-200/75">
                Vedic AI & Ephemeris Suite
              </span>
            </div>
          </Link>

          {/* Center Interactive Saved People Switcher Pill */}
          <button
            type="button"
            onClick={() => setPeopleOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-slate-800 border border-amber-300/90 dark:border-amber-500/35 text-xs shadow-2xs transition cursor-pointer"
            title="Switch or Add Saved Profile"
          >
            <UserCheck className="w-3.5 h-3.5 text-amber-600" />
            <span className="font-bold text-slate-900 dark:text-white">{profile.name}</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
              {kundli.basicDetails.lagna} / {kundli.basicDetails.rashi}
            </span>
            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-bold">
              Switch ({savedPeople.length})
            </span>
          </button>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-200 flex items-center gap-2 shadow-2xs transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden lg:inline">Search Tools</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-slate-800 text-amber-600 dark:text-amber-400 transition cursor-pointer"
              title={darkMode ? "Switch to Sacred Ivory Light Mode" : "Switch to Cosmic Dark Mode"}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "HI" : "EN")}
              className="px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition cursor-pointer"
              title="Switch Language"
            >
              {lang === "EN" ? "EN / हि" : "हिंदी"}
            </button>

            <Link
              href="/blog"
              className="hidden md:inline-flex px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition"
            >
              Blog
            </Link>

            <Link
              href="/kundli-matching"
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold items-center gap-1.5 shadow-xs transition"
            >
              <HeartHandshake className="w-3.5 h-3.5" /> 36 Guna
            </Link>

            <Link
              href="/admin/seo-manager"
              className="px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition"
            >
              CMS
            </Link>
          </div>
        </div>
      </header>

      {/* Saved People Modal */}
      {peopleOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-amber-200 shadow-2xl overflow-hidden text-slate-900">
            <div className="p-5 border-b border-amber-100 bg-[#FDFBF7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" />
                <h2 className="font-extrabold text-base text-slate-900">
                  Saved Kundli Profiles ({savedPeople.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPeopleOpen(false)}
                className="p-1.5 rounded-lg hover:bg-amber-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="space-y-2">
                {savedPeople.map((person) => {
                  const isCurrent = person.name.toLowerCase() === profile.name.toLowerCase();
                  return (
                    <div
                      key={person.id}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                        isCurrent
                          ? "bg-amber-50 border-amber-400"
                          : "bg-white border-slate-200 hover:border-amber-300"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          selectPerson(person.id);
                          setPeopleOpen(false);
                        }}
                        className="text-left flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-900">{person.name}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                            {person.relation || "Profile"}
                          </span>
                          {isCurrent && (
                            <span className="text-[10px] font-bold text-emerald-700 inline-flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Active
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {person.dob} • {person.time} • {person.place}
                        </p>
                      </button>

                      {savedPeople.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePerson(person.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Remove Profile"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleAddPerson}
                className="p-4 rounded-2xl bg-[#FDFBF7] border border-amber-200/80 space-y-3"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add New Person Profile
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Full Name"
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                  <select
                    value={newRelation}
                    onChange={(e) => setNewRelation(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  >
                    <option value="Self">Self</option>
                    <option value="Partner">Partner</option>
                    <option value="Family">Family</option>
                    <option value="Friend">Friend</option>
                  </select>
                  <input
                    type="date"
                    value={newDob}
                    onChange={(e) => setNewDob(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                </div>
                <input
                  type="text"
                  value={newPlace}
                  onChange={(e) => setNewPlace(e.target.value)}
                  placeholder="Birth City (e.g. Jaipur, India)"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
                >
                  Save & Switch Active Profile
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-start justify-center pt-20 px-4">
          <div className="bg-white w-full max-w-xl rounded-3xl border border-amber-200 shadow-2xl overflow-hidden text-slate-900">
            <div className="p-4 border-b border-slate-100 flex items-center gap-3">
              <Search className="w-5 h-5 text-amber-600" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Kundli, 36 Guna, Life Predictor, Numerology, Dream AI..."
                className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-3 space-y-1.5">
              {filteredTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={tool.href}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="block p-3 rounded-2xl hover:bg-amber-50 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">{tool.title}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {tool.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{tool.shortDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}


export default function Navbar() {
  return (
    <Suspense fallback={null}>
      <NavbarContent />
    </Suspense>
  );
}
