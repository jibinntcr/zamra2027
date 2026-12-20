import { NextRequest, NextResponse } from "next/server";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";
import {
  createSocialPlanItemRecord,
  deleteSocialPlanItemRecord,
  listSocialPlanItems,
  updateSocialPlanStatusRecord
} from "@/lib/backend-store";
import type {
  SocialCampaignItem,
  SocialPlatform,
  SocialPostStatus
} from "@/data/social-plan-seed";

const VALID_STATUS = new Set<SocialPostStatus>([
  "planned",
  "in-production",
  "published"
]);

export async function GET(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }
  const { items, backend } = await listSocialPlanItems();
  return NextResponse.json({ ok: true, storageMode: backend, items });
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
    const id = String(body.id || "").trim();
    const status = String(body.status || "").trim() as SocialPostStatus;
    if (!id || !VALID_STATUS.has(status)) {
      return NextResponse.json(
        { ok: false, error: "Valid post ID and status required." },
        { status: 400 }
      );
    }
    const updated = await updateSocialPlanStatusRecord(id, status);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Campaign item not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, item: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to update social plan status." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }
  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const caption = String(body.caption || "").trim();
    if (title.length < 3 || caption.length < 8) {
      return NextResponse.json(
        { ok: false, error: "Please enter a post title and caption." },
        { status: 400 }
      );
    }
    const weekRaw = Number(body.week || 1);
    const week = ([1, 2, 3, 4].includes(weekRaw) ? weekRaw : 1) as 1 | 2 | 3 | 4;

    const item = await createSocialPlanItemRecord({
      week,
      dayLabel: String(body.dayLabel || `Week ${week} • Custom`).trim(),
      pillar: (body.pillar ||
        "Couture Weddings & Stage Décor") as SocialCampaignItem["pillar"],
      platform: (body.platform || "Instagram Reels") as SocialPlatform,
      title,
      visualAsset: String(
        body.visualAsset || "/img/zamra-stages/sculptural-gold-wave-stage.webp"
      ),
      shotDirection: String(
        body.shotDirection || "4K venue & stage highlight reel."
      ).trim(),
      caption,
      hashtags: String(
        body.hashtags ||
          "#ZamraInternational #KochiWeddings #Kalamassery #KeralaEvents"
      ).trim(),
      cta: String(body.cta || "Book a Private Venue Walkthrough").trim(),
      status: VALID_STATUS.has(body.status) ? body.status : "planned"
    });
    return NextResponse.json({ ok: true, item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to save new campaign post." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }
  const id = req.nextUrl.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "ID required." },
      { status: 400 }
    );
  }
  const deleted = await deleteSocialPlanItemRecord(id);
  return NextResponse.json({ ok: deleted });
}
