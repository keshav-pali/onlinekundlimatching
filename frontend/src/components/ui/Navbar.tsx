"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/kundli", label: "Free Kundli" },
  { href: "/kundli-matching", label: "Kundli Matching" },
  { href: "/panchang", label: "Daily Panchang" },
  { href: "/ai-astrologer", label: "AI Astrologer" },
  { href: "/horoscope", label: "Rashifal" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-amber-800">
          <Sparkles className="w-6 h-6 text-amber-600" />
          <span>OnlineKundliMatching</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "text-amber-700 font-semibold" : "text-slate-700 hover:text-amber-700"}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/admin/seo-manager"
            className="text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold"
          >
            CMS Admin
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-amber-50"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-b border-amber-100 px-4 py-3 space-y-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-amber-700"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin/seo-manager"
            onClick={() => setOpen(false)}
            className="inline-block text-xs px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-semibold"
          >
            CMS Admin
          </Link>
        </div>
      )}
    </header>
  );
}
