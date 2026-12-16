import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "zamra_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const configured = process.env.ZAMRA_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) return configured;
  const fallbackSeed =
    process.env.ZAMRA_ADMIN_PASSCODE?.trim() ||
    process.env.BLOB_STORE_ID?.trim() ||
    "zamra-local-dev-session-key-2027";
  return crypto.createHash("sha256").update(fallbackSeed).digest("hex");
}

export function getExpectedAdminPasscode(): string {
  const configured = process.env.ZAMRA_ADMIN_PASSCODE?.trim();
  if (configured) return configured;
  // Local preview convenience fallback only when env is unset
  return "Zamra@2027";
}

export function verifyPasscodeInput(candidate: string): boolean {
  const expected = getExpectedAdminPasscode();
  const a = Buffer.from(candidate.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${exp}`;
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token?: string | null): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expRaw, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(`${role}.${expRaw}`)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isRequestAdminAuthenticated(req: NextRequest): boolean {
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(cookieToken)) return true;

  const headerKey = req.headers.get("x-zamra-admin-key");
  if (headerKey && verifyPasscodeInput(headerKey)) return true;

  return false;
}

export async function isServerAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function getAdminCookieOptions(req?: NextRequest) {
  const proto =
    req?.headers.get("x-forwarded-proto") ||
    req?.nextUrl.protocol.replace(":", "") ||
    (process.env.VERCEL ? "https" : "http");
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: proto === "https",
    path: "/",
    maxAge: SESSION_TTL_SECONDS
  };
}
