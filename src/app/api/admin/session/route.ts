import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  getExpectedAdminLoginId,
  isRequestAdminAuthenticated,
  verifyAdminCredentials
} from "@/lib/admin-auth";
import { getBackendStorageInfo } from "@/lib/backend-store";

export async function GET(req: NextRequest) {
  const authenticated = isRequestAdminAuthenticated(req);
  const storage = await getBackendStorageInfo();
  return NextResponse.json({
    ok: true,
    authenticated,
    adminId: authenticated ? getExpectedAdminLoginId() : undefined,
    storage
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const loginId = String(body.loginId ?? "").trim();
    const password = String(body.password ?? body.passcode ?? "").trim();

    if (!loginId || !password || !verifyAdminCredentials(loginId, password)) {
      metric("admin.login", 1, { outcome: "invalid_credentials" });
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid Login ID or Password. Please verify and try again."
        },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const storage = await getBackendStorageInfo();
    const res = NextResponse.json({
      ok: true,
      authenticated: true,
      adminId: getExpectedAdminLoginId(),
      storage
    });
    res.cookies.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions(req));
    metric("admin.login", 1, { outcome: "success" });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process sign-in request." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const res = NextResponse.json({ ok: true, authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    ...getAdminCookieOptions(req),
    maxAge: 0
  });
  return res;
}
