import { site } from "@/config/site";
import { buildCustomerPurchaseEmail, buildStudioOrderAlertEmail } from "@/lib/emails/purchase-confirmation";
import { parseCheckoutCompleted, verifyStripeSignature } from "@/lib/stripe-webhook";

/*
  POST /api/stripe/webhook:
  Receives Stripe `checkout.session.completed` webhooks, verifies HMAC-SHA256 signatures using
  STRIPE_WEBHOOK_SECRET, and dispatches the branded Aurelle Studio confirmation + Mirel .zip
  download email via Resend alongside an internal notification to support@aurelletheme.com.

  Required server environment variables:
    STRIPE_WEBHOOK_SECRET  Signing secret from Stripe Dashboard -> Developers -> Webhooks (whsec_...)
    RESEND_API_KEY         Resend API key for transactional email delivery
    CONTACT_FROM           Verified sender, e.g. "Aurelle Studio <support@aurelletheme.com>"
    MIREL_DOWNLOAD_URL     HTTPS URL where mirel-v1.0.0.zip is hosted (e.g. Cloudflare R2 / Vercel Blob)
*/

const processedEvents = new Set<string>();

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function sendResendEmail(
  apiKey: string,
  payload: { from: string; to: string[]; reply_to?: string; subject: string; html?: string; text: string }
) {
  const response = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });
  return response.ok;
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!webhookSecret) {
    return json({ ok: false, error: "Webhook secret is not configured." }, 503);
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return json({ ok: false, error: "Unable to read request body." }, 400);
  }

  const signature = request.headers.get("stripe-signature");
  if (!verifyStripeSignature(rawBody, signature, webhookSecret)) {
    return json({ ok: false, error: "Invalid Stripe signature." }, 400);
  }

  let event: Record<string, unknown>;
  try {
    event = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  const order = parseCheckoutCompleted(event);
  if (!order) {
    // Acknowledge unrelated Stripe events cleanly so Stripe doesn't retry them.
    return json({ ok: true, ignored: true });
  }

  const dedupeKey = order.eventId || order.sessionId;
  if (dedupeKey && processedEvents.has(dedupeKey)) {
    return json({ ok: true, duplicate: true });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  if (!apiKey) {
    return json({ ok: false, error: "Email delivery service is not configured." }, 503);
  }

  const downloadUrl = process.env.MIREL_DOWNLOAD_URL?.trim() ?? "";
  const from = process.env.CONTACT_FROM?.trim() || `${site.name} <${site.supportEmail}>`;
  const studioEmail = process.env.CONTACT_TO?.trim() || site.supportEmail;

  const customerEmail = buildCustomerPurchaseEmail(order, downloadUrl);
  const customerSent = await sendResendEmail(apiKey, {
    from,
    to: [order.customerEmail],
    reply_to: studioEmail,
    subject: customerEmail.subject,
    html: customerEmail.html,
    text: customerEmail.text,
  });

  if (!customerSent) {
    // Return 502 so Stripe retries delivery automatically.
    return json({ ok: false, error: "Failed to dispatch customer fulfillment email." }, 502);
  }

  if (dedupeKey) {
    if (processedEvents.size > 500) processedEvents.clear();
    processedEvents.add(dedupeKey);
  }

  // Best-effort internal notification to studio inbox.
  const alertEmail = buildStudioOrderAlertEmail(order, Boolean(downloadUrl));
  await sendResendEmail(apiKey, {
    from,
    to: [studioEmail],
    reply_to: order.customerEmail,
    subject: alertEmail.subject,
    text: alertEmail.text,
  }).catch(() => undefined);

  return json({ ok: true, delivered: true, tier: order.tier });
}
