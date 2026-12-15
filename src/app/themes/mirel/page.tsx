import type { Metadata } from "next";
import Link from "next/link";
import LiveDemoPreview from "@/components/LiveDemoPreview";
import {
  DEMO_STORE_PASSWORD,
  STRIPE_LINK_BASE,
  STRIPE_LINK_SETUP,
  site,
} from "@/config/site";
import { sectionCount } from "@/lib/content";
import { getMirelProductJsonLd } from "@/lib/jsonld";
import { colorSchemes, themeStyle } from "@/lib/presets";

export const metadata: Metadata = {
  title: `Mirel v${site.version} — Editorial Shopify OS 2.0 Theme for Skincare & Beauty`,
  description:
    "Explore Mirel v1.0.0 by Aurelle Studio: an editorial Shopify Online Store 2.0 theme for skincare and cosmetic brands with 4 WCAG AA color schemes, interactive routine sections, live demo preview, and EUR pricing via Stripe.",
  alternates: { canonical: "/themes/mirel" },
};

const signatureSections = [
  {
    index: "01",
    handle: "skin-goal-matcher",
    title: "Match by skin goal",
    text: "Interactive skin-goal tabs pairing cosmetic approach notes, compatible skin types, key active highlights and routine cadence with up to three linked products, tabular pricing and quick add.",
  },
  {
    index: "02",
    handle: "ingredient-spotlight",
    title: "Inside the formulas",
    text: "A structured ingredient glossary anchored in Salvia with INCI nomenclature, cosmetic function, skin-type suitability, pairing guidance and direct product links.",
  },
  {
    index: "03",
    handle: "texture-layering",
    title: "Layer from light to rich",
    text: "Step-by-step texture weight and absorption sequence ordered from watery toners to rich barrier creams and daily veils, complete with an AM / PM routine filter.",
  },
  {
    index: "04",
    handle: "main-product",
    title: "Editorial PDP & instant lightbox",
    text: "Unified typography across Ingredients (INCI) and Application & routine accordions with automatic metafield fallbacks, clean gallery navigation without redundant thumbnails, and instant full-frame lightbox zoom.",
  },
];

const included = [
  {
    title: "Skincare-first homepage",
    text: `Built from ${sectionCount} modular Online Store 2.0 sections including skin-goal matching, ingredient spotlight, texture layering, before/after texture comparison, collections, editorial journal and FAQ.`,
  },
  {
    title: "Editorial navigation & search",
    text: "Multi-column mega menu with promo blocks, instant-search overlay for products, collections and articles, Shopify customer accounts, and Markets country/language selection.",
  },
  {
    title: "Collections & product cards",
    text: "Native Search & Discovery filters with active-filter chips, circular variant swatches, secondary hover photography, metadata lines and optional quick add.",
  },
  {
    title: "Cart drawer & upsell",
    text: "Slide-over drawer with live free-shipping threshold bar, complementary or collection upsells, applied discount summary, order notes, unit prices and accelerated checkout on the cart page.",
  },
  {
    title: "Graceful merchant fallbacks",
    text: "Every metafield block and optional media slot degrades cleanly when empty — zero broken labels, empty gaps or forced placeholder copy on live storefronts.",
  },
  {
    title: "Accessibility & compliance",
    text: "WCAG 2.1 AA contrast across all four color schemes, keyboard-operable drawers and dialogs, reduced-motion compliance, JSON-LD structured data and native Shopify cookie privacy support.",
  },
];

const spec = [
  ["Platform", "Shopify Online Store 2.0"],
  ["Version", site.version],
  ["Preset", themeStyle.name],
  ["Color schemes", "4 coordinated (WCAG AA)"],
  ["Sections", String(sectionCount)],
  ["Pricing", `€${site.pricing.license} license · €${site.pricing.setup} setup`],
];

const licensingFaq = [
  {
    question: "How many Shopify stores does one Mirel license cover?",
    answer:
      "Each Mirel Theme License covers one live Shopify storefront (plus its staging or development duplicate). If you operate multiple distinct brands or storefronts, purchase one license per live store.",
  },
  {
    question: "How is the Mirel .zip theme package delivered after payment?",
    answer:
      "Immediately after Stripe confirms your payment, we deliver the verified Mirel v1.0.0 .zip package and quick-start instructions directly to the email address entered at checkout. Simply upload the .zip in Shopify Admin under Online Store → Themes → Add theme.",
  },
  {
    question: "How do VAT, sales tax, and invoices work with Stripe?",
    answer:
      "All direct purchases are securely processed in EUR (€) through Stripe Checkout. Applicable EU VAT or regional sales taxes are calculated automatically at checkout based on your billing location, and Stripe sends an itemized invoice receipt to your email.",
  },
  {
    question: "What kind of commercial license is included?",
    answer:
      "Direct purchases include a non-exclusive commercial license for one Shopify storefront with lifetime compatibility updates across v1.x releases. You may customize the theme freely for your store, but you may not redistribute, resell, or package the source files for other merchants.",
  },
  {
    question: "Can I start with the €79 license and upgrade to Guided Setup or Custom Development later?",
    answer:
      "Yes. You can purchase the €79 Theme License today and request Guided Store Setup or bespoke Liquid engineering anytime through our Services page.",
  },
];

export default function MirelThemePage() {
  const productJsonLd = getMirelProductJsonLd(sectionCount);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productJsonLd }} />

      {/* ------------------------------------------------------------------------------------------ breadcrumb */}
      <div className="border-b border-line bg-surface/60">
        <div className="page-width flex flex-col gap-2 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[0.75rem] text-muted">
            <Link href="/" className="hover:text-foreground">
              {site.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span>Themes</span>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">
              {site.theme} v{site.version}
            </span>
          </nav>

          <div className="no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            <a href="#live-demo" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Live Demo ({DEMO_STORE_PASSWORD})
            </a>
            <a href="#pricing" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Pricing
            </a>
            <Link href="/docs" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Documentation
            </Link>
            <Link href="/support" className="shrink-0 whitespace-nowrap hover:text-foreground">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------------------------------ hero */}
      <section className="page-width pb-[var(--section)] pt-10 md:pt-16" aria-labelledby="mirel-hero-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="eyebrow">
              {site.name} &middot; Shopify Online Store 2.0 &middot; Skincare &amp; Beauty
            </p>
            <h1
              id="mirel-hero-title"
              className="mt-5 max-w-[15ch] text-[clamp(2.35rem,1.4rem+4.5vw,5.25rem)] leading-[1.04]"
            >
              Editorial restraint for <em className="italic">skincare</em> brands.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:mt-7 md:text-lg">
              Mirel v{site.version} is an editorial laboratory theme for Shopify Online Store 2.0. It pairs four WCAG
              2.1 AA color schemes, Playfair Display and Inter typography, and interactive skincare sections with clean
              merchant fallbacks on every template.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a href="#pricing" className="btn w-full sm:w-auto">
                Buy Mirel &mdash; €{site.pricing.license}
              </a>
              <a href="#live-demo" className="btn btn--quiet w-full sm:w-auto">
                Preview Live Demo
              </a>
              <Link href="/docs" className="link inline-flex min-h-11 items-center justify-center px-2 text-[0.9375rem] sm:justify-start">
                Read documentation
              </Link>
            </div>
          </div>

          <dl className="self-end border-b border-line lg:col-span-4">
            {spec.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
                <dt className="eyebrow shrink-0">{term}</dt>
                <dd className="min-w-0 text-right font-mono text-[0.8125rem] tabular-nums text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ interactive live demo showcase */}
      <section id="live-demo" className="border-t border-line bg-surface" aria-labelledby="live-demo-title">
        <div className="page-width section">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow lg:col-span-3">01 &mdash; Live Demo</p>
            <div className="lg:col-span-9">
              <h2
                id="live-demo-title"
                className="max-w-[24ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.14]"
              >
                Inspect Mirel on desktop, mobile, and the live Shopify storefront.
              </h2>
              <p className="mt-4 max-w-2xl text-muted">
                Switch screens and viewport widths below, or copy the storefront password{" "}
                <code className="font-mono text-[0.9em] text-foreground">{DEMO_STORE_PASSWORD}</code> and open the full
                interactive Shopify demo store in a new tab.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <LiveDemoPreview />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ design system & 4 color schemes */}
      <section className="border-t border-line" aria-labelledby="system-title">
        <div className="page-width section">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow lg:col-span-3">02 &mdash; Design System</p>
            <div className="lg:col-span-9">
              <h2 id="system-title" className="max-w-[24ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.14]">
                One curated preset. Four coordinated color schemes.
              </h2>
              <p className="mt-5 max-w-2xl text-muted">
                Every section alternates smoothly across Avorio, Sabbia, Salvia and Antracite with verified WCAG AA
                contrast, Playfair Display headings, Inter UI prose, monospace technical indices, 4px corners and
                measured <code className="font-mono text-[0.875em]">cubic-bezier(0.22, 1, 0.36, 1)</code> transitions.
              </p>
            </div>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Mirel four coordinated color schemes">
            {colorSchemes.map((scheme) => (
              <li
                key={scheme.id}
                className="flex flex-col justify-between rounded-[4px] border p-6"
                style={{
                  backgroundColor: scheme.background,
                  borderColor: scheme.border,
                  color: scheme.text,
                }}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className="font-mono text-[0.6875rem] uppercase tracking-[0.14em]"
                      style={{ color: scheme.muted }}
                    >
                      {scheme.id}
                    </span>
                    <span className="font-mono text-[0.6875rem] tabular-nums" style={{ color: scheme.muted }}>
                      {scheme.background}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl leading-tight" style={{ color: scheme.text }}>
                    {scheme.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: scheme.muted }}>
                    {scheme.role}
                  </p>
                </div>

                <div className="mt-6 border-t pt-4" style={{ borderColor: scheme.border }}>
                  <div className="flex items-center justify-between gap-2 font-mono text-[0.6875rem] tabular-nums">
                    <span style={{ color: scheme.muted }}>Accent</span>
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="inline-block h-3 w-3 rounded-full border"
                        style={{ backgroundColor: scheme.accent, borderColor: scheme.border }}
                        aria-hidden="true"
                      />
                      <span>{scheme.accent}</span>
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[0.6875rem] tabular-nums">
                    <span style={{ color: scheme.muted }}>Surface</span>
                    <span>{scheme.surface}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-3">
            <div>
              <p className="eyebrow">Typography</p>
              <p className="mt-2 text-[0.9375rem] text-foreground">{themeStyle.typefaces}</p>
            </div>
            <div>
              <p className="eyebrow">Geometry</p>
              <p className="mt-2 text-[0.9375rem] text-foreground">{themeStyle.radius}</p>
            </div>
            <div>
              <p className="eyebrow">Motion</p>
              <p className="mt-2 text-[0.9375rem] text-foreground">
                Restrained easing with full <code className="font-mono text-[0.875em]">prefers-reduced-motion</code>{" "}
                support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ signature skincare sections */}
      <section id="sections" className="border-t border-line bg-surface" aria-labelledby="sections-title">
        <div className="page-width section grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">03 &mdash; Signature Architecture</p>
            <h2 id="sections-title" className="mt-4 text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.16]">
              Purpose-built sections for skincare and cosmetic routines
            </h2>
            <p className="mt-4 text-[0.9375rem] text-muted">
              Every interactive module is native Online Store 2.0 with merchant-configurable blocks and clean neutral
              fallbacks — no required apps or unverified cosmetic claims.
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {signatureSections.map((item) => (
              <li
                key={item.handle}
                className="flex flex-col justify-between rounded-[4px] border border-line bg-background p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="eyebrow tabular-nums">{item.index}</span>
                    <code className="font-mono text-[0.75rem] text-muted">{item.handle}</code>
                  </div>
                  <h3 className="mt-4 text-[1.375rem] leading-snug">{item.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ complete storefront */}
      <section className="border-t border-line" aria-labelledby="included-title">
        <div className="page-width section grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <p className="eyebrow">04 &mdash; Complete Storefront</p>
            <h2 id="included-title" className="mt-4 text-[clamp(1.5rem,1.1rem+1.5vw,2.25rem)]">
              Everything a skincare store needs
            </h2>
          </div>

          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-9">
            {included.map((item, index) => (
              <li key={item.title} className="border-t border-line pt-6">
                <p className="eyebrow tabular-nums">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-3 max-w-md text-[0.9375rem] text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ 3-tier EUR pricing */}
      <section id="pricing" className="border-t border-line bg-surface" aria-labelledby="pricing-title">
        <div className="page-width section">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow lg:col-span-3">05 &mdash; Pricing (EUR)</p>
            <div className="lg:col-span-9">
              <h2 id="pricing-title" className="max-w-[22ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.14]">
                Transparent pricing. Powered by Stripe.
              </h2>
              <p className="mt-4 max-w-2xl text-muted">
                Start with the standalone Mirel v{site.version} license, let our studio handle your complete store setup
                for a fast launch, or commission a bespoke Shopify storefront built on Mirel, your existing theme, or
                from scratch.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {/* Tier 1: Theme License */}
            <article className="flex flex-col justify-between rounded-[4px] border border-line bg-background p-5 sm:p-8">
              <div>
                <p className="eyebrow">Tier 01 &middot; One-Time Payment</p>
                <h3 className="mt-3 text-2xl">Mirel Theme License</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-5xl leading-none tabular-nums text-foreground">
                    €{site.pricing.license}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">EUR / 1 store</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Everything you need to install and configure Mirel on your Shopify store independently.
                </p>

                <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-foreground">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Mirel v{site.version} verified `.zip` theme package</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Full Online Store 2.0 preset &amp; 4 WCAG AA color schemes</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Lifetime theme compatibility updates (v1.x)</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Full online merchant documentation</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Standard email support (1–2 business days)</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={STRIPE_LINK_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--quiet w-full"
                >
                  Buy with Stripe &mdash; €{site.pricing.license}
                </a>
              </div>
            </article>

            {/* Tier 2: Theme + Guided Store Setup (Highlighted in Salvia accent border/header) */}
            <article className="flex flex-col justify-between rounded-[4px] border border-accent bg-background p-5 sm:p-8">
              <div>
                <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-accent">
                  Tier 02 &middot; Most Popular &middot; Fast Launch
                </p>
                <h3 className="mt-3 text-2xl">Mirel + Guided Store Setup</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-5xl leading-none tabular-nums text-foreground">
                    €{site.pricing.setup}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">EUR / one-time</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Best for skincare founders who want our studio to configure Mirel directly inside their Shopify store.
                </p>

                <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-foreground">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Everything included in Mirel Theme License</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Complete theme installation on your Shopify store</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Brand logo, color scheme &amp; typography calibration</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Navigation &amp; multi-column mega-menu configuration</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>INCI ingredients &amp; routine metafields setup</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>Priority email support during launch</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={STRIPE_LINK_SETUP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full"
                >
                  Buy Theme + Setup &mdash; €{site.pricing.setup}
                </a>
              </div>
            </article>

            {/* Tier 3: Custom Store Development */}
            <article className="flex flex-col justify-between rounded-[4px] border border-line bg-dark-background p-5 text-dark-foreground sm:p-8">
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-dark-muted">
                  Tier 03 &middot; Bespoke Agency Build
                </p>
                <h3 className="mt-3 text-2xl text-dark-foreground">Custom Store Development</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-5xl leading-none tabular-nums text-dark-foreground">
                    From €{site.pricing.customFrom}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-dark-muted">EUR / scoped</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-dark-muted">
                  Tailored Shopify engineering built on Mirel, your existing Shopify theme, or completely from scratch.
                </p>

                <ul className="mt-6 space-y-3 border-t border-dark-line pt-6 text-sm text-dark-foreground">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-dark-muted" />
                    <span>Built on Mirel, Dawn, any Shopify theme, or from scratch</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-dark-muted" />
                    <span>Custom visual restyling &amp; editorial direction</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-dark-muted" />
                    <span>Bespoke Liquid, CSS &amp; JavaScript sections</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-dark-muted" />
                    <span>Metafield &amp; complex catalog architecture</span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-dark-muted" />
                    <span>Speed optimization &amp; direct developer support</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href="/services#quote"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-[4px] border border-dark-foreground bg-dark-foreground px-6 py-3 font-sans text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-dark-background transition-opacity hover:opacity-90"
                >
                  Request Custom Quote
                </Link>
              </div>
            </article>
          </div>

          <p className="mt-6 text-sm text-muted">
            All online theme and setup purchases are processed securely by Stripe in EUR (€). Applicable VAT or local
            sales tax is calculated at checkout. See full{" "}
            <Link href="/privacy" className="link text-foreground">
              licensing &amp; delivery terms
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ licensing & delivery FAQ */}
      <section className="border-t border-line" aria-labelledby="licensing-faq-title">
        <div className="page-width section grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">06 &mdash; Licensing &amp; Delivery</p>
            <h2 id="licensing-faq-title" className="mt-4 text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.16]">
              Licensing and delivery questions
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] text-muted">
              Clear terms covering single-store usage, Stripe checkout delivery, taxes, and commercial rights.
            </p>
          </div>

          <div className="lg:col-span-7">
            {licensingFaq.map((item) => (
              <details key={item.question} className="group border-t border-line last:border-b">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="shrink-0 text-xl font-normal group-open:hidden">
                    +
                  </span>
                  <span aria-hidden="true" className="hidden shrink-0 text-xl font-normal group-open:inline">
                    &minus;
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
