import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { GalleryItemModel } from "@/models/GalleryItem";
import { GALLERY_SEED } from "@/data/zamra-data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const db = await connectToDatabase();

  if (db.connected) {
    const count = await GalleryItemModel.estimatedDocumentCount();
    if (count === 0) {
      await GalleryItemModel.insertMany(
        GALLERY_SEED.map((g) => ({
          photoId: g.id,
          src: g.src,
          webp: g.webp,
          width: g.width,
          height: g.height,
          category: g.category,
          occasionLabel: g.occasionLabel,
          hall: g.hall,
          title: g.title,
          caption: g.caption,
          featured: Boolean(g.featured)
        }))
      );
    }

    const filter =
      category && category !== "all" ? { category } : {};
    const docs = await GalleryItemModel.find(filter).lean();
    return NextResponse.json({
      ok: true,
      source: "mongodb",
      items: docs.map((d) => ({
        id: d.photoId,
        src: d.src,
        webp: d.webp,
        width: d.width,
        height: d.height,
        category: d.category,
        occasionLabel: d.occasionLabel,
        hall: d.hall,
        title: d.title,
        caption: d.caption,
        featured: d.featured
      }))
    });
  }

  const items =
    category && category !== "all"
      ? GALLERY_SEED.filter((item) => item.category === category)
      : GALLERY_SEED;

  return NextResponse.json({
    ok: true,
    source: "seed_fallback",
    items
  });
}
