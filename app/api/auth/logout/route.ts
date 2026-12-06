import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/session";

// Validate NEXT_PUBLIC_APP_URL at startup to prevent open redirect
const APP_URL = (() => {
  const url = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  try {
    new URL(url); // Validate it's a valid URL
    return url;
  } catch {
    return "http://localhost:3000";
  }
})();

export async function POST() {
  const res = NextResponse.redirect(new URL("/login", APP_URL));
  res.cookies.set(SESSION_COOKIE, "", { maxAge: 0, path: "/" });
  return res;
}