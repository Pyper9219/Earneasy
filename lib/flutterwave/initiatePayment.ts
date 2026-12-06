export async function initiatePayment(payload: any) {
  const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
  if (!secretKey) throw new Error('Flutterwave secret key is missing');
  
  // Add timeout to prevent hanging requests
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30_000); // 30 second timeout

  try {
    const response = await fetch('https://api.flutterwave.com/v3/payments', {
      method: 'POST', 
      headers: { Authorization: 'Bearer ' + secretKey, 'Content-Type': 'application/json' }, 
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return await response.json();
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("Flutterwave payment initiation timed out after 30 seconds");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}