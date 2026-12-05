"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapPin, Settings2, Loader2, Clock, Calendar as CalendarIcon } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface BirthFormPayload {
  name: string;
  gender: "Male" | "Female";
  dob: string;      // YYYY-MM-DD
  time: string;     // HH:MM:SS
  place: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

interface CityOption {
  displayName: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

interface Props {
  title?: string;
  buttonLabel?: string;
  loading?: boolean;
  initialValues?: Partial<BirthFormPayload>;
  onSubmit: (data: BirthFormPayload) => void;
}

const MONTHS = [
  { value: "01", label: "01 - Jan" },
  { value: "02", label: "02 - Feb" },
  { value: "03", label: "03 - Mar" },
  { value: "04", label: "04 - Apr" },
  { value: "05", label: "05 - May" },
  { value: "06", label: "06 - Jun" },
  { value: "07", label: "07 - Jul" },
  { value: "08", label: "08 - Aug" },
  { value: "09", label: "09 - Sep" },
  { value: "10", label: "10 - Oct" },
  { value: "11", label: "11 - Nov" },
  { value: "12", label: "12 - Dec" },
];

export default function KundliBirthForm({
  title = "Get Your Janam Kundli",
  buttonLabel = "Generate Kundli Chart",
  loading = false,
  initialValues,
  onSubmit,
}: Props) {
  const [name, setName] = useState(initialValues?.name || "Keshav Pal");
  const [gender, setGender] = useState<"Male" | "Female">(initialValues?.gender || "Male");

  const initDob = (initialValues?.dob || "2002-10-15").split("-");
  const [year, setYear] = useState(initDob[0] || "2002");
  const [month, setMonth] = useState(initDob[1] || "10");
  const [day, setDay] = useState(initDob[2] || "15");

  const initTime = (initialValues?.time || "12:10:05").split(":");
  const [hrs, setHrs] = useState(initTime[0] || "12");
  const [min, setMin] = useState(initTime[1] || "10");
  const [sec, setSec] = useState(initTime[2] || "05");

  const [place, setPlace] = useState(initialValues?.place || "Narsinghpur, Madhya Pradesh, India");
  const [latitude, setLatitude] = useState<number>(initialValues?.latitude ?? 22.9467);
  const [longitude, setLongitude] = useState<number>(initialValues?.longitude ?? 79.1904);
  const [timezone, setTimezone] = useState(initialValues?.timezone || "Asia/Kolkata");

  const [suggestions, setSuggestions] = useState<CityOption[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchingCity, setSearchingCity] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCitySearch = async (query: string) => {
    setPlace(query);
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    setSearchingCity(true);
    setShowDropdown(true);
    try {
      const res = await fetch(`${API_URL}/api/locations?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setSuggestions(data.results || []);
    } catch {
      setSuggestions([]);
    } finally {
      setSearchingCity(false);
    }
  };

  const handleSelectCity = (city: CityOption) => {
    setPlace(city.displayName);
    setLatitude(city.latitude);
    setLongitude(city.longitude);
    setTimezone(city.timezone);
    setShowDropdown(false);
  };

  const pad2 = (val: string, max: number, fallback: string) => {
    const num = parseInt(val, 10);
    if (Number.isNaN(num) || num < 0 || num > max) return fallback;
    return String(num).padStart(2, "0");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeDay = pad2(day, 31, "01");
    const safeMonth = pad2(month, 12, "01");
    const safeYear = year.length === 4 ? year : "2000";

    const safeHrs = pad2(hrs, 23, "12");
    const safeMin = pad2(min, 59, "00");
    const safeSec = pad2(sec, 59, "00");

    onSubmit({
      name: name.trim() || "User",
      gender,
      dob: `${safeYear}-${safeMonth}-${safeDay}`,
      time: `${safeHrs}:${safeMin}:${safeSec}`,
      place,
      latitude,
      longitude,
      timezone,
    });
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
          Lahiri Ayanamsa
        </span>
      </div>

      {/* Name & Gender */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-7">
          <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
        </div>
        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Gender</label>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
            {(["Male", "Female"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  gender === g
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Date of Birth: Day / Month / Year */}
      <div>
        <label className="flex items-center gap-1 text-xs font-semibold text-slate-600 uppercase mb-1">
          <CalendarIcon className="w-3.5 h-3.5 text-amber-600" /> Date of Birth (Day / Month / Year)
        </label>
        <div className="grid grid-cols-3 gap-2">
          <input
            type="number"
            min={1}
            max={31}
            value={day}
            onChange={(e) => setDay(e.target.value)}
            placeholder="DD"
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-full px-2.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1900}
            max={2100}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="YYYY"
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
            required
          />
        </div>
      </div>

      {/* Exact Birth Time: Hrs (24-hr) / Min / Sec */}
      <div>
        <label className="flex items-center justify-between text-xs font-semibold text-slate-600 uppercase mb-1">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-600" /> Birth Time (24-Hour Format)
          </span>
          <span className="text-[10px] font-normal text-slate-400">Hrs : Min : Sec</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <input
              type="number"
              min={0}
              max={23}
              value={hrs}
              onChange={(e) => setHrs(e.target.value)}
              placeholder="Hrs (0-23)"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
            <span className="block text-[10px] text-center text-slate-400 mt-0.5">Hrs (00–23)</span>
          </div>
          <div>
            <input
              type="number"
              min={0}
              max={59}
              value={min}
              onChange={(e) => setMin(e.target.value)}
              placeholder="Min"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
            <span className="block text-[10px] text-center text-slate-400 mt-0.5">Min (00–59)</span>
          </div>
          <div>
            <input
              type="number"
              min={0}
              max={59}
              value={sec}
              onChange={(e) => setSec(e.target.value)}
              placeholder="Sec"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
            <span className="block text-[10px] text-center text-slate-400 mt-0.5">Sec (00–59)</span>
          </div>
        </div>
      </div>

      {/* Birth Place with Live Autocomplete */}
      <div className="relative" ref={dropdownRef}>
        <label className="flex items-center justify-between text-xs font-semibold text-slate-600 uppercase mb-1">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-amber-600" /> Place of Birth
          </span>
          <span className="text-[10px] font-mono text-emerald-700">
            {latitude.toFixed(2)}°N, {longitude.toFixed(2)}°E
          </span>
        </label>
        <input
          type="text"
          value={place}
          onChange={(e) => handleCitySearch(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
          placeholder="Type city name (e.g. Narsinghpur, Jaipur, Delhi)"
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          required
        />

        {showDropdown && (
          <div className="absolute z-20 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-52 overflow-y-auto">
            {searchingCity ? (
              <div className="p-3 text-xs text-slate-500 flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Searching coordinates...
              </div>
            ) : suggestions.length > 0 ? (
              suggestions.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectCity(item)}
                  className="w-full text-left px-3.5 py-2.5 text-xs hover:bg-amber-50 border-b border-slate-100 last:border-none flex justify-between items-center gap-2 cursor-pointer"
                >
                  <span className="font-medium text-slate-800 line-clamp-1">{item.displayName}</span>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">
                    {item.latitude}, {item.longitude}
                  </span>
                </button>
              ))
            ) : (
              <div className="p-3 text-xs text-slate-400">No city match found. Use Settings below for custom coordinates.</div>
            )}
          </div>
        )}
      </div>

      {/* Advanced Coordinates & Timezone Toggle (Like AstroSage Settings) */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-700 cursor-pointer"
        >
          <Settings2 className="w-3.5 h-3.5" />
          {showAdvanced ? "Hide Coordinates & Timezone" : "[+] Advanced Settings (Lat / Long / Timezone)"}
        </button>

        {showAdvanced && (
          <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-3 gap-2 text-xs">
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Latitude</label>
              <input
                type="number"
                step="0.0001"
                value={latitude}
                onChange={(e) => setLatitude(parseFloat(e.target.value))}
                className="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Longitude</label>
              <input
                type="number"
                step="0.0001"
                value={longitude}
                onChange={(e) => setLongitude(parseFloat(e.target.value))}
                className="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Timezone</label>
              <input
                type="text"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white"
              />
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Calculating Swiss Ephemeris...
          </>
        ) : (
          buttonLabel
        )}
      </button>
    </form>
  );
}
