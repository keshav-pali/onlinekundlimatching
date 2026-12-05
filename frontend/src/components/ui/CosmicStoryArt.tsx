"use client";

import React from "react";

interface Props {
  type: "love" | "career" | "travel" | "predictor";
}

export default function CosmicStoryArt({ type }: Props) {
  if (type === "love") {
    return (
      <svg viewBox="0 0 260 140" className="w-full h-full object-cover" fill="none">
        <defs>
          <radialGradient id="loveGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#9333EA" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1E1035" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="260" height="140" fill="url(#loveGlow)" />
        {/* Rotating Sacred Mandala */}
        <g className="origin-[130px_70px] animate-spin-slow" opacity="0.45">
          <circle cx="130" cy="70" r="54" stroke="#FBCFE8" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="130" cy="70" r="38" stroke="#F9A8D4" strokeWidth="1" />
          <polygon points="130,20 173,95 87,95" stroke="#FDE68A" strokeWidth="0.9" />
          <polygon points="130,120 173,45 87,45" stroke="#FDE68A" strokeWidth="0.9" />
        </g>
        {/* Interlocked Golden Rings & Heart */}
        <circle cx="118" cy="72" r="18" stroke="#FDE047" strokeWidth="2.2" />
        <circle cx="142" cy="72" r="18" stroke="#F9A8D4" strokeWidth="2.2" />
        <path
          d="M130 62 C126 56, 117 58, 117 65 C117 72, 130 80, 130 80 C130 80, 143 72, 143 65 C143 58, 134 56, 130 62 Z"
          fill="#FB7185"
          className="animate-pulse"
        />
        {/* Twinkling Stars */}
        <circle cx="48" cy="34" r="2" fill="#FEF08A" className="animate-ping" />
        <circle cx="212" cy="40" r="1.8" fill="#FBCFE8" className="animate-pulse" />
        <circle cx="66" cy="108" r="1.5" fill="#FFFFFF" />
        <circle cx="198" cy="104" r="2" fill="#FDE047" />
      </svg>
    );
  }

  if (type === "career") {
    return (
      <svg viewBox="0 0 260 140" className="w-full h-full object-cover" fill="none">
        <defs>
          <linearGradient id="barGold" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Ascending Growth Bars */}
        <rect x="44" y="92" width="16" height="36" rx="4" fill="url(#barGold)" />
        <rect x="70" y="78" width="16" height="50" rx="4" fill="url(#barGold)" />
        <rect x="96" y="64" width="16" height="64" rx="4" fill="url(#barGold)" />
        <rect x="122" y="48" width="16" height="80" rx="4" fill="url(#barGold)" />
        <rect x="148" y="32" width="16" height="96" rx="4" fill="url(#barGold)" />
        {/* Rising Golden Trajectory */}
        <path
          d="M36 106 Q 105 84, 186 26"
          stroke="#FEF08A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <polygon points="190,22 178,24 185,33" fill="#FEF08A" />
        {/* Saturn / Cosmic Ring */}
        <g className="animate-pulse">
          <circle cx="204" cy="64" r="16" fill="#F59E0B" fillOpacity="0.85" />
          <ellipse cx="204" cy="64" rx="30" ry="8" transform="rotate(-22 204 64)" stroke="#FDE68A" strokeWidth="1.8" />
        </g>
        <circle cx="52" cy="30" r="1.8" fill="#FEF08A" className="animate-ping" />
      </svg>
    );
  }

  if (type === "travel") {
    return (
      <svg viewBox="0 0 260 140" className="w-full h-full object-cover" fill="none">
        {/* Celestial Globe */}
        <circle cx="130" cy="74" r="42" fill="#1D4ED8" fillOpacity="0.45" stroke="#7DD3FC" strokeWidth="1.5" />
        <ellipse cx="130" cy="74" rx="20" ry="42" stroke="#BAE6FD" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="130" cy="74" rx="42" ry="15" stroke="#BAE6FD" strokeWidth="1" />
        {/* Orbiting Flight Path */}
        <ellipse
          cx="130"
          cy="74"
          rx="68"
          ry="24"
          transform="rotate(-18 130 74)"
          stroke="#FDE047"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        {/* Crescent Moon & Stars */}
        <path
          d="M204 26 A14 14 0 1 0 220 42 A11 11 0 1 1 204 26 Z"
          fill="#FEF08A"
          className="animate-pulse"
        />
        <circle cx="54" cy="36" r="2" fill="#BAE6FD" className="animate-ping" />
        <circle cx="196" cy="106" r="2" fill="#FDE047" />
        <circle cx="64" cy="108" r="1.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // predictor
  return (
    <svg viewBox="0 0 260 140" className="w-full h-full object-cover" fill="none">
      <defs>
        <linearGradient id="emeraldWave" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#059669" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {/* Spiral Galaxy & Planetary Orbits */}
      <g className="origin-[130px_54px] animate-spin-slow" opacity="0.7">
        <ellipse cx="130" cy="54" rx="64" ry="20" stroke="#6EE7B7" strokeWidth="1.2" />
        <ellipse cx="130" cy="54" rx="42" ry="13" stroke="#A7F3D0" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="192" cy="54" r="4" fill="#FDE047" />
        <circle cx="72" cy="54" r="3.5" fill="#38BDF8" />
      </g>
      <circle cx="130" cy="54" r="10" fill="#FDE047" className="animate-pulse" />
      {/* Timeline Bars at Bottom */}
      {[34, 54, 74, 94, 114, 134, 154, 174, 194, 214].map((x, idx) => {
        const heights = [24, 38, 30, 48, 42, 56, 36, 52, 60, 44];
        const h = heights[idx];
        return (
          <rect
            key={x}
            x={x}
            y={132 - h}
            width="12"
            height={h}
            rx="3"
            fill="url(#emeraldWave)"
          />
        );
      })}
    </svg>
  );
}
