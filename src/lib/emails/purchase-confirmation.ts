import { site } from "@/config/site";
import { formatOrderAmount, type ParsedCheckoutOrder } from "@/lib/stripe-webhook";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Generates an editorial HTML + plain-text purchase confirmation and Mirel .zip delivery email
 * aligned with Aurelle Studio's design system (Avorio #FAF9F5, Sabbia #F2EFE9, Salvia #3D5A4C, Antracite #161615).
 */
export function buildCustomerPurchaseEmail(order: ParsedCheckoutOrder, downloadUrl: string) {
  const safeName = escapeHtml(order.customerName);
  const safeTier = escapeHtml(order.tierLabel);
  const safeSession = escapeHtml(order.sessionId.slice(-12).toUpperCase());
  const safeAmount = escapeHtml(formatOrderAmount(order.amountTotal, order.currency));
  const hasDownload = isSafeHttpsUrl(downloadUrl);
  const safeDownloadUrl = hasDownload ? escapeHtml(downloadUrl) : `${site.url}/support`;
  const docsUrl = `${site.url}/docs`;
  const supportMailto = `mailto:${site.supportEmail}`;

  const subject =
    order.tier === "setup"
      ? `Your ${site.theme} v${site.version} download & Guided Store Setup onboarding — ${site.name}`
      : `Your ${site.theme} v${site.version} theme download & license — ${site.name}`;

  const setupSectionHtml =
    order.tier === "setup"
      ? `
              <tr>
                <td style="padding: 0 32px 24px 32px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #3D5A4C; border-radius: 4px;">
                    <tr>
                      <td style="padding: 24px 28px; color: #FAF9F5;">
                        <p style="margin: 0 0 8px 0; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #DCE5DE;">
                          Guided Store Setup Included
                        </p>
                        <p style="margin: 0 0 10px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 20px; line-height: 1.3; color: #FAF9F5;">
                          Next step: Storefront onboarding
                        </p>
                        <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 1.65; color: #DCE5DE;">
                          Our studio will email you within 1 business day to collect your Shopify store URL, collaborator request code, logo files, and brand palette so we can install Mirel, configure your mega-menu, and set up INCI &amp; routine metafields for you. You can also reply directly to this email with your <strong style="color: #FAF9F5;">.myshopify.com</strong> address to get started right away.
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>`
      : "";

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #F2EFE9; color: #161615; -webkit-font-smoothing: antialiased;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F2EFE9; padding: 32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #FAF9F5; border: 1px solid #DAD6CB; border-radius: 4px; overflow: hidden;">
            <!-- Header -->
            <tr>
              <td style="padding: 28px 32px; border-bottom: 1px solid #DAD6CB;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family: Georgia, 'Times New Roman', serif; font-size: 22px; letter-spacing: 0.01em; color: #161615;">
                      ${escapeHtml(site.name)}
                    </td>
                    <td align="right" style="font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5A5852;">
                      Order Confirmed
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Hero Intro -->
            <tr>
              <td style="padding: 36px 32px 24px 32px;">
                <p style="margin: 0 0 12px 0; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5A5852;">
                  ${escapeHtml(site.theme)} v${escapeHtml(site.version)} &middot; Shopify Online Store 2.0
                </p>
                <h1 style="margin: 0 0 16px 0; font-family: Georgia, 'Times New Roman', serif; font-weight: 400; font-size: 32px; line-height: 1.15; color: #161615;">
                  Thank you, ${safeName}.
                </h1>
                <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 1.7; color: #5A5852;">
                  Your payment has been confirmed via Stripe. Your verified <strong style="color: #161615;">${escapeHtml(site.theme)} v${escapeHtml(site.version)}</strong> theme package is ready to download below.
                </p>
              </td>
            </tr>

            <!-- Primary Download CTA -->
            <tr>
              <td style="padding: 0 32px 28px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F2EFE9; border: 1px solid #DAD6CB; border-radius: 4px;">
                  <tr>
                    <td style="padding: 24px;">
                      <p style="margin: 0 0 6px 0; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5A5852;">
                        Theme Archive &middot; Ready for Shopify Admin
                      </p>
                      <p style="margin: 0 0 20px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 20px; color: #161615;">
                        mirel-v${escapeHtml(site.version)}.zip
                      </p>
                      <a
                        href="${safeDownloadUrl}"
                        style="display: inline-block; background-color: #3D5A4C; border: 1px solid #3D5A4C; border-radius: 4px; padding: 13px 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; color: #FAF9F5;"
                      >
                        ${hasDownload ? `Download ${escapeHtml(site.theme)} v${escapeHtml(site.version)} (.zip)` : "Request Direct Download"}
                      </a>
                      ${
                        hasDownload
                          ? `<p style="margin: 14px 0 0 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; line-height: 1.6; color: #5A5852;">Keep this email safe for future re-downloads and v1.x compatibility updates.</p>`
                          : `<p style="margin: 14px 0 0 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; line-height: 1.6; color: #5A5852;">Reply directly to this email and our team will attach your theme archive immediately.</p>`
                      }
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            ${setupSectionHtml}

            <!-- Order Summary -->
            <tr>
              <td style="padding: 0 32px 28px 32px;">
                <p style="margin: 0 0 12px 0; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5A5852;">
                  License &amp; Order Summary
                </p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top: 1px solid #DAD6CB; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px;">
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; color: #5A5852;">Package</td>
                    <td align="right" style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; color: #161615; font-weight: 500;">${safeTier}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; color: #5A5852;">Amount Paid</td>
                    <td align="right" style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; color: #161615;">${safeAmount}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; color: #5A5852;">License Scope</td>
                    <td align="right" style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; color: #161615;">1 live Shopify store (commercial)</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; color: #5A5852;">Reference</td>
                    <td align="right" style="padding: 10px 0; border-bottom: 1px solid #DAD6CB; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; color: #161615;">#${safeSession}</td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Quick Installation Steps -->
            <tr>
              <td style="padding: 0 32px 32px 32px;">
                <p style="margin: 0 0 12px 0; font-family: 'IBM Plex Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5A5852;">
                  Quick Installation (Shopify Admin)
                </p>
                <ol style="margin: 0; padding: 0 0 0 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 1.75; color: #5A5852;">
                  <li style="margin-bottom: 6px;">Download <strong style="color: #161615;">mirel-v${escapeHtml(site.version)}.zip</strong> (do not unzip it on your computer).</li>
                  <li style="margin-bottom: 6px;">Open Shopify Admin &rarr; <strong style="color: #161615;">Online Store &rarr; Themes &rarr; Add theme &rarr; Upload zip file</strong>.</li>
                  <li style="margin-bottom: 6px;">Customize colors, typography, and skincare sections safely in draft mode.</li>
                  <li>Follow the step-by-step <a href="${docsUrl}" style="color: #3D5A4C; text-decoration: underline;">Mirel Documentation</a> for INCI &amp; routine metafields.</li>
                </ol>
              </td>
            </tr>

            <!-- Dark Antracite Footer -->
            <tr>
              <td style="background-color: #161615; padding: 24px 32px; color: #B8B5AB; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; line-height: 1.6;">
                <p style="margin: 0 0 6px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 17px; color: #FAF9F5;">
                  ${escapeHtml(site.name)}
                </p>
                <p style="margin: 0 0 10px 0; color: #B8B5AB;">
                  Need help installing Mirel or want custom Liquid engineering? Write to <a href="${supportMailto}" style="color: #FAF9F5; text-decoration: underline;">${escapeHtml(site.supportEmail)}</a> (Mon&ndash;Fri, 9:00&ndash;18:00 CET).
                </p>
                <p style="margin: 0; font-size: 12px; color: #B8B5AB;">
                  <a href="${docsUrl}" style="color: #FAF9F5; text-decoration: underline;">Documentation</a>
                  &nbsp;&middot;&nbsp;
                  <a href="${site.url}/services" style="color: #FAF9F5; text-decoration: underline;">Custom Services</a>
                  &nbsp;&middot;&nbsp;
                  <a href="${site.url}/privacy" style="color: #FAF9F5; text-decoration: underline;">Licensing &amp; Terms</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `${site.name} — Order Confirmed`,
    "",
    `Thank you, ${order.customerName}.`,
    `Your payment (${formatOrderAmount(order.amountTotal, order.currency)}) for ${order.tierLabel} has been confirmed via Stripe.`,
    "",
    hasDownload
      ? `Download Mirel v${site.version} (.zip): ${downloadUrl}`
      : `Reply to ${site.supportEmail} and we will send your Mirel v${site.version} .zip package immediately.`,
    "",
    ...(order.tier === "setup"
      ? [
          "GUIDED STORE SETUP INCLUDED:",
          "Our studio will email you within 1 business day to request Shopify collaborator access and brand assets. You can also reply directly to this email with your .myshopify.com store URL.",
          "",
        ]
      : []),
    "QUICK INSTALLATION (SHOPIFY ADMIN):",
    `1. Download mirel-v${site.version}.zip (keep it zipped).`,
    "2. Go to Shopify Admin -> Online Store -> Themes -> Add theme -> Upload zip file.",
    `3. Read the complete setup guide: ${docsUrl}`,
    "",
    `License scope: 1 live Shopify store (non-exclusive commercial license).`,
    `Order reference: #${order.sessionId.slice(-12).toUpperCase()}`,
    `Support: ${site.supportEmail} (Mon–Fri, 9:00–18:00 CET)`,
  ].join("\n");

  return { subject, html, text };
}

export function buildStudioOrderAlertEmail(order: ParsedCheckoutOrder, downloadSent: boolean) {
  const amount = formatOrderAmount(order.amountTotal, order.currency);
  const subject = `[${site.name} Sale${order.tier === "setup" ? " — SETUP ACTION NEEDED" : ""}] ${order.tierLabel} (${amount})`;
  const text = [
    `New verified Stripe purchase on ${site.name}`,
    "",
    `Package: ${order.tierLabel} (${order.tier})`,
    `Amount: ${amount}`,
    `Customer Name: ${order.customerName}`,
    `Customer Email: ${order.customerEmail}`,
    `Stripe Session ID: ${order.sessionId}`,
    `Download Link Included in Customer Email: ${downloadSent ? "YES" : "NO (MIREL_DOWNLOAD_URL missing or invalid!)"}`,
    "",
    ...(order.tier === "setup"
      ? ["ACTION REQUIRED: Follow up with the merchant within 1 business day to begin Guided Store Setup onboarding."]
      : ["Automated customer download email has been dispatched."]),
  ].join("\n");

  return { subject, text };
}
