import Link from "next/link";
import { sectionCount, support } from "@/lib/content";
import { colorSchemes, themeStyle } from "@/lib/presets";
import { site } from "@/config/site";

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
  ["Corner radius", "4px · circular swatches"],
];

export default function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------------------------------------ hero */}
      <section className="page-width pb-[var(--section)] pt-12 md:pt-20" aria-labelledby="hero-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="eyebrow">Shopify Online Store 2.0 &middot; Skincare &amp; Beauty</p>
            <h1
              id="hero-title"
              className="mt-5 max-w-[15ch] text-[clamp(2.5rem,1.4rem+4.5vw,5.25rem)] leading-[1.04]"
            >
              Editorial restraint for <em className="italic">skincare</em> brands.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Mirel is an editorial laboratory theme for Shopify Online Store 2.0. It pairs four WCAG AA color schemes,
              Playfair Display and Inter typography, and interactive skincare sections with clean merchant fallbacks on
              every template.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/docs" className="btn">
                Read the documentation
              </Link>
              <Link href="/support" className="link inline-flex min-h-11 items-center text-[0.9375rem]">
                Contact Theme Partner support
              </Link>
            </div>
          </div>

          <dl className="self-end border-b border-line lg:col-span-4">
            {spec.map(([term, value]) => (
              <div key={term} className="flex items-baseline justify-between gap-6 border-t border-line py-3">
                <dt className="eyebrow">{term}</dt>
                <dd className="text-right font-mono text-[0.8125rem] tabular-nums text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ design system & 4 color schemes */}
      <section className="border-t border-line bg-surface" aria-labelledby="system-title">
        <div className="page-width section">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow lg:col-span-3">01 &mdash; Design system</p>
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
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em]" style={{ color: scheme.muted }}>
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
                Restrained easing with full <code className="font-mono text-[0.875em]">prefers-reduced-motion</code> support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------------------------------ signature skincare sections */}
      <section id="sections" className="border-t border-line" aria-labelledby="sections-title">
        <div className="page-width section grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">02 &mdash; Signature architecture</p>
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

      {/* ------------------------------------------------------------------------------------------ included */}
      <section className="border-t border-line bg-surface" aria-labelledby="included-title">
        <div className="page-width section grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <p className="eyebrow">03 &mdash; Complete storefront</p>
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

      {/* ------------------------------------------------------------------------------------------ merchant resources */}
      <section className="border-t border-line" aria-labelledby="access-title">
        <div className="page-width section">
          <p className="eyebrow">04 &mdash; Merchant resources</p>
          <h2 id="access-title" className="mt-4 text-[clamp(1.75rem,1.1rem+2vw,2.75rem)] leading-[1.16]">
            Documentation, support and policies
          </h2>

          <div className="mt-10 grid border-t border-foreground md:grid-cols-3">
            <Link
              href="/docs"
              className="group flex min-h-52 flex-col justify-between border-b border-line py-8 transition-colors hover:text-accent md:border-r md:pr-8"
            >
              <span>
                <span className="eyebrow">Documentation</span>
                <span className="mt-3 block font-heading text-[1.5rem] leading-snug text-foreground group-hover:text-accent">
                  Color schemes, metafields and interactive sections, step by step.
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
                <span className="eyebrow">Support</span>
                <span className="mt-3 block font-heading text-[1.5rem] leading-snug text-foreground group-hover:text-accent">
                  Direct Theme Partner assistance. {support.hours}.
                </span>
              </span>
              <span className="mt-8 font-mono text-xs uppercase tracking-[0.12em]">
                Contact support <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>

            <Link
              href="/privacy"
              className="group flex min-h-52 flex-col justify-between border-b border-line py-8 transition-colors hover:text-accent md:pl-8"
            >
              <span>
                <span className="eyebrow">Privacy &amp; Policy</span>
                <span className="mt-3 block font-heading text-[1.5rem] leading-snug text-foreground group-hover:text-accent">
                  Zero-tracking theme architecture, merchant privacy and licensing terms.
                </span>
              </span>
              <span className="mt-8 font-mono text-xs uppercase tracking-[0.12em]">
                Read policy <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
