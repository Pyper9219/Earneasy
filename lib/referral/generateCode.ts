import { ReferralCode } from '@/lib/db/models/ReferralCode';
import { customAlphabet } from 'nanoid';

// Use cryptographically secure random generation
const nanoid = customAlphabet('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 8);

export function generateReferralCode(name: string): string {
  const prefix = name.replace(/\s+/g, '').substring(0, 3).toUpperCase();
  const randomSuffix = nanoid();
  return prefix + randomSuffix;
}

export async function generateUniqueCode(name: string): Promise<string> {
  let code = generateReferralCode(name);
  let exists = await ReferralCode.findOne({ code });
  while (exists) { 
    code = generateReferralCode(name); 
    exists = await ReferralCode.findOne({ code }); 
  }
  return code;
}

export async function createReferralCodeForUser(userId: string, name: string) {
  const code = await generateUniqueCode(name);
  return await ReferralCode.create({ userId, code, isActive: true });
}