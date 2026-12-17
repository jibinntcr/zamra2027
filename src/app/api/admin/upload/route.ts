import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { metric } from "@vercel/functions";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif"
]);

export async function POST(req: NextRequest) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "blog").trim();
    const folder = rawFolder === "gallery" ? "gallery" : "blog";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Please select an image file to upload." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unsupported file format. Please upload JPG, PNG, WebP, or AVIF."
        },
        { status: 400 }
      );
    }

    if (file.size > 4.5 * 1024 * 1024) {
      return NextResponse.json(
        { ok: false, error: "Image must be under 4.5 MB." },
        { status: 400 }
      );
    }

    const ext =
      file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") ||
      "webp";
    const safeBase = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40);
    const filename = `${Date.now()}-${safeBase || "zamra-editorial"}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const hasBlob = Boolean(
      process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN
    );

    if (hasBlob) {
      await put(`media/${folder}/${filename}`, buffer, {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: file.type
      });
      metric("blog.media_uploaded", 1, { storage: "vercel-blob", folder });
      return NextResponse.json({
        ok: true,
        url: `/api/media/${folder}/${filename}`
      });
    }

    const localDir = process.env.VERCEL
      ? path.join("/tmp", "zamra2027-data", "media", folder)
      : path.join(process.cwd(), ".data", "media", folder);
    await fs.mkdir(localDir, { recursive: true });
    await fs.writeFile(path.join(localDir, filename), buffer);
    metric("blog.media_uploaded", 1, { storage: "local", folder });

    return NextResponse.json({
      ok: true,
      url: `/api/media/${folder}/${filename}`
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload image.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
