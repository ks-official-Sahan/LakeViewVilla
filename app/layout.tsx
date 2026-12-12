import type React from "react";
import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { Scroll } from "@/components/motion/scroll";
import { Pointer } from "@/components/motion/pointer";
import { WebVitals } from "@/components/analytics/web-vitals";

// ✅ New: unified, typed SEO helpers (replaces "@/lib/seo/structured-data")
import { siteGraph } from "@/lib/seo";
import { SHARE_IMAGE } from "@/lib/metadata";
import { siteConfig, SEO_CONFIG } from "@/data/content";
import { SITE_CONFIG } from "@/data/site";
import { serializeJsonLd } from "@/lib/utils";

import { GTM } from "@/components/analytics/GTM";
import { Clarity } from "@/components/analytics/Clarity";
import { WebMcp } from "@/components/web-mcp";
import MarketingPixels from "@/components/analytics/marketing-pixels";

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
    default: "Lake View Villa Tangalle | Private Lagoon Villa, Sri Lanka",
    template: "%s | Lake View Villa",
  },
  description: "Lake View Villa Tangalle: a family-hosted villa on a quiet lagoon, 600 m from the sea. Two air-conditioned king bedrooms, sleeps four. Book on WhatsApp.",
  metadataBase: new URL(siteConfig.url),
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
    title: "Lake View Villa Tangalle | Private Lagoon Villa, Sri Lanka",
    description: "A family-hosted villa on a quiet lagoon in Tangalle, 600 m from the sea. Two air-conditioned king bedrooms, a kitchen and a balcony over the water.",
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.title,
    description:
      "A family-hosted villa on a quiet lagoon in Tangalle, 600 m from the sea. Two king bedrooms, sleeps four.",
    images: [SHARE_IMAGE.url],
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
  category: "travel",
  // Where the villa is, for the search engines and maps that read these tags.
  other: {
    "geo.region": "LK-3",
    "geo.placename": "Tangalle",
    "geo.position": `${SITE_CONFIG.coordinates.lat};${SITE_CONFIG.coordinates.lng}`,
    ICBM: `${SITE_CONFIG.coordinates.lat}, ${SITE_CONFIG.coordinates.lng}`,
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
    { media: "(prefers-color-scheme: light)", color: "#f7f4ec" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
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
        {/* One sheet, so the side menu can shrink and move the whole page at once (globals.css, .page). */}
        <div className="page">
          <Navigation />
          <main id="content">
            {children}
          </main>
          <Footer />
        </div>
        <Scroll />
        <Pointer />
        <Analytics />
        <Clarity />
        <WebMcp />
        <WebVitals />
        <MarketingPixels />
      </body>
    </html>
  );
}
