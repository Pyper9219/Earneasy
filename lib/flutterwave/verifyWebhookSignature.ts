import crypto from 'crypto';
export function verifyWebhookSignature(payload: string, signature: string): boolean {
  const secretHash = process.env.FLUTTERWAVE_SECRET_HASH;
  if (!secretHash) {
    // Fail closed: if secret is not configured, reject the webhook.
    // In development, you MUST set FLUTTERWAVE_SECRET_HASH in .env.local
    console.error('FLUTTERWAVE_SECRET_HASH is not set. Webhook verification failed.');
    return false;
  }
  const hmac = crypto.createHmac('sha256', secretHash);
  hmac.update(payload);
  const digest = hmac.digest('hex');
  // Use timing-safe comparison to prevent timing attacks
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature));
}
