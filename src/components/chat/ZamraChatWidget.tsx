"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  MessageSquareText,
  Phone,
  Send,
  Sparkles,
  User,
  X
} from "lucide-react";
import type {
  ChatActionLink,
  ChatLanguage
} from "@/lib/zamra-chat-engine";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface UIMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  actions?: ChatActionLink[];
}

interface ChatVisitorLead {
  fullName: string;
  phone: string;
  reference: string;
}

const VISITOR_STORAGE_KEY = "zamra_chat_visitor";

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

function buildWelcomeMessage(
  lang: ChatLanguage,
  visitorName?: string
): UIMessageItem {
  const firstName = visitorName?.trim().split(/\s+/)[0] || "";
  if (lang === "ml") {
    return {
      id: "welcome-ml",
      role: "assistant",
      content: firstName
        ? `സ്വാഗതം **${firstName}**! കൊച്ചി നോർത്ത് കളമശ്ശേരിയിലെ **സാംറ ഇന്റർനാഷണൽ കൺവെൻഷൻ & എക്സിബിഷൻ സെന്ററിന്റെ** ഹാളുകൾ, ഡൈനിംഗ് സൗകര്യങ്ങൾ, **ഇവന്റ് ഡെക്കറേഷൻ**, **ഇവന്റ് മാനേജ്‌മെന്റ്** എന്നിവയെക്കുറിച്ച് മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ചോദിക്കാം.`
        : "കൊച്ചി നോർത്ത് കളമശ്ശേരിയിലെ **സാംറ ഇന്റർനാഷണൽ കൺവെൻഷൻ & എക്സിബിഷൻ സെന്ററിലേക്ക്** സ്വാഗതം! ഞങ്ങളുടെ ഹാളുകൾ, ഡൈനിംഗ് സൗകര്യങ്ങൾ, **ഇവന്റ് ഡെക്കറേഷൻ**, **ഇവന്റ് മാനേജ്‌മെന്റ്** എന്നിവയെക്കുറിച്ച് മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ചോദിക്കാം.",
      actions: [
        { label: "തീയതിയും ചടങ്ങും ചേർക്കുക", action: "open-enquiry" },
        { label: "Switch to English", action: "switch-en" }
      ]
    };
  }
  return {
    id: "welcome-en",
    role: "assistant",
    content: firstName
      ? `Welcome, **${firstName}**! Ask me anything in **English** or **മലയാളം** about Zamra International’s pillarless halls, step-free dining, **Event Decoration**, or **Event Management** in North Kalamassery, Kochi.`
      : "Welcome to **Zamra International Convention & Exhibition Centre** in North Kalamassery, Kochi. Ask me anything in **English** or **മലയാളം** about our pillarless halls, step-free dining, **Event Decoration**, or **Event Management**.",
    actions: [
      { label: "Share Preferred Date", action: "open-enquiry" },
      { label: "മലയാളത്തിൽ ചാറ്റ് ചെയ്യാം", action: "switch-ml" }
    ]
  };
}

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

  // Mandatory Pre-Chat Visitor Gate State (saved in backend /api/enquiries)
  const [chatVisitor, setChatVisitor] = useState<ChatVisitorLead | null>(null);
  const [gateName, setGateName] = useState("");
  const [gatePhone, setGatePhone] = useState("");
  const [gateSubmitting, setGateSubmitting] = useState(false);
  const [gateError, setGateError] = useState("");

  const [messages, setMessages] = useState<UIMessageItem[]>([
    buildWelcomeMessage("en")
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(
    INITIAL_SUGGESTIONS.en
  );
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  // Optional inline date & occasion enrichment inside chat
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
      const savedRaw = sessionStorage.getItem(VISITOR_STORAGE_KEY);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw) as Partial<ChatVisitorLead>;
        if (parsed.fullName && parsed.phone && parsed.reference) {
          const restored: ChatVisitorLead = {
            fullName: parsed.fullName,
            phone: parsed.phone,
            reference: parsed.reference
          };
          setChatVisitor(restored);
          setLeadName(restored.fullName);
          setLeadPhone(restored.phone);
          setMessages([buildWelcomeMessage("en", restored.fullName)]);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending, showEnquiryForm, open, chatVisitor]);

  useEffect(() => {
    const onToggle = () => setOpen((v) => !v);
    window.addEventListener("zamra:toggle-chat", onToggle);
    return () => window.removeEventListener("zamra:toggle-chat", onToggle);
  }, []);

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
    setGateError("");
    setSuggestions(INITIAL_SUGGESTIONS[nextLang]);
    if (!chatVisitor) return;

    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith("welcome-")) {
        return [buildWelcomeMessage(nextLang, chatVisitor.fullName)];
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

  async function handleStartChatLead(e: React.FormEvent) {
    e.preventDefault();
    setGateError("");

    const trimmedName = gateName.trim();
    if (trimmedName.length < 2) {
      setGateError(
        language === "ml"
          ? "ദയവായി നിങ്ങളുടെ പേര് നൽകുക."
          : "Please enter your full name."
      );
      return;
    }

    const digits = gatePhone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setGateError(
        language === "ml"
          ? "ശരിയായ 10 അക്ക ഫോൺ / WhatsApp നമ്പർ നൽകുക."
          : "Please enter a valid 10–15 digit phone or WhatsApp number."
      );
      return;
    }

    setGateSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          phone: gatePhone.trim(),
          requestedService: "venue-and-events",
          source: "chat-engine",
          language,
          notes: "Started live chat with Zamra Concierge"
        })
      });
      const data = await res.json();

      if (res.ok && data.ok && data.enquiry?.reference) {
        const visitor: ChatVisitorLead = {
          fullName: trimmedName,
          phone: gatePhone.trim(),
          reference: String(data.enquiry.reference)
        };
        setChatVisitor(visitor);
        setLeadName(visitor.fullName);
        setLeadPhone(visitor.phone);
        setMessages([buildWelcomeMessage(language, visitor.fullName)]);
        setSuggestions(INITIAL_SUGGESTIONS[language]);
        try {
          sessionStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(visitor));
        } catch {}
      } else {
        setGateError(
          data.error ||
            (language === "ml"
              ? "ചാറ്റ് ആരംഭിക്കാൻ സാധിച്ചില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക."
              : "Could not start chat right now. Please try again.")
        );
      }
    } catch {
      setGateError(
        language === "ml"
          ? "നെറ്റ്‌വർക്ക് പിശക്. ദയവായി വീണ്ടും ശ്രമിക്കുക."
          : "Network error. Please try again."
      );
    } finally {
      setGateSubmitting(false);
    }
  }

  async function sendQuestion(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || sending || !chatVisitor) return;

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
                ? "ക്ഷമിക്കണം, താൽക്കാലിക തടസ്സം നേരിട്ടു. ദയവായി +91 98471 33335 എന്ന നമ്പറിൽ ബന്ധപ്പെടുക."
                : "Apologies, I experienced a momentary interruption. You may also reach our Kalamassery desk directly at +91 98471 33335."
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
              ? "നെറ്റ്‌വർക്ക് തകരാർ. ദയവായി വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ +91 98471 33335 എന്ന നമ്പറിൽ വിളിക്കുക."
              : "Unable to connect right now. Please try again or call our desk at +91 98471 33335."
        }
      ]);
    } finally {
      setSending(false);
    }
  }

  async function submitInlineLead(e: React.FormEvent) {
    e.preventDefault();
    setLeadError("");

    const finalName = (leadName || chatVisitor?.fullName || "").trim();
    const finalPhone = (leadPhone || chatVisitor?.phone || "").trim();

    if (finalName.length < 2) {
      setLeadError(
        language === "ml"
          ? "ദയവായി നിങ്ങളുടെ പേര് നൽകുക."
          : "Please enter your full name."
      );
      return;
    }
    const digits = finalPhone.replace(/\D/g, "");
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
          fullName: finalName,
          phone: finalPhone,
          occasion: leadOccasion,
          eventDate: leadDate,
          requestedService: "venue-and-events",
          source: "chat-engine",
          language,
          updateReference: chatVisitor?.reference || "",
          notes: "Shared preferred date & occasion via Zamra Chat Concierge"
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
                ? `നന്ദി **${finalName}**! നിങ്ങളുടെ ചടങ്ങിന്റെ വിവരങ്ങൾ സാംറ ഡെസ്കിൽ രേഖപ്പെടുത്തിയിട്ടുണ്ട്.\n• **റഫറൻസ് നമ്പർ:** **${ref}**\nഞങ്ങളുടെ നോർത്ത് കളമശ്ശേരി ടീം ഉടൻ തന്നെ നിങ്ങളെ ബന്ധപ്പെടുന്നതാണ്.`
                : `Thank you, **${finalName}**! Your preferred event details have been updated with our North Kalamassery desk.\n• **Reference ID:** **${ref}**\nOur hospitality team will reach out shortly to assist you.`,
            actions: [
              {
                label:
                  language === "ml"
                    ? "WhatsApp-ൽ തുടരുക"
                    : "Continue on WhatsApp",
                href: `https://wa.me/${
                  ZAMRA_BRAND.contact.whatsappDigits
                }?text=${encodeURIComponent(
                  `Hello Zamra International, my enquiry reference is ${ref} (${finalName}).`
                )}`,
                external: true
              }
            ]
          }
        ]);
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
      if (chatVisitor) {
        setLeadName(chatVisitor.fullName);
        setLeadPhone(chatVisitor.phone);
      }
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
    <div className="fixed bottom-[72px] md:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end pointer-events-none">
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

            {!chatVisitor ? (
              /* =========================================================== */
              /* PRE-CHAT VISITOR REGISTRATION GATE (SAVED TO BACKEND)       */
              /* =========================================================== */
              <div className="relative flex-1 overflow-y-auto p-5 bg-zamra-bg space-y-4">
                {gateSubmitting ? (
                  <ZamraBrandLoader
                    variant="overlay"
                    statusText={
                      language === "ml"
                        ? "സാംറ കൺസിയർജിലേക്ക് ബന്ധിപ്പിക്കുന്നു..."
                        : "Connecting to Zamra Concierge..."
                    }
                  />
                ) : null}
                <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-4 shadow-sm space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                    {language === "ml"
                      ? "സാംറ കൺസിയർജ് • കൊച്ചി"
                      : "Zamra Live Concierge"}
                  </div>
                  <h3 className="font-display text-xl font-medium text-zamra-text leading-snug">
                    {language === "ml"
                      ? "ചാറ്റ് ആരംഭിക്കാൻ നിങ്ങളുടെ വിവരങ്ങൾ നൽകുക"
                      : "Enter your details to start chatting"}
                  </h3>
                  <p className="text-xs text-zamra-muted leading-relaxed">
                    {language === "ml"
                      ? "ഹാളുകൾ, ഇവന്റ് ഡെക്കറേഷൻ, ഇവന്റ് മാനേജ്‌മെന്റ് എന്നിവയെക്കുറിച്ച് മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ഉടൻ ചോദിക്കാം."
                      : "Share your name and phone number to ask instantly in English or മലയാളം about halls, Event Decoration, and Event Management."}
                  </p>
                </div>

                <form
                  onSubmit={handleStartChatLead}
                  className="rounded-2xl bg-zamra-surface border border-zamra-gold/45 p-4 sm:p-5 space-y-3.5 shadow-card"
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="zamra-chat-gate-name"
                      className="block text-xs font-semibold text-zamra-text"
                    >
                      {language === "ml" ? "നിങ്ങളുടെ പേര് *" : "Full Name *"}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zamra-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="zamra-chat-gate-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={gateName}
                        onChange={(e) => setGateName(e.target.value)}
                        placeholder={
                          language === "ml"
                            ? "നിങ്ങളുടെ പേര് നൽകുക"
                            : "Enter your full name"
                        }
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text placeholder:text-zamra-muted/75 focus:outline-none focus:border-zamra-gold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="zamra-chat-gate-phone"
                      className="block text-xs font-semibold text-zamra-text"
                    >
                      {language === "ml"
                        ? "ഫോൺ / WhatsApp നമ്പർ *"
                        : "Phone / WhatsApp Number *"}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-zamra-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="zamra-chat-gate-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={gatePhone}
                        onChange={(e) => setGatePhone(e.target.value)}
                        placeholder={
                          language === "ml"
                            ? "+91 98471 33335"
                            : "10-digit mobile / WhatsApp number"
                        }
                        className="font-num w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text placeholder:font-sans placeholder:text-zamra-muted/75 focus:outline-none focus:border-zamra-gold"
                      />
                    </div>
                  </div>

                  {gateError ? (
                    <p className="text-xs text-red-600 font-medium">
                      {gateError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={gateSubmitting}
                    className="btn-enquire-sheen w-full min-h-[46px] px-5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                  >
                    <span>
                      {gateSubmitting
                        ? language === "ml"
                          ? "ആരംഭിക്കുന്നു..."
                          : "Starting Chat..."
                        : language === "ml"
                        ? "ചാറ്റ് ആരംഭിക്കുക"
                        : "Start Live Chat"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-zamra-muted text-center leading-relaxed">
                    {language === "ml"
                      ? "ഇവന്റ് സഹായത്തിനായി ഞങ്ങളുടെ നോർത്ത് കളമശ്ശേരി ടീമിന് ബന്ധപ്പെടാൻ മാത്രം."
                      : "Saved securely with Zamra’s North Kalamassery hospitality desk."}
                  </p>
                </form>
              </div>
            ) : (
              /* =========================================================== */
              /* UNLOCKED LIVE BILINGUAL CHAT STREAM                         */
              /* =========================================================== */
              <>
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

                  {/* Optional Inline Date & Occasion Card */}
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
                              ? "തീയതിയും ചടങ്ങും ചേർക്കുക"
                              : "Share Preferred Date & Occasion"}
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
                            {language === "ml"
                              ? "കോർപ്പറേറ്റ് ഇവന്റ്"
                              : "Corporate Event"}
                          </option>
                        </select>
                        <input
                          type="date"
                          value={leadDate}
                          onChange={(e) => setLeadDate(e.target.value)}
                          aria-label="Preferred Date"
                          className="font-num w-full px-3 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs text-zamra-text focus:outline-none focus:border-zamra-gold"
                        />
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
                            : "Saving..."
                          : language === "ml"
                          ? "സാംറ ഡെസ്കിലേക്ക് അയക്കുക"
                          : "Save Preferred Date"}
                      </button>
                    </form>
                  ) : null}

                  {leadReference && !showEnquiryForm ? (
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 px-1">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-num">Saved • Ref {leadReference}</span>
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
              </>
            )}
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Floating Concierge Launcher — Shown on tablet/desktop (mobile launches cleanly from top navbar icon so zero floating bubble blocks cards/buttons!) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={
          open
            ? "Close Zamra Chat Concierge"
            : "Open Zamra Chat Concierge (English & Malayalam)"
        }
        className="hidden md:inline-flex pointer-events-auto group items-center gap-2.5 pl-3.5 pr-5 min-h-[52px] rounded-full bg-[#11100E]/95 backdrop-blur-md text-white border border-zamra-gold/60 hover:border-zamra-gold shadow-2xl transition-all hover:-translate-y-0.5"
      >
        <span className="relative w-8 h-8 rounded-full bg-zamra-gold text-[#11100E] inline-flex items-center justify-center shrink-0">
          {open ? (
            <X className="w-4 h-4" />
          ) : (
            <MessageSquareText className="w-4 h-4" />
          )}
          {!open ? (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#11100E]" />
          ) : null}
        </span>
        <span className="hidden sm:block text-left">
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
