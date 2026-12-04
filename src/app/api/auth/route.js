import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
  isBlobConfigured,
  isDevFallbackActive,
  isPasscodeConfigured,
  verifyPasscode,
  verifySessionToken,
} from "../../../lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const authenticated = verifySessionToken(token);

  return NextResponse.json({
    authenticated,
    passcodeConfigured: isPasscodeConfigured(),
    devFallback: isDevFallbackActive(),
    cloudConfigured: isBlobConfigured(),
  });
}

export async function POST(request) {
  if (!isPasscodeConfigured() && !isDevFallbackActive()) {
    return NextResponse.json(
      {
        error:
          "WORKSTATION_PASSCODE is not configured in environment variables.",
      },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const passcode = typeof body?.passcode === "string" ? body.passcode : "";
  if (!verifyPasscode(passcode)) {
    return NextResponse.json({ error: "Invalid passcode." }, { status: 401 });
  }

  const token = createSessionToken();
  const res = NextResponse.json({
    authenticated: true,
    passcodeConfigured: isPasscodeConfigured(),
    devFallback: isDevFallbackActive(),
    cloudConfigured: isBlobConfigured(),
  });
  res.cookies.set({
    ...getSessionCookieOptions(),
    value: token,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set({
    ...getSessionCookieOptions(0),
    value: "",
  });
  return res;
}
