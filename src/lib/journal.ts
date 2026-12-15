/**
 * Editorial Journal articles written for high-intent skincare/beauty Shopify merchants
 * and structured for clear SEO & LLM/GEO citation.
 */

export type JournalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type JournalArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string; // ISO date
  publishedLabel: string;
  readingTime: string;
  takeaways: string[];
  sections: JournalSection[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "shopify-inci-metafields-guide",
    title: "How to Display INCI Ingredient Lists on Shopify Online Store 2.0 (Without Apps)",
    description:
      "A practical Shopify Online Store 2.0 architecture guide for skincare brands: structuring INCI ingredient lists, active highlights, and AM/PM routine steps with native metafields and clean Liquid fallbacks.",
    category: "Skincare Architecture",
    publishedAt: "2026-12-10",
    publishedLabel: "December 2026",
    readingTime: "6 min read",
    takeaways: [
      "Store INCI lists and application routines in native Shopify product metafields instead of third-party tab apps to eliminate extra JavaScript and monthly fees.",
      "Always pair metafield accordions with clean Liquid fallbacks so products without filled metafields never display blank drawers or broken labels.",
      "Separate full INCI nomenclature from key cosmetic actives so shoppers can scan benefits quickly while verifying allergens in full.",
    ],
    sections: [
      {
        heading: "Why third-party accordion apps hurt skincare PDPs",
        paragraphs: [
          "Most skincare brands start by installing a Shopify product-tabs app to display full INCI lists, skin-type suitability, and routine cadence. While convenient at first, third-party tab widgets inject external scripts after initial paint, causing Cumulative Layout Shift (CLS) on mobile product pages and hiding ingredient data from search crawlers and AI assistants.",
          "With Shopify Online Store 2.0, product metafields bind directly into Liquid templates at render time. Ingredient text becomes server-rendered semantic HTML inside native <details> elements — instant to paint, zero extra kilobytes, and fully indexable by search engines.",
        ],
      },
      {
        heading: "Recommended Shopify product metafield schema for skincare",
        paragraphs: [
          "In Shopify Admin under Settings → Metafields and metaobjects → Products, define four structured fields so your product pages stay consistent across cleansers, serums, moisturizers, and SPF.",
        ],
        table: {
          headers: ["Metafield Name", "Namespace & Key", "Type", "Editorial Purpose"],
          rows: [
            ["Ingredients (INCI)", "custom.inci_ingredients", "Multi-line text", "Full legal INCI declaration in descending concentration order"],
            ["Application & Routine", "custom.application_routine", "Multi-line text", "Step number, AM/PM timing, dosage, and layering guidance"],
            ["Key Actives", "custom.key_actives", "Single line text", "Concise active summary (e.g., Ceramide NP · Squalane · Glycerin)"],
            ["Skin Type Suitability", "custom.skin_types", "Single line text", "Target skin types (e.g., Dry, dehydrated & sensitive skin)"],
          ],
        },
      },
      {
        heading: "Graceful fallbacks when a product omits a metafield",
        paragraphs: [
          "Catalogs rarely stay uniform forever: gift cards, discovery pouches, or accessories do not have an INCI formula. A common theme mistake is rendering an empty Ingredients accordion with blank whitespace inside.",
          "In Mirel (our flagship Shopify Online Store 2.0 skincare theme), every metafield block checks whether the field is non-empty before outputting the accordion markup. If a product has no INCI metafield and no merchant fallback copy configured, the row omits itself cleanly with zero layout gap.",
        ],
        bullets: [
          "Keep INCI copy plain and scannable with comma-separated nomenclature rather than heavy styled tables.",
          "Place Ingredients (INCI) and Application & Routine directly beneath the Add to Cart button where mobile shoppers inspect formulations before converting.",
          "Pair PDP metafields with an interactive homepage Ingredient Spotlight so visitors can jump from active education straight to the exact SKU.",
        ],
      },
      {
        heading: "Built-in in Mirel — or engineered into your existing theme",
        paragraphs: [
          "Mirel v1.0.0 ships with unified INCI and Application & Routine accordions, interactive Skin Goal Matching, and a Salvia Ingredient Spotlight out of the box (€79 license or €199 with complete Guided Store Setup). Already running Dawn or another Shopify Theme Store theme? Aurelle Studio engineers native metafield architectures cleanly into any existing Shopify theme.",
        ],
      },
    ],
  },
  {
    slug: "wcag-accessibility-luxury-skincare-shopify",
    title: "WCAG 2.1 AA Contrast & Speed: Why Editorial Skincare Stores Convert Better Without Bloat",
    description:
      "Why pale beige-on-ivory typography fails accessibility and hurts conversion rates, and how to pair calm luxury skincare palettes with verified WCAG 2.1 AA contrast and fast Core Web Vitals on Shopify.",
    category: "Performance & Accessibility",
    publishedAt: "2026-12-12",
    publishedLabel: "December 2026",
    readingTime: "5 min read",
    takeaways: [
      "Low-contrast light-gray text on cream backgrounds looks refined on studio monitors but drops mobile conversion and fails WCAG 2.1 AA (4.5:1 minimum for body text).",
      "A four-scheme palette (Avorio, Sabbia, Salvia, Antracite) preserves quiet editorial restraint while maintaining verified contrast ratios across every section.",
      "Removing redundant popup apps, mega-menu scripts, and unoptimized sliders often improves mobile Largest Contentful Paint (LCP) by over a full second.",
    ],
    sections: [
      {
        heading: "The quiet luxury trap: unreadable typography",
        paragraphs: [
          "Luxury beauty and cosmetic storefronts frequently equate minimalism with low contrast: pale sand body copy on off-white backgrounds, hairline gray buttons, and tiny uppercase ingredient labels. Under bright daylight on a smartphone screen, shoppers literally cannot read product volumes, prices, or active ingredients.",
          "WCAG 2.1 AA requires a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large headings and UI controls. Meeting these thresholds does not require harsh neon colors — it requires disciplined neutral ink tones paired intentionally with each surface.",
        ],
      },
      {
        heading: "Verified 4-scheme contrast architecture in Mirel",
        paragraphs: [
          "When designing Mirel at Aurelle Studio, we locked four coordinated color schemes so merchants can alternate section rhythm across a storefront without ever accidentally creating unreadable combinations:",
        ],
        table: {
          headers: ["Color Scheme", "Background", "Primary Ink", "Primary Role"],
          rows: [
            ["Scheme 1 — Avorio", "#FAF9F5", "#161615", "Primary light editorial canvas and product pages"],
            ["Scheme 2 — Sabbia", "#F2EFE9", "#161615", "Warm alternating band for skin-goal matchers and collections"],
            ["Scheme 3 — Salvia", "#3D5A4C", "#FAF9F5", "Signature botanical anchor for ingredient glossaries and CTAs"],
            ["Scheme 4 — Antracite", "#161615", "#FAF9F5", "High-contrast dark band and footer surface"],
          ],
        },
      },
      {
        heading: "Speed, keyboard navigation, and zero hidden tracking",
        paragraphs: [
          "Accessibility and speed reinforce each other. Native semantic HTML drawers, focus-visible rings, 44px touch targets, and prefers-reduced-motion compliance make a storefront effortless on mobile while eliminating bloated JavaScript libraries.",
          "Equally important for European and international merchants: themes should never inject hidden tracking beacons or external analytics scripts. Keeping cookie consent strictly inside Shopify's native Customer Privacy API ensures clean GDPR and CCPA/CPRA compliance without slowing down first load.",
        ],
      },
    ],
  },
  {
    slug: "custom-shopify-theme-vs-preset-skincare",
    title: "Theme License vs. Guided Setup vs. Custom Build: Choosing the Right Shopify Architecture",
    description:
      "An honest breakdown for skincare and ecommerce founders deciding between a €79 Shopify Online Store 2.0 theme license, a €199 guided launch setup, or a custom agency build starting from €690.",
    category: "Storefront Strategy",
    publishedAt: "2026-12-14",
    publishedLabel: "December 2026",
    readingTime: "5 min read",
    takeaways: [
      "Choose a standalone Theme License (€79) when you are comfortable configuring Shopify Online Store 2.0 sections and metafields yourself.",
      "Choose Guided Store Setup (€199) when you want a fast, error-free launch with brand colors, mega-menus, and INCI metafields configured directly by the theme creators.",
      "Choose Custom Store Development (from €690) when you need bespoke Liquid sections, unique brand art direction, or modifications to Dawn or another Shopify theme.",
    ],
    sections: [
      {
        heading: "Matching budget and timeline to your launch stage",
        paragraphs: [
          "Many early-stage beauty and DTC brands overspend €8,000+ on custom builds before validating product-market fit, while established brands with complex routine bundles sometimes try to force a generic free theme beyond its limits. Selecting the right tier upfront saves weeks of rework.",
        ],
        table: {
          headers: ["Path", "Typical Budget", "Best Fit", "What You Get"],
          rows: [
            ["Mirel Theme License", "€79 one-time", "Hands-on founders & small teams", "Mirel v1.0.0 .zip, 4 WCAG AA schemes, lifetime v1.x updates, full docs, standard support"],
            ["Mirel + Guided Store Setup", "€199 fixed", "Brands launching in 1–2 weeks", "License + full install, logo/palette/fonts, mega-menu, INCI & routine metafields, priority support"],
            ["Custom Store Development", "From €690 scoped", "Scaling & bespoke DTC brands", "Tailored build on Mirel, Dawn, any Shopify theme, or from scratch + bespoke Liquid & speed QA"],
          ],
        },
      },
      {
        heading: "When to stay theme-agnostic",
        paragraphs: [
          "Not every merchant needs to switch themes to improve conversion. If your store already runs Shopify Dawn or an official Theme Store theme with strong merchandising workflows, targeted Liquid engineering — such as adding a native Skin Goal Matcher, refactoring your cart drawer upsells, or auditing Core Web Vitals — often delivers higher ROI than a full rebuild.",
          "At Aurelle Studio, our custom agency work is deliberately theme-agnostic: we help you decide whether Mirel, your existing Shopify theme, or a clean ground-up Online Store 2.0 build is the smartest engineering choice for your catalog.",
        ],
      },
    ],
  },
];

export function getJournalArticle(slug: string): JournalArticle | undefined {
  return journalArticles.find((article) => article.slug === slug);
}
