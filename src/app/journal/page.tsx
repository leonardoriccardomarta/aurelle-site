import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { journalArticles } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal — Shopify Skincare Architecture, Speed & Accessibility",
  description:
    "Technical guides from Aurelle Studio on Shopify Online Store 2.0 INCI metafields, WCAG 2.1 AA luxury storefront design, speed optimization, and choosing between theme licenses and custom builds.",
  alternates: { canonical: "/journal" },
};

export default function JournalIndexPage() {
  return (
    <>
      <div className="border-b border-line bg-surface/60">
        <div className="page-width flex flex-col gap-2 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.75rem] text-muted">
            <Link href="/" className="hover:text-foreground">
              {site.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">Journal</span>
          </nav>

          <div className="no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            <Link href="/themes/mirel" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Mirel Theme
            </Link>
            <Link href="/services" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Custom Services
            </Link>
            <Link href="/docs" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Documentation
            </Link>
          </div>
        </div>
      </div>

      <div className="page-width pb-[var(--section)]">
        <header className="border-b border-foreground pb-10 pt-10 md:pb-14 md:pt-14">
          <p className="eyebrow">{site.name} &middot; Editorial Journal</p>
          <h1 className="mt-4 max-w-[18ch] text-[clamp(2.5rem,1.2rem+4.5vw,4.75rem)] leading-[1.05]">
            Notes on Shopify architecture &amp; skincare ecommerce.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Practical, zero-fluff engineering guides on native Online Store 2.0 metafields, WCAG 2.1 AA typography,
            Core Web Vitals speed, and building editorial beauty storefronts that convert.
          </p>
        </header>

        <section aria-label="Published articles" className="py-6">
          <ul className="divide-y divide-line">
            {journalArticles.map((article, index) => (
              <li key={article.slug} className="grid gap-6 py-10 md:py-12 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="eyebrow tabular-nums">
                    {String(index + 1).padStart(2, "0")} &middot; {article.category}
                  </p>
                  <p className="mt-2 font-mono text-xs text-muted">
                    {article.publishedLabel} &middot; {article.readingTime}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h2 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.15rem)] leading-[1.18]">
                    <Link
                      href={`/journal/${article.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                    {article.description}
                  </p>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="link mt-5 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.12em] text-foreground"
                  >
                    Read article &rarr;
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-[4px] border border-line bg-surface p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="eyebrow">Put these principles into production</p>
              <p className="mt-2 max-w-xl font-heading text-[1.625rem] leading-snug">
                Start with Mirel v{site.version} (€{site.pricing.license}) or commission a theme-agnostic custom build.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/themes/mirel" className="btn">
                Explore Mirel Theme
              </Link>
              <Link href="/services#quote" className="btn btn--quiet">
                Request Custom Quote
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
