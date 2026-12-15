import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CopyPasswordButton from "@/components/CopyPasswordButton";
import { DEMO_STORE_PASSWORD, DEMO_STORE_URL, site } from "@/config/site";
import { sectionCount, support } from "@/lib/content";
import { getStudioGraphJsonLd } from "@/lib/jsonld";
import { colorSchemes } from "@/lib/presets";

export const metadata: Metadata = {
  title: "Aurelle Studio — Shopify Theme Studio & Custom Ecommerce Agency",
  description:
    "Aurelle Studio builds high-converting, WCAG 2.1 AA compliant Shopify Online Store 2.0 themes like Mirel and provides bespoke Shopify development across any theme or custom architecture.",
  alternates: { canonical: "/" },
};

const studioSpecs = [
  ["Specialization", "Shopify Online Store 2.0"],
  ["Flagship theme", `${site.theme} v${site.version} (€${site.pricing.license})`],
  ["Guided setup", `Fixed €${site.pricing.setup} launch`],
  ["Custom builds", `From €${site.pricing.customFrom} (any theme)`],
  ["Accessibility", "WCAG 2.1 AA verified"],
  ["Tracking footprint", "Zero third-party scripts"],
];

const agencyPreview = [
  {
    index: "01",
    price: `€${site.pricing.setup} fixed`,
    title: "Mirel Theme Installation & Launch Setup",
    text: "Complete store installation, brand logo, color scheme and typography calibration, mega-menu navigation, and INCI / routine metafields configured for a fast launch.",
    href: "/services#offerings",
    cta: "View setup scope",
  },
  {
    index: "02",
    price: "Scoped per milestone",
    title: "Custom Theme Modifications & Liquid Engineering",
    text: "Targeted Online Store 2.0 sections, metafield architecture, PDP interactions, and speed optimization on Mirel, Dawn, or any official Shopify Theme Store theme.",
    href: "/services#offerings",
    cta: "Explore engineering",
  },
  {
    index: "03",
    price: `From €${site.pricing.customFrom}`,
    title: "Full Bespoke Shopify Store Design & Build",
    text: "End-to-end editorial design and custom Shopify storefront engineering — starting from Mirel, another base theme, or built cleanly from scratch.",
    href: "/services#quote",
    cta: "Request custom quote",
  },
];

const standards = [
  {
    index: "01",
    title: "Performance & Core Web Vitals",
    text: "Minimal client-side JavaScript, zero bloated app dependencies, native responsive media loading, and crisp layout stability across desktop and mobile.",
  },
  {
    index: "02",
    title: "Native Online Store 2.0 Architecture",
    text: "Modular JSON templates, merchant-editable sections and blocks, native Search & Discovery filtering, and clean metafield fallbacks with zero empty gaps.",
  },
  {
    index: "03",
    title: "Clean, Maintainable Liquid",
    text: "Semantic HTML, scoped CSS custom properties, disciplined design tokens, and documented codebases your internal team can update with confidence.",
  },
  {
    index: "04",
    title: "Zero Tracking & WCAG 2.1 AA",
    text: "No hidden analytics beacons or third-party trackers. Verified contrast ratios, keyboard-operable drawers and dialogs, and full reduced-motion support.",
  },
];

export default function HomePage() {
  const studioJsonLd = getStudioGraphJsonLd();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: studioJsonLd }} />

      {/* ------------------------------------------------------------------------------------------ hero */}
      <section className="page-width pb-[var(--section)] pt-12 md:pt-20" aria-labelledby="studio-hero-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="eyebrow">Shopify Theme Studio &amp; Custom Ecommerce Agency</p>
            <h1
              id="studio-hero-title"
              className="mt-5 max-w-[16ch] text-[clamp(2.5rem,1.4rem+4.5vw,5.15rem)] leading-[1.04]"
            >
              Editorial Shopify themes and <em className="italic">bespoke</em> storefronts.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              Aurelle Studio crafts high-converting, WCAG 2.1 AA compliant Shopify Online Store 2.0 themes like{" "}
              <strong className="font-medium text-foreground">Mirel</strong> and engineers bespoke Shopify storefronts
              across Mirel, any existing Shopify theme, or custom ground-up architectures.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4">
              <Link href="/themes/mirel" className="btn w-full sm:w-auto">
                Explore Mirel v{site.version}
              </Link>
              <Link href="/services" className="link inline-flex min-h-11 items-center justify-center text-[0.9375rem] sm:justify-start">
                Custom Shopify services &rarr;
              </Link>
            </div>
          </div>

          <dl className="self-end border-b border-line lg:col-span-4">
            {studioSpecs.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
                <dt className="eyebrow shrink-0">{term}</dt>
                <dd className="min-w-0 text-right font-mono text-[0.8125rem] tabular-nums text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ featured theme: Mirel */}
      <section className="border-t border-line bg-surface" aria-labelledby="featured-theme-title">
        <div className="page-width section">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow lg:col-span-3">01 &mdash; Flagship Theme</p>
            <div className="lg:col-span-9">
              <h2
                id="featured-theme-title"
                className="max-w-[22ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.14]"
              >
                Mirel v{site.version}: editorial restraint for skincare &amp; beauty brands.
              </h2>
              <p className="mt-5 max-w-2xl text-muted">
                Built natively for Shopify Online Store 2.0 with {sectionCount} modular sections, four WCAG AA color
                schemes, interactive skin-goal matching, INCI ingredient glossaries, weight-ordered texture layering,
                and an instant full-frame product lightbox.
              </p>
            </div>
          </div>

          <div className="mt-10 grid items-center overflow-hidden rounded-[4px] border border-line bg-background lg:grid-cols-12">
            <div className="flex flex-col border-b border-line bg-surface/50 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
                  <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
                  <span className="h-2.5 w-2.5 rounded-full border border-line bg-background" />
                </div>
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                  Mirel v{site.version} &middot; Live Capture
                </span>
              </div>
              <Link
                href="/themes/mirel#live-demo"
                className="block overflow-hidden bg-surface"
                aria-label="Inspect Mirel desktop and mobile live demo previews"
              >
                <Image
                  src="/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2__eb626d88.png"
                  alt="Real desktop storefront capture of the Mirel Shopify Online Store 2.0 theme showing the Salvia announcement bar, editorial hero, and bestsellers"
                  width={1600}
                  height={1200}
                  unoptimized
                  className="block aspect-[4/3] h-auto w-full"
                  priority
                />
              </Link>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="eyebrow">Mirel &middot; Version {site.version}</p>
                    <p className="mt-1 font-heading text-2xl text-foreground">
                      License €{site.pricing.license} &middot; Guided Setup €{site.pricing.setup}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5" aria-label="Four coordinated color schemes">
                    {colorSchemes.map((scheme) => (
                      <span
                        key={scheme.id}
                        title={`${scheme.name} (${scheme.background})`}
                        className="h-5 w-5 rounded-full border border-line"
                        style={{ backgroundColor: scheme.background }}
                      />
                    ))}
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-[0.9375rem] text-muted">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>
                      Direct commercial license via Stripe in EUR with lifetime v1.x updates and complete merchant
                      documentation.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>
                      Four interactive skincare sections: <code className="font-mono text-[0.85em]">skin-goal-matcher</code>,{" "}
                      <code className="font-mono text-[0.85em]">ingredient-spotlight</code>,{" "}
                      <code className="font-mono text-[0.85em]">texture-layering</code>, and editorial PDP lightbox.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>
                      Clean metafield fallbacks across every template — zero broken sections or mandatory third-party
                      apps.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Quick-access Live Demo & Product CTA */}
              <div className="mt-8 border-t border-line pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow">
                    Live Demo Password:{" "}
                    <code className="font-mono text-xs lowercase tracking-normal text-foreground">
                      {DEMO_STORE_PASSWORD}
                    </code>
                  </p>
                  <a
                    href={DEMO_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link font-mono text-xs uppercase tracking-[0.12em] text-foreground"
                  >
                    Launch Live Demo &rarr;
                  </a>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <Link href="/themes/mirel" className="btn w-full sm:w-auto">
                    Explore Mirel &amp; Pricing
                  </Link>
                  <CopyPasswordButton password={DEMO_STORE_PASSWORD} variant="quiet" className="w-full sm:w-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ custom agency services preview */}
      <section className="border-t border-line" aria-labelledby="services-preview-title">
        <div className="page-width section">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow">02 &mdash; Custom Agency Services</p>
              <h2
                id="services-preview-title"
                className="mt-4 text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.16]"
              >
                Theme-agnostic Shopify engineering for growing brands.
              </h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
                We build bespoke stores starting from <strong className="font-medium text-foreground">Mirel</strong>,
                customize <strong className="font-medium text-foreground">any existing Shopify theme</strong>{" "}
                (including Dawn or official Shopify Theme Store themes), or engineer custom Online Store 2.0 storefronts
                from scratch.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link href="/services" className="btn btn--quiet">
                  Explore Agency Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-line border-y border-line">
                {agencyPreview.map((item) => (
                  <li key={item.index} className="grid gap-4 py-7 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <div className="sm:col-span-3">
                      <p className="eyebrow tabular-nums">{item.index}</p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-foreground">{item.price}</p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-[1.375rem] leading-snug">{item.title}</h3>
                      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
                      <Link
                        href={item.href}
                        className="link mt-4 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.12em] text-foreground"
                      >
                        {item.cta} &rarr;
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ studio standards */}
      <section className="border-t border-line bg-surface" aria-labelledby="standards-title">
        <div className="page-width section grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">03 &mdash; Studio Standards</p>
            <h2 id="standards-title" className="mt-4 text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.16]">
              Engineered for longevity, speed, and editorial calm.
            </h2>
            <p className="mt-4 text-[0.9375rem] text-muted">
              Whether you buy a ready-to-launch theme license or commission a custom build, every repository adheres to
              the same strict architecture baseline.
            </p>
          </div>

          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {standards.map((item) => (
              <li key={item.index} className="border-t border-line pt-6">
                <p className="eyebrow tabular-nums">{item.index}</p>
                <h3 className="mt-3">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ studio directory */}
      <section className="border-t border-line" aria-labelledby="studio-resources-title">
        <div className="page-width section">
          <p className="eyebrow">04 &mdash; Next Steps</p>
          <h2 id="studio-resources-title" className="mt-4 text-[clamp(1.75rem,1.1rem+2vw,2.75rem)] leading-[1.16]">
            Documentation, support, and custom quotes
          </h2>

          <div className="mt-10 grid border-t border-foreground md:grid-cols-3">
            <Link
              href="/docs"
              className="group flex min-h-52 flex-col justify-between border-b border-line py-8 transition-colors hover:text-accent md:border-r md:pr-8"
            >
              <span>
                <span className="eyebrow">Mirel Documentation</span>
                <span className="mt-3 block font-heading text-[1.5rem] leading-snug text-foreground group-hover:text-accent">
                  Color schemes, INCI metafields, and interactive sections, step by step.
                </span>
              </span>
              <span className="mt-8 font-mono text-xs uppercase tracking-[0.12em]">
                Read documentation <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>

            <Link
              href="/support"
              className="group flex min-h-52 flex-col justify-between border-b border-line py-8 transition-colors hover:text-accent md:border-r md:px-8"
            >
              <span>
                <span className="eyebrow">Direct Support</span>
                <span className="mt-3 block font-heading text-[1.5rem] leading-snug text-foreground group-hover:text-accent">
                  Human theme assistance. {support.hours}.
                </span>
              </span>
              <span className="mt-8 font-mono text-xs uppercase tracking-[0.12em]">
                Contact support <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>

            <Link
              href="/services#quote"
              className="group flex min-h-52 flex-col justify-between border-b border-line py-8 transition-colors hover:text-accent md:pl-8"
            >
              <span>
                <span className="eyebrow">Custom Agency</span>
                <span className="mt-3 block font-heading text-[1.5rem] leading-snug text-foreground group-hover:text-accent">
                  Need a custom build on Mirel, Dawn, or from scratch? Scope your store with us.
                </span>
              </span>
              <span className="mt-8 font-mono text-xs uppercase tracking-[0.12em]">
                Request custom quote <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
