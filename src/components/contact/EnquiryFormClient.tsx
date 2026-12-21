"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const OCCASION_OPTIONS: { value: string; label: string }[] = [
  { value: "wedding", label: "Wedding & Reception" },
  { value: "celebration", label: "Private Celebration / Engagement" },
  { value: "corporate", label: "Corporate Event" },
  { value: "conference", label: "Conference / Convention" },
  { value: "exhibition", label: "Exhibition / Trade Fair" }
];

const OCCASION_MAP: Record<string, string> = Object.fromEntries(
  OCCASION_OPTIONS.map((o) => [o.value, o.label])
);

interface SavedConfirmation {
  reference: string;
  occasion: string;
  eventDate: string;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
}

export function EnquiryFormClient({
  initialService = "",
  initialOccasion = "",
  initialSpace = "advise",
  initialDate = "",
  initialGuests = ""
}: {
  initialService?: string;
  initialOccasion?: string;
  initialSpace?: string;
  initialDate?: string;
  initialGuests?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState(
    OCCASION_MAP[initialOccasion] ? initialOccasion : ""
  );
  const [eventDate, setEventDate] = useState(initialDate);
  const [notes, setNotes] = useState("");
  const [minDate, setMinDate] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<SavedConfirmation | null>(null);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  function validateClient(): boolean {
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone =
        "Please enter a valid 10 to 15 digit phone or WhatsApp number.";
    }

    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGlobalError("");

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestedService: initialService || "venue-and-events",
          preferredSpace: initialSpace || "advise",
          guestCount: initialGuests ? Number(initialGuests) : 0,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          occasion,
          eventDate,
          notes: notes.trim()
        })
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setGlobalError(data.error || "Could not submit your enquiry.");
        return;
      }

      setConfirmed({
        reference: data.enquiry.reference,
        fullName: data.enquiry.fullName,
        phone: data.enquiry.phone,
        email: data.enquiry.email || "",
        occasion: data.enquiry.occasion || "",
        eventDate: data.enquiry.eventDate || "",
        notes: data.enquiry.notes || ""
      });
    } catch {
      setGlobalError(
        "Unable to submit right now. Please reach us directly by phone or WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const waText = [
      `Hello Zamra International, I sent an enquiry (${confirmed.reference}):`,
      `• Name: ${confirmed.fullName}`,
      `• Phone: ${confirmed.phone}`,
      confirmed.email ? `• Email: ${confirmed.email}` : "",
      confirmed.occasion
        ? `• Occasion: ${OCCASION_MAP[confirmed.occasion] || confirmed.occasion}`
        : "",
      confirmed.eventDate ? `• Preferred Date: ${confirmed.eventDate}` : "",
      confirmed.notes ? `• Message: ${confirmed.notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const waHref = `https://wa.me/${
      ZAMRA_BRAND.contact.whatsappDigits
    }?text=${encodeURIComponent(waText)}`;

    const mailSubject = `Zamra International Enquiry (${confirmed.reference}) — ${confirmed.fullName}`;
    const mailHref = `mailto:${
      ZAMRA_BRAND.contact.email
    }?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
      waText
    )}`;

    return (
      <div
        id="enquiry-confirmation-card"
        role="region"
        aria-live="polite"
        className="rounded-2xl bg-zamra-surface border border-zamra-gold p-7 sm:p-9 shadow-card space-y-6"
      >
        <div className="w-12 h-12 rounded-full bg-[#1E8E4B]/15 text-[#1E8E4B] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
            Enquiry Received &bull; Ref {confirmed.reference}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
            Thank you, {confirmed.fullName}.
          </h3>
          <p className="text-sm text-zamra-muted leading-relaxed">
            Our Kalamassery bookings team has received your details and will get
            in touch shortly. You can also connect immediately on WhatsApp
            below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-xl bg-zamra-subtle border border-zamra-border p-4 text-sm">
          <div>
            <span className="text-xs text-zamra-muted block">Full Name</span>
            <strong className="text-zamra-text font-medium">
              {confirmed.fullName}
            </strong>
          </div>
          <div>
            <span className="text-xs text-zamra-muted block">
              Phone / WhatsApp
            </span>
            <strong className="text-zamra-text font-medium">
              {confirmed.phone}
            </strong>
          </div>
          {confirmed.email ? (
            <div>
              <span className="text-xs text-zamra-muted block">Email</span>
              <strong className="text-zamra-text font-medium break-all">
                {confirmed.email}
              </strong>
            </div>
          ) : null}
          {confirmed.occasion ? (
            <div>
              <span className="text-xs text-zamra-muted block">
                Occasion Type
              </span>
              <strong className="text-zamra-text font-medium">
                {OCCASION_MAP[confirmed.occasion] || confirmed.occasion}
              </strong>
            </div>
          ) : null}
          {confirmed.eventDate ? (
            <div>
              <span className="text-xs text-zamra-muted block">
                Preferred Date
              </span>
              <strong className="text-zamra-text font-medium">
                {confirmed.eventDate}
              </strong>
            </div>
          ) : null}
          {confirmed.notes ? (
            <div className="sm:col-span-2">
              <span className="text-xs text-zamra-muted block">Message</span>
              <p className="text-zamra-text">{confirmed.notes}</p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <a
            href={mailHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#11100E] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Connect via Email</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setNotes("");
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-zamra-border text-zamra-text hover:border-zamra-gold text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <span>Send Another Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-zamra-surface border border-zamra-border p-5 sm:p-9 shadow-card space-y-5 sm:space-y-6">
      {submitting ? (
        <ZamraBrandLoader
          variant="overlay"
          statusText="Sending Your Enquiry..."
        />
      ) : null}
      <div className="space-y-1.5 pb-4 border-b border-zamra-border">
        <span className="zamra-eyebrow text-zamra-gold-deep">
          Enquiries &amp; Venue Tours
        </span>
        <h2 className="font-display text-3xl sm:text-[2.15rem] font-medium text-zamra-text">
          Enquire About Availability
        </h2>
        <p className="text-sm text-zamra-muted">
          Ask about hall dates, event decoration, event management, or book a
          venue tour.
        </p>
      </div>

      {globalError ? (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-300 p-3.5 flex items-start gap-2.5 text-xs text-red-800 font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{globalError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 1. Full Name * */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text mb-1.5"
            >
              Full Name <span className="text-zamra-gold-deep">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              value={fullName}
              aria-invalid={Boolean(errors.fullName)}
              onChange={(e) => {
                setFullName(e.target.value);
                setErrors((p) => ({ ...p, fullName: "" }));
              }}
              className="w-full min-h-[48px] rounded-xl bg-zamra-subtle border border-zamra-border px-4 py-3 text-base sm:text-sm text-zamra-text placeholder:text-zamra-muted/65 focus:bg-zamra-surface focus:border-zamra-gold focus:outline-none transition-colors"
            />
            {errors.fullName ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          {/* 2. Phone / WhatsApp Number * */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text mb-1.5"
            >
              Phone / WhatsApp Number{" "}
              <span className="text-zamra-gold-deep">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="+91 98XXX XXXXX"
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((p) => ({ ...p, phone: "" }));
              }}
              className="w-full min-h-[48px] rounded-xl bg-zamra-subtle border border-zamra-border px-4 py-3 text-base sm:text-sm text-zamra-text placeholder:text-zamra-muted/65 focus:bg-zamra-surface focus:border-zamra-gold focus:outline-none transition-colors"
            />
            {errors.phone ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.phone}
              </p>
            ) : null}
          </div>

          {/* 3. Email Address (optional — so email comes into backend & allows email reply) */}
          <div className="sm:col-span-2">
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text mb-1.5"
            >
              Email Address{" "}
              <span className="font-normal normal-case text-zamra-muted">
                (optional)
              </span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com — receive proposal & date confirmation by email"
              value={email}
              aria-invalid={Boolean(errors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: "" }));
              }}
              className="w-full min-h-[48px] rounded-xl bg-zamra-subtle border border-zamra-border px-4 py-3 text-base sm:text-sm text-zamra-text placeholder:text-zamra-muted/65 focus:bg-zamra-surface focus:border-zamra-gold focus:outline-none transition-colors"
            />
            {errors.email ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.email}
              </p>
            ) : null}
          </div>

          {/* 4. Occasion Type (dropdown) */}
          <div>
            <label
              htmlFor="occasion"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text mb-1.5"
            >
              Occasion Type
            </label>
            <select
              id="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full min-h-[48px] rounded-xl bg-zamra-subtle border border-zamra-border px-4 py-3 text-base sm:text-sm text-zamra-text focus:bg-zamra-surface focus:border-zamra-gold focus:outline-none transition-colors"
            >
              <option value="">Select occasion type</option>
              {OCCASION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Preferred Date */}
          <div>
            <label
              htmlFor="eventDate"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text mb-1.5"
            >
              Preferred Date
            </label>
            <input
              id="eventDate"
              type="date"
              min={minDate || undefined}
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full min-h-[48px] rounded-xl bg-zamra-subtle border border-zamra-border px-4 py-3 text-base sm:text-sm text-zamra-text focus:bg-zamra-surface focus:border-zamra-gold focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* 5. Message (optional) */}
        <div>
          <label
            htmlFor="notes"
            className="block text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text mb-1.5"
          >
            Message{" "}
            <span className="font-normal normal-case text-zamra-muted">
              (optional)
            </span>
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="Let us know if you are enquiring about hall hire, event decoration, event management, or a venue tour..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-xl bg-zamra-subtle border border-zamra-border px-4 py-3 text-base sm:text-sm text-zamra-text placeholder:text-zamra-muted/65 focus:bg-zamra-surface focus:border-zamra-gold focus:outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          id="enquiry-submit-btn"
          disabled={submitting}
          className="zamra-enquire-btn w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 sm:px-8 rounded-full disabled:opacity-60 text-[#11100E] text-xs font-bold uppercase tracking-[0.13em] sm:tracking-[0.16em]"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin relative z-10" />
              <span className="relative z-10">Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Enquire About Availability</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
