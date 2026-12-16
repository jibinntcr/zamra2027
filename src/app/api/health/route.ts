import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  const db = await connectToDatabase();
  return NextResponse.json({
    ok: true,
    service: "Zamra International Next.js + MongoDB API",
    db
  });
}
