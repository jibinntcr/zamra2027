import { NextRequest, NextResponse } from "next/server";
import { countStoredEnquiriesByDate } from "@/lib/backend-store";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = (searchParams.get("date") ?? "").trim();
  const space = (searchParams.get("space") ?? "advise").trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json(
      { ok: false, error: "Provide a valid YYYY-MM-DD date." },
      { status: 400 }
    );
  }

  const { count: activeEnquiries, backend } = await countStoredEnquiriesByDate(
    date,
    space
  );

  const availabilityStatus =
    activeEnquiries === 0
      ? "open"
      : activeEnquiries < 3
      ? "high_interest"
      : "limited";

  const message =
    availabilityStatus === "open"
      ? "Preferred date is currently open for booking enquiries & venue tours."
      : availabilityStatus === "high_interest"
      ? `${activeEnquiries} active ${
          activeEnquiries === 1 ? "enquiry" : "enquiries"
        } logged for this date — submit now to hold priority with our Kalamassery desk.`
      : "High demand on this date — our team can check slot and hall options for you.";

  return NextResponse.json({
    ok: true,
    date,
    space,
    storageMode: backend,
    activeEnquiries,
    availabilityStatus,
    message
  });
}
