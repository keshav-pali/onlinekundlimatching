import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const ASTRO_ENGINE_URL = process.env.ASTRO_ENGINE_URL || "http://127.0.0.1:8000";

app.use(cors());
app.use(express.json());

// In-memory cache for city coordinates & calculations
const geoCache = new Map<string, { latitude: number; longitude: number; timezone: string }>();
const calcCache = new Map<string, unknown>();

// Default fallback cities for instant lookup
geoCache.set("new delhi, india", { latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" });
geoCache.set("new delhi", { latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" });
geoCache.set("mumbai, india", { latitude: 19.076, longitude: 72.8777, timezone: "Asia/Kolkata" });
geoCache.set("mumbai", { latitude: 19.076, longitude: 72.8777, timezone: "Asia/Kolkata" });

async function resolveLocation(place: string, lat?: number, lon?: number, tz?: string) {
  if (typeof lat === "number" && typeof lon === "number") {
    return { latitude: lat, longitude: lon, timezone: tz || "Asia/Kolkata" };
  }
  const key = (place || "New Delhi, India").trim().toLowerCase();
  if (geoCache.has(key)) {
    return geoCache.get(key)!;
  }

  try {
    const resp = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: { q: place, format: "json", limit: 1 },
      headers: { "User-Agent": "OnlineKundliMatching/1.0" },
      timeout: 4000,
    });
    if (Array.isArray(resp.data) && resp.data.length > 0) {
      const coords = {
        latitude: parseFloat(resp.data[0].lat),
        longitude: parseFloat(resp.data[0].lon),
        timezone: tz || "Asia/Kolkata",
      };
      geoCache.set(key, coords);
      return coords;
    }
  } catch (err) {
    console.warn("Geocoding fallback triggered for:", place);
  }
  return { latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" };
}

function normalizeTime(timeStr: string): string {
  if (!timeStr) return "12:00:00";
  return timeStr.length === 5 ? `${timeStr}:00` : timeStr;
}

// Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "OnlineKundliMatching API Gateway", astroEngine: ASTRO_ENGINE_URL });
});

// 1. Generate Janam Kundli
app.post("/api/kundli", async (req: Request, res: Response) => {
  try {
    const { name = "User", dob, time, place = "New Delhi, India", latitude, longitude, timezone } = req.body;
    if (!dob || !time) {
      return res.status(400).json({ status: "error", message: "dob and time are required" });
    }

    const loc = await resolveLocation(place, latitude, longitude, timezone);
    const payload = {
      name,
      dob,
      time: normalizeTime(time),
      place,
      latitude: loc.latitude,
      longitude: loc.longitude,
      timezone: loc.timezone,
    };

    const cacheKey = `kundli:${JSON.stringify(payload)}`;
    if (calcCache.has(cacheKey)) {
      return res.json(calcCache.get(cacheKey));
    }

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/kundli`, payload);
    calcCache.set(cacheKey, data);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to calculate Kundli";
    console.error("Kundli API error:", msg);
    return res.status(500).json({ status: "error", message: msg });
  }
});

// 2. Kundli Matching (36 Guna)
app.post("/api/matching", async (req: Request, res: Response) => {
  try {
    const { boy, girl } = req.body;
    if (!boy || !girl) {
      return res.status(400).json({ status: "error", message: "boy and girl details are required" });
    }

    const boyLoc = await resolveLocation(boy.place, boy.latitude, boy.longitude, boy.timezone);
    const girlLoc = await resolveLocation(girl.place, girl.latitude, girl.longitude, girl.timezone);

    const payload = {
      boy: { ...boy, time: normalizeTime(boy.time), ...boyLoc },
      girl: { ...girl, time: normalizeTime(girl.time), ...girlLoc },
    };

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/matching`, payload);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to match Kundli";
    console.error("Matching API error:", msg);
    return res.status(500).json({ status: "error", message: msg });
  }
});

// 3. Daily Panchang
app.post("/api/panchang", async (req: Request, res: Response) => {
  try {
    const { date, place = "New Delhi, India", latitude, longitude, timezone } = req.body;
    if (!date) {
      return res.status(400).json({ status: "error", message: "date is required" });
    }

    const loc = await resolveLocation(place, latitude, longitude, timezone);
    const payload = { date, place, ...loc };

    const cacheKey = `panchang:${JSON.stringify(payload)}`;
    if (calcCache.has(cacheKey)) {
      return res.json(calcCache.get(cacheKey));
    }

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/panchang`, payload);
    calcCache.set(cacheKey, data);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to fetch Panchang";
    console.error("Panchang API error:", msg);
    return res.status(500).json({ status: "error", message: msg });
  }
});

// 4. Vimshottari Mahadasha
app.post("/api/dasha", async (req: Request, res: Response) => {
  try {
    const { name = "User", dob, time, place = "New Delhi, India", latitude, longitude, timezone } = req.body;
    const loc = await resolveLocation(place, latitude, longitude, timezone);
    const payload = { name, dob, time: normalizeTime(time), place, ...loc };

    const { data } = await axios.post(`${ASTRO_ENGINE_URL}/api/dasha`, payload);
    return res.json(data);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to calculate Dasha";
    return res.status(500).json({ status: "error", message: msg });
  }
});

// 5. AI Astrologer Chat (Rule-based + LLM-ready)
app.post("/api/ai/chat", async (req: Request, res: Response) => {
  const { message, kundli } = req.body;
  const lagna = kundli?.basicDetails?.lagna || "Virgo";
  const rashi = kundli?.basicDetails?.rashi || "Taurus";
  const nakshatra = kundli?.basicDetails?.nakshatra || "Krittika";
  const manglik = kundli?.dosha?.manglik?.isPresent ? "Manglik" : "Non-Manglik";

  const reply = `Based on your ${lagna} Ascendant (Lagna), ${rashi} Moon Sign, and ${nakshatra} Nakshatra (${manglik} status), regarding "${message}": planetary transits indicate steady progress when you focus on disciplined planning and clear communication. (Connect GEMINI_API_KEY in .env for full generative LLM responses.)`;

  return res.json({ status: "success", reply });
});

app.listen(PORT, () => {
  console.log(`Express API Gateway running on http://localhost:${PORT}`);
});
