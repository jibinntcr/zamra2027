"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  MessageSquareText,
  Send,
  Sparkles,
  X
} from "lucide-react";
import type {
  ChatActionLink,
  ChatLanguage
} from "@/lib/zamra-chat-engine";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface UIMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  actions?: ChatActionLink[];
}

const INITIAL_SUGGESTIONS: Record<ChatLanguage, string[]> = {
  en: [
    "What services does Zamra offer?",
    "Halls & guest capacities",
    "Event decoration & event management",
    "Dressing & VIP green rooms",
    "Location, parking & venue tour"
  ],
  ml: [
    "സാംറയിലെ പ്രധാന സേവനങ്ങൾ എന്തൊക്കെയാണ്?",
    "ഹാളുകളുടെ കപ്പാസിറ്റിയും സൗകര്യങ്ങളും",
    "ഇവന്റ് ഡെക്കറേഷനും മാനേജ്‌മെന്റും",
    "ഡ്രസ്സിംഗ് & ഗ്രീൻ റൂം സൗകര്യങ്ങൾ",
    "പാർക്കിംഗും ലൊക്കേഷനും"
  ]
};

const WELCOME_MESSAGE: Record<ChatLanguage, UIMessageItem> = {
  en: {
    id: "welcome-en",
    role: "assistant",
    content:
      "Welcome to **Zamra International Convention & Exhibition Centre** in North Kalamassery, Kochi. Ask me anything in **English** or **മലയാളം** about our pillarless halls, step-free dining, **Event Decoration**, or **Event Management**.",
    actions: [
      { label: "Share Date & Contact", action: "open-enquiry" },
      { label: "മലയാളത്തിൽ ചാറ്റ് ചെയ്യാം", action: "switch-ml" }
    ]
  },
  ml: {
    id: "welcome-ml",
    role: "assistant",
    content:
      "കൊച്ചി നോർത്ത് കളമശ്ശേരിയിലെ **സാംറ ഇന്റർനാഷണൽ കൺവെൻഷൻ & എക്സിബിഷൻ സെന്ററിലേക്ക്** സ്വാഗതം! ഞങ്ങളുടെ ഹാളുകൾ, ഡൈനിംഗ് സൗകര്യങ്ങൾ, **ഇവന്റ് ഡെക്കറേഷൻ**, **ഇവന്റ് മാനേജ്‌മെന്റ്** എന്നിവയെക്കുറിച്ച് മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ചോദിക്കാം.",
    actions: [
      { label: "തീയതിയും വിവരങ്ങളും നൽകുക", action: "open-enquiry" },
      { label: "Switch to English", action: "switch-en" }
    ]
  }
};

function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    if (!line.trim()) {
      return <div key={`sp-${lineIdx}`} className="h-2" />;
    }
    const parts = line.split(/(\*\*(?:(?!\*\*).)+\*\*)/g);
    return (
      <p key={`ln-${lineIdx}`} className="leading-relaxed">
        {parts.map((part, partIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={partIdx} className="font-semibold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

export function ZamraChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<ChatLanguage>("en");
  const [sessionId, setSessionId] = useState("zamra-guest");
  const [messages, setMessages] = useState<UIMessageItem[]>([
    WELCOME_MESSAGE.en
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(
    INITIAL_SUGGESTIONS.en
  );
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // Inline quick enquiry state inside chat
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadOccasion, setLeadOccasion] = useState("wedding");
  const [leadDate, setLeadDate] = useState("");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [leadReference, setLeadReference] = useState("");

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const existing = sessionStorage.getItem("zamra_chat_sid");
      if (existing) {
        setSessionId(existing);
      } else {
        const next = `zmr_${Date.now().toString(36)}_${Math.random()
          .toString(36)
          .slice(2, 7)}`;
        sessionStorage.setItem("zamra_chat_sid", next);
        setSessionId(next);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending, showEnquiryForm, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  function handleLanguageSwitch(nextLang: ChatLanguage) {
    setLanguage(nextLang);
    setSuggestions(INITIAL_SUGGESTIONS[nextLang]);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith("welcome-")) {
        return [WELCOME_MESSAGE[nextLang]];
      }
      return [
        ...prev,
        {
          id: `lang-${Date.now()}`,
          role: "assistant",
          content:
            nextLang === "ml"
              ? "ഭാഷ **മലയാളത്തിലേക്ക്** മാറ്റിയിരിക്കുന്നു. സാംറയുടെ ഹാളുകൾ, ഇവന്റ് ഡെക്കറേഷൻ, ഇവന്റ് മാനേജ്‌മെന്റ് എന്നിവയെക്കുറിച്ച് ചോദിക്കാം."
              : "Switched to **English**. Ask me about Zamra’s convention & exhibition halls, Event Decoration, or Event Management."
        }
      ];
    });
  }

  async function sendQuestion(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;

    const userMsg: UIMessageItem = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed
    };

    const historyPayload = messages
      .filter((m) => !m.id.startsWith("welcome-") && !m.id.startsWith("lang-"))
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          language,
          sessionId,
          history: historyPayload
        })
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        if (data.language === "ml" || data.language === "en") {
          setLanguage(data.language);
        }
        if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
          setSuggestions(data.suggestions);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.reply,
            actions: Array.isArray(data.actions) ? data.actions : undefined
          }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content:
              language === "ml"
                ? "ക്ഷമിക്കണം, താൽക്കാലിക തടസ്സം നേരിട്ടു. ദയവായി +91 98471 44445 എന്ന നമ്പറിൽ ബന്ധപ്പെടുക."
                : "Apologies, I experienced a momentary interruption. You may also reach our North Kalamassery desk directly at +91 98471 44445."
          }
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            language === "ml"
              ? "നെറ്റ്‌വർക്ക് തകരാർ. ദയവായി വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ +91 98471 44445 എന്ന നമ്പറിൽ വിളിക്കുക."
              : "Unable to connect right now. Please try again or call our desk at +91 98471 44445."
        }
      ]);
    } finally {
      setSending(false);
    }
  }

  async function submitInlineLead(e: React.FormEvent) {
    e.preventDefault();
    setLeadError("");

    if (leadName.trim().length < 2) {
      setLeadError(
        language === "ml"
          ? "ദയവായി നിങ്ങളുടെ പേര് നൽകുക."
          : "Please enter your full name."
      );
      return;
    }
    const digits = leadPhone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setLeadError(
        language === "ml"
          ? "ശരിയായ 10 അക്ക ഫോൺ / WhatsApp നമ്പർ നൽകുക."
          : "Please enter a valid 10–15 digit phone or WhatsApp number."
      );
      return;
    }

    setLeadSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: leadName.trim(),
          phone: leadPhone.trim(),
          occasion: leadOccasion,
          eventDate: leadDate,
          requestedService: "venue-and-events",
          source: "chat-engine",
          language,
          notes: "Submitted via Zamra Bilingual Chat Concierge"
        })
      });
      const data = await res.json();
      if (res.ok && data.ok && data.enquiry?.reference) {
        const ref = data.enquiry.reference as string;
        setLeadReference(ref);
        setShowEnquiryForm(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `lead-ok-${Date.now()}`,
            role: "assistant",
            content:
              language === "ml"
                ? `നന്ദി **${leadName.trim()}**! നിങ്ങളുടെ അന്വേഷണം സാംറ ബാക്കെൻഡിൽ സുരക്ഷിതമായി രേഖപ്പെടുത്തിയിട്ടുണ്ട്.\n• **റഫറൻസ് നമ്പർ:** **${ref}**\nഞങ്ങളുടെ നോർത്ത് കളമശ്ശേരി ടീം ഉടൻ തന്നെ നിങ്ങളെ ബന്ധപ്പെടുന്നതാണ്.`
                : `Thank you, **${leadName.trim()}**! Your enquiry has been recorded with our North Kalamassery desk.\n• **Reference ID:** **${ref}**\nOur hospitality team will reach out shortly to assist you.`,
            actions: [
              {
                label:
                  language === "ml"
                    ? "WhatsApp-ൽ തുടരുക"
                    : "Continue on WhatsApp",
                href: `https://wa.me/${
                  ZAMRA_BRAND.contact.whatsappDigits
                }?text=${encodeURIComponent(
                  `Hello Zamra International, my enquiry reference is ${ref} (${leadName.trim()}).`
                )}`,
                external: true
              }
            ]
          }
        ]);
        setLeadName("");
        setLeadPhone("");
        setLeadDate("");
      } else {
        setLeadError(
          data.error ||
            (language === "ml"
              ? "സമർപ്പിക്കാൻ സാധിച്ചില്ല. വീണ്ടും ശ്രമിക്കുക."
              : "Could not submit right now. Please try again.")
        );
      }
    } catch {
      setLeadError(
        language === "ml"
          ? "നെറ്റ്‌വർക്ക് പിശക്. വീണ്ടും ശ്രമിക്കുക."
          : "Network error. Please try again."
      );
    } finally {
      setLeadSubmitting(false);
    }
  }

  function handleActionClick(act: ChatActionLink) {
    if (act.action === "open-enquiry") {
      setLeadReference("");
      setShowEnquiryForm(true);
      return;
    }
    if (act.action === "switch-ml") {
      handleLanguageSwitch("ml");
      return;
    }
    if (act.action === "switch-en") {
      handleLanguageSwitch("en");
      return;
    }
  }

  return (
    <div className="fixed bottom-[76px] md:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {open ? (
          <motion.section
            key="zamra-chat-panel"
            role="dialog"
            aria-label="Zamra Bilingual Concierge Chat"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mb-3 w-[calc(100vw-1.5rem)] sm:w-[412px] max-h-[min(630px,calc(100dvh-150px))] md:max-h-[min(650px,calc(100dvh-110px))] rounded-2xl overflow-hidden bg-zamra-surface border border-zamra-border shadow-2xl flex flex-col"
          >
            {/* Obsidian Concierge Header */}
            <div className="bg-[#121212] text-white px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-zamra-gold/15 border border-zamra-gold/40 text-zamra-gold-light inline-flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-base font-medium leading-tight truncate">
                    Zamra Concierge
                  </div>
                  <div className="text-[11px] text-white/65 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="truncate">
                      {language === "ml"
                        ? "നോർത്ത് കളമശ്ശേരി • തത്സമയ സഹായം"
                        : "North Kalamassery • Live Assistant"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {/* Bilingual Toggle */}
                <div
                  className="inline-flex items-center rounded-full bg-white/[0.07] border border-white/15 p-0.5 text-[11px] font-semibold"
                  role="group"
                  aria-label="Chat language"
                >
                  <button
                    type="button"
                    onClick={() => handleLanguageSwitch("en")}
                    className={`px-2.5 py-1 rounded-full transition-colors ${
                      language === "en"
                        ? "bg-zamra-gold text-[#121212]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageSwitch("ml")}
                    className={`px-2.5 py-1 rounded-full transition-colors ${
                      language === "ml"
                        ? "bg-zamra-gold text-[#121212]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    മലയാളം
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close concierge chat"
                  className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/10 text-white/80 hover:text-white inline-flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Stream */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-zamra-bg"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13.5px] shadow-sm space-y-1 ${
                        isUser
                          ? "bg-[#121212] text-white rounded-br-sm"
                          : "bg-zamra-surface text-zamra-text border border-zamra-border rounded-bl-sm"
                      }`}
                    >
                      {renderFormattedText(msg.content)}
                    </div>

                    {!isUser && msg.actions && msg.actions.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                        {msg.actions.map((act, idx) => {
                          if (act.href) {
                            return act.external ? (
                              <a
                                key={idx}
                                href={act.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-zamra-surface border border-zamra-gold/45 hover:border-zamra-gold text-xs font-semibold text-zamra-text transition-colors"
                              >
                                <span>{act.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
                              </a>
                            ) : (
                              <Link
                                key={idx}
                                href={act.href}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-zamra-surface border border-zamra-gold/45 hover:border-zamra-gold text-xs font-semibold text-zamra-text transition-colors"
                              >
                                <span>{act.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
                              </Link>
                            );
                          }
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleActionClick(act)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs font-semibold transition-colors"
                            >
                              <span>{act.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {sending ? (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-sm bg-zamra-surface border border-zamra-border px-4 py-3 text-xs text-zamra-muted inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zamra-gold animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-zamra-gold animate-bounce"
                      style={{ animationDelay: "120ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-zamra-gold animate-bounce"
                      style={{ animationDelay: "240ms" }}
                    />
                  </div>
                </div>
              ) : null}

              {/* Inline Date & Callback Enquiry Card */}
              {showEnquiryForm ? (
                <form
                  onSubmit={submitInlineLead}
                  className="rounded-2xl bg-zamra-surface border border-zamra-gold/50 p-4 space-y-3 shadow-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-zamra-gold-deep">
                      <CalendarCheck className="w-4 h-4" />
                      <span>
                        {language === "ml"
                          ? "തീയതിയും ഫോൺ നമ്പറും"
                          : "Quick Date & Callback Request"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowEnquiryForm(false)}
                      className="text-xs text-zamra-muted hover:text-zamra-text"
                    >
                      {language === "ml" ? "അടയ്ക്കുക" : "Close"}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder={
                        language === "ml" ? "നിങ്ങളുടെ പേര് *" : "Full Name *"
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text focus:outline-none focus:border-zamra-gold"
                    />
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder={
                        language === "ml"
                          ? "ഫോൺ / WhatsApp നമ്പർ *"
                          : "Phone / WhatsApp Number *"
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text focus:outline-none focus:border-zamra-gold"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={leadOccasion}
                        onChange={(e) => setLeadOccasion(e.target.value)}
                        aria-label="Occasion Type"
                        className="w-full px-3 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs text-zamra-text focus:outline-none focus:border-zamra-gold"
                      >
                        <option value="wedding">
                          {language === "ml" ? "വിവാഹം / റിസപ്ഷൻ" : "Wedding"}
                        </option>
                        <option value="celebration">
                          {language === "ml" ? "കുടുംബ ചടങ്ങ്" : "Celebration"}
                        </option>
                        <option value="conference">
                          {language === "ml" ? "കോൺഫറൻസ്" : "Conference"}
                        </option>
                        <option value="exhibition">
                          {language === "ml" ? "എക്സിബിഷൻ" : "Exhibition"}
                        </option>
                        <option value="corporate">
                          {language === "ml" ? "കോർപ്പറേറ്റ് ഇവന്റ്" : "Corporate Event"}
                        </option>
                      </select>
                      <input
                        type="date"
                        value={leadDate}
                        onChange={(e) => setLeadDate(e.target.value)}
                        aria-label="Preferred Date"
                        className="w-full px-3 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs text-zamra-text focus:outline-none focus:border-zamra-gold"
                      />
                    </div>
                  </div>

                  {leadError ? (
                    <p className="text-xs text-red-600">{leadError}</p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="w-full py-2.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs font-semibold transition-colors disabled:opacity-60"
                  >
                    {leadSubmitting
                      ? language === "ml"
                        ? "സമർപ്പിക്കുന്നു..."
                        : "Saving Enquiry..."
                      : language === "ml"
                      ? "സാംറ ഡെസ്കിലേക്ക് അയക്കുക"
                      : "Send to Zamra Desk"}
                  </button>
                </form>
              ) : null}

              {leadReference && !showEnquiryForm ? (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 px-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Saved • Ref {leadReference}</span>
                </div>
              ) : null}
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="px-3.5 py-2 bg-zamra-subtle border-t border-zamra-border flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {suggestions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendQuestion(chip)}
                  disabled={sending}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-[11.5px] font-medium text-zamra-text transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Message Input Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="p-3 bg-zamra-surface border-t border-zamra-border flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  language === "ml"
                    ? "മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ചോദിക്കൂ..."
                    : "Ask in English or മലയാളം..."
                }
                aria-label="Message Zamra Concierge"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-zamra-bg border border-zamra-border text-sm text-zamra-text placeholder:text-zamra-muted focus:outline-none focus:border-zamra-gold"
              />
              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] inline-flex items-center justify-center shrink-0 transition-colors disabled:opacity-45"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Floating Concierge Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={
          open
            ? "Close Zamra Chat Concierge"
            : "Open Zamra Chat Concierge (English & Malayalam)"
        }
        className="pointer-events-auto group inline-flex items-center gap-2.5 pl-3.5 pr-4 sm:pr-5 min-h-[48px] sm:min-h-[52px] rounded-full bg-[#121212] text-white border border-zamra-gold/55 hover:border-zamra-gold shadow-2xl transition-all hover:-translate-y-0.5"
      >
        <span className="relative w-8 h-8 rounded-full bg-zamra-gold text-[#121212] inline-flex items-center justify-center shrink-0">
          {open ? (
            <X className="w-4 h-4" />
          ) : (
            <MessageSquareText className="w-4 h-4" />
          )}
          {!open ? (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#121212]" />
          ) : null}
        </span>
        <span className="text-left">
          <span className="block text-xs sm:text-[13px] font-semibold leading-tight text-white">
            {open ? "Close Chat" : "Ask Zamra"}
          </span>
          <span className="block text-[10px] font-medium text-zamra-gold-light leading-tight">
            EN &bull; മലയാളം
          </span>
        </span>
      </button>
    </div>
  );
}
