import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { HallModel } from "@/models/Hall";
import { HALLS_SEED } from "@/data/zamra-data";

export async function GET() {
  const db = await connectToDatabase();

  if (db.connected) {
    const count = await HallModel.estimatedDocumentCount();
    if (count === 0) {
      await HallModel.insertMany(HALLS_SEED);
    }
    const halls = await HallModel.find({}).lean();
    return NextResponse.json({ ok: true, source: "mongodb", halls });
  }

  return NextResponse.json({ ok: true, source: "seed_fallback", halls: HALLS_SEED });
}
