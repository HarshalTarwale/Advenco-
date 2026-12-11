export const runtime = "nodejs";

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const MAX_BODY = 16000;
const attempts = new Map<string, { count: number; expires: number }>();
const unavailable = "We couldn’t send your enquiry. Your details are still here. Please call 0800 054 1880 or use “Email this enquiry instead” below.";

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return fail("Please send your enquiry from this website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return fail("Please use the enquiry form.", 415);
  if (Number(request.headers.get("content-length")) > MAX_BODY) return fail("Your message is too long.", 413);

  let input: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    if (!reader) return fail("Please enter your enquiry details.", 400);
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY) { await reader.cancel(); return fail("Your message is too long.", 413); }
      chunks.push(value);
    }
    const text = Buffer.concat(chunks).toString("utf8");
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("Please enter your enquiry details.", 400);
    input = parsed as Record<string, unknown>;
  } catch {
    return fail("Please check your enquiry and try again.", 400);
  }

  const field = (key: string) => typeof input[key] === "string" ? (input[key] as string).trim() : "";
  const name = field("name"), email = field("email"), phone = field("phone"), postcode = field("postcode"), message = field("message");
  if (field("website")) return fail("Please try again or contact us directly.", 400);
  if (!name || name.length > 100 || /[\r\n]/.test(name)) return fail("Please enter your name.", 400);
  if (email.length > 254 || !EMAIL.test(email)) return fail("Please enter a valid email address.", 400);
  if (!postcode || postcode.length > 16 || /[\r\n]/.test(postcode)) return fail("Please enter your postcode.", 400);
  if (phone.length > 40 || /[\r\n]/.test(phone)) return fail("Please check your phone number.", 400);
  if (!message || message.length > 4000) return fail("Please enter a message of up to 4,000 characters.", 400);
  const id = request.headers.get("idempotency-key");
  if (!id || !/^[a-f0-9-]{36}$/i.test(id)) return fail("Please refresh the page and try again.", 400);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.QUOTE_FROM_EMAIL?.trim() || "Advenco Website <website@advencoblindsandshutters.co.uk>";
  const to = process.env.QUOTE_TO_EMAIL?.trim() || "info@advencoblindsandshutters.co.uk";
  if (!apiKey) return fail(unavailable, 503);

  // A small per-instance limit; configure host-level rate limits for multi-instance deployments.
  const now = Date.now();
  for (const [key, entry] of attempts) if (entry.expires <= now) attempts.delete(key);
  const key = email.toLowerCase();
  const entry = attempts.get(key);
  if (entry && entry.count >= 5) return fail("Please wait a few minutes before sending another enquiry, or call us.", 429);
  if (!entry && attempts.size >= 10000) return fail("Please try again shortly or contact us directly.", 429);
  attempts.set(key, { count: (entry?.count ?? 0) + 1, expires: entry?.expires ?? now + 600000 });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": id },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "Website quote enquiry",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nPostcode: ${postcode}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return fail(unavailable, 502);
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id) return fail(unavailable, 502);
    return Response.json({ ok: true });
  } catch {
    return fail(unavailable, 502);
  }
}
