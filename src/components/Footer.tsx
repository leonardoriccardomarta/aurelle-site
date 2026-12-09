import Link from "next/link";
import { site } from "@/config/site";

const exploreLinks = [
  { href: "/docs", label: "Documentation" },
  { href: "/docs#changelog", label: "Changelog" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy & Policy" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-dark-line bg-dark-background text-dark-foreground">
      <div className="page-width grid gap-10 py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:py-16">
        <div>
          <p className="font-heading text-2xl leading-tight tracking-[0.02em] text-dark-foreground">Mirel</p>
          <p className="mt-3 max-w-sm text-[0.9375rem] text-dark-muted">
            An editorial Shopify Online Store 2.0 theme designed for skincare and cosmetic brands.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-dark-muted">Explore</p>
          <ul className="mt-3">
            {exploreLinks.map((link) => (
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
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-dark-muted">Theme Partner Support</p>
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
            {site.name} &middot; Mirel v{site.version} &middot; Built for Shopify Online Store 2.0.
          </p>
          <Link href="/privacy" className="underline decoration-1 underline-offset-4 transition-opacity hover:opacity-75">
            Privacy &amp; Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
