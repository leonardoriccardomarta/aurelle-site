import crypto from "node:crypto";

const TOLERANCE_SECONDS = 300; // 5-minute replay protection window

/**
 * Verifies Stripe's `Stripe-Signature` header (`t=<unix>,v1=<hex>,...`) against the raw request body
 * using HMAC-SHA256 and constant-time comparison.
 */
export function verifyStripeSignature(rawBody: string, signatureHeader: string | null, secret: string): boolean {
  if (!signatureHeader || !secret) return false;

  const parts = signatureHeader.split(",").map((part) => part.trim());
  let timestamp = "";
  const signatures: string[] = [];

  for (const part of parts) {
    const eqIndex = part.indexOf("=");
    if (eqIndex === -1) continue;
    const key = part.slice(0, eqIndex);
    const value = part.slice(eqIndex + 1);
    if (key === "t") timestamp = value;
    else if (key === "v1" && /^[a-f0-9]{64}$/i.test(value)) signatures.push(value);
  }

  if (!timestamp || signatures.length === 0) return false;

  const parsedTs = Number(timestamp);
  if (!Number.isFinite(parsedTs)) return false;

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSeconds - parsedTs) > TOLERANCE_SECONDS) return false;

  const expectedHex = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expectedHex, "hex");

  return signatures.some((sig) => {
    const actualBuf = Buffer.from(sig, "hex");
    if (actualBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(actualBuf, expectedBuf);
  });
}

export type PurchasedTier = "license" | "setup";

export type ParsedCheckoutOrder = {
  eventId: string;
  sessionId: string;
  customerEmail: string;
  customerName: string;
  amountTotal: number;
  currency: string;
  tier: PurchasedTier;
  tierLabel: string;
};

/**
 * Extracts verified checkout details from a Stripe `checkout.session.completed` event payload.
 * Distinguishes Tier 1 (€79 Theme License) from Tier 2 (€199 Theme + Guided Setup) via metadata or amount.
 */
export function parseCheckoutCompleted(event: Record<string, unknown>): ParsedCheckoutOrder | null {
  if (event.type !== "checkout.session.completed") return null;
  const data = event.data as Record<string, unknown> | undefined;
  const session = data?.object as Record<string, unknown> | undefined;
  if (!session || session.payment_status !== "paid") return null;

  const customerDetails = session.customer_details as Record<string, unknown> | undefined;
  const rawEmail =
    (typeof customerDetails?.email === "string" && customerDetails.email) ||
    (typeof session.customer_email === "string" && session.customer_email) ||
    "";

  const customerEmail = rawEmail.trim();
  if (!customerEmail || !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(customerEmail)) return null;

  const rawName = typeof customerDetails?.name === "string" ? customerDetails.name.trim() : "";
  const customerName = rawName.replace(/[\r\n]+/g, " ").slice(0, 120) || "there";

  const amountTotal = typeof session.amount_total === "number" ? session.amount_total : 0;
  const currency = typeof session.currency === "string" ? session.currency.toUpperCase() : "EUR";

  const metadata = session.metadata as Record<string, unknown> | undefined;
  const metaTier = typeof metadata?.tier === "string" ? metadata.tier.toLowerCase() : "";

  // €199 (19900 cents) or explicit metadata.tier === "setup" triggers Guided Store Setup fulfillment.
  const tier: PurchasedTier = metaTier === "setup" || amountTotal >= 15000 ? "setup" : "license";
  const tierLabel = tier === "setup" ? "Mirel + Guided Store Setup" : "Mirel Theme License";

  const eventId = typeof event.id === "string" ? event.id : "";
  const sessionId = typeof session.id === "string" ? session.id : "";

  return {
    eventId,
    sessionId,
    customerEmail,
    customerName,
    amountTotal,
    currency,
    tier,
    tierLabel,
  };
}

export function formatOrderAmount(amountCents: number, currency: string): string {
  const value = (amountCents / 100).toFixed(2);
  if (currency === "EUR") return `€${value}`;
  if (currency === "USD") return `$${value}`;
  return `${value} ${currency}`;
}
