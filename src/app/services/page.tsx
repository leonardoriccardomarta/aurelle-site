import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { STRIPE_LINK_SETUP, site } from "@/config/site";
import { support } from "@/lib/content";
import { getServicesJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Custom Shopify Development & Agency Services",
  description:
    "Theme-agnostic custom Shopify Online Store 2.0 development by Aurelle Studio. Guided Mirel setup (€199), custom Liquid engineering on Dawn or any Shopify theme, and bespoke storefront builds from €690.",
  alternates: { canonical: "/services" },
};

const offerings = [
  {
    index: "01",
    tag: "Fixed-price launch package",
    price: `€${site.pricing.setup} fixed`,
    title: "Mirel Theme Installation & Launch Setup",
    scope: "Built on Mirel v1.0.0",
    description:
      "Fast, turnkey launch for skincare and cosmetic brands adopting Mirel. We install the theme in your Shopify admin, calibrate your brand palette and typography, structure mega-menu navigation, and wire up INCI ingredients and routine metafields.",
    deliverables: [
      "Mirel v1.0.0 Theme License included",
      "Full installation and homepage section layout in Shopify Admin",
      "Logo, 4-scheme color harmony, and font calibration",
      "Header mega-menu, footer columns, and Search & Discovery setup",
      "INCI & application routine metafield definitions and product mapping",
    ],
    primaryAction: {
      label: `Buy Setup with Stripe — €${site.pricing.setup}`,
      href: STRIPE_LINK_SETUP,
      external: true,
    },
    secondaryAction: {
      label: "Inspect Mirel Demo",
      href: "/themes/mirel#live-demo",
    },
  },
  {
    index: "02",
    tag: "Theme-agnostic engineering",
    price: "Scoped per milestone",
    title: "Custom Theme Modifications & Liquid Engineering",
    scope: "Mirel, Dawn, or any official Shopify Theme Store theme",
    description:
      "Already running Dawn, an official Shopify Theme Store theme, or Mirel? We engineer clean, native Online Store 2.0 extensions without introducing heavy third-party apps or fragile overrides.",
    deliverables: [
      "Bespoke Liquid, CSS, and vanilla JavaScript sections & blocks",
      "Custom PDP architecture, bundle logic, and interactive routine finders",
      "Metafield & metaobject data modeling for complex catalogs",
      "Core Web Vitals speed optimization and script cleanup",
      "WCAG 2.1 AA accessibility audits and keyboard navigation fixes",
    ],
    primaryAction: {
      label: "Scope a Modification",
      href: "#quote",
      external: false,
    },
  },
  {
    index: "03",
    tag: "End-to-end agency build",
    price: `From €${site.pricing.customFrom}`,
    title: "Full Bespoke Shopify Store Design & Build",
    scope: "Starting from Mirel, another base theme, or custom from scratch",
    description:
      "For brands that want a distinctive editorial storefront tailored around their catalog, conversion funnel, and brand world. We design and engineer the full Online Store 2.0 storefront with direct developer communication throughout.",
    deliverables: [
      "Architecture discovery: Mirel foundation, chosen base theme, or ground-up OS 2.0 build",
      "Bespoke visual direction, typographic hierarchy, and responsive UI system",
      "Custom section library and tailored collection/product templates",
      "Shopify Markets, localization, and native privacy compliance configuration",
      "Launch QA, handover documentation, and post-launch developer support",
    ],
    primaryAction: {
      label: "Request Custom Quote",
      href: "#quote",
      external: false,
    },
  },
];

const processSteps = [
  {
    index: "01",
    title: "Scope & Architecture",
    text: "We review your store URL, catalog structure, and goals, then recommend the cleanest technical path — Mirel, an existing theme, or a ground-up OS 2.0 build — with a transparent fixed quote or milestone plan.",
  },
  {
    index: "02",
    title: "Design & Liquid Build",
    text: "All work takes place inside an unpublished Shopify duplicate theme so your live storefront is never disrupted while we design and engineer sections.",
  },
  {
    index: "03",
    title: "Speed & WCAG AA QA",
    text: "Before handover, we verify desktop and mobile layouts, keyboard navigation, contrast ratios, checkout flows, and Core Web Vitals performance.",
  },
  {
    index: "04",
    title: "Publish & Handover",
    text: "We assist with publishing your new theme cleanly and provide straightforward merchant notes so your team can edit every section natively.",
  },
];

export default function ServicesPage() {
  const servicesJsonLd = getServicesJsonLd();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: servicesJsonLd }} />

      {/* ------------------------------------------------------------------------------------------ breadcrumb */}
      <div className="border-b border-line bg-surface/60">
        <div className="page-width flex flex-col gap-2 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.75rem] text-muted">
            <Link href="/" className="hover:text-foreground">
              {site.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">Custom Services</span>
          </nav>

          <div className="no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            <a href="#offerings" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Offerings
            </a>
            <a href="#quote" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Request Quote
            </a>
            <Link href="/themes/mirel" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Mirel Theme
            </Link>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------------------------------ hero */}
      <section className="page-width pb-[var(--section)] pt-10 md:pt-16" aria-labelledby="services-hero-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Aurelle Studio &middot; Custom Shopify Development</p>
            <h1
              id="services-hero-title"
              className="mt-5 max-w-[16ch] text-[clamp(2.35rem,1.4rem+4.5vw,5rem)] leading-[1.04]"
            >
              Bespoke Shopify engineering, on <em className="italic">any</em> theme.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:mt-7 md:text-lg">
              Our agency development services are completely theme-agnostic. We build custom stores starting from{" "}
              <strong className="font-medium text-foreground">Mirel</strong>, extend{" "}
              <strong className="font-medium text-foreground">any existing Shopify theme</strong> (including Dawn and
              official Shopify Theme Store themes), or architect bespoke Online Store 2.0 storefronts from scratch.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a href="#quote" className="btn w-full sm:w-auto">
                Request a Custom Quote
              </a>
              <a href="#offerings" className="btn btn--quiet w-full sm:w-auto">
                Compare Services
              </a>
            </div>
          </div>

          <div className="border-t border-line pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <p className="eyebrow">Direct Studio Engineering</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              No account-manager layers or outsourced templates. You work directly with the engineers who design and
              maintain Aurelle Studio&apos;s Online Store 2.0 themes.
            </p>
            <p className="mt-4 font-mono text-xs text-foreground">
              {support.hours} &middot; {support.responseTime}
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ agency offerings */}
      <section id="offerings" className="border-t border-line bg-surface" aria-labelledby="offerings-title">
        <div className="page-width section">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow lg:col-span-3">01 &mdash; Agency Offerings</p>
            <div className="lg:col-span-9">
              <h2 id="offerings-title" className="max-w-[24ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.14]">
                Three clear ways to work with Aurelle Studio.
              </h2>
            </div>
          </div>

          <div className="mt-12 space-y-6">
            {offerings.map((offering) => (
              <article
                key={offering.index}
                className="grid gap-7 rounded-[4px] border border-line bg-background p-5 sm:gap-8 sm:p-9 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <span className="eyebrow tabular-nums">
                        {offering.index} &middot; {offering.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[1.5rem] leading-snug sm:text-[1.625rem]">{offering.title}</h3>
                    <p className="mt-3 font-heading text-3xl tabular-nums text-accent">{offering.price}</p>
                    <p className="mt-2 font-mono text-xs text-muted">{offering.scope}</p>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{offering.description}</p>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                    {offering.primaryAction.external ? (
                      <a
                        href={offering.primaryAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn w-full sm:w-auto"
                      >
                        {offering.primaryAction.label}
                      </a>
                    ) : (
                      <a href={offering.primaryAction.href} className="btn w-full sm:w-auto">
                        {offering.primaryAction.label}
                      </a>
                    )}

                    {offering.secondaryAction ? (
                      <Link
                        href={offering.secondaryAction.href}
                        className="link inline-flex min-h-11 items-center justify-center text-sm sm:justify-start"
                      >
                        {offering.secondaryAction.label} &rarr;
                      </Link>
                    ) : null}
                  </div>
                </div>

                <div className="border-t border-line pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="eyebrow">Included Deliverables</p>
                  <ul className="mt-4 divide-y divide-line border-t border-line">
                    {offering.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 py-3.5 text-[0.9375rem] text-foreground">
                        <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ process */}
      <section className="border-t border-line" aria-labelledby="process-title">
        <div className="page-width section grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">02 &mdash; How We Work</p>
            <h2 id="process-title" className="mt-4 text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.16]">
              Zero downtime on your live storefront.
            </h2>
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {processSteps.map((step) => (
              <li key={step.index} className="border-t border-line pt-6">
                <p className="eyebrow tabular-nums">{step.index}</p>
                <h3 className="mt-3">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ project quote form */}
      <section id="quote" className="border-t border-line bg-surface" aria-labelledby="quote-title">
        <div className="page-width section grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">03 &mdash; Project Inquiry</p>
            <h2 id="quote-title" className="mt-4 max-w-[16ch]">
              Request a custom quote
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              Tell us about your storefront, whether you plan to start from Mirel, customize an existing Shopify theme,
              or build from scratch. Every inquiry goes directly to{" "}
              <a
                href={`mailto:${site.supportEmail}?subject=${encodeURIComponent("Custom Shopify Project Quote")}`}
                className="link text-foreground"
              >
                {site.supportEmail}
              </a>
              .
            </p>
            <dl className="mt-8 border-b border-line text-sm">
              <div className="flex justify-between gap-4 border-t border-line py-3">
                <dt className="eyebrow">Typical reply</dt>
                <dd className="font-mono text-xs text-foreground">1–2 business days</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-line py-3">
                <dt className="eyebrow">Studio hours</dt>
                <dd className="font-mono text-xs text-foreground">{support.hours}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-line py-3">
                <dt className="eyebrow">Custom builds</dt>
                <dd className="font-mono text-xs tabular-nums text-foreground">From €{site.pricing.customFrom}</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 rounded-[4px] border border-line bg-background p-6 sm:p-8 lg:col-span-7">
            <QuoteForm email={site.supportEmail} />
            <noscript>
              <p className="text-muted">
                The inquiry form requires JavaScript. Write directly to{" "}
                <a className="link" href={`mailto:${site.supportEmail}`}>
                  {site.supportEmail}
                </a>
                .
              </p>
            </noscript>
          </div>
        </div>
      </section>
    </>
  );
}
