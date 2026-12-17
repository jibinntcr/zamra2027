import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { absoluteUrl, brandDescription, brandTitle } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const template = await readFile(join(process.cwd(), "public/brand/index.html"), "utf8");
  const canonical = absoluteUrl("/brand");
  const image = absoluteUrl("/img/celebrations/royal-gold-stage.webp");
  const imageAlt = "Wedding stage inside the Zamra International convention hall";
  const head = `
    <title>${brandTitle}</title>
    <meta name="description" content="${brandDescription}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="Zamra International Convention &amp; Exhibition Centre" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${brandTitle}" />
    <meta property="og:description" content="${brandDescription}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${brandTitle}" />
    <meta name="twitter:description" content="${brandDescription}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${imageAlt}" />
  `;

  return new Response(template.replace("<!-- BRAND_METADATA -->", () => head), {
    headers: { "Content-Type": "text/html; charset=utf-8" }
  });
}
