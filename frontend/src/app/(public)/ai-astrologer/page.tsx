"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Sparkles, User, Bot, Loader2 } from "lucide-react";
import { useKundli } from "@/context/KundliContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "What does my current planetary placement say about my career?",
  "Tell me about my marriage and relationship prospects.",
  "Am I Manglik and are any remedies needed?",
  "What are my strengths based on Lagna, Rashi, and Nakshatra?",
];

export default function AIAstrologerPage() {
  const { kundli } = useKundli();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        text: `Namaste ${kundli.profile.name}! I have analyzed your Vedic Kundli (${kundli.basicDetails.lagna} Lagna, ${kundli.basicDetails.rashi} Moon Sign, ${kundli.basicDetails.nakshatra} Nakshatra). Ask me anything about your career, marriage, finances, or planetary periods.`,
      },
    ]);
  }, [
    kundli.profile.name,
    kundli.basicDetails.lagna,
    kundli.basicDetails.rashi,
    kundli.basicDetails.nakshatra,
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: textToSend.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend.trim(), kundli }),
      });
      if (!res.ok) throw new Error("Failed to get AI response");
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          text: data.reply || "I could not generate a response right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          text: "Unable to reach AI Astrologer service (:5001). Please make sure backend is running.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Personalized Vedic AI
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">AI Vedic Astrologer</h1>
        <p className="text-slate-600 text-sm">
          Ask questions grounded directly in your active Kundli chart, Ascendant, Moon Sign, and Nakshatra.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Chart Context</span>
            <p className="font-bold text-sm text-slate-900 mt-1">{kundli.profile.name}</p>
            <p className="text-xs text-slate-500">
              {kundli.profile.dob} • {kundli.profile.time}
            </p>
            <p className="text-xs text-slate-500">{kundli.profile.place}</p>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Lagna:</span>
              <span className="font-semibold text-slate-900">{kundli.basicDetails.lagna}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Rashi:</span>
              <span className="font-semibold text-slate-900">{kundli.basicDetails.rashi}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Nakshatra:</span>
              <span className="font-semibold text-slate-900">
                {kundli.basicDetails.nakshatra} (Pada {kundli.basicDetails.nakshatraPada})
              </span>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Quick Questions
            </span>
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="w-full text-left text-xs p-2.5 rounded-xl bg-slate-50 hover:bg-purple-50 text-slate-700 hover:text-purple-900 border border-slate-200/70 transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col h-[540px] overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {m.text}
                </div>
                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-purple-600" /> Consulting planetary positions...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3.5 border-t border-slate-100 flex items-center gap-2 bg-slate-50/60"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about career, marriage, dasha, or remedies..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
