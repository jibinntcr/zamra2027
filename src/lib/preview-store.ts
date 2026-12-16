import { promises as fs } from "fs";
import path from "path";
import type { IEnquiryInput } from "@/models/Enquiry";

export interface StoredPreviewEnquiry extends IEnquiryInput {
  _id: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

async function readAll(): Promise<StoredPreviewEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function savePreviewEnquiry(
  input: IEnquiryInput
): Promise<StoredPreviewEnquiry> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readAll();
  const record: StoredPreviewEnquiry = {
    ...input,
    _id: `prev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString()
  };
  existing.unshift(record);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf-8");
  return record;
}

export async function countPreviewEnquiriesByDate(
  eventDate: string,
  preferredSpace?: string
): Promise<number> {
  const existing = await readAll();
  return existing.filter((item) => {
    if (item.eventDate !== eventDate) return false;
    if (
      preferredSpace &&
      preferredSpace !== "advise" &&
      item.preferredSpace !== "advise" &&
      item.preferredSpace !== preferredSpace
    ) {
      return false;
    }
    return true;
  }).length;
}
