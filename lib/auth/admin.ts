/**
 * Admin access control.
 * A user is an admin when either their account role is "admin" or their
 * email is listed in ADMIN_EMAILS.
 * ADMIN_EMAILS must be set in production.
 */
export function adminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS;
  
  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('ADMIN_EMAILS environment variable is required in production');
    }
    // Development fallback - only used when not in production
    console.warn('ADMIN_EMAILS not set. Using development default.');
    return ["amosmurimi217@gmail.com"];
  }
  
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return adminEmails().includes(email.trim().toLowerCase());
}

export function isAdminSession(session: {
  role?: string;
  email?: string;
} | null): boolean {
  if (!session) return false;
  return session.role === "admin" || isAdminEmail(session.email);
}
