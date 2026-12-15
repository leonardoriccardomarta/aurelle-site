/**
 * Site-wide configuration for Aurelle Studio and flagship Shopify themes.
 * Documentation, support hours, and changelog details are read from /content at build time.
 *
 * CONFIGURE BEFORE LAUNCH:
 * - Set NEXT_PUBLIC_DEMO_STORE_URL, NEXT_PUBLIC_STRIPE_LINK_BASE, and NEXT_PUBLIC_STRIPE_LINK_SETUP
 *   in your deployment environment (or replace the fallback constants below).
 * - Run `npm run check:launch` to verify production URL and support email.
 */

export const DEMO_STORE_URL =
  process.env.NEXT_PUBLIC_DEMO_STORE_URL?.trim() || "https://mirel-demo.myshopify.com";

export const DEMO_STORE_PASSWORD = "mirel";

export const STRIPE_LINK_BASE =
  process.env.NEXT_PUBLIC_STRIPE_LINK_BASE?.trim() || "https://buy.stripe.com/mirel-license-79";

export const STRIPE_LINK_SETUP =
  process.env.NEXT_PUBLIC_STRIPE_LINK_SETUP?.trim() || "https://buy.stripe.com/mirel-setup-199";

export const site = {
  name: "Aurelle Studio",
  tagline: "Shopify Theme Studio & Custom Ecommerce Agency",
  theme: "Mirel",
  version: "1.0.0",
  url: "https://www.aurelletheme.com",
  supportEmail: "support@aurelletheme.com",
  demoUrl: DEMO_STORE_URL,
  demoPassword: DEMO_STORE_PASSWORD,
  stripe: {
    licenseUrl: STRIPE_LINK_BASE,
    setupUrl: STRIPE_LINK_SETUP,
  },
  pricing: {
    currency: "EUR",
    symbol: "€",
    license: 79,
    setup: 199,
    customFrom: 690,
  },
} as const;
