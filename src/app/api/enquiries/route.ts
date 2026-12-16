import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import {
  EnquiryModel,
  type OccasionType,
  type RequestedServiceType
} from "@/models/Enquiry";
import { savePreviewEnquiry } from "@/lib/preview-store";

const VALID_SERVICES = new Set<RequestedServiceType>([
  "venue-and-events",
  "venue-only",
  "event-management",
  "rooms",
  "site-visit"
]);

const VALID_OCCASIONS = new Set<OccasionType>([
  "wedding",
  "celebration",
  "corporate",
  "conference",
  "exhibition",
  "room-stay"
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const rawService = String(body.requestedService ?? "").trim() as RequestedServiceType;
    const requestedService: RequestedServiceType = VALID_SERVICES.has(rawService)
      ? rawService
      : "venue-and-events";
    const rawOccasion = String(body.occasion ?? "").trim() as OccasionType;
    const occasion: OccasionType = VALID_OCCASIONS.has(rawOccasion)
      ? rawOccasion
      : "";
    const preferredSpace = String(body.preferredSpace ?? "advise").trim() || "advise";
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
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors
        },
        { status: 400 }
      );
    }

    const dateStamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    const rand = Math.floor(1000 + Math.random() * 9000);
    const reference = `ZMR-${dateStamp}-${rand}`;

    const enquiryInput = {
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
      status:
        requestedService === "site-visit"
          ? ("site-visit-scheduled" as const)
          : ("new" as const)
    };

    const db = await connectToDatabase();

    if (db.connected) {
      const created = await EnquiryModel.create(enquiryInput);
      return NextResponse.json(
        {
          ok: true,
          storageMode: "mongodb",
          dbMessage: db.statusMessage,
          enquiry: {
            id: String(created._id),
            reference: created.reference,
            requestedService: created.requestedService,
            occasion: created.occasion,
            preferredSpace: created.preferredSpace,
            eventDate: created.eventDate,
            guestCount: created.guestCount,
            fullName: created.fullName,
            phone: created.phone,
            email: created.email,
            notes: created.notes,
            createdAt: created.createdAt
          }
        },
        { status: 201 }
      );
    }

    const previewSaved = await savePreviewEnquiry(enquiryInput);
    return NextResponse.json(
      {
        ok: true,
        storageMode: "preview_fallback",
        dbMessage: db.statusMessage,
        enquiry: {
          id: previewSaved._id,
          reference: previewSaved.reference,
          requestedService: previewSaved.requestedService,
          occasion: previewSaved.occasion,
          preferredSpace: previewSaved.preferredSpace,
          eventDate: previewSaved.eventDate,
          guestCount: previewSaved.guestCount,
          fullName: previewSaved.fullName,
          phone: previewSaved.phone,
          email: previewSaved.email,
          notes: previewSaved.notes,
          createdAt: previewSaved.createdAt
        }
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to submit enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
