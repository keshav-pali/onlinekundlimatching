"use client";

import React from "react";
import { PlanetItem } from "@/context/KundliContext";

interface Props {
  lagna: string;
  planets: PlanetItem[];
  title?: string;
}

const SHORT_NAMES: Record<string, string> = {
  Sun: "Su",
  Moon: "Mo",
  Mars: "Ma",
  Mercury: "Me",
  Jupiter: "Ju",
  Venus: "Ve",
  Saturn: "Sa",
  Rahu: "Ra",
  Ketu: "Ke",
};

// Fixed 4x4 South Indian Rashi grid coordinates (row 0..3, col 0..3)
const SOUTH_GRID: { sign: string; abbr: string; r: number; c: number }[] = [
  { sign: "Pisces", abbr: "PIS", r: 0, c: 0 },
  { sign: "Aries", abbr: "ARI", r: 0, c: 1 },
  { sign: "Taurus", abbr: "TAU", r: 0, c: 2 },
  { sign: "Gemini", abbr: "GEM", r: 0, c: 3 },
  { sign: "Aquarius", abbr: "AQU", r: 1, c: 0 },
  { sign: "Cancer", abbr: "CAN", r: 1, c: 3 },
  { sign: "Capricorn", abbr: "CAP", r: 2, c: 0 },
  { sign: "Leo", abbr: "LEO", r: 2, c: 3 },
  { sign: "Sagittarius", abbr: "SAG", r: 3, c: 0 },
  { sign: "Scorpio", abbr: "SCO", r: 3, c: 1 },
  { sign: "Libra", abbr: "LIB", r: 3, c: 2 },
  { sign: "Virgo", abbr: "VIR", r: 3, c: 3 },
];

export default function SouthIndianChart({ lagna, planets, title = "South Indian Chart" }: Props) {
  return (
    <div className="bg-[#FFFBF2] border border-amber-300/90 rounded-2xl p-4 shadow-2xs">
      <div className="text-center text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-3">
        {title}
      </div>
      <div className="grid grid-cols-4 grid-rows-4 aspect-square border-2 border-amber-600 rounded-xl overflow-hidden bg-white">
        {Array.from({ length: 16 }).map((_, idx) => {
          const r = Math.floor(idx / 4);
          const c = idx % 4;
          const cell = SOUTH_GRID.find((g) => g.r === r && g.c === c);

          // Center 2x2 merge area
          if (!cell) {
            if (r === 1 && c === 1) {
              return (
                <div
                  key={idx}
                  className="col-span-2 row-span-2 flex flex-col items-center justify-center bg-amber-50/70 border border-amber-300/80 p-2 text-center"
                >
                  <span className="text-[10px] font-bold uppercase text-amber-700">South Indian</span>
                  <span className="text-xs font-extrabold text-slate-900 mt-0.5">{lagna} Lagna</span>
                  <span className="text-[10px] text-slate-500 mt-0.5">Fixed Rashi Layout</span>
                </div>
              );
            }
            return null;
          }

          const isLagna = cell.sign.toLowerCase() === lagna.toLowerCase();
          const cellPlanets = planets.filter(
            (p) => p.sign.toLowerCase() === cell.sign.toLowerCase()
          );

          return (
            <div
              key={idx}
              className={`border border-amber-300/80 p-1.5 flex flex-col justify-between ${
                isLagna ? "bg-amber-100/70" : "bg-white"
              }`}
            >
              <div className="flex items-center justify-between text-[9px] font-bold">
                <span className="text-slate-400">{cell.abbr}</span>
                {isLagna && (
                  <span className="px-1 rounded bg-amber-600 text-white text-[8px]">ASC</span>
                )}
              </div>
              <div className="flex flex-wrap gap-1 justify-center items-center my-auto">
                {cellPlanets.map((p) => (
                  <span
                    key={p.name}
                    className="text-[11px] font-extrabold text-slate-900"
                    title={`${p.name} (${p.degree}°)`}
                  >
                    {SHORT_NAMES[p.name] || p.name.slice(0, 2)}
                    {p.isRetrograde ? "*" : ""}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
