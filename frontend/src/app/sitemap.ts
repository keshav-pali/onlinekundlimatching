import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://onlinekundlimatching.com";
  return [
    { url: `${baseUrl}/`, lastModified: "2026-11-30" },
    { url: `${baseUrl}/kundli`, lastModified: "2026-11-30" },
    { url: `${baseUrl}/kundli-matching`, lastModified: "2026-11-30" },
    { url: `${baseUrl}/panchang`, lastModified: "2026-11-30" },
    { url: `${baseUrl}/ai-astrologer`, lastModified: "2026-11-30" },
    { url: `${baseUrl}/horoscope`, lastModified: "2026-11-30" },
  ];
}
