// One-password login for /admin. Set ADMIN_PASSWORD in the environment (see .env.example).
// The cookie holds a keyed hash, never the password itself; changing the password signs everyone out.

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function sessionToken() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return createHmac("sha256", password).update("portfolio-admin-session-v1").digest("hex");
}

const sha = (s: string) => createHash("sha256").update(s).digest();

export function passwordIsSet() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function checkPassword(attempt: string) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  return timingSafeEqual(sha(attempt), sha(password));
}

export async function isAdmin() {
  const token = sessionToken();
  const value = (await cookies()).get(COOKIE)?.value;
  if (!token || !value) return false;
  return timingSafeEqual(sha(value), sha(token));
}

export async function startSession() {
  const token = sessionToken();
  if (!token) return;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}
