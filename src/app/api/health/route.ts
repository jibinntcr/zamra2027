import { NextResponse } from "next/server";
import { getBackendStorageInfo } from "@/lib/backend-store";

export async function GET() {
  const storage = await getBackendStorageInfo();
  return NextResponse.json({
    ok: true,
    service: "Zamra International Backend & Editorial API",
    storage
  });
}
