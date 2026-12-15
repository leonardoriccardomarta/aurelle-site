import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: `Your ${site.theme} v${site.version} payment has been confirmed by Stripe. Check your inbox for your download link and setup guide.`,
  robots: { index: false, follow: false },
};

const nextSteps = [
  {
    index: "01",
    title: "Check your email inbox",
    text: `Within 1–2 minutes, you will receive an email from ${site.supportEmail} containing your verified mirel-v${site.version}.zip download button, license summary, and Stripe receipt.`,
  },
  {
    index: "02",
    title: "Upload the .zip in Shopify Admin",
    text: "Keep the archive zipped. Open Shopify Admin → Online Store → Themes → Add theme → Upload zip file to install Mirel safely as a draft theme.",
  },
  {
    index: "03",
    title: "Guided Setup orders (€199)",
    text: "If you purchased Mirel + Guided Store Setup, our studio will email you within 1 business day to request collaborator access, your logo files, and brand palette.",
  },
];

export default function CheckoutSuccessPage() {
  return (
    <div className="page-width pb-[var(--section)]">
      <header className="border-b border-foreground pb-12 pt-10 md:pb-16 md:pt-16">
        <p className="eyebrow">{site.name} &middot; Stripe Payment Confirmed</p>
        <h1 className="mt-4 max-w-[16ch] text-[clamp(2.5rem,1.2rem+4.5vw,4.75rem)] leading-[1.05]">
          Thank you for your order.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Your payment has been confirmed. Your{" "}
          <strong className="font-medium text-foreground">
            {site.theme} v{site.version}
          </strong>{" "}
          theme download link and commercial license confirmation are on their way to the email address you entered at
          checkout.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link href="/docs" className="btn">
            Open Mirel Documentation
          </Link>
          <Link href="/themes/mirel" className="btn btn--quiet">
            Return to Mirel Overview
          </Link>
        </div>
      </header>

      <section aria-labelledby="next-steps-title" className="py-12 md:py-16">
        <p className="eyebrow">What happens next</p>
        <h2 id="next-steps-title" className="mt-3 text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)]">
          From checkout to launch in three steps
        </h2>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {nextSteps.map((step) => (
            <li key={step.index} className="border-t border-line pt-6">
              <p className="eyebrow tabular-nums">{step.index}</p>
              <h3 className="mt-3">{step.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-[4px] border border-line bg-surface p-6 sm:p-8">
        <p className="eyebrow">Didn&apos;t see the email after 5 minutes?</p>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
          Check your spam or promotions folder for{" "}
          <strong className="font-medium text-foreground">{site.supportEmail}</strong>. If you need us to resend your
          archive or attach it manually, email us with the address used at Stripe checkout and we will reply right away.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${site.supportEmail}?subject=${encodeURIComponent(`Mirel v${site.version} download assistance`)}`}
            className="link font-mono text-xs uppercase tracking-[0.12em] text-foreground"
          >
            Email {site.supportEmail} &rarr;
          </a>
          <Link href="/support" className="link font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-foreground">
            Support Center &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
