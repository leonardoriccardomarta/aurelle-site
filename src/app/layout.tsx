import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/config/site";

// Mirel type system: Playfair Display for editorial headings, Inter for UI and body prose, IBM Plex Mono for volumes,
// steps, metafield keys and tabular data. Self-hosted by next/font so no request hits Google at runtime.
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
  "Mirel is an editorial Shopify Online Store 2.0 theme for luxury skincare and cosmetic brands. Built with four coordinated color schemes, interactive routine and ingredient sections, and clean merchant fallbacks.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mirel: an editorial Shopify theme for skincare and beauty",
    template: "%s | Mirel",
  },
  description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Mirel: an editorial Shopify theme for skincare and beauty",
    description,
  },
  twitter: { card: "summary", title: "Mirel", description },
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
      </body>
    </html>
  );
}
