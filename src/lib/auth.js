import crypto from "node:crypto";

export const SESSION_COOKIE_NAME = "bi_personal_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getEffectivePasscode() {
  const configured = process.env.WORKSTATION_PASSCODE;
  if (configured && configured.trim().length > 0) {
    return { secret: configured, isDevFallback: false };
  }
  if (process.env.NODE_ENV !== "production") {
    return { secret: "local", isDevFallback: true };
  }
  return { secret: null, isDevFallback: false };
}

function getSigningKey() {
  const envSecret = process.env.WORKSTATION_SESSION_SECRET;
  if (envSecret && envSecret.trim().length > 0) return envSecret;
  const { secret } = getEffectivePasscode();
  return secret || "unconfigured-ephemeral-signing-key";
}

export function isPasscodeConfigured() {
  return Boolean(
    process.env.WORKSTATION_PASSCODE &&
      process.env.WORKSTATION_PASSCODE.trim().length > 0
  );
}

export function isDevFallbackActive() {
  return !isPasscodeConfigured() && process.env.NODE_ENV !== "production";
}

export function isBlobConfigured() {
  return Boolean(
    (process.env.BLOB_READ_WRITE_TOKEN &&
      process.env.BLOB_READ_WRITE_TOKEN.trim().length > 0) ||
      (process.env.BLOB_STORE_ID && process.env.BLOB_STORE_ID.trim().length > 0)
  );
}

export function verifyPasscode(input) {
  if (typeof input !== "string" || input.length === 0) return false;
  const { secret } = getEffectivePasscode();
  if (!secret) return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken() {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = Buffer.from(JSON.stringify({ exp, nonce })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningKey())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (typeof token !== "string" || !token.includes(".")) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningKey())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data || typeof data.exp !== "number") return false;
    return data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
