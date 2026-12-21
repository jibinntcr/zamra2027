import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import {
  type EnquirySourceType,
  type EnquiryStatusType,
  type OccasionType,
  type RequestedServiceType
} from "@/models/Enquiry";
import {
  createEnquiryRecord,
  deleteEnquiryRecord,
  listEnquiryRecords,
  updateEnquiryDetailsRecord,
  updateEnquiryStatusRecord
} from "@/lib/backend-store";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";

const VALID_SERVICES = new Set<RequestedServiceType>([
  "venue-and-events",
  "venue-only",
  "event-management",
  "site-visit"
]);

const VALID_OCCASIONS = new Set<OccasionType>([
  "wedding",
  "celebration",
  "corporate",
  "conference",
  "exhibition"
]);

const VALID_STATUSES = new Set<EnquiryStatusType>([
  "new",
  "contacted",
  "site-visit-scheduled",
  "confirmed"
]);

const VALID_SOURCES = new Set<EnquirySourceType>([
  "contact-form",
  "chat-engine",
  "venue-concierge"
]);

export async function GET(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in to Zamra Studio." },
      { status: 401 }
    );
  }

  try {
    const { items, backend } = await listEnquiryRecords();
    return NextResponse.json({
      ok: true,
      storageMode: backend,
      enquiries: items
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch enquiries.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id || body.reference || "").trim();
    const status = String(body.status || "").trim() as EnquiryStatusType;

    if (!id || !VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { ok: false, error: "Valid enquiry ID and status are required." },
        { status: 400 }
      );
    }

    const updated = await updateEnquiryStatusRecord(id, status);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    metric("enquiries.status_updated", 1, { status });
    return NextResponse.json({ ok: true, enquiry: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const id =
      req.nextUrl.searchParams.get("id")?.trim() ||
      (await req.json().catch(() => ({}))).id;
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Enquiry ID is required." },
        { status: 400 }
      );
    }
    const deleted = await deleteEnquiryRecord(String(id));
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const startedAt = performance.now();

  try {
    const body = await req.json();

    const rawService = String(
      body.requestedService ?? ""
    ).trim() as RequestedServiceType;
    const requestedService: RequestedServiceType = VALID_SERVICES.has(
      rawService
    )
      ? rawService
      : "venue-and-events";

    const rawOccasion = String(body.occasion ?? "").trim() as OccasionType;
    const occasion: OccasionType = VALID_OCCASIONS.has(rawOccasion)
      ? rawOccasion
      : "";

    const rawSource = String(body.source ?? "").trim() as EnquirySourceType;
    const source: EnquirySourceType = VALID_SOURCES.has(rawSource)
      ? rawSource
      : "contact-form";

    const language: "en" | "ml" = body.language === "ml" ? "ml" : "en";

    const preferredSpace =
      String(body.preferredSpace ?? "advise").trim() || "advise";
    const eventDate = String(body.eventDate ?? "").trim();
    const rawGuests = Number(body.guestCount);
    const guestCount =
      Number.isFinite(rawGuests) && rawGuests >= 0 && rawGuests <= 25000
        ? rawGuests
        : 0;
    const fullName = String(body.fullName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const notes = String(body.notes ?? "").trim();
    const updateReference = String(body.updateReference ?? "").trim();

    const fieldErrors: Record<string, string> = {};

    if (rawOccasion && !VALID_OCCASIONS.has(rawOccasion)) {
      fieldErrors.occasion = "Please choose a valid occasion type.";
    }
    if (eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      fieldErrors.eventDate = "Please select a valid preferred date.";
    }
    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name.";
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      fieldErrors.phone =
        "Please enter a valid 10 to 15 digit phone or WhatsApp number.";
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      metric("enquiries.submitted", 1, { outcome: "validation_error", source });
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors
        },
        { status: 400 }
      );
    }

    if (updateReference) {
      const enriched = await updateEnquiryDetailsRecord(updateReference, {
        fullName,
        phone,
        ...(email ? { email } : {}),
        ...(occasion ? { occasion } : {}),
        ...(eventDate ? { eventDate } : {}),
        ...(notes ? { notes } : {}),
        language
      });
      if (enriched) {
        metric("enquiries.submitted", 1, {
          outcome: "updated_lead",
          source,
          backend: enriched.backend
        });
        return NextResponse.json(
          {
            ok: true,
            storageMode: enriched.backend,
            enquiry: enriched.record
          },
          { status: 200 }
        );
      }
    }

    const dateStamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const rand = Math.floor(1000 + Math.random() * 9000);
    const reference = `ZMR-${dateStamp}-${rand}`;

    const { record, backend } = await createEnquiryRecord({
      reference,
      requestedService,
      occasion,
      preferredSpace,
      eventDate,
      guestCount,
      fullName,
      phone,
      email,
      notes,
      source,
      language,
      status:
        requestedService === "site-visit" ? "site-visit-scheduled" : "new"
    });

    metric("enquiries.submitted", 1, {
      outcome: "success",
      source,
      backend
    });

    return NextResponse.json(
      {
        ok: true,
        storageMode: backend,
        enquiry: record
      },
      { status: 201 }
    );
  } catch (error) {
    metric("enquiries.submitted", 1, { outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to submit enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  } finally {
    metric("enquiries.duration_ms", performance.now() - startedAt);
  }
}
