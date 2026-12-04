import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { get, put } from "@vercel/blob";
import {
  SESSION_COOKIE_NAME,
  isBlobConfigured,
  verifySessionToken,
} from "../../../lib/auth";

export const dynamic = "force-dynamic";

const BLOB_PATHNAME = "workstation/personal-state-v2.json";
const MAX_PAYLOAD_BYTES = 2 * 1024 * 1024; // 2 MB

function isAuthorized() {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function GET() {
  if (!isAuthorized()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isBlobConfigured()) {
    return NextResponse.json({
      state: null,
      updatedAt: null,
      source: "local-only",
    });
  }

  try {
    const result = await get(BLOB_PATHNAME, {
      access: "private",
      useCache: false,
    });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return NextResponse.json({
        state: null,
        updatedAt: null,
        source: "vercel-blob",
      });
    }
    const rawText = await new Response(result.stream).text();
    const parsed = JSON.parse(rawText);
    return NextResponse.json({
      state: parsed,
      updatedAt: parsed?.updatedAt || null,
      source: "vercel-blob",
    });
  } catch (err) {
    if (err?.name === "BlobNotFoundError") {
      return NextResponse.json({
        state: null,
        updatedAt: null,
        source: "vercel-blob",
      });
    }
    return NextResponse.json(
      { error: `Failed to read private blob: ${err?.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  if (!isAuthorized()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Payload exceeds 2 MB limit." },
        { status: 413 }
      );
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { error: "State payload must be a JSON object." },
      { status: 400 }
    );
  }

  const updatedAt = new Date().toISOString();
  const payload = { ...body, updatedAt };

  if (!isBlobConfigured()) {
    return NextResponse.json({
      ok: true,
      updatedAt,
      source: "local-only",
    });
  }

  try {
    await put(BLOB_PATHNAME, JSON.stringify(payload), {
      access: "private",
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    return NextResponse.json({
      ok: true,
      updatedAt,
      source: "vercel-blob",
    });
  } catch (err) {
    return NextResponse.json(
      { error: `Failed to write private blob: ${err?.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}
