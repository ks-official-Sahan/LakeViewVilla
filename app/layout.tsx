import type React from "react";
import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";

import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { Scroll } from "@/components/motion/scroll";
import { WebVitals } from "@/components/analytics/web-vitals";

// ✅ New: unified, typed SEO helpers (replaces "@/lib/seo/structured-data")
import { siteGraph } from "@/lib/seo";
import { siteConfig, SEO_CONFIG } from "@/data/content";
import { SITE_CONFIG } from "@/data/site";
import { serializeJsonLd } from "@/lib/utils";

import { GTM } from "@/components/analytics/GTM";
import { Clarity } from "@/components/analytics/Clarity";
import { WebMcp } from "@/components/web-mcp";
import MarketingPixels from "@/components/analytics/marketing-pixels";

if (
  !process.env.NEXT_PUBLIC_WHATSAPP &&
  process.env.NODE_ENV === "production"
) {
  throw new Error("NEXT_PUBLIC_WHATSAPP is required for production builds");
}

const display = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-display-face",
});

const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Private Villa Tangalle | Lake View Villa",
    template: "%s | Lake View Villa",
  },
  description: "Book Lake View Villa Tangalle. A private vacation rental offering scenic lagoon views, A/C bedrooms, fast Wi-Fi, and chef service in Sri Lanka.",
  keywords: [
    "Lake View Villa Tangalle",
    "Tangalle villa",
    "private villa Tangalle",
    "Tangalle lagoon villa",
    "Tangalle accommodation",
    "Tangalle villas",
    "Tangalle homestay",
    "best accommodation in Tangalle",
    "Goyambokka guest house",
    "things to do in Tangalle",
    "where to stay in Tangalle",
    "villa near Goyambokka Beach",
    "family villa Tangalle",
    "Tangalle vacation rental",
    "Sri Lanka south coast villa",
  ],
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.png", sizes: "any", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Private Villa Tangalle | Lake View Villa",
    description: "Lake View Villa Tangalle is a private vacation rental in Sri Lanka. It helps travelers relax with A/C rooms, fast Wi-Fi, and scenic lagoon views.",
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      { url: "/og", width: 1200, height: 630, alt: "Lake View Villa Tangalle — Lagoon view" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.title,
    description:
      "Private villa on a serene lagoon in Tangalle with panoramic views.",
    images: ["/og"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0f0e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const graph = siteGraph();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable}`}
    >
      <head>
        {/* Before first paint, so nothing flashes: the theme, and motion only when the visitor allows it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement,t;try{t=localStorage.theme}catch(e){}d.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion')",
          }}
        />
        <script
          id="ld-graph"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }}
        />
        <script
          id="ld-nav"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@type": "SiteNavigationElement",
              name: ["Home", "Gallery", "Stays", "Visit", "Guides", "FAQ", "Developer"],
              url: [
                SITE_CONFIG.primaryDomain,
                `${SITE_CONFIG.primaryDomain}/gallery`,
                `${SITE_CONFIG.primaryDomain}/stays`,
                `${SITE_CONFIG.primaryDomain}/visit`,
                `${SITE_CONFIG.primaryDomain}/guides`,
                `${SITE_CONFIG.primaryDomain}/faq`,
                `${SITE_CONFIG.primaryDomain}/developer`,
              ],
              parent: [SITE_CONFIG.primaryDomain],
              position: 1,
              isPartOf: SITE_CONFIG.primaryDomain,
            }),
          }}
        />
      </head>
      <body className="min-h-svh antialiased">
        <GTM />
        {process.env.NEXT_PUBLIC_GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        <Navigation />
        <main id="content">
          <Suspense fallback={null}>{children}</Suspense>
        </main>
        <Footer />
        <Scroll />
        <Analytics />
        <Clarity />
        <WebMcp />
        <WebVitals />
        <MarketingPixels />
      </body>
    </html>
  );
}
