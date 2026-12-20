import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import type { OccasionCategory } from "@/data/zamra-data";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";
import {
  createGalleryPhotoRecord,
  listGalleryPhotos
} from "@/lib/backend-store";

const VALID_CATEGORIES = new Set<OccasionCategory>([
  "weddings",
  "conferences",
  "exhibitions",
  "venue"
]);

export async function GET(req: NextRequest) {
  try {
    const category = req.nextUrl.searchParams.get("category");
    const { items, backend } = await listGalleryPhotos(category);
    return NextResponse.json({
      ok: true,
      storageMode: backend,
      items
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load gallery.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in to the Admin Dashboard." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const src = String(body.src || body.webp || "").trim();
    const title = String(body.title ?? "").trim();
    const caption = String(body.caption ?? "").trim();
    const hall = String(body.hall ?? "").trim() || "Main Convention Hall";
    const rawCat = String(body.category ?? "").trim() as OccasionCategory;
    const category: OccasionCategory = VALID_CATEGORIES.has(rawCat)
      ? rawCat
      : "weddings";

    if (!src) {
      return NextResponse.json(
        { ok: false, error: "Please upload or choose a photo first." },
        { status: 400 }
      );
    }
    if (title.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter a short photo title." },
        { status: 400 }
      );
    }

    const { item, backend } = await createGalleryPhotoRecord({
      src,
      webp: src,
      width: Number(body.width) > 0 ? Number(body.width) : 1440,
      height: Number(body.height) > 0 ? Number(body.height) : 960,
      category,
      hall,
      title,
      caption: caption || `${title} at Zamra International, Kalamassery, Kochi.`,
      featured: Boolean(body.featured)
    });

    revalidatePath("/gallery");
    metric("gallery.mutated", 1, { action: "create", outcome: "success" });

    return NextResponse.json(
      { ok: true, storageMode: backend, item },
      { status: 201 }
    );
  } catch (error) {
    metric("gallery.mutated", 1, { action: "create", outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to add photo to gallery.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
