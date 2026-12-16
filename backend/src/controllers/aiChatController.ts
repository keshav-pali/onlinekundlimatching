import type { Request, Response } from "express";
import axios from "axios";
import mongoose from "mongoose";
import { ChatHistory } from "../models/ChatHistory";

export async function chatWithAstrologer(req: Request, res: Response) {
  try {
    const { message, kundli, kundliContext, sessionId, language } = req.body;
    const ctx = kundli || kundliContext;
    if (!message || !String(message).trim()) {
      return res.status(400).json({ status: "error", message: "message is required" });
    }

    const lagna = ctx?.basicDetails?.lagna || ctx?.lagna || "Virgo";
    const rashi = ctx?.basicDetails?.rashi || ctx?.rashi || "Taurus";
    const nakshatra = ctx?.basicDetails?.nakshatra || ctx?.nakshatra || "Krittika";
    const manglik = (ctx?.dosha?.manglik?.isPresent ?? ctx?.manglik) ? "Manglik" : "Non-Manglik";

    const langInstruction =
      language === "en"
        ? "Respond strictly in clear English."
        : language === "hi"
        ? "Respond strictly in clear Hindi (Devanagari)."
        : "Match the user's language clearly.";

    const compactSummary = ctx
      ? JSON.stringify({
          profile: ctx.profile,
          basicDetails: ctx.basicDetails,
          dosha: ctx.dosha,
          planetsCount: Array.isArray(ctx.planets) ? ctx.planets.length : 0,
        })
      : `Lagna=${lagna}, Rashi=${rashi}, Nakshatra=${nakshatra}, Manglik=${manglik}`;

    const prompt = [
      "You are an experienced, grounded Vedic Jyotish AI astrologer for OnlineKundliMatching.",
      "Give clear, practical, empathetic guidance rooted in Vedic astrology principles without fear-mongering.",
      langInstruction,
      `Kundli Context: ${compactSummary}`,
      `User Question: ${String(message).trim()}`,
    ].join("\n\n");

    let reply = "";
    const geminiKey = process.env.GEMINI_API_KEY;
    const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const groqKey = process.env.GROQ_API_KEY;
    const groqModel = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

    if (geminiKey && !geminiKey.includes("<YOUR_GEMINI_API_KEY>")) {
      const gemResp = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.6 },
        },
        { timeout: 20000 }
      );
      reply = (
        gemResp.data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text || "")
          .join("") || ""
      ).trim();
    }

    if (!reply && groqKey && !groqKey.includes("<YOUR_GROQ_API_KEY>")) {
      const groqResp = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: groqModel,
          messages: [
            { role: "system", content: "You are a helpful, grounded Vedic astrology AI assistant." },
            { role: "user", content: prompt },
          ],
          temperature: 0.6,
        },
        {
          headers: {
            Authorization: `Bearer ${groqKey}`,
            "Content-Type": "application/json",
          },
          timeout: 15000,
        }
      );
      reply = (groqResp.data?.choices?.[0]?.message?.content || "").trim();
    }

    if (!reply) {
      reply = `Based on your ${lagna} Ascendant (Lagna), ${rashi} Moon Sign, and ${nakshatra} Nakshatra (${manglik} status), regarding "${String(message).trim()}": planetary transits indicate steady progress when you focus on disciplined planning and clear communication.`;
    }

    if (mongoose.connection.readyState === 1) {
      await ChatHistory.create({
        sessionId: sessionId || "default-session",
        userMessage: String(message).trim(),
        aiReply: reply,
        kundliSnapshot: ctx,
      });
    }

    return res.json({ status: "success", reply });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to generate AI response";
    console.error("AI Chat error:", msg);
    return res.status(500).json({ status: "error", message: msg });
  }
}
