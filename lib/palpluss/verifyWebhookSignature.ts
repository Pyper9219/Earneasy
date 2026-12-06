import crypto from 'crypto';

/**
 * Verifies PalPlus webhook signature.
 * PalPlus uses HMAC-SHA256 with the API key as the secret.
 * The signature is sent in the 'x-palpluss-signature' header.
 */
export function verifyPalplussWebhookSignature(
  payload: string,
  signature: string
): boolean {
  const apiKey = process.env.PALPLUSS_API_KEY;
  if (!apiKey) {
    console.error('PALPLUSS_API_KEY is not set. Webhook verification failed.');
    return false;
  }

  const hmac = crypto.createHmac('sha256', apiKey);
  hmac.update(payload);
  const digest = hmac.digest('hex');

  // Use timing-safe comparison to prevent timing attacks
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature));
}