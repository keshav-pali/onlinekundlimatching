import type { Request, Response } from "express";
import mongoose from "mongoose";
import { SeoPage } from "../models/SeoPage";

const fallbackSeoPages = new Map<string, Record<string, unknown>>();

export async function listSeoPages(_req: Request, res: Response) {
  if (mongoose.connection.readyState === 1) {
    const pages = await SeoPage.find().sort({ updatedAt: -1 }).lean();
    return res.json({ status: "success", pages });
  }
  return res.json({ status: "success", pages: Array.from(fallbackSeoPages.values()) });
}

export async function getSeoPageBySlug(req: Request, res: Response) {
  const rawParam = Array.isArray(req.params.slug) ? req.params.slug.join("/") : (req.params.slug || "");
  const rawSlug = String(rawParam).replace(/^\/+/, "");
  const normalizedSlug = rawSlug ? `/${rawSlug}` : "/";

  if (mongoose.connection.readyState === 1) {
    const page = await SeoPage.findOne({ slug: normalizedSlug }).lean();
    if (!page) {
      return res.status(404).json({ status: "error", message: "SEO page not found" });
    }
    return res.json({ status: "success", page });
  }

  const page = fallbackSeoPages.get(normalizedSlug);
  if (!page) {
    return res.status(404).json({ status: "error", message: "SEO page not found" });
  }
  return res.json({ status: "success", page });
}

export async function upsertSeoPage(req: Request, res: Response) {
  try {
    const { slug, metaTitle, metaDescription, h1, canonicalUrl, content } = req.body;
    if (!slug) {
      return res.status(400).json({ status: "error", message: "slug is required" });
    }
    const normalizedSlug = String(slug).startsWith("/") ? String(slug) : `/${slug}`;
    const doc = {
      slug: normalizedSlug,
      metaTitle: metaTitle || "",
      metaDescription: metaDescription || "",
      h1: h1 || "",
      canonicalUrl: canonicalUrl || "",
      content: content || "",
    };

    if (mongoose.connection.readyState === 1) {
      const saved = await SeoPage.findOneAndUpdate(
        { slug: normalizedSlug },
        { $set: doc },
        { upsert: true, new: true }
      );
      return res.json({ status: "success", page: saved });
    }

    fallbackSeoPages.set(normalizedSlug, doc);
    return res.json({ status: "success", page: doc });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to save SEO page";
    return res.status(500).json({ status: "error", message: msg });
  }
}
