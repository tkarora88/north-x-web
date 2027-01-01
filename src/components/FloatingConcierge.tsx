"use client";

import { useState } from "react";
import { Compass, MessageCircle, MessageSquare, Send, X } from "lucide-react";
import { BRAND, buildWhatsAppLeadUrl } from "@/data/northx";
import { trackConversionClick, trackEvent } from "@/lib/analyticsClient";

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
      text: "Namaste. I'm the North-X Design Consultant — ask about with-material interior/exterior rates, Century/Hettich specs, or book a site visit.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadLocality, setLeadLocality] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [leadBusy, setLeadBusy] = useState(false);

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
        body: JSON.stringify({ message: trimmed.slice(0, 500) }),
      });
      const isJson = res.headers.get("content-type")?.includes("application/json");
      const data = isJson ? await res.json() : {};
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: "Please enter your details below or tap WhatsApp so our project team can reply right away.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.reply || "How can I assist with your project?" },
        ]);
      }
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
    setLeadError("");
    let digits = leadPhone.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setLeadError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setLeadBusy(true);
    try {
      const res = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadSource: "Chatbot",
          clientName: leadName.trim(),
          phoneNumber: digits,
          projectLocality: leadLocality.trim(),
          inquiryType: "AI Consultant Chat Inquiry",
          propertySize: "3BHK / Builder Floor",
          budgetTier: "₹12–25 lakh",
          timelineToStart: "Consultation Requested",
          website: honeypot,
        }),
      });
      if (res.ok) {
        setLeadSaved(true);
        trackEvent("lead_submitted", { locality: leadLocality.trim() });
      } else {
        const isJson = res.headers.get("content-type")?.includes("application/json");
        const data = isJson ? await res.json().catch(() => ({})) : {};
        setLeadError(data.error || "Could not submit. Please check your details.");
      }
    } catch {
      setLeadError("Network error. Please tap WhatsApp below.");
    } finally {
      setLeadBusy(false);
    }
  }

  return (
    <div className="fixed bottom-[68px] right-3 z-50 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5">
      {open && (
        <div className="flex max-h-[calc(100dvh-160px)] w-[330px] flex-col overflow-hidden rounded-xl border border-charcoal/20 bg-white shadow-2xl sm:w-[365px]">
          <div className="flex items-center justify-between bg-charcoal px-4 py-3 text-offwhite">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-brass" />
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
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <input
                  type="text"
                  maxLength={80}
                  required
                  placeholder="Name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full rounded-sm border border-charcoal/20 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={16}
                  required
                  placeholder="10-digit Mobile"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="w-full rounded-lg border border-charcoal/20 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  maxLength={120}
                  required
                  placeholder="Locality (e.g., Model Town, Noida, Gurgaon)"
                  value={leadLocality}
                  onChange={(e) => setLeadLocality(e.target.value)}
                  className="w-full rounded-lg border border-charcoal/20 px-2.5 py-1.5 text-xs"
                />
                {leadError ? <p className="text-[11px] font-medium text-red-600">{leadError}</p> : null}
                <button
                  type="submit"
                  disabled={leadBusy}
                  className="glass-btn w-full rounded-full border border-[#F2D59B]/60 bg-brass/90 py-1.5 text-[11px] font-semibold text-charcoal uppercase disabled:opacity-60"
                >
                  {leadBusy ? "Sending..." : "Send to Project Team"}
                </button>
              </form>
            )}

            {leadSaved && (
              <div className="space-y-2 rounded-lg bg-charcoal p-2.5 text-[11px] text-brass">
                <p>Saved. Our consultant will reach out shortly.</p>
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
                  onClick={() => trackConversionClick("whatsapp")}
                  className="glass-btn inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-600/85 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-600"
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
              maxLength={500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask rates, brands, locality..."
              className="flex-1 px-2 text-xs text-charcoal focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              aria-label="Send message"
              className="rounded-full bg-charcoal p-2 text-brass hover:bg-brass hover:text-charcoal"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
          <p className="border-t border-charcoal/5 bg-offwhite px-3 py-1.5 text-center text-[10px] text-charcoal/60">
            AI answers are indicative; final rates are confirmed via written BOQ.
          </p>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get quote on WhatsApp"
        onClick={() => trackConversionClick("whatsapp")}
        className="glass-btn hidden h-10 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-600/80 px-4 text-xs font-semibold text-white hover:bg-emerald-600 sm:flex"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp Quote</span>
      </a>

      <button
        type="button"
        onClick={toggleChat}
        aria-label="Open Live Estimate Assistant"
        className="glass-btn flex h-10 items-center gap-2 rounded-full border border-brass/50 bg-charcoal/80 px-4 text-xs font-semibold text-brass hover:bg-brass/95 hover:text-charcoal"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Estimate Help</span>
      </button>
    </div>
  );
}
