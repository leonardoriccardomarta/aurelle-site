import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/config/site";

// Editorial type system: Playfair Display for headings, Inter for UI and prose, IBM Plex Mono for indices,
// pricing metadata, and technical specs. Self-hosted via next/font.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Aurelle Studio is a boutique Shopify Theme Studio and Custom Ecommerce Agency crafting high-converting, WCAG 2.1 AA compliant Online Store 2.0 themes like Mirel and bespoke Shopify storefronts.";

const ogImage = {
  url: "/assets/aistudio/lumea-lab-g8xcv303.myshopify.com__pb_0_Martello2__eb626d88.png",
  width: 1600,
  height: 1200,
  alt: "Aurelle Studio — Mirel Editorial Shopify Online Store 2.0 Theme for Skincare & Beauty",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Aurelle Studio — Shopify Theme Studio & Custom Ecommerce Agency",
    template: "%s | Aurelle Studio",
  },
  description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Aurelle Studio — Shopify Theme Studio & Custom Ecommerce Agency",
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurelle Studio — Shopify Theme Studio & Custom Ecommerce Agency",
    description,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
