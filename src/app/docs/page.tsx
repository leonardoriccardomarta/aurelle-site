import type { Metadata } from "next";
import Link from "next/link";
import DocsNav from "@/components/DocsNav";
import { DEMO_STORE_PASSWORD, site } from "@/config/site";
import { docs } from "@/lib/content";
import { getDocsTechArticleJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Mirel Documentation",
  description:
    "Complete merchant documentation for Mirel by Aurelle Studio: 4 color schemes, interactive skincare sections, INCI and routine metafields, PDP lightbox, cart drawer, privacy, settings and changelog.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  const items = docs.sections.map(({ id, number, title, text }) => ({ id, number, title, text }));
  const techArticleJsonLd = getDocsTechArticleJsonLd(docs.latestVersion);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: techArticleJsonLd }} />

      {/* Breadcrumbs & Mirel Studio Quick Jumps */}
      <div className="border-b border-line bg-surface/60">
        <div className="page-width flex flex-col gap-2 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.75rem] text-muted">
            <Link href="/" className="hover:text-foreground">
              {site.name}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/themes/mirel" className="hover:text-foreground">
              Mirel Overview
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">Documentation</span>
          </nav>

          <div className="no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            <Link href="/themes/mirel#live-demo" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Live Demo ({DEMO_STORE_PASSWORD})
            </Link>
            <Link href="/support" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Support
            </Link>
            <Link href="/services" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Custom Services
            </Link>
          </div>
        </div>
      </div>

      <div className="page-width pb-[var(--section)]">
        <header className="border-b border-foreground pb-10 pt-8 md:pb-14 md:pt-14">
          <p className="eyebrow">
            {site.name} &middot; Mirel Documentation &middot; Version {docs.latestVersion}
          </p>
          <h1 className="mt-4 text-[clamp(2.5rem,1.2rem+5.5vw,5.5rem)] leading-[1.05]">Documentation</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Setup guide for Mirel: four color schemes, interactive skincare sections, INCI and routine metafields, and
            every theme setting.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link href="/themes/mirel#pricing" className="link font-medium text-foreground">
              Mirel Licensing &amp; Pricing (€{site.pricing.license} / €{site.pricing.setup})
            </Link>
            <Link href="/services" className="link text-muted hover:text-foreground">
              Need custom setup or Liquid engineering? Explore Services &rarr;
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:pt-12">
          {/* Phones and tablets: the contents fold away, with no JavaScript. */}
          <details className="group mb-10 border-y border-line lg:hidden">
            <summary className="eyebrow flex min-h-11 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
              On this page
              <span aria-hidden="true" className="text-base group-open:hidden">
                +
              </span>
              <span aria-hidden="true" className="hidden text-base group-open:inline">
                &minus;
              </span>
            </summary>
            <ul className="pb-3">
              {items.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="flex min-h-11 items-center text-[0.9375rem]">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <aside className="hidden lg:block" aria-label="Documentation navigation">
            <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto pr-2">
              <DocsNav items={items} />
            </div>
          </aside>

          <div className="min-w-0">
            {docs.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className={`py-12 md:py-16 ${index === 0 ? "pt-0 md:pt-0" : "border-t border-line"}`}
              >
                {section.number ? <p className="eyebrow">{section.number}</p> : null}
                <h2 id={`${section.id}-title`} className={section.number ? "mt-3" : ""}>
                  {section.title}
                </h2>
                <div className="docs-prose mt-8" dangerouslySetInnerHTML={{ __html: section.html }} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
