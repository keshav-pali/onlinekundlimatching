"use client";

import React from "react";
import { PlanetPosition } from "@/types/astrology";

const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const SHORT_NAMES: Record<string, string> = {
  Sun: "Su", Moon: "Mo", Mars: "Ma", Mercury: "Me",
  Jupiter: "Ju", Venus: "Ve", Saturn: "Sa", Rahu: "Ra", Ketu: "Ke",
};

const HOUSE_COORDS: Record<number, { signX: number; signY: number; planetsX: number; planetsY: number }> = {
  1:  { signX: 200, signY: 165, planetsX: 200, planetsY: 110 },
  2:  { signX: 100, signY: 75,  planetsX: 100, planetsY: 42 },
  3:  { signX: 65,  signY: 105, planetsX: 35,  planetsY: 105 },
  4:  { signX: 160, signY: 205, planetsX: 105, planetsY: 205 },
  5:  { signX: 65,  signY: 305, planetsX: 35,  planetsY: 305 },
  6:  { signX: 100, signY: 335, planetsX: 100, planetsY: 372 },
  7:  { signX: 200, signY: 245, planetsX: 200, planetsY: 295 },
  8:  { signX: 300, signY: 335, planetsX: 300, planetsY: 372 },
  9:  { signX: 335, signY: 305, planetsX: 365, planetsY: 305 },
  10: { signX: 240, signY: 205, planetsX: 295, planetsY: 205 },
  11: { signX: 335, signY: 105, planetsX: 365, planetsY: 105 },
  12: { signX: 300, signY: 75,  planetsX: 300, planetsY: 42 },
};

interface Props {
  lagna: string;
  planets: PlanetPosition[];
  title?: string;
}

export default function NorthIndianChart({ lagna, planets, title = "Lagna Chart (D1)" }: Props) {
  const lagnaIdx = Math.max(0, SIGNS.indexOf(lagna));

  return (
    <div className="flex flex-col items-center bg-amber-50/60 border border-amber-200 rounded-2xl p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-amber-900 uppercase tracking-wider mb-3">
        {title}
      </h3>
      <svg viewBox="0 0 400 400" className="w-full max-w-[360px] h-auto bg-white rounded-xl border-2 border-amber-600">
        <line x1="0" y1="0" x2="400" y2="400" stroke="#d97706" strokeWidth="1.5" />
        <line x1="400" y1="0" x2="0" y2="400" stroke="#d97706" strokeWidth="1.5" />
        <polygon points="200,0 400,200 200,400 0,200" fill="none" stroke="#d97706" strokeWidth="1.5" />

        {Array.from({ length: 12 }, (_, i) => {
          const houseNum = i + 1;
          const signNumber = ((lagnaIdx + i) % 12) + 1;
          const coords = HOUSE_COORDS[houseNum];
          const housePlanets = planets
            .filter((p) => p.house === houseNum)
            .map((p) => `${SHORT_NAMES[p.name] || p.name}${p.isRetrograde ? "(R)" : ""}`)
            .join(" ");

          return (
            <g key={houseNum}>
              <text x={coords.signX} y={coords.signY} textAnchor="middle" className="fill-amber-700 text-[12px] font-bold">
                {signNumber}
              </text>
              <text x={coords.planetsX} y={coords.planetsY} textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">
                {housePlanets}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
