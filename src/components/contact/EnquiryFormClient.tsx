"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Footprints,
  Loader2,
  MessageCircle,
  Send
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const SERVICE_LABELS: Record<string, string> = {
  "venue-and-events": "Venue + Full Event Management by Zamra",
  "venue-only": "Venue Hire Only (Own Planners / Vendors)",
  "event-management": "Ask Zamra to Organise My Event",
  rooms: "Rooms & Bridal / Guest Suites Enquiry",
  "site-visit": "Schedule a Guided Site Visit"
};

const OCCASION_LABELS: Record<string, string> = {
  wedding: "Wedding / Wedding Reception",
  celebration: "Private Celebration / Engagement / Milestone",
  corporate: "Corporate Event / Gala / Product Launch",
  conference: "Conference / Medical or Academic Convention",
  exhibition: "Exhibition / Trade Fair / Consumer Expo",
  "room-stay": "Room Accommodation / Bridal Suite Stay"
};

const SPACE_LABELS: Record<string, string> = {
  advise: "Not sure yet — recommend best fit",
  "main-hall": "Main Convention Hall + Dining Zone",
  "exhibition-hall": "Pillarless Exhibition Hall Floor",
  "mini-hall": "The Mini Hall (Intimate Gatherings / Seminars)",
  rooms: "Bridal Suites & Guest Rooms",
  "full-precinct": "Full Precinct Exclusive Hire"
};

interface SavedConfirmation {
  reference: string;
  requestedService: string;
  occasion: string;
  preferredSpace: string;
  eventDate: string;
  guestCount: number;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
  storageMode: "mongodb" | "preview_fallback";
}

export function EnquiryFormClient({
  dbConnected,
  dbStatusMessage,
  initialService = "",
  initialOccasion = "",
  initialSpace = "advise",
  initialDate = "",
  initialGuests = ""
}: {
  dbConnected: boolean;
  dbStatusMessage: string;
  initialService?: string;
  initialOccasion?: string;
  initialSpace?: string;
  initialDate?: string;
  initialGuests?: string;
}) {
  const [requestedService, setRequestedService] = useState(
    SERVICE_LABELS[initialService] ? initialService : ""
  );
  const [occasion, setOccasion] = useState(
    OCCASION_LABELS[initialOccasion] ? initialOccasion : ""
  );
  const [preferredSpace, setPreferredSpace] = useState(
    SPACE_LABELS[initialSpace] ? initialSpace : "advise"
  );
  const [eventDate, setEventDate] = useState(initialDate);
  const [minDate, setMinDate] = useState("");
  const [guestCount, setGuestCount] = useState(initialGuests);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [dateHint, setDateHint] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<SavedConfirmation | null>(null);

  // Sync client-local minimum date to avoid UTC/local SSR hydration mismatch
  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  // Sync if user clicks external "Schedule a Site Visit" button via custom event
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail && SERVICE_LABELS[detail]) {
        setRequestedService(detail);
        setErrors((prev) => ({ ...prev, requestedService: "" }));
        if (detail === "site-visit" && !occasion) {
          setOccasion("wedding");
        }
      }
    };
    window.addEventListener("zamra:select-service", handler);
    return () => window.removeEventListener("zamra:select-service", handler);
  }, [occasion]);

  // Live MongoDB date check when date changes
  useEffect(() => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      setDateHint(null);
      return;
    }
    let cancelled = false;
    fetch(
      `/api/availability?date=${encodeURIComponent(
        eventDate
      )}&space=${encodeURIComponent(preferredSpace)}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.ok) {
          setDateHint(data.message);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [eventDate, preferredSpace]);

  function validateClient(): boolean {
    const nextErrors: Record<string, string> = {};
    if (!requestedService) {
      nextErrors.requestedService = "Please select the service you need.";
    }
    if (!occasion) {
      nextErrors.occasion = "Please choose your occasion or stay type.";
    }
    if (!eventDate) {
      nextErrors.eventDate = "Please select your preferred event or visit date.";
    }
    const g = Number(guestCount);
    if (!guestCount.trim() || Number.isNaN(g) || g < 1) {
      nextErrors.guestCount =
        "Please enter expected guests (or rooms needed, minimum 1).";
    }
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone =
        "Please enter a valid 10 to 15 digit phone or WhatsApp number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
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
          requestedService,
          occasion,
          preferredSpace,
          eventDate,
          guestCount: Number(guestCount),
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          notes: notes.trim()
        })
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setGlobalError(data.error || "Could not complete enquiry submission.");
        return;
      }

      // Show confirmation ONLY after successful HTTP 201 submission
      setConfirmed({
        ...data.enquiry,
        storageMode: data.storageMode
      });
    } catch (err) {
      setGlobalError(
        err instanceof Error
          ? err.message
          : "Network error submitting enquiry. Please message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const waText = [
      `Hello Zamra International, I submitted an enquiry (${confirmed.reference}):`,
      `• Service: ${SERVICE_LABELS[confirmed.requestedService] || confirmed.requestedService}`,
      `• Occasion: ${OCCASION_LABELS[confirmed.occasion] || confirmed.occasion}`,
      `• Space: ${SPACE_LABELS[confirmed.preferredSpace] || confirmed.preferredSpace}`,
      `• Date: ${confirmed.eventDate}`,
      `• Guests / Rooms: ${confirmed.guestCount}`,
      `• Name: ${confirmed.fullName} (${confirmed.phone})`,
      confirmed.notes ? `• Notes: ${confirmed.notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const waHref = `https://wa.me/${
      ZAMRA_BRAND.contact.whatsappDigits
    }?text=${encodeURIComponent(waText)}`;

    return (
      <div
        id="enquiry-confirmation-card"
        role="region"
        aria-live="polite"
        className="rounded-[6px] bg-white border border-zamra-gold p-7 sm:p-10 space-y-6"
      >
        <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
            Enquiry Confirmed &bull; Ref {confirmed.reference}
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-zamra-ink">
            Thank you, {confirmed.fullName}. Your Zamra enquiry is logged.
          </h3>
          <p className="text-sm text-zamra-muted leading-relaxed">
            {confirmed.storageMode === "mongodb"
              ? `Saved directly to Zamra’s MongoDB bookings database under reference ${confirmed.reference}. Our Kalamassery team will reach out shortly.`
              : `Saved in local preview database under reference ${confirmed.reference} (awaiting production MONGODB_URI in .env.local). You can also dispatch these exact details directly to our Kalamassery desk on WhatsApp below.`}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[4px] bg-zamra-ivory border border-zamra-sand p-5 text-sm">
          <div>
            <span className="text-xs uppercase tracking-wider text-zamra-muted block">
              Requested Service
            </span>
            <strong className="text-zamra-ink">
              {SERVICE_LABELS[confirmed.requestedService]}
            </strong>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-zamra-muted block">
              Occasion
            </span>
            <strong className="text-zamra-ink">
              {OCCASION_LABELS[confirmed.occasion]}
            </strong>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-zamra-muted block">
              Preferred Date
            </span>
            <strong className="text-zamra-ink">{confirmed.eventDate}</strong>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-zamra-muted block">
              Expected Guests / Rooms
            </span>
            <strong className="text-zamra-ink">{confirmed.guestCount}</strong>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-zamra-muted block">
              Preferred Space
            </span>
            <strong className="text-zamra-ink">
              {SPACE_LABELS[confirmed.preferredSpace]}
            </strong>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-zamra-muted block">
              Contact
            </span>
            <strong className="text-zamra-ink">{confirmed.phone}</strong>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[4px] bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-bold uppercase tracking-[0.15em] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send This Enquiry via WhatsApp Now</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setNotes("");
            }}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[4px] border border-zamra-ink text-zamra-ink hover:bg-zamra-obsidian hover:text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
          >
            <span>Submit Another Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[6px] bg-white border border-zamra-sand p-6 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-zamra-sand">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
            Availability, Event Planning &amp; Suites
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-zamra-ink">
            Request Consultation &amp; Dates
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            setRequestedService("site-visit");
            if (!occasion) setOccasion("wedding");
            setErrors((prev) => ({ ...prev, requestedService: "" }));
          }}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-[4px] bg-zamra-parchment hover:bg-zamra-obsidian hover:text-zamra-ivory border border-zamra-sand text-[11px] font-bold uppercase tracking-[0.14em] text-zamra-ink transition-colors"
        >
          <Footprints className="w-3.5 h-3.5 text-zamra-gold-deep" />
          <span>Pre-fill Site Visit</span>
        </button>
      </div>

      {/* Transparent MongoDB Destination Status Banner */}
      <div
        role="status"
        className={`rounded-[4px] p-4 flex items-start gap-3 text-xs leading-relaxed border ${
          dbConnected
            ? "bg-emerald-50 border-emerald-300 text-emerald-900"
            : "bg-amber-50 border-zamra-gold/55 text-amber-950"
        }`}
      >
        <Database className="w-4 h-4 shrink-0 mt-0.5 text-zamra-gold-deep" />
        <div>
          <strong>
            {dbConnected
              ? "MongoDB Destination Connected:"
              : "Preview Database Configuration Status:"}
          </strong>{" "}
          {dbStatusMessage}
        </div>
      </div>

      {globalError ? (
        <div
          role="alert"
          className="rounded-[4px] bg-red-50 border border-red-300 p-4 flex items-start gap-2.5 text-xs text-red-800 font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{globalError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 1. Requested Service */}
          <div>
            <label
              htmlFor="requestedService"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Requested Service <span className="text-red-600">*</span>
            </label>
            <select
              id="requestedService"
              value={requestedService}
              aria-invalid={Boolean(errors.requestedService)}
              onChange={(e) => {
                setRequestedService(e.target.value);
                setErrors((p) => ({ ...p, requestedService: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            >
              <option value="">Select service needed...</option>
              {Object.entries(SERVICE_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
            {errors.requestedService ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.requestedService}
              </p>
            ) : null}
          </div>

          {/* 2. Occasion */}
          <div>
            <label
              htmlFor="occasion"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Occasion / Stay Type <span className="text-red-600">*</span>
            </label>
            <select
              id="occasion"
              value={occasion}
              aria-invalid={Boolean(errors.occasion)}
              onChange={(e) => {
                setOccasion(e.target.value);
                setErrors((p) => ({ ...p, occasion: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            >
              <option value="">Select occasion...</option>
              {Object.entries(OCCASION_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
            {errors.occasion ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.occasion}
              </p>
            ) : null}
          </div>

          {/* 3. Preferred Space */}
          <div>
            <label
              htmlFor="preferredSpace"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Preferred Hall or Space
            </label>
            <select
              id="preferredSpace"
              value={preferredSpace}
              onChange={(e) => setPreferredSpace(e.target.value)}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            >
              {Object.entries(SPACE_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Event Date */}
          <div>
            <label
              htmlFor="eventDate"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Preferred Event / Visit Date <span className="text-red-600">*</span>
            </label>
            <input
              id="eventDate"
              type="date"
              min={minDate || undefined}
              value={eventDate}
              aria-invalid={Boolean(errors.eventDate)}
              onChange={(e) => {
                setEventDate(e.target.value);
                setErrors((p) => ({ ...p, eventDate: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            />
            {errors.eventDate ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.eventDate}
              </p>
            ) : dateHint ? (
              <p className="text-[11px] text-emerald-700 mt-1 font-medium">
                &#10003; {dateHint}
              </p>
            ) : null}
          </div>

          {/* 5. Expected Guest Count */}
          <div>
            <label
              htmlFor="guestCount"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Expected Guests (or Rooms) <span className="text-red-600">*</span>
            </label>
            <input
              id="guestCount"
              type="number"
              min={1}
              max={25000}
              placeholder="e.g. 1500 guests (or 4 rooms)"
              value={guestCount}
              aria-invalid={Boolean(errors.guestCount)}
              onChange={(e) => {
                setGuestCount(e.target.value);
                setErrors((p) => ({ ...p, guestCount: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            />
            {errors.guestCount ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.guestCount}
              </p>
            ) : null}
          </div>

          {/* 6. Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Your Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              value={fullName}
              aria-invalid={Boolean(errors.fullName)}
              onChange={(e) => {
                setFullName(e.target.value);
                setErrors((p) => ({ ...p, fullName: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            />
            {errors.fullName ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          {/* 7. Phone / WhatsApp */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Phone / WhatsApp Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              value={phone}
              aria-invalid={Boolean(errors.phone)}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((p) => ({ ...p, phone: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            />
            {errors.phone ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.phone}
              </p>
            ) : null}
          </div>

          {/* 8. Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
            >
              Email Address{" "}
              <span className="font-normal lowercase text-zamra-muted">
                (optional)
              </span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((p) => ({ ...p, email: "" }));
              }}
              className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
            />
            {errors.email ? (
              <p role="alert" className="text-xs text-red-600 mt-1 font-medium">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        {/* 9. Notes */}
        <div>
          <label
            htmlFor="notes"
            className="block text-xs font-bold uppercase tracking-wider text-zamra-ink mb-1.5"
          >
            Additional Details (seating style, stage/stall needs, catering, or visit timing)
          </label>
          <textarea
            id="notes"
            rows={3}
            placeholder="Share anything helpful about your wedding reception, conference schedule, expo stalls, or room count..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full min-h-[48px] rounded-[4px] bg-zamra-ivory border border-zamra-sand px-3.5 py-3 text-base sm:text-sm text-zamra-ink focus:bg-white focus:border-zamra-gold-deep"
          />
        </div>

        <button
          type="submit"
          id="enquiry-submit-btn"
          disabled={submitting}
          className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light disabled:opacity-60 text-zamra-obsidian text-xs font-bold uppercase tracking-[0.16em] transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
