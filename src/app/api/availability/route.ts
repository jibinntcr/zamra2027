import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { EnquiryModel } from "@/models/Enquiry";
import { countPreviewEnquiriesByDate } from "@/lib/preview-store";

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

  const db = await connectToDatabase();
  let activeEnquiries = 0;

  if (db.connected) {
    const query: Record<string, unknown> = { eventDate: date };
    if (space && space !== "advise") {
      query.preferredSpace = { $in: [space, "full-precinct", "advise"] };
    }
    activeEnquiries = await EnquiryModel.countDocuments(query);
  } else {
    activeEnquiries = await countPreviewEnquiriesByDate(date, space);
  }

  const availabilityStatus =
    activeEnquiries === 0
      ? "open"
      : activeEnquiries < 3
      ? "high_interest"
      : "limited";

  const message =
    availabilityStatus === "open"
      ? "Preferred date is currently open for booking enquiries & site visits."
      : availabilityStatus === "high_interest"
      ? `${activeEnquiries} active enquiry logged for this date — submit now to hold priority with our Kalamassery desk.`
      : "High demand on this date — our team can check slot/hall partitioning for you.";

  return NextResponse.json({
    ok: true,
    date,
    space,
    storageMode: db.mode,
    activeEnquiries,
    availabilityStatus,
    message
  });
}
