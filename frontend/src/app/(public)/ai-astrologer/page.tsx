"use client";

import React, { useState } from "react";
import { Bot, Send, User, Sparkles } from "lucide-react";
import mockKundli from "@/data/mockKundli.json";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Message {
  role: "assistant" | "user";
  text: string;
}

const SAMPLE_PROMPTS = [
  "When is the best time for my career growth?",
  "Tell me about my marriage and Manglik status.",
  "What does Jupiter in my 7th house mean?",
];

export default function AiAstrologerPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: `Namaste ${mockKundli.profile.name}! I have analyzed your Vedic Kundli (${mockKundli.basicDetails.lagna} Lagna, ${mockKundli.basicDetails.rashi} Moon Sign, ${mockKundli.basicDetails.nakshatra} Nakshatra). Ask me anything about your career, marriage, finances, or planetary periods.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || sending) return;
    const userMsg: Message = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, kundli: mockKundli }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Unable to reach backend server right now. Please ensure Express is running on port 5000." },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid md:grid-cols-12 gap-6 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[600px]">
        <aside className="md:col-span-4 bg-slate-50 border-r border-slate-200 p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-700 font-bold">
              <Bot className="w-5 h-5" />
              <span>AI Vedic Astrologer</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5 text-xs">
              <span className="text-[10px] font-bold uppercase text-indigo-600">Active Kundli Profile</span>
              <p className="font-bold text-sm text-slate-900">{mockKundli.profile.name}</p>
              <p className="text-slate-500">{mockKundli.profile.dob} • {mockKundli.profile.time}</p>
              <p className="text-slate-500">{mockKundli.profile.place}</p>
              <div className="pt-2 border-t border-slate-100 flex justify-between">
                <span className="text-slate-500">Lagna:</span>
                <span className="font-semibold">{mockKundli.basicDetails.lagna}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Rashi:</span>
                <span className="font-semibold">{mockKundli.basicDetails.rashi}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-slate-500 uppercase">Suggested Questions</span>
              {SAMPLE_PROMPTS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left text-xs p-2.5 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 text-slate-700 transition cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-slate-400 mt-4">Grounded in Swiss Ephemeris planetary degrees.</p>
        </aside>

        <section className="md:col-span-8 flex flex-col h-[600px]">
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-slate-100 text-slate-800 rounded-bl-none"
                  }`}
                >
                  {m.text}
                </div>
                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-4 border-t border-slate-200 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about career, marriage, compatibility, or dasha..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button type="submit" disabled={sending} className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1.5 text-sm font-semibold cursor-pointer">
              <Send className="w-4 h-4" /> Send
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
