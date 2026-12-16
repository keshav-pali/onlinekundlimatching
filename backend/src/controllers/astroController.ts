import type { Request, Response } from "express";
import axios from "axios";

const ASTRO_ENGINE_URL = process.env.ASTRO_ENGINE_URL || "http://127.0.0.1:8000";

interface GeoLocation {
  displayName: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

const geoCache = new Map<string, GeoLocation[]>();

const POPULAR_CITIES: GeoLocation[] = [
  { displayName: "New Delhi, Delhi, India", latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" },
  { displayName: "Mumbai, Maharashtra, India", latitude: 19.076, longitude: 72.8777, timezone: "Asia/Kolkata" },
  { displayName: "Narsinghpur, Madhya Pradesh, India", latitude: 22.9467, longitude: 79.1904, timezone: "Asia/Kolkata" },
  { displayName: "Jaipur, Rajasthan, India", latitude: 26.9124, longitude: 75.7873, timezone: "Asia/Kolkata" },
  { displayName: "Lucknow, Uttar Pradesh, India", latitude: 26.8467, longitude: 80.9462, timezone: "Asia/Kolkata" },
  { displayName: "Bengaluru, Karnataka, India", latitude: 12.9716, longitude: 77.5946, timezone: "Asia/Kolkata" },
  { displayName: "Bhopal, Madhya Pradesh, India", latitude: 23.2599, longitude: 77.4126, timezone: "Asia/Kolkata" },
  { displayName: "Varanasi, Uttar Pradesh, India", latitude: 25.3176, longitude: 82.9739, timezone: "Asia/Kolkata" },
  { displayName: "Chennai, Tamil Nadu, India", latitude: 13.0827, longitude: 80.2707, timezone: "Asia/Kolkata" },
];

export async function searchLocations(req: Request, res: Response) {
  const q = String(req.query.q || "").trim();
  if (q.length < 2) {
    return res.json({ status: "success", results: POPULAR_CITIES.slice(0, 5) });
  }

  const key = q.toLowerCase();
  const localMatches = POPULAR_CITIES.filter((c) => c.displayName.toLowerCase().includes(key));
  if (geoCache.has(key)) {
    return res.json({ status: "success", results: geoCache.get(key) });
  }

  try {
    const resp = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: { q, format: "json", addressdetails: 1, limit: 6 },
      headers: { "User-Agent": "OnlineKundliMatching/1.0" },
      timeout: 5000,
    });

    const remoteResults: GeoLocation[] = Array.isArray(resp.data)
      ? resp.data.map((item: { display_name: string; lat: string; lon: string }) => ({
          displayName: item.display_name,
          latitude: parseFloat(parseFloat(item.lat).toFixed(4)),
          longitude: parseFloat(parseFloat(item.lon).toFixed(4)),
          timezone: "Asia/Kolkata",
        }))
      : [];

    const combined = [...localMatches, ...remoteResults].slice(0, 6);
    if (combined.length > 0) {
      geoCache.set(key, combined);
      return res.json({ status: "success", results: combined });
    }
  } catch {
    // Fallback to local matches
  }

  return res.json({ status: "success", results: localMatches });
}

export async function resolveLocation(place: string, lat?: number, lon?: number, tz?: string) {
  if (typeof lat === "number" && typeof lon === "number" && !Number.isNaN(lat) && !Number.isNaN(lon)) {
    return { latitude: lat, longitude: lon, timezone: tz || "Asia/Kolkata" };
  }

  const key = (place || "").trim().toLowerCase();
  const popular = POPULAR_CITIES.find((c) => c.displayName.toLowerCase().includes(key));
  if (popular) {
    return { latitude: popular.latitude, longitude: popular.longitude, timezone: popular.timezone };
  }

  try {
    const resp = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: { q: place, format: "json", limit: 1 },
      headers: { "User-Agent": "OnlineKundliMatching/1.0" },
      timeout: 5000,
    });
    if (Array.isArray(resp.data) && resp.data.length > 0) {
      return {
        latitude: parseFloat(resp.data[0].lat),
        longitude: parseFloat(resp.data[0].lon),
        timezone: tz || "Asia/Kolkata",
      };
    }
  } catch {
    console.warn("Geocoding fallback for:", place);
  }

  return { latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" };
}

function normalizeTime(timeStr: string): string {
  if (!timeStr) return "12:00:00";
  return timeStr.length === 5 ? `${timeStr}:00` : timeStr;
}

export async function generateKundli(req: Request, res: Response) {
  try {
    const {
      name = "User",
      gender = "Male",
      dob,
      time,
      place = "New Delhi, Delhi, India",
      latitude,
      longitude,
      timezone,
    } = req.body;

    if (!dob || !time) {
      return res.status(400).json({ status: "error", message: "dob and time are required" });
    }

    const loc = await resolveLocation(place, Number(latitude), Number(longitude), timezone);
    const payload = {
      name,
      dob,
      time: normalizeTime(time),
      place,
      latitude: loc.latitude,
      longitude: loc.longitude,
      timezone: loc.timezone,
    };

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/kundli`, payload);
    return res.json({ ...data, profile: { ...data.profile, gender } });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to calculate Kundli";
    return res.status(500).json({ status: "error", message: msg });
  }
}

export async function matchKundli(req: Request, res: Response) {
  try {
    const { boy, girl } = req.body;
    if (!boy || !girl) {
      return res.status(400).json({ status: "error", message: "boy and girl details are required" });
    }

    const boyLoc = await resolveLocation(boy.place, Number(boy.latitude), Number(boy.longitude), boy.timezone);
    const girlLoc = await resolveLocation(girl.place, Number(girl.latitude), Number(girl.longitude), girl.timezone);

    const payload = {
      boy: { ...boy, time: normalizeTime(boy.time), ...boyLoc },
      girl: { ...girl, time: normalizeTime(girl.time), ...girlLoc },
    };

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/matching`, payload);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to match Kundli";
    return res.status(500).json({ status: "error", message: msg });
  }
}

export async function getPanchang(req: Request, res: Response) {
  try {
    const { date, place = "New Delhi, Delhi, India", latitude, longitude, timezone } = req.body;
    if (!date) {
      return res.status(400).json({ status: "error", message: "date is required" });
    }

    const loc = await resolveLocation(place, Number(latitude), Number(longitude), timezone);
    const payload = { date, place, ...loc };

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/panchang`, payload);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to fetch Panchang";
    return res.status(500).json({ status: "error", message: msg });
  }
}

export async function getDasha(req: Request, res: Response) {
  try {
    const { name = "User", dob, time, place = "New Delhi, Delhi, India", latitude, longitude, timezone } = req.body;
    const loc = await resolveLocation(place, Number(latitude), Number(longitude), timezone);
    const payload = { name, dob, time: normalizeTime(time), place, ...loc };

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/dasha`, payload);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to calculate Dasha";
    return res.status(500).json({ status: "error", message: msg });
  }
}
