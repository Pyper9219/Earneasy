import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
export const SESSION_COOKIE = 'auth_token';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

function jwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is required. Generate a strong secret with: openssl rand -base64 32');
  }
  if (secret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long');
  }
  return secret;
}

export interface SessionUser {
  userId: string;
  email: string;
  role: "user" | "admin";
  name?: string;
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try { 
    return jwt.verify(token, jwtSecret(), { algorithms: ['HS256'] }) as SessionUser; 
  } catch { 
    return null; 
  }
}

export function createSessionToken(user: SessionUser): string {
  return jwt.sign(user, jwtSecret(), { expiresIn: SESSION_MAX_AGE, algorithm: 'HS256' });
}

export function verifySessionToken(token: string): SessionUser | null {
  try { 
    return jwt.verify(token, jwtSecret(), { algorithms: ['HS256'] }) as SessionUser; 
  } catch { 
    return null; 
  }
}
