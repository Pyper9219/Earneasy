export async function verifyPayment(transactionId: string) {
  const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
  if (!secretKey) throw new Error('Flutterwave secret key is missing');
  
  // Add timeout to prevent hanging requests
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30_000); // 30 second timeout

  try {
    const response = await fetch('https://api.flutterwave.com/v3/transactions/' + transactionId + '/verify', {
      headers: { Authorization: 'Bearer ' + secretKey, 'Content-Type': 'application/json' },
      signal: controller.signal,
    });
    const data = await response.json();
    if (data.status === 'success' && data.data.status === 'successful') return { success: true, data: data.data };
    return { success: false, data: data.data };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("Flutterwave verification timed out after 30 seconds");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}