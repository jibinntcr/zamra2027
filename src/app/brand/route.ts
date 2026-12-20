import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";
import { absoluteUrl, brandDescription, brandTitle } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  // Brand Guide is internal-only inside /zadmin
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const template = await readFile(
    join(process.cwd(), "public/brand/index.html"),
    "utf8"
  );
  const canonical = absoluteUrl("/zadmin");
  const head = `
    <title>${brandTitle}</title>
    <meta name="description" content="${brandDescription}" />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="/favicon.ico" />
  `;

  return new Response(template.replace("<!-- BRAND_METADATA -->", () => head), {
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });
}
