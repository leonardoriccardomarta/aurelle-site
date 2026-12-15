import Link from "next/link";
import { site } from "@/config/site";

const studioLinks = [
  { href: "/", label: "Studio Overview" },
  { href: "/themes/mirel", label: "Mirel v1.0.0 Theme" },
  { href: "/themes/mirel#live-demo", label: "Live Demo Preview" },
  { href: "/services", label: "Custom Services" },
  { href: "/services#quote", label: "Request a Quote" },
];

const resourceLinks = [
  { href: "/journal", label: "Editorial Journal" },
  { href: "/docs", label: "Mirel Documentation" },
  { href: "/docs#changelog", label: "Theme Changelog" },
  { href: "/support", label: "Merchant Support" },
  { href: "/privacy", label: "Privacy & Licensing" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-dark-line bg-dark-background text-dark-foreground">
      <div className="page-width grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] md:py-16">
        <div>
          <p className="font-heading text-2xl leading-tight tracking-[0.02em] text-dark-foreground">
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-dark-muted">
            Boutique Shopify Theme Studio and Custom Ecommerce Agency crafting WCAG 2.1 AA compliant Online Store 2.0
            themes and bespoke storefronts.
          </p>
        </div>

        <nav aria-label="Studio and themes">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-dark-muted">Studio &amp; Themes</p>
          <ul className="mt-3">
            {studioLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-[0.9375rem] text-dark-foreground transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Merchant resources">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-dark-muted">Resources</p>
          <ul className="mt-3">
            {resourceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-[0.9375rem] text-dark-foreground transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-dark-muted">Direct Contact</p>
          <p className="mt-3">
            <a
              className="inline-flex min-h-11 items-center text-[0.9375rem] text-dark-foreground underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
              href={`mailto:${site.supportEmail}`}
            >
              {site.supportEmail}
            </a>
          </p>
          <p className="mt-1 text-[0.875rem] text-dark-muted">
            Monday–Friday, 9:00–18:00 CET &middot; Replies within 1–2 business days
          </p>
        </div>
      </div>

      <div className="border-t border-dark-line">
        <div className="page-width flex flex-wrap items-center justify-between gap-4 py-5 text-[0.8125rem] text-dark-muted">
          <p>
            {site.name} &middot; Flagship theme: {site.theme} v{site.version} &middot; Shopify Online Store 2.0.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75">
              Privacy &amp; Licensing
            </Link>
            <a href="/llms.txt" className="underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75">
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
