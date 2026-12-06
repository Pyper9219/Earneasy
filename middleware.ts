import { NextRequest, NextResponse } from "next/server";

/**
 * Edge rate limiting for the API.
 * 30 requests/minute for auth endpoints, 120/minute for everything else, per IP.
 * The per-account login lockout lives in the login route.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

function hit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const entry = buckets.get(key);

  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }

  if (entry.count >= limit) {
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { ok: true, retryAfter: 0 };
}

function getClientIp(req: NextRequest): string {
  // On Vercel, trust the platform headers
  if (process.env.VERCEL === "1" || process.env.NEXT_PUBLIC_APP_URL?.includes("vercel.app")) {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
    return req.headers.get("x-real-ip") || "unknown";
  }

  // For self-hosted: don't trust x-forwarded-for without explicit trusted proxy config
  // Use x-real-ip if available (set by reverse proxy like nginx)
  return req.headers.get("x-real-ip") || "unknown";
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api/")) {
    const ip = getClientIp(req);

    const isAuth = pathname.startsWith("/api/auth/");
    const limit = isAuth ? 30 : 120;
    const result = hit(`${ip}:${isAuth ? "auth" : "api"}`, limit, 60_000);

    if (!result.ok) {
      return NextResponse.json(
        { error: "Too many requests. Please slow down." },
        {
          status: 429,
          headers: { "Retry-After": String(result.retryAfter) },
        }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
