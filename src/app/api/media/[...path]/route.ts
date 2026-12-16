import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { get } from "@vercel/blob";

function inferContentType(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".avif")) return "image/avif";
  if (lower.endsWith(".gif")) return "image/gif";
  return "image/jpeg";
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (
    !segments?.length ||
    segments.some((s) => s.includes("..") || s.includes("\\"))
  ) {
    return new NextResponse("Invalid media path", { status: 400 });
  }

  const relativePath = segments.join("/");
  const blobPath = `media/${relativePath}`;

  const hasBlob = Boolean(
    (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN) ||
      process.env.BLOB_READ_WRITE_TOKEN
  );

  if (hasBlob) {
    try {
      const result = await get(blobPath, { access: "private" });
      if (result && result.statusCode === 200 && result.stream) {
        return new NextResponse(result.stream, {
          status: 200,
          headers: {
            "Content-Type":
              result.blob.contentType || inferContentType(relativePath),
            "Cache-Control": "public, max-age=31536000, immutable"
          }
        });
      }
    } catch {
      // Fall through to local check
    }
  }

  try {
    const localBase = process.env.VERCEL
      ? path.join("/tmp", "zamra2027-data", "media")
      : path.join(process.cwd(), ".data", "media");
    const fileBuf = await fs.readFile(path.join(localBase, relativePath));
    return new NextResponse(fileBuf, {
      status: 200,
      headers: {
        "Content-Type": inferContentType(relativePath),
        "Cache-Control": "public, max-age=86400"
      }
    });
  } catch {
    return new NextResponse("Media not found", { status: 404 });
  }
}
