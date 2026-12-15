import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy, Licensing & Terms",
  description:
    "Privacy policy, Stripe payment processing, digital delivery terms, digital download refund policy, and single-store commercial theme licensing for Aurelle Studio and Mirel.",
  alternates: { canonical: "/privacy" },
};

const policySections = [
  {
    number: "01",
    title: "Privacy on aurelletheme.com",
    paragraphs: [
      `${site.name} operates aurelletheme.com as our official Shopify Theme Studio and Custom Ecommerce Agency website. We do not use advertising trackers, behavioral profiling, third-party marketing pixels, or analytics cookies on this site.`,
      "Standard server access logs handled by our hosting infrastructure are used solely to keep the site reliable, fast, and secure.",
    ],
  },
  {
    number: "02",
    title: "Support and project quote correspondence",
    paragraphs: [
      `When you email ${site.supportEmail} or submit our Support or Custom Services quote forms, we collect only the details you choose to provide: your name, email address, optional Shopify store URL, theme preference, service scope, budget range, and message.`,
      "We use this information exclusively to answer your inquiry, scope custom Shopify projects, or provide theme support. Web form submissions are delivered to our studio mailbox via Resend and are never sold, rented, or shared for marketing.",
      `You may request access to, correction of, or deletion of your correspondence at any time by writing to ${site.supportEmail}.`,
    ],
  },
  {
    number: "03",
    title: "Stripe payment processing and invoicing",
    paragraphs: [
      "Direct purchases of Mirel theme licenses (€79) and Guided Store Setup packages (€199) are processed securely in EUR (€) through Stripe Checkout / Stripe Payment Links. Aurelle Studio never sees, processes, or stores your credit card or payment credentials.",
      "Stripe collects billing details necessary to process your payment, calculate applicable EU VAT or regional sales tax, and deliver an itemized invoice receipt. Stripe's handling of payment data is governed by Stripe's Privacy Policy and PCI-DSS security standards.",
    ],
  },
  {
    number: "04",
    title: "Digital delivery and refund policy",
    paragraphs: [
      `Upon Stripe payment confirmation, the verified ${site.theme} v${site.version} .zip package and installation instructions are delivered electronically to the email address provided at checkout. For Guided Store Setup orders (€199), we follow up within 1 business day to request Shopify collaborator access and brand assets.`,
      "Because digital theme software (.zip files) cannot be returned once electronically delivered, direct theme license purchases are generally non-refundable after download. If you experience a defective archive, failed delivery, or duplicate charge, contact us within 14 days and we will promptly resolve the issue or issue a refund.",
      "Custom Shopify agency builds and Guided Store Setup engagements follow the milestone terms agreed in writing prior to work beginning.",
    ],
  },
  {
    number: "05",
    title: "Single-store commercial theme licensing",
    paragraphs: [
      `Each direct purchase of ${site.theme} grants a non-exclusive, perpetual commercial license for one (1) live Shopify store (plus its unpublished staging or development duplicate). Lifetime compatibility updates for v1.x releases are included for that licensed store.`,
      "You may customize the Liquid, CSS, JavaScript, and template files freely for your licensed store. You may not redistribute, resell, sublicense, or publish the theme package (modified or unmodified) for use on additional stores or by third parties.",
      "Future themes distributed exclusively through the official Shopify Theme Store will be governed by Shopify's official Theme Store single-store license and billing terms.",
    ],
  },
  {
    number: "06",
    title: "Privacy inside Mirel and custom storefronts",
    paragraphs: [
      "Mirel and custom Online Store 2.0 storefronts built by Aurelle Studio run natively on Shopify infrastructure without injecting hidden beacons, third-party tracking scripts, or unauthorized data collectors.",
      "Cookie consent and regional privacy compliance (GDPR, CCPA/CPRA) remain controlled natively through Shopify's Customer Privacy API inside your Shopify admin.",
    ],
  },
  {
    number: "07",
    title: "Support scope and custom development",
    paragraphs: [
      "Standard theme support covers questions about built-in Mirel features, color schemes, metafield configuration, and verified bugs in unmodified theme files. Support is provided in English, Monday through Friday, 9:00–18:00 CET (UTC+1), with replies within 1–2 business days.",
      "Custom Liquid/CSS engineering, bespoke store design, and modifications on Dawn or other Shopify themes are offered separately through our Custom Agency Services.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="page-width pb-[var(--section)]">
      <header className="border-b border-foreground pb-10 pt-8 md:pb-14 md:pt-14">
        <p className="eyebrow">Privacy, Licensing &amp; Terms &middot; {site.name}</p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(2.25rem,1.2rem+4vw,4.25rem)] leading-[1.06]">
          Privacy, Stripe payments, and licensing terms
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Plain-language commitments covering how {site.name} handles inquiries, processes direct EUR purchases via
          Stripe, delivers digital theme packages, and licenses {site.theme} for Shopify storefronts.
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
              Need clarification on licensing, Stripe invoices, or custom agency scopes?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/support" className="btn">
              Contact support
            </Link>
            <Link href="/services" className="btn btn--quiet">
              Custom Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
