import { NextRequest, NextResponse } from "next/server";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";
import { listChatLogRecords } from "@/lib/backend-store";

export async function GET(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const { items, backend } = await listChatLogRecords();
    return NextResponse.json({
      ok: true,
      storageMode: backend,
      logs: items
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load chat logs.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
