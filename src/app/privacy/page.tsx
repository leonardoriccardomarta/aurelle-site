import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy & Policy",
  description:
    "Privacy policy, data handling for support requests, theme privacy architecture, and Shopify Theme Store licensing terms for Mirel by Aurelle Studio.",
  alternates: { canonical: "/privacy" },
};

const policySections = [
  {
    number: "01",
    title: "Privacy on aurelletheme.com",
    paragraphs: [
      `${site.name} operates this website to provide documentation and support for the ${site.theme} Shopify theme. We do not use advertising trackers, behavioral profiling, third-party marketing pixels, or analytics cookies on this site.`,
      "Standard server access logs (such as anonymized request metadata handled by our hosting provider, Vercel) are used solely to keep the site reliable and secure.",
    ],
  },
  {
    number: "02",
    title: "Support requests and personal data",
    paragraphs: [
      `When you email ${site.supportEmail} or submit the contact form on our Support page, we receive only the information you choose to send: your name, email address, optional Shopify store URL, topic and message.`,
      "We use this information exclusively to investigate and respond to your support inquiry. Messages submitted through the web form are delivered to our support mailbox via Resend and are never sold, rented or shared for marketing.",
      `You may request access to, correction of, or deletion of your support correspondence at any time by writing to ${site.supportEmail}.`,
    ],
  },
  {
    number: "03",
    title: "Privacy inside the Mirel Shopify theme",
    paragraphs: [
      "The Mirel theme runs entirely on native Shopify Online Store 2.0 infrastructure. It does not inject external tracking scripts, hidden beacons or third-party data collectors into merchant storefronts.",
      "Mirel leaves cookie consent to Shopify's native Customer Privacy tools so merchants can comply with GDPR, CCPA/CPRA and regional privacy regulations directly from Shopify admin.",
    ],
  },
  {
    number: "04",
    title: "Theme licensing and updates",
    paragraphs: [
      "Purchases of Mirel through the Shopify Theme Store are governed by Shopify's standard single-store theme license and Terms of Service. Each license covers one Shopify store and includes ongoing compatibility updates and bug fixes for that store.",
      "For licensing, billing or refund inquiries regarding a Shopify Theme Store purchase, please refer to Shopify's official billing and theme policies or contact our support team for guidance.",
    ],
  },
  {
    number: "05",
    title: "Support scope and response times",
    paragraphs: [
      "Theme Partner support covers questions about built-in Mirel features, color schemes, metafield configuration and verified bugs in unmodified theme files. Support is provided in English, Monday through Friday, 9:00–18:00 CET (UTC+1), with typical responses within 1–2 business days.",
      "Custom code modifications, bespoke storefront design and third-party app troubleshooting fall outside standard theme support.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="page-width pb-[var(--section)]">
      <header className="border-b border-foreground pb-10 pt-8 md:pb-14 md:pt-14">
        <p className="eyebrow">Privacy &amp; Policy &middot; {site.name}</p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] leading-[1.06]">
          Privacy, licensing and support policy
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Clear, plain-language commitments covering how {site.name} handles support correspondence, how the{" "}
          {site.theme} theme treats shopper privacy, and what is included with a Shopify Theme Store license.
        </p>
      </header>

      <div className="mt-4">
        {policySections.map((section) => (
          <section
            key={section.number}
            aria-labelledby={`policy-${section.number}`}
            className="grid gap-6 border-b border-line py-10 md:py-12 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <p className="eyebrow tabular-nums">{section.number}</p>
              <h2 id={`policy-${section.number}`} className="mt-2 text-[1.5rem] leading-snug">
                {section.title}
              </h2>
            </div>
            <div className="space-y-4 text-[0.9375rem] leading-relaxed text-muted lg:col-span-8">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="pt-12 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="eyebrow">Questions</p>
            <p className="mt-2 max-w-lg font-heading text-[1.5rem] leading-snug">
              Need clarification on privacy or Theme Partner support?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/support" className="btn">
              Contact support
            </Link>
            <Link href="/docs" className="btn btn--quiet">
              Read documentation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
