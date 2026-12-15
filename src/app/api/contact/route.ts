import { site } from "@/config/site";
import { validateContact, validateQuote, type ContactFields, type QuoteFields } from "@/lib/contact";

/*
  POST /api/contact: sends support messages or custom project quote inquiries to the studio mailbox
  through Resend's HTTP API.

  Environment (set in hosting provider, never in the repository):
    RESEND_API_KEY   required. Without it the endpoint answers 503 and the form directs visitors to email.
    CONTACT_FROM     sender, e.g. "Aurelle Studio <support@aurelletheme.com>". Domain must be verified in Resend.
    CONTACT_TO       optional, defaults to site.supportEmail.
    RESEND_API_URL   optional, for automated tests only.
*/

const MIN_FILL_MS = 2000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const attempts = new Map<string, number[]>();

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

function tooManyRequests(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  if (attempts.size > 500) {
    for (const [key, times] of attempts) {
      if (times.every((time) => now - time >= WINDOW_MS)) attempts.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  // Same-origin check against cross-site form posting.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      // Unreadable origin is rejected.
    }
    if (originHost !== host) return json({ ok: false, message: "Not allowed." }, 403);
  }

  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "The message could not be read." }, 400);
  }

  const text = (key: string) => (typeof data[key] === "string" ? (data[key] as string) : "");

  // Spam traps: hidden honeypot field and impossibly fast submission time.
  const elapsed = Number(data.elapsed);
  if (text("website") !== "" || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const kind = text("kind") === "quote" ? "quote" : "support";

  let subject = "";
  let body = "";
  let replyTo = "";

  if (kind === "quote") {
    const fields: QuoteFields = {
      name: text("name"),
      email: text("email"),
      store: text("store"),
      theme: text("theme"),
      service: text("service"),
      budget: text("budget"),
      message: text("message"),
    };
    const errors = validateQuote(fields);
    if (Object.keys(errors).length > 0) return json({ ok: false, errors }, 400);

    const name = oneLine(fields.name);
    const email = oneLine(fields.email);
    const store = oneLine(fields.store);
    replyTo = email;
    subject = `[${site.name} Quote] ${fields.service}: ${name}`.slice(0, 200);
    body = [
      `New custom project quote inquiry for ${site.name}`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Store URL: ${store || "not provided"}`,
      `Current / Preferred Theme: ${fields.theme}`,
      `Service Type: ${fields.service}`,
      `Estimated Budget: ${fields.budget}`,
      "",
      "Project Details:",
      fields.message.trim(),
      "",
      `Sent from ${site.url}/services#quote`,
    ].join("\n");
  } else {
    const fields: ContactFields = {
      name: text("name"),
      email: text("email"),
      store: text("store"),
      topic: text("topic"),
      message: text("message"),
    };
    const errors = validateContact(fields);
    if (Object.keys(errors).length > 0) return json({ ok: false, errors }, 400);

    const name = oneLine(fields.name);
    const email = oneLine(fields.email);
    const store = oneLine(fields.store);
    replyTo = email;
    subject = `[${site.theme} Support] ${fields.topic}: ${name}`.slice(0, 200);
    body = [
      `New message from the ${site.name} support form`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Store: ${store || "not given"}`,
      `Topic: ${fields.topic}`,
      "",
      "Message:",
      fields.message.trim(),
      "",
      `Sent from ${site.url}/support`,
    ].join("\n");
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (tooManyRequests(ip)) {
    return json({ ok: false, message: "Too many messages. Please try again in a few minutes." }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json({ ok: false, message: "The online form is not configured yet. Please email us directly." }, 503);
  }

  try {
    const response = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? `${site.name} <${site.supportEmail}>`,
        to: [process.env.CONTACT_TO ?? site.supportEmail],
        reply_to: replyTo,
        subject,
        text: body,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return json({ ok: false, message: "The message could not be sent right now." }, 502);
  } catch {
    return json({ ok: false, message: "The message could not be sent right now." }, 502);
  }

  return json({ ok: true });
}
