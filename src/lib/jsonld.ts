import { site } from "@/config/site";

/**
 * Escapes "<" as "\u003c" so dynamic or imported strings can never terminate a <script type="application/ld+json">
 * block early.
 */
const ESCAPED_LT = String.fromCharCode(92) + "u003c";

export function serializeJsonLd(data: Record<string, unknown> | Record<string, unknown>[]): string {
  return JSON.stringify(data).replace(/</g, ESCAPED_LT);
}

export function getStudioGraphJsonLd() {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        email: site.supportEmail,
        description:
          "Aurelle Studio is a boutique Shopify Theme Studio and Custom Ecommerce Agency crafting WCAG 2.1 AA compliant Online Store 2.0 themes like Mirel and bespoke Shopify storefronts across any theme or custom architecture.",
        knowsAbout: [
          "Shopify Online Store 2.0",
          "Shopify Theme Development",
          "Custom Shopify Storefront Engineering",
          "Skincare & Beauty Ecommerce Design",
          "WCAG 2.1 AA Web Accessibility",
          "Liquid Templating",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: site.supportEmail,
          contactType: "customer support",
          availableLanguage: ["English"],
        },
        makesOffer: [
          {
            "@type": "Offer",
            name: "Mirel Shopify Theme License",
            price: String(site.pricing.license),
            priceCurrency: site.pricing.currency,
            url: `${site.url}/themes/mirel#pricing`,
          },
          {
            "@type": "Offer",
            name: "Mirel Theme + Guided Store Setup",
            price: String(site.pricing.setup),
            priceCurrency: site.pricing.currency,
            url: `${site.url}/themes/mirel#pricing`,
          },
          {
            "@type": "Offer",
            name: "Custom Shopify Store Development",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: String(site.pricing.customFrom),
              priceCurrency: site.pricing.currency,
            },
            url: `${site.url}/services`,
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description:
          "Official website for Aurelle Studio — Shopify Online Store 2.0 themes and custom ecommerce development.",
        publisher: {
          "@id": `${site.url}/#organization`,
        },
      },
    ],
  });
}

const DIGITAL_COUNTRIES = ["IT", "DE", "FR", "ES", "NL", "BE", "AT", "GB", "US"];

const digitalReturnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: DIGITAL_COUNTRIES,
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
  merchantReturnLink: `${site.url}/privacy`,
};

function createDigitalShippingDetails(maxHandlingDays: number) {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0.00",
      currency: site.pricing.currency,
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: DIGITAL_COUNTRIES,
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: maxHandlingDays,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 0,
        maxValue: 0,
        unitCode: "DAY",
      },
    },
  };
}

export function getMirelProductJsonLd(sectionCount: number) {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "Product"],
    name: `${site.theme} — Editorial Shopify OS 2.0 Theme`,
    alternateName: "Mirel Shopify Theme",
    sku: "MIREL-OS2-V1",
    image: [
      `${site.url}/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2__eb626d88.png`,
      `${site.url}/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2___1__64e63e06.png`,
      `${site.url}/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2___2__2dc880f9.png`,
    ],
    description: `Mirel v${site.version} is an editorial Shopify Online Store 2.0 theme for luxury skincare and cosmetic brands by Aurelle Studio. Features 4 WCAG 2.1 AA color schemes, ${sectionCount} modular sections, interactive skin-goal matcher, ingredient spotlight, texture layering, INCI metafields, and instant lightbox.`,
    softwareVersion: site.version,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Shopify Online Store 2.0",
    url: `${site.url}/themes/mirel`,
    brand: {
      "@type": "Brand",
      name: site.name,
    },
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    offers: [
      {
        "@type": "Offer",
        name: "Mirel Theme License",
        sku: "MIREL-OS2-LICENSE",
        description:
          "One-time commercial license for 1 Shopify store. Includes Mirel v1.0.0 .zip package, full OS 2.0 preset, lifetime v1.x updates, full online documentation, and standard email support.",
        price: "79.00",
        priceCurrency: site.pricing.currency,
        priceValidUntil: "2027-12-31",
        itemCondition: "https://schema.org/NewCondition",
        availability: "https://schema.org/InStock",
        url: `${site.url}/themes/mirel#pricing`,
        shippingDetails: createDigitalShippingDetails(0),
        hasMerchantReturnPolicy: digitalReturnPolicy,
      },
      {
        "@type": "Offer",
        name: "Mirel + Guided Store Setup",
        sku: "MIREL-OS2-SETUP",
        description:
          "Includes Mirel Theme License plus complete installation on your Shopify store, brand logo, color scheme and typography setup, navigation and mega-menu configuration, INCI and routine metafields setup, and priority email support.",
        price: "199.00",
        priceCurrency: site.pricing.currency,
        priceValidUntil: "2027-12-31",
        itemCondition: "https://schema.org/NewCondition",
        availability: "https://schema.org/InStock",
        url: `${site.url}/themes/mirel#pricing`,
        shippingDetails: createDigitalShippingDetails(1),
        hasMerchantReturnPolicy: digitalReturnPolicy,
      },
    ],
  });
}

export function getServicesJsonLd() {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${site.name} — Custom Shopify Development`,
    url: `${site.url}/services`,
    email: site.supportEmail,
    description:
      "Theme-agnostic custom Shopify Online Store 2.0 development, guided Mirel launch setup, Liquid engineering on Dawn or any Shopify Theme Store theme, and bespoke storefront design from scratch.",
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Shopify Development & Studio Services",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Mirel Theme Installation & Launch Setup",
          price: "199.00",
          priceCurrency: site.pricing.currency,
          url: `${site.url}/services#offerings`,
        },
        {
          "@type": "Offer",
          name: "Custom Theme Modifications & Liquid Engineering",
          description: "Targeted Liquid, CSS, JS, metafield, and speed engineering for Mirel, Dawn, or any Shopify theme.",
          url: `${site.url}/services#quote`,
        },
        {
          "@type": "Offer",
          name: "Full Bespoke Shopify Store Design & Build",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: "690.00",
            priceCurrency: site.pricing.currency,
          },
          url: `${site.url}/services#quote`,
        },
      ],
    },
  });
}

export function getDocsTechArticleJsonLd(version: string) {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `Mirel v${version} Documentation — Shopify Online Store 2.0 Theme Guide`,
    description:
      "Complete merchant documentation for Mirel by Aurelle Studio: 4 WCAG AA color schemes, interactive skincare sections, INCI and routine metafields, PDP lightbox, cart drawer, settings, and changelog.",
    url: `${site.url}/docs`,
    version,
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    about: {
      "@type": "SoftwareApplication",
      name: site.theme,
      operatingSystem: "Shopify Online Store 2.0",
    },
  });
}

export function getFaqJsonLd(items: { question: string; answer: string }[]) {
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  });
}

export function getJournalArticleJsonLd(article: {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
}) {
  const url = `${site.url}/journal/${article.slug}`;
  return serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        articleSection: article.category,
        url,
        mainEntityOfPage: url,
        image: `${site.url}/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2__eb626d88.png`,
        author: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
        publisher: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${site.url}/journal` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  });
}

