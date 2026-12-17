import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import type { OccasionCategory } from "@/data/zamra-data";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteGalleryPhotoRecord,
  updateGalleryPhotoRecord,
  type IGalleryPhotoInput
} from "@/lib/backend-store";

const VALID_CATEGORIES = new Set<OccasionCategory>([
  "weddings",
  "conferences",
  "exhibitions",
  "venue"
]);

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const updates: Partial<IGalleryPhotoInput> = {};

    if (body.title !== undefined) {
      const title = String(body.title).trim();
      if (title.length < 2) {
        return NextResponse.json(
          { ok: false, error: "Photo title must be at least 2 characters." },
          { status: 400 }
        );
      }
      updates.title = title;
    }
    if (body.caption !== undefined) updates.caption = String(body.caption).trim();
    if (body.hall !== undefined) {
      updates.hall = String(body.hall).trim() || "Main Convention Hall";
    }
    if (body.category !== undefined) {
      const cat = String(body.category).trim() as OccasionCategory;
      if (VALID_CATEGORIES.has(cat)) updates.category = cat;
    }
    if (body.featured !== undefined) updates.featured = Boolean(body.featured);
    if (body.src !== undefined && String(body.src).trim()) {
      updates.src = String(body.src).trim();
      updates.webp = updates.src;
    }

    const updated = await updateGalleryPhotoRecord(id, updates);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Photo not found." },
        { status: 404 }
      );
    }

    revalidatePath("/gallery");
    metric("gallery.mutated", 1, { action: "update", outcome: "success" });

    return NextResponse.json({
      ok: true,
      storageMode: updated.backend,
      item: updated.item
    });
  } catch (error) {
    metric("gallery.mutated", 1, { action: "update", outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to update photo.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteGalleryPhotoRecord(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Photo not found." },
        { status: 404 }
      );
    }

    revalidatePath("/gallery");
    metric("gallery.mutated", 1, { action: "delete", outcome: "success" });

    return NextResponse.json({ ok: true });
  } catch (error) {
    metric("gallery.mutated", 1, { action: "delete", outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to delete photo.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
