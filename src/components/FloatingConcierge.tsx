"use client";

import { useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { BRAND, buildWhatsAppLeadUrl } from "@/data/northx";
import { trackEvent } from "@/lib/analyticsClient";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

const QUICK_QUESTIONS = [
  "Per sq.ft. turnkey rates?",
  "What brands do you use?",
  "Exterior facade timeline?",
];

export default function FloatingConcierge() {
  const [open, setOpen] = useState(false);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Namaste! I'm the North-X Design Consultant. Ask me about with-material interior/exterior rates, Century/Hettich specs, or book a North Delhi site visit.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadLocality, setLeadLocality] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    BRAND.whatsappMessage
  )}`;

  function toggleChat() {
    const next = !open;
    setOpen(next);
    if (next) trackEvent("chat_started");
  }

  async function sendQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply || "How can I assist with your project?" },
      ]);
      setShowLeadCapture(true);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I can share your query with our North Delhi design head—please enter your details below or tap WhatsApp.",
        },
      ]);
      setShowLeadCapture(true);
    } finally {
      setBusy(false);
    }
  }

  async function saveChatLead(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/submit-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leadSource: "Chatbot",
        clientName: leadName,
        phoneNumber: leadPhone,
        projectLocality: leadLocality,
        inquiryType: "AI Consultant Chat Inquiry",
        propertySize: "3BHK / Builder Floor",
        budgetTier: "₹20–40L",
        timelineToStart: "Consultation Requested",
      }),
    });
    if (res.ok) {
      setLeadSaved(true);
      trackEvent("lead_submitted", { locality: leadLocality });
    }
  }

  return (
    <div className="fixed bottom-16 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div className="w-[330px] overflow-hidden rounded-sm border border-charcoal/20 bg-white shadow-2xl sm:w-[365px]">
          <div className="flex items-center justify-between bg-charcoal px-4 py-3 text-offwhite">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brass" />
              <div>
                <p className="text-xs font-semibold tracking-wide">
                  North-X Virtual Consultant
                </p>
                <p className="text-[10px] text-offwhite/65">
                  24/7 Rates, Materials &amp; Site Visits
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI consultant"
              className="text-offwhite/70 hover:text-brass"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto bg-offwhite p-3.5 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`rounded-sm p-2.5 leading-relaxed ${
                  msg.role === "user"
                    ? "ml-8 bg-charcoal text-offwhite"
                    : "mr-6 border border-charcoal/10 bg-white text-charcoal"
                }`}
              >
                {msg.text}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="rounded-full border border-charcoal/20 bg-white px-2.5 py-1 text-[11px] font-medium text-charcoal hover:border-brass"
                >
                  {q}
                </button>
              ))}
            </div>

            {showLeadCapture && !leadSaved && (
              <form
                onSubmit={saveChatLead}
                className="space-y-2 rounded-sm border border-brass/40 bg-white p-3"
              >
                <p className="text-[11px] font-semibold text-charcoal">
                  Want a callback or site visit?
                </p>
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full rounded-sm border border-charcoal/20 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="tel"
                  required
                  placeholder="10-digit Mobile"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="w-full rounded-sm border border-charcoal/20 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="Locality (e.g., Model Town)"
                  value={leadLocality}
                  onChange={(e) => setLeadLocality(e.target.value)}
                  className="w-full rounded-sm border border-charcoal/20 px-2.5 py-1.5 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-sm bg-brass py-1.5 text-[11px] font-semibold text-charcoal uppercase"
                >
                  Send to Project Team
                </button>
              </form>
            )}

            {leadSaved && (
              <div className="space-y-2 rounded-sm bg-charcoal p-2.5 text-[11px] text-brass">
                <p>Saved! Our consultant will reach out shortly.</p>
                <a
                  href={buildWhatsAppLeadUrl({
                    source: "AI Consultant",
                    name: leadName,
                    phone: leadPhone,
                    locality: leadLocality,
                    scope: "Design Consultation",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Continue on WhatsApp Now
                </a>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex border-t border-charcoal/10 bg-white p-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask rates, brands, locality..."
              className="flex-1 px-2 text-xs text-charcoal focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              aria-label="Send message"
              className="rounded-sm bg-charcoal p-2 text-brass hover:bg-brass hover:text-charcoal"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-11 items-center gap-2 rounded-full border border-emerald-700/20 bg-emerald-600 px-4 text-xs font-semibold text-white shadow-lg transition hover:bg-emerald-700"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={toggleChat}
        aria-label="Open AI Design Consultant"
        className="flex h-12 items-center gap-2 rounded-full border border-brass/40 bg-charcoal px-4 text-xs font-semibold text-brass shadow-xl transition hover:bg-brass hover:text-charcoal"
      >
        <Bot className="h-4 w-4" />
        <span>AI Consultant</span>
      </button>
    </div>
  );
}
