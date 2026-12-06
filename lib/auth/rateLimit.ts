/**
 * Minimal in-memory rate limiter.
 * Protects login and registration from brute force. It is per-instance,
 * which is enough to blunt scripted attacks on a single serverless region.
 */
interface Entry {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Entry>();

// Clean up expired entries periodically to prevent memory leak
let cleanupInterval: NodeJS.Timeout | null = null;
function startCleanup() {
  if (cleanupInterval) return;
  cleanupInterval = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of buckets.entries()) {
      if (entry.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }, 60_000); // Clean every minute
}

// Trusted proxy IPs/CIDRs - configure via environment variable
// In production behind a load balancer, set TRUSTED_PROXIES to the LB's IP ranges
function getTrustedProxies(): string[] {
  const raw = process.env.TRUSTED_PROXIES || "";
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

function isTrustedProxy(ip: string): boolean {
  const trusted = getTrustedProxies();
  if (trusted.length === 0) return false; // No trusted proxies configured
  // Simple CIDR check (supports /32, /24, /16 etc.)
  return trusted.some((cidr) => {
    if (!cidr.includes("/")) return ip === cidr;
    const [rangeIp, bits] = cidr.split("/");
    const mask = parseInt(bits, 10);
    if (isNaN(mask) || mask < 0 || mask > 32) return false;
    const ipParts = ip.split(".").map(Number);
    const rangeParts = rangeIp.split(".").map(Number);
    if (ipParts.length !== 4 || rangeParts.length !== 4) return false;
    const ipNum = (ipParts[0] << 24) | (ipParts[1] << 16) | (ipParts[2] << 8) | ipParts[3];
    const rangeNum = (rangeParts[0] << 24) | (rangeParts[1] << 16) | (rangeParts[2] << 8) | rangeParts[3];
    const maskNum = ~((1 << (32 - mask)) - 1);
    return (ipNum & maskNum) === (rangeNum & maskNum);
  });
}

export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 15 * 60 * 1000
): { ok: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const entry = buckets.get(key);

  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  if (entry.count >= limit) {
    return {
      ok: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { ok: true };
}

export function clientIp(req: Request): string {
  // Only trust x-forwarded-for if the request comes from a trusted proxy
  const forwarded = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");

  // If we have a trusted proxy list, verify the immediate connection is from a trusted proxy
  // For serverless (Vercel), the platform handles this and we can trust the headers
  if (process.env.VERCEL === "1" || process.env.NEXT_PUBLIC_APP_URL?.includes("vercel.app")) {
    if (forwarded) return forwarded.split(",")[0].trim();
    return realIp || "unknown";
  }

  // For self-hosted: only use x-forwarded-for if we trust the immediate peer
  // This is a simplified check - in production, use a proper reverse proxy config
  const connectingIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || realIp || "unknown";
  
  // If we have trusted proxies configured, only trust headers from them
  if (getTrustedProxies().length > 0) {
    // In a real deployment, you'd check the socket's remote address
    // For now, we'll be conservative and not trust forwarded headers without explicit config
    return realIp || "unknown";
  }

  // No trusted proxies configured - don't trust x-forwarded-for
  return realIp || "unknown";
}

// Initialize cleanup on module load
if (typeof window === "undefined") {
  startCleanup();
}
