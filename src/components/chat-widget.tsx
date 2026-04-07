"use client";

import { useState } from "react";
import { HiOutlineChat, HiOutlineX, HiPaperAirplane } from "react-icons/hi";

interface Msg {
  from: "bot" | "user";
  text: string;
}

const STARTERS = [
  "How do I book a home collection?",
  "What is in a full-body checkup?",
  "How do I download my report?",
  "Do you have NABL accreditation?",
];

const BOT_REPLIES: Record<string, string> = {
  default: "Thanks! A patient care specialist will join in a moment. Meanwhile feel free to ask your question — I'll do my best to help.",
  book: "To book home collection, head to /book/home-collection — pick your test, your slot, your address, and we'll arrive on time. Free above ₹499.",
  report: "Your report is ready 24h after sample collection. Visit /report and enter your Lab ID + PIN from the booking SMS.",
  package: "Our most-loved package is Shakti Advanced — 92 parameters across 14 tests for ₹1,899. Browse all at /packages.",
  nabl: "Yes — all 14 reference labs are NABL & CAP accredited. We're audited annually by independent assessors.",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi! I'm Shakti, your patient care assistant. How can I help today?" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    const lower = text.toLowerCase();
    const reply =
      lower.includes("book") || lower.includes("home") ? BOT_REPLIES.book :
      lower.includes("report") || lower.includes("download") ? BOT_REPLIES.report :
      lower.includes("package") || lower.includes("checkup") ? BOT_REPLIES.package :
      lower.includes("nabl") || lower.includes("accredit") ? BOT_REPLIES.nabl :
      BOT_REPLIES.default;

    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: reply }]);
    }, 600);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-brand text-brand-ink items-center justify-center shadow-[0_12px_32px_-8px_rgb(var(--brand)/0.6)] hover:bg-brand-deep transition"
      >
        {open ? <HiOutlineX className="text-2xl" /> : <HiOutlineChat className="text-2xl" />}
      </button>

      {/* Chat panel */}
      <div
        className={`hidden lg:flex fixed bottom-24 right-6 z-40 w-[360px] h-[500px] flex-col card overflow-hidden shadow-2xl transition-all duration-300 origin-bottom-right ${
          open ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <header className="px-5 py-4 bg-brand-deep text-brand-ink flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent text-brand-deep flex items-center justify-center font-display text-lg">
            S
          </div>
          <div>
            <p className="font-medium">Shakti Care</p>
            <p className="text-[11px] opacity-80 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Online · replies in 30s
            </p>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] px-4 py-2.5 rounded-md text-sm leading-relaxed ${
                m.from === "bot"
                  ? "bg-elevated text-ink rounded-bl-sm"
                  : "ml-auto bg-brand text-brand-ink rounded-br-sm"
              }`}
            >
              {m.text}
            </div>
          ))}
          {messages.length <= 1 && (
            <div className="pt-3 space-y-2">
              <p className="text-xs text-muted">Try asking:</p>
              {STARTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="block w-full text-left px-3 py-2 rounded-md border border-border text-sm text-ink hover:border-brand hover:text-brand transition"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="border-t border-border p-3 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2.5 rounded-full bg-elevated text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-brand text-brand-ink flex items-center justify-center hover:bg-brand-deep"
            aria-label="Send"
          >
            <HiPaperAirplane className="text-lg rotate-90" />
          </button>
        </form>
      </div>
    </>
  );
}
